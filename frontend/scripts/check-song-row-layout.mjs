import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, resolve, sep } from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

// Exercise the built application, including the real SongRow and complete CSS
// cascade. Requires agent-browser and its Chromium installation on PATH.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const dist = resolve(root, "backend/web/dist");
const session = `lark-song-layout-${process.pid}`;
const exec = promisify(execFile);
const browser = async (...args) => {
  const { stdout } = await exec("agent-browser", ["--session", session, "--json", ...args], { timeout: 40000, maxBuffer: 1024 * 1024 });
  const result = JSON.parse(stdout);
  assert.ok(result.success, result.error);
  return result.data;
};
const themes = ["deep-space", "amber-film", "neon-coral", "arctic-aurora", "carbon-volt", "milk-porcelain", "oat-latte", "mint-soda", "sakura-washi", "dusk-amber", "apple-dark", "apple-light", "spotify-dark", "spotify-light", "netease-dark", "netease-light", "winamp-dark", "winamp-light", "foobar-dark", "foobar-light", "smartisan-classic"];
const checkedThemes = process.env.LARK_SONG_LAYOUT_THEMES?.split(",").filter(Boolean) || themes;
const checkedWidths = process.env.LARK_SONG_LAYOUT_WIDTHS?.split(",").map(Number).filter(Number.isFinite) || [800, 1100, 1280, 1920, 2560];
let theme = themes[0];
const songs = ["Fallen Angel", "天亮以后说分手", "一首包含中文与 Long English Title 的歌曲"].map((title, index) => ({
  id: index + 1, title, artist: "信乐团", artist_id: 1, album: "2004-海阔天空", album_id: 1,
  path: "fixture.flac", file_name: "fixture.flac", format: "FLAC", mime: "audio/flac", size_bytes: 14512800,
  duration_seconds: 231, sample_rate: 44100, bit_rate: 1411, bit_depth: 16, year: 2004,
  favorite: false, play_count: 0, resume_position_seconds: 0, has_lyrics: false, lyrics_source: "",
}));
const page = items => ({ items, total: items.length, page: 1, offset: 0, limit: 100 });
const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const pathname = url.pathname;
  if (pathname.startsWith("/api/")) {
    if (pathname.endsWith("/cover")) { res.writeHead(404).end(); return; }
    const favoriteMatch = pathname.match(/^\/api\/songs\/(\d+)\/favorite$/);
    if (favoriteMatch && req.method === "POST") {
      const song = songs.find(item => item.id === Number(favoriteMatch[1]));
      if (!song) { res.writeHead(404).end(); return; }
      song.favorite = !song.favorite;
      res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(song));
      return;
    }
    const search = (url.searchParams.get("q") || "").toLowerCase();
    const results = songs.filter(song => song.title.toLowerCase().includes(search));
    const responses = {
      "/api/auth/status": { initialized: true, user: { id: 1, username: "layout-fixture", nickname: "布局验证", role: "admin", avatar_data_url: "" } },
      "/api/settings": { language: "zh-CN", theme },
      "/api/me/preferences": {},
      "/api/me/ui-sounds": { enabled: false, volume: 0.5 },
      "/api/me/playback-history": { separate_by_device: false },
      "/api/playback/queue": { song_ids: [], current_id: 0 },
      "/api/library/stats": { songs: songs.length, albums: 1, artists: 1, playlists: 0 },
      "/api/library/review-summary": { incomplete_songs: 0 },
      "/api/songs/page": page(results),
      "/api/songs": results,
      "/api/albums/page": page([]),
      "/api/artists/page": page([]),
      "/api/playlists/page": page([]),
    };
    res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(responses[pathname] ?? []));
    return;
  }
  const path = resolve(dist, `.${pathname === "/" ? "/index.html" : pathname}`);
  if (!path.startsWith(dist + sep)) { res.writeHead(403).end(); return; }
  try {
    const content = await readFile(path);
    const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".ico": "image/x-icon" };
    res.writeHead(200, { "Content-Type": mime[extname(path)] || "application/octet-stream" }).end(content);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
try {
  const url = `http://127.0.0.1:${server.address().port}`;
  for (theme of checkedThemes) {
    await browser("set", "viewport", "1440", "900");
    await browser("open", url);
    await browser("wait", "--fn", `document.documentElement.dataset.theme === '${theme}' && !!document.querySelector('.desktop-sidebar')`);
    await browser("click", '.desktop-sidebar nav button[aria-label="曲库"]');
    await browser("wait", "--fn", "document.querySelectorAll('.song-row').length === 3");
    for (const width of checkedWidths) {
      await browser("set", "viewport", String(width), "900");
      const { result: tableAlignment } = await browser("eval", `(() => {
        const table = document.querySelector('.song-table').getBoundingClientRect();
        const view = document.querySelector('.library-view').getBoundingClientRect();
        return { tableLeft:table.left, viewLeft:view.left };
      })()`);
      assert.ok(Math.abs(tableAlignment.tableLeft - tableAlignment.viewLeft) <= 2, `${theme} ${width}px: the song list must start at the content's left edge`);
      const { result: brandLayout } = await browser("eval", `(() => {
        const sidebar = document.querySelector('.desktop-sidebar').getBoundingClientRect();
        const logo = document.querySelector('.desktop-sidebar .brand img').getBoundingClientRect();
        const headings = Array.from(document.querySelectorAll('.desktop-sidebar .nav-section-label')).map(label => label.textContent);
        return { sidebarWidth:sidebar.width, logoWidth:logo.width, logoHeight:logo.height, centered:Math.abs(logo.left + logo.width / 2 - sidebar.left - sidebar.width / 2) <= 1, fits:logo.left >= sidebar.left && logo.right <= sidebar.right, headings };
      })()`);
      const expectedLogoWidth = width <= 1100 ? 41.6 : 86;
      assert.ok(Math.abs(brandLayout.logoWidth - expectedLogoWidth) <= 1, `${theme} ${width}px: sidebar logo must use the former About size and fit compact navigation, got ${brandLayout.logoWidth}px`);
      assert.ok(Math.abs(brandLayout.logoWidth - brandLayout.logoHeight) <= 1 && brandLayout.centered && brandLayout.fits, `${theme} ${width}px: logo must remain square, centered and within the sidebar`);
      assert.ok(brandLayout.headings.includes("播放"), `${theme} ${width}px: retain the playback section heading`);
      const { result: rows } = await browser("eval", `Array.from(document.querySelectorAll('.song-row')).map(row => {
        const title = row.querySelector('.song-title-play strong');
        const artist = row.querySelector('.song-row-copy > .artist-link');
        const header = document.querySelector('.song-table-header > span:nth-child(2)');
        const actionHeader = document.querySelector('.song-table-header > span:last-child');
        const center = element => { const r = element.getBoundingClientRect(); return { x:r.x + r.width / 2, y:r.y + r.height / 2 }; };
        const textCenter = element => { const range = document.createRange(); range.selectNodeContents(element); const r = range.getBoundingClientRect(); return r.x + r.width / 2; };
        const cell = row.querySelector('.song-row-copy');
        const play = row.querySelector('.song-row-actions .song-row-play');
        const actionsElement = row.querySelector('.song-row-actions');
        const primary = row.querySelector('.song-row-actions-primary');
        const more = row.querySelector('.song-row-actions-more');
        const actions = actionsElement.getBoundingClientRect();
        const album = row.querySelector('.song-album');
        const quality = row.querySelector('.song-quality');
        const durationElement = row.querySelector('.song-duration');
        const duration = durationElement.getBoundingClientRect();
        const playBounds = play.getBoundingClientRect();
        return { title: title.textContent, titleX: textCenter(title), titleTruncated:title.scrollWidth > title.clientWidth, artistX: textCenter(artist), headerX: textCenter(header), cellX:center(cell).x, actionHeaderX:center(actionHeader).x, actionsX:center(actionsElement).x, albumVisible:getComputedStyle(album).display !== 'none', qualityVisible:getComputedStyle(quality).display !== 'none', durationVisible:getComputedStyle(durationElement).display !== 'none', playY:center(play).y, rowY:center(row).y, playInActions:playBounds.left >= actions.left && playBounds.right <= actions.right, playAfterDuration:playBounds.left > duration.right, primaryVisible:getComputedStyle(primary).display !== 'none', moreVisible:getComputedStyle(more).display !== 'none', actionsFit:actionsElement.scrollWidth <= actionsElement.clientWidth + 1, rowFits:row.scrollWidth <= row.clientWidth + 1, tableWidth:row.closest('.song-table').clientWidth };
      })`);
      assert.equal(rows.length, songs.length, `${theme}: real song rows must render`);
      for (const row of rows) {
        if (!row.titleTruncated) assert.ok(Math.abs(row.titleX - row.cellX) <= 1, `${theme} ${width}px: ${row.title} title is not centered in its column`);
        assert.ok(Math.abs(row.artistX - row.cellX) <= 1, `${theme} ${width}px: ${row.title} artist is not centered in its column`);
        assert.ok(Math.abs(row.headerX - row.cellX) <= 1, `${theme} ${width}px: song header is not centered over its column`);
        assert.ok(Math.abs(row.actionHeaderX - row.actionsX) <= 1, `${theme} ${width}px: actions are not under the last column header`);
        assert.ok(row.albumVisible && row.durationVisible, `${theme} ${width}px: album and duration columns must remain visible`);
        if (width > 900) assert.ok(row.qualityVisible, `${theme} ${width}px: quality column must remain visible`);
        assert.ok(Math.abs(row.playY - row.rowY) <= 1, `${theme} ${width}px: play button is not vertically centered`);
        assert.ok(row.playInActions && row.playAfterDuration, `${theme} ${width}px: play button must be in the final actions column`);
        assert.ok(row.actionsFit && row.rowFits, `${theme} ${width}px: row actions or columns overflow`);
        if (row.tableWidth >= 1100) assert.ok(row.primaryVisible && row.moreVisible, `${theme} ${width}px: wide rows keep metadata editing available alongside inline actions`);
        else assert.ok(!row.primaryVisible && row.moreVisible, `${theme} ${width}px: compact rows need the more button`);
      }
      if (theme === checkedThemes[0] && width === 1920) {
        const { result: logoResize } = await browser("eval", `(() => {
          const shell = document.querySelector('.app-shell');
          const logo = document.querySelector('.desktop-sidebar .brand img');
          const before = logo.getBoundingClientRect().width;
          shell.style.setProperty('--desktop-sidebar-width', '280px');
          const after = logo.getBoundingClientRect().width;
          shell.style.setProperty('--desktop-sidebar-width', '120px');
          const narrow = logo.getBoundingClientRect().width;
          shell.style.removeProperty('--desktop-sidebar-width');
          return { before, after, narrow };
        })()`);
        assert.ok(Math.abs(logoResize.after - 86) <= 1 && Math.abs(logoResize.before - logoResize.after) <= 1, "1920px: sidebar logo must stay capped at the former About size in wider navigation");
        assert.ok(Math.abs(logoResize.narrow - 60.8) <= 1, "1920px: sidebar logo must shrink proportionally when navigation gets narrower");
        if (process.env.LARK_SONG_LAYOUT_DESKTOP_SCREENSHOT)
          await browser("screenshot", process.env.LARK_SONG_LAYOUT_DESKTOP_SCREENSHOT);
        const { result: textScaleRatios } = await browser("eval", `(() => {
          const selectors = ['.desktop-sidebar nav button > span', '.library-tabs button', '.song-title-play strong', '.song-row .song-quality'];
          const width = element => { const range = document.createRange(); range.selectNodeContents(element); return range.getBoundingClientRect().width; };
          const before = selectors.map(selector => width(document.querySelector(selector)));
          const root = document.documentElement.style;
          root.setProperty('--interface-text-scale', '1.6');
          root.setProperty('--interface-button-relative-scale', '0.625');
          root.setProperty('--interface-text-in-button-scale', '1.6');
          const after = selectors.map(selector => width(document.querySelector(selector)));
          root.removeProperty('--interface-text-scale');
          root.removeProperty('--interface-button-relative-scale');
          root.removeProperty('--interface-text-in-button-scale');
          return after.map((value, index) => value / before[index]);
        })()`);
        for (const [index, ratio] of textScaleRatios.entries())
          assert.ok(ratio >= 1.45, `1920px: text sample ${index + 1} only scaled ${ratio.toFixed(2)}x with text at 160% and buttons at 100%`);
        const { result: buttonOnlyScale } = await browser("eval", `(() => {
          const row = document.querySelector('.song-row');
          const actions = row.querySelector('.song-row-actions');
          const play = actions.querySelector('.song-row-play');
          const labels = ['.desktop-sidebar nav button > span', '.library-tabs button', '.song-title-play strong'].map(selector => document.querySelector(selector));
          const textWidth = element => { const range = document.createRange(); range.selectNodeContents(element); return range.getBoundingClientRect().width; };
          const beforeText = labels.map(textWidth);
          const beforeButton = play.getBoundingClientRect().width;
          document.documentElement.style.setProperty('--interface-button-relative-scale', '1.6');
          document.documentElement.style.setProperty('--interface-text-in-button-scale', '0.625');
          const buttons = Array.from(actions.querySelectorAll('button')).filter(button => getComputedStyle(button.parentElement).display !== 'none');
          const actionBounds = actions.getBoundingClientRect();
          return { fits:buttons.every(button => { const bounds = button.getBoundingClientRect(); return bounds.left >= actionBounds.left - 1 && bounds.right <= actionBounds.right + 1; }), textRatios:labels.map((element, index) => textWidth(element) / beforeText[index]), buttonRatio:play.getBoundingClientRect().width / beforeButton };
        })()`);
        assert.ok(buttonOnlyScale.fits && buttonOnlyScale.buttonRatio >= 1.45, "1920px: enlarged action buttons must remain inside their column");
        for (const [index, ratio] of buttonOnlyScale.textRatios.entries())
          assert.ok(Math.abs(ratio - 1) <= 0.08, `1920px: button-only scaling changed text sample ${index + 1} by ${ratio.toFixed(2)}x`);
        await browser("eval", `document.documentElement.style.removeProperty('--interface-button-relative-scale'); document.documentElement.style.removeProperty('--interface-text-in-button-scale')`);
      }
    }
    await browser("click", '.desktop-sidebar nav button[aria-label="关于"]');
    await browser("wait", "--fn", "document.querySelector('.about-hero img')?.complete");
    for (const width of [1440, 1280, 800, 375]) {
      await browser("set", "viewport", String(width), width === 375 ? "812" : "900");
      const { result: aboutLayout } = await browser("eval", `(() => {
        const hero = document.querySelector('.about-hero');
        const image = hero.querySelector('img');
        const logo = image.getBoundingClientRect();
        const copy = hero.querySelector('div').getBoundingClientRect();
        const bounds = hero.getBoundingClientRect();
        return { width:logo.width, height:logo.height, loaded:image.complete && image.naturalWidth > 0, source:image.getAttribute('src'), fits:logo.left >= bounds.left && logo.right <= copy.left && copy.right <= bounds.right && logo.top >= bounds.top && logo.bottom <= bounds.bottom, pageFits:document.documentElement.scrollWidth <= innerWidth };
      })()`);
      const expectedAboutWidth = width === 375 ? 66 : 132;
      assert.ok(Math.abs(aboutLayout.width - expectedAboutWidth) <= 1 && Math.abs(aboutLayout.height - expectedAboutWidth) <= 1, `${theme} ${width}px: About logo must use the former large sidebar size on desktop and retain its mobile size, got ${aboutLayout.width}x${aboutLayout.height}`);
      assert.ok(aboutLayout.loaded && aboutLayout.source === "/logo.png" && aboutLayout.fits && aboutLayout.pageFits, `${theme} ${width}px: About logo must load without squeezing its text or overflowing`);
      if (theme === checkedThemes[0] && width === 1440 && process.env.LARK_SONG_LAYOUT_ABOUT_SCREENSHOT)
        await browser("screenshot", process.env.LARK_SONG_LAYOUT_ABOUT_SCREENSHOT);
      if (theme === checkedThemes[0] && width === 375 && process.env.LARK_SONG_LAYOUT_ABOUT_MOBILE_SCREENSHOT)
        await browser("screenshot", process.env.LARK_SONG_LAYOUT_ABOUT_MOBILE_SCREENSHOT);
    }
    await browser("set", "viewport", "1440", "900");
    await browser("click", '.desktop-sidebar nav button[aria-label="曲库"]');
    await browser("wait", "--fn", "document.querySelectorAll('.song-row').length === 3");
    console.log(`PASS ${theme}: swapped desktop sidebar/About logo sizes, unchanged mobile About logo, retained headings and aligned song controls at ${checkedWidths.join("/")}px`);
  }
  await browser("set", "viewport", "1000", "540");
  const more = ".song-row:last-child .song-row-actions-more button";
  await browser("focus", more);
  await browser("press", "ArrowDown");
  await browser("wait", "--fn", "document.activeElement?.matches('.song-row-more-menu [role=menuitem]:first-child')");
  const { result: popupFits } = await browser("eval", `(() => {
    const bounds = document.querySelector('.library-menu-popup').getBoundingClientRect();
    const anchor = document.querySelector('${more}').getBoundingClientRect();
    return bounds.top >= 0 && bounds.bottom <= anchor.top && bounds.right <= innerWidth;
  })()`);
  assert.ok(popupFits, "bottom rows must open the menu above the trigger");
  await browser("press", "End");
  await browser("wait", "--fn", "document.activeElement.matches('.song-row-more-menu button:last-child')");
  await browser("press", "Escape");
  await browser("wait", "--fn", `!document.querySelector('.song-row-more-menu') && document.activeElement.matches('${more}')`);
  await browser("eval", "document.querySelector('.main').scrollTo({top:0, behavior:'instant'})");
  await browser("click", ".library-sort-trigger");
  await browser("click", ".topbar .search input");
  await browser("wait", "--fn", "!document.querySelector('.library-sort-menu')");
  for (const [width, height] of [[320,568], [390,844], [844,390]]) {
    await browser("set", "viewport", String(width), String(height));
    await browser("eval", "document.querySelector('.library-sort-trigger').scrollIntoView({block:'center', behavior:'instant'})");
    await browser("click", ".library-sort-trigger");
    await browser("wait", "--fn", "document.querySelector('.library-menu-sheet')?.matches(':modal')");
    const { result: lastOptionReachable } = await browser("eval", `(() => {
      const last = document.querySelector('.library-sort-menu button:last-child');
      last.scrollIntoView({block:'nearest'});
      const r = last.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight + 1 &&
        last.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
    })()`);
    assert.ok(lastOptionReachable, `${width}×${height}: the last sort option must receive input above the player`);
    await browser("click", ".library-menu-heading button");
    await browser("wait", "--fn", "document.activeElement.matches('.library-sort-trigger')");
  }
  for (const [width, height, textScale, buttonScale] of [[320,568,1.6,1], [375,812,1,1.6], [844,320,1.6,1.6]]) {
    await browser("set", "viewport", String(width), String(height));
    await browser("eval", `(() => {
      const css = document.documentElement.style;
      css.setProperty('--interface-text-scale', '${textScale}');
      css.setProperty('--interface-button-scale', '${buttonScale}');
      css.setProperty('--interface-button-relative-scale', '${buttonScale / textScale}');
      css.setProperty('--interface-text-in-button-scale', '${textScale / buttonScale}');
      document.querySelector('.library-sort-trigger').scrollIntoView({block:'center', behavior:'instant'});
    })()`);
    const { result: scaledRow } = await browser("eval", `(() => {
      const row = document.querySelector('.song-row');
      const cover = row.querySelector('.song-row-mobile-cover').getBoundingClientRect();
      const copy = row.querySelector('.song-row-copy').getBoundingClientRect();
      const actions = row.querySelector('.song-row-actions').getBoundingClientRect();
      return { coverRight:cover.right, titleLeft:copy.left, titleWidth:copy.width, titleRight:copy.right, actionsLeft:actions.left, actionsRight:actions.right, width:innerWidth };
    })()`);
    assert.ok(scaledRow.coverRight <= scaledRow.titleLeft && scaledRow.titleWidth >= 44 && scaledRow.titleRight <= scaledRow.actionsLeft && scaledRow.actionsRight <= scaledRow.width, `${width}×${height}: scaled controls must fit: ${JSON.stringify(scaledRow)}`);
    await browser("click", ".library-sort-trigger");
    await browser("press", "End");
    await browser("press", "Enter");
    await browser("wait", ".song-row");
    await browser("click", ".library-sort-trigger");
    const { result: selectedVisible } = await browser("eval", `(() => {
      const option = document.activeElement, r = option.getBoundingClientRect();
      const close = document.querySelector('.library-menu-heading button').getBoundingClientRect();
      return close.width >= 44 && close.height >= 44 && option.getAttribute('aria-checked') === 'true' &&
        option.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
    })()`);
    assert.ok(selectedVisible, `${width}×${height}: the selected sort and close control must be reachable at the chosen scale`);
    await browser("press", "Escape");
  }
  await browser("eval", `['text-scale','button-scale','button-relative-scale','text-in-button-scale'].forEach(key => document.documentElement.style.removeProperty('--interface-' + key))`);
  console.log("PASS library menu placement, keyboard focus and touch sheet hit targets");

  await browser("set", "viewport", "1280", "800");
  const searchBox = ".topbar .search input";
  await browser("eval", `(() => {
    const fetchPage = window.fetch.bind(window);
    window.fetch = async (...args) => {
      const url = new URL(args[0], location.href);
      const response = await fetchPage(...args);
      if (url.pathname === '/api/songs/page' && url.searchParams.get('q') === 'Fallen') {
        await new Promise(resolve => { window.releaseSongPage = resolve; });
      }
      return response;
    };
  })()`);
  await browser("fill", searchBox, "Fallen");
  await browser("wait", "--fn", "!!document.querySelector('.song-search-options [role=option]')");
  await browser("press", "Enter");
  await browser("wait", "--fn", "typeof window.releaseSongPage === 'function'");
  await browser("fill", searchBox, "天亮");
  await browser("press", "Enter");
  await browser("wait", "--fn", "document.querySelector('.song-title-play strong')?.textContent === '天亮以后说分手'");
  await browser("eval", `(async () => {
    window.releaseSongPage();
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  })()`);
  const { result: latestSearch } = await browser("eval", `[document.querySelector('${searchBox}').value, document.querySelector('.song-title-play strong').textContent]`);
  assert.deepEqual(latestSearch, ["天亮", "天亮以后说分手"], "a late result must preserve the latest submitted phrase and its songs");
  await browser("click", ".topbar .search-clear-button");
  await browser("wait", "--fn", "document.querySelectorAll('.song-row').length === 3");
  console.log("PASS submitted search phrases and out-of-order library responses");
  await browser("set", "viewport", "1440", "600");
  const { result: shortSidebar } = await browser("eval", `(() => {
    const sidebar = document.querySelector('.desktop-sidebar');
    const about = sidebar.querySelector('button[aria-label="关于"]');
    sidebar.scrollTop = sidebar.scrollHeight;
    const bounds = sidebar.getBoundingClientRect();
    const item = about.getBoundingClientRect();
    const reachable = item.top >= bounds.top && item.bottom <= bounds.bottom;
    sidebar.scrollTop = 0;
    return { reachable };
  })()`);
  assert.ok(shortSidebar.reachable, "short windows: the last navigation item must remain reachable");
  console.log("PASS short window 1440x600: final navigation item remains reachable");
  await browser("set", "viewport", "375", "812");
  await browser("wait", "--fn", "document.querySelectorAll('.song-row').length === 3");
  const { result: mobileRows } = await browser("eval", `Array.from(document.querySelectorAll('.song-row')).map(row => {
    const cover = row.querySelector('.song-row-mobile-cover');
    const copy = row.querySelector('.song-row-copy');
    const actions = row.querySelector('.song-row-actions');
    const play = actions.querySelector('.song-row-play');
    const favorite = actions.querySelector('button[aria-pressed]');
    const more = actions.querySelector('.song-row-actions-more button');
    const rect = element => element.getBoundingClientRect();
    return { coverVisible:getComputedStyle(cover).display !== 'none', playVisible:getComputedStyle(play).display !== 'none', favoriteHidden:getComputedStyle(favorite).display === 'none', moreVisible:getComputedStyle(more).display !== 'none', inOrder:rect(cover).right < rect(copy).left && rect(copy).right < rect(actions).left, tableWidth:row.parentElement.clientWidth, withinRow:rect(actions).right <= rect(row).right + 1 };
  })`);
  assert.equal(mobileRows.length, songs.length, "mobile: real song rows must render");
  for (const row of mobileRows) assert.ok(row.coverVisible && row.playVisible && row.favoriteHidden && row.moreVisible && row.inOrder && row.withinRow, `mobile: cover, title and actions must fit with controls on the right: ${JSON.stringify(row)}`);
  if (process.env.LARK_SONG_LAYOUT_SCREENSHOT) await browser("screenshot", process.env.LARK_SONG_LAYOUT_SCREENSHOT);
  await browser("click", ".song-row .song-row-actions-more button");
  await browser("wait", "--fn", "!!document.querySelector('.song-row-more-menu > button[role=menuitem]')");
  const { result: menuScale } = await browser("eval", `(() => {
    const menu = document.querySelector('.song-row-more-menu');
    const text = menu.querySelector('button span');
    const range = document.createRange();
    range.selectNodeContents(text);
    const before = range.getBoundingClientRect().width;
    const root = document.documentElement.style;
    root.setProperty('--interface-text-scale', '1.6');
    root.setProperty('--interface-button-relative-scale', '0.625');
    root.setProperty('--interface-text-in-button-scale', '1.6');
    const after = range.getBoundingClientRect().width;
    const bounds = menu.getBoundingClientRect();
    root.removeProperty('--interface-text-scale');
    root.removeProperty('--interface-button-relative-scale');
    root.removeProperty('--interface-text-in-button-scale');
    return { ratio:after / before, fits:bounds.left >= -1 && bounds.right <= innerWidth + 1 };
  })()`);
  assert.ok(menuScale.ratio >= 1.45 && menuScale.fits, "mobile: more-menu text must scale and the menu must stay in the viewport");
  const { result: favoriteMenuVisible } = await browser("eval", `document.querySelector('.song-row-more-menu > button[role=menuitem]')?.textContent.includes('添加收藏')`);
  assert.ok(favoriteMenuVisible, "mobile: favorite must be available in the more menu");
  await browser("click", ".song-row-more-menu > button[role=menuitem]");
  await browser("wait", "--fn", "document.querySelector('.song-row .song-row-favorite')?.getAttribute('aria-pressed') === 'true'");
  console.log("PASS mobile 375px: cover, title, right-side controls and favorite menu work");

  await browser("click", ".song-row .song-row-mobile-cover");
  for (const [width, height, trigger] of [[320, 568, ".mobile-mini-queue"], [844, 320, ".mobile-mini-queue"], [1440, 800, ".queue-toggle"]]) {
    await browser("set", "viewport", String(width), String(height));
    await browser("wait", "--fn", `document.querySelector('${trigger}').getClientRects().length > 0`);
    await browser("focus", trigger);
    await browser("press", "Enter");
    await browser("wait", "--fn", "document.querySelector('dialog.queue-layer:modal')?.contains(document.activeElement)");
    const { result: queue } = await browser("eval", `(() => {
      const dialog = document.querySelector('dialog.queue-layer:modal');
      document.querySelector('.skip-link').focus();
      const focusStayedInQueue = dialog.contains(document.activeElement);
      const close = dialog.querySelector('.queue-head button');
      const last = dialog.querySelector('.queue-list button:last-child');
      last.scrollIntoView({block:'nearest'});
      const rect = last.getBoundingClientRect();
      return { focusStayedInQueue, closeSize: Math.min(close.offsetWidth,close.offsetHeight), lastReachable: last.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)), animation: getComputedStyle(dialog.querySelector('.queue-panel')).animationName };
    })()`);
    assert.ok(queue.focusStayedInQueue && queue.closeSize >= 44 && queue.lastReachable && queue.animation === "none", `${width}×${height}: opening by keyboard must be immediate, contain focus and keep the final track reachable: ${JSON.stringify(queue)}`);
    await browser("press", "Escape");
    await browser("wait", "--fn", `!document.querySelector('dialog.queue-layer:modal') && document.activeElement.matches('${trigger}')`);
  }
  console.log("PASS queue focus containment, dismissal, and scrolling at phone, landscape and desktop sizes");
} finally {
  await browser("close").catch(() => undefined);
  await new Promise(resolve => server.close(resolve));
}
