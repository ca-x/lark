# 更新日志 / Changelog

> 中文版在前，英文版在后。
> Chinese first, English follows.

---

## 0.18.23 / Desktop 0.2.3 · 播放队列与桌面小窗

2026-12-01

- 网页播放队列打开时定位当前歌曲。手机横屏可滚到最后一首，按 Esc 或点关闭后，键盘焦点回到打开队列的按钮。
- 首页区分没有播放历史与曲库为空。桌面网页的导航会向辅助技术标记当前页面。
- 独立桌面版把队列、歌词和设置放在曲库旁边。900px 宽的小窗仍能操作曲库、收藏和音量，同一首歌只需一个键盘播放入口。
- 桌面搜索按回车立即执行，并说明无匹配的情况。专辑或歌手的歌曲加载成功后才可全部播放，迟到的响应与加载失败都不会把上一页歌曲加入队列。

### English

- The web queue opens at the current track. Scroll to the last song in phone landscape, and close with Escape or the close button to return keyboard focus to the queue trigger.
- Home distinguishes an empty listening history from an empty library. Desktop web navigation announces the current page to assistive technology.
- The desktop app places the queue, lyrics and settings beside the library. At 900px, library actions, favorites and volume stay available. Each track has one keyboard playback target.
- Press Enter to search immediately on desktop. The app shows when no songs match and enables Play all only after loading the selected album or artist. Late responses and failed loads cannot queue tracks from the previous page.

---

## 0.18.22 / Desktop 0.2.2 · 曲库搜索与歌曲操作

2026-11-29

- 搜索框按回车会搜索输入的词，按方向键可以改选某一首歌。连续搜索、更换排序或筛选时，列表跟随最后一次操作。
- 桌面网页会在歌曲旁边有空间的一侧打开菜单。方向键可选择操作，Esc 关闭后焦点回到原按钮。宽屏下也能从「更多」编辑歌曲信息。
- 手机上可以点封面播放。排序和歌曲菜单会盖在播放器上方，横屏时仍可滚动到最后一项。
- 独立桌面端可以点封面或歌名播放，窗口缩到 900 像素宽也能调音量。

### English

- Enter searches for the phrase you typed. Use the arrow keys to choose a suggestion. When searches, sorts or filters overlap, the list follows your latest choice.
- Desktop web menus open on the side of the track with room. Use the arrow keys to move and Escape to return to the trigger. Metadata editing is also available from More in wide layouts.
- On phones, tap a cover to play. Sort and track menus sit above the player, with every action reachable in landscape.
- Desktop 0.2.2 plays a track from its cover or title and keeps the volume slider available at the minimum window width of 900 pixels.

---

## 0.18.21 / Desktop 0.2.1 · 插件融入曲库与浏览性能优化

2026-11-21

- MyGo 音乐源里，点击封面或歌名即可播放。歌单详情保留来源封面、标题和播放入口，加载下一页也能接着听。收藏、歌单操作和账号状态各有独立位置。
- Songloft 工具跟随当前设备的曲库配色，切换主题会保留正在填写的内容。插件页支持键盘切换标签，手机上的长标签栏可以横向滚动。
- Web 与 PWA 调整了歌曲和专辑操作的对齐、登录表单、分享列表和弹层焦点。独立桌面端简化连接页，支持快捷搜索，队列、歌词和设置面板可用 Esc 关闭并返回原按钮。歌词在打开时加载。
- 歌单分页用两条 SQL 读取总数、歌单和各自的歌曲数。SQLite 内存基准在同机、无应用缓存、每页 100 个歌单的条件下，五轮中位耗时从 3.82 ms 降至 0.81 ms。首次启动自动建立歌单和播放历史索引。
- 修复反复播放一首歌后，另一首歌的续播位置可能消失的问题。已用 0.18.20 的 SQLite 数据验证收藏、歌单、播放历史与登录会话的升级。

### English

- Play a MyGo track from its cover or title. Playlist artwork, titles and playback controls stay in place across pagination. Favorites and playlist actions have separate controls.
- Songloft tools inherit the library palette and preserve form input when the theme changes. Tool tabs support keyboard navigation and scroll horizontally on small screens.
- Web and PWA updates refine library controls, sign-in, shared playlists and keyboard focus. Desktop 0.2.1 simplifies sign-in, supports keyboard search, and returns focus after closing the queue, lyrics or settings with Escape. Lyrics load when opened.
- A playlist page now uses two SQL queries for the total, the page and its song counts. With 100 playlists per page and no application cache, the median of five in-memory SQLite benchmark runs on the same machine fell from 3.82 ms to 0.81 ms. The server creates playlist and playback-history indexes at startup.
- Fix missing resume positions for less frequently played tracks. Upgrade checks with a 0.18.20 SQLite library covered favorites, playlist membership, play history and the existing login session.

---

## 0.18.20：歌词候选列表布局修复

发布日期 / Released: 2026-11-11

- 修复歌词工具的旧按钮样式压缩候选行高度，导致图标和文字超出行边界的问题；长列表保留独立滚动，窄屏和低高度窗口不再挤压候选项。
- 明确“关闭内置在线歌词搜索”并非关闭歌词显示：已有本地、下载缓存、`.lrc` 文件和音源插件歌词仍会自动显示，不删除已保存歌词。
- 增加多候选、深浅主题、窄屏与低高度窗口的浏览器回归检查，并验证键盘可访问列表末项。仅更新服务端二进制与 Docker。

### English

- Fix legacy lyric-tool button styles compressing candidate rows and causing icons and text to overflow. Long lists scroll independently without squeezing rows in narrow or short windows.
- Clarify that disabling built-in online search does not hide or delete existing local lyrics, downloaded/cache entries, `.lrc` files, or source-plugin lyrics.
- Add browser regression coverage for long lists, light/dark themes, narrow/short viewports, and keyboard access to the final candidate. Server binaries and Docker only.

---

## 0.18.19：可选在线歌词与歌词工具优化

发布日期 / Released: 2026-11-11

- 在“设置 → 歌词”新增默认开启的“内置在线歌词搜索”开关；关闭后停止内置联网检索并隐藏候选选择、刷新和在线入口，本地、已保存及音源插件歌词不受影响。
- 服务端同步限制显式歌词查询、缓存候选和旧候选选择；旧客户端省略开关字段时保留原设置，普通用户可读取能力状态但不能更改全局开关。
- 歌词设置区分搜索来源与字体排版，增加实时字体预览；歌词工具优化层级、触控尺寸、键盘切换和深浅色适配。停用搜索后仍可调整单曲偏移，开关切换和过期候选响应不重置播放进度。
- MoeJS 升级至 v0.1.0；Songloft 继续使用原有 QuickJS / `.jsc` 运行时。

### English

- Add a default-on **Built-in online lyrics search** switch under Settings → Lyrics. Disabling it stops built-in network lookup and hides candidate selection, refresh, and online entry points while keeping local, saved, and source-plugin lyrics.
- Enforce the switch for explicit lookups, cached candidates, and stale selections. Older clients preserve the flag when omitted; listeners can read capability state but only administrators can change it.
- Separate search and typography settings, add a live font preview, and refine lyric tools for touch, keyboard, responsive layouts, and light/dark themes. Per-song timing remains available without resetting playback on capability changes or stale responses.
- Upgrade MoeJS to v0.1.0; Songloft retains its QuickJS / `.jsc` runtime.

---

## 0.18.18：音乐源导航、搜索与播放历史

发布日期 / Released: 2026-11-09

- 播放栏、歌曲菜单和播放历史可返回歌曲所属的音乐源，专辑与歌手入口按插件实际能力打开；停用、移除或更换来源时明确提示，不跳到其他来源。
- 曲库搜索保留本地结果，并按音乐源分组显示搜索结果，支持独立重试与手动加载下一页。
- 音乐源歌曲加入持久化播放历史和最近播放，保留来源与续播进度，遵循现有设备隔离及保留天数设置。
- 唱片播放室和磁带主题按当前音源展示专辑与封面，不再混用本地专辑架；插件未提供专辑能力时不补造。仅更新服务端二进制与 Docker。

## v0.18.18: Music source navigation, search and playback history

Released: 2026-11-09

- Return to a track’s music source from the player, song menus and playback history, opening album or artist details only when supported; disabled, removed or replaced sources show a notice instead of switching origins.
- Keep local library search results and add results grouped by music source, with independent retries and manual pagination.
- Persist source tracks in playback history and recently played, retaining source identity and resume progress while respecting device isolation and retention settings.
- Keep source albums and artwork separate from local shelves in the vinyl listening room and cassette themes; do not invent missing album capabilities. Server binaries and Docker only.

## 0.18.17：音乐源歌单播放入口

发布日期 / Released: 2026-11-09

- 音乐源歌单详情新增「全部播放」，使用插件返回的歌曲加入主播放器队列，从首个可播放曲目开始，跳过不可播放项。
- 歌单仍有分页时显示「播放已加载」，不自动抓取剩余页面；手动加载下一页后可一起播放，空歌单或全部不可播放时禁用按钮。
- 播放入口适配深浅主题和窄屏布局，保留歌曲封面与音乐源身份；仅更新服务端二进制与 Docker。

## v0.18.17: Music source playlist playback

Released: 2026-11-09

- Add Play all to music source playlist details, queueing plugin-returned tracks in the main player from the first playable track and skipping unavailable entries.
- Show Play loaded tracks when more pages remain, without fetching them automatically; manually loaded pages join the queue, and empty or entirely unavailable playlists disable playback.
- Adapt the playback control to light/dark themes and narrow screens while preserving artwork and source identity; server binaries and Docker only.

## 0.18.15：网易云播放与插件宿主兼容修复

发布日期 / Released: 2026-11-08

- 对照 MyGo 原实现修复插件 API 网络权限误拦截公共音频 CDN 的问题；保留私网拒绝、DNS/连接校验与跨源凭据保护，不放宽插件 `fetch` 或任意图片代理权限。
- 音乐源持续展示账号与登录状态，查询失败可重试；登录、退出与返回页面后刷新，不再仅显示一次登录成功提示。
- 音频终止错误会停止缓冲并提示，底部播放按钮可重载失败资源；MyGo 曲目不再进入本地歌曲的转码救援。
- 补齐 Songloft 浏览器 SDK 的 `favorite.refresh` / `invokeHost`、播放进度与队列重排推送及歌曲字段；修复四段数字版本的安装校验与更新比较。
- 修复 Songloft 内置收藏 ID 误指向普通歌单的问题，HTTP/JS 桥与播放器统一兼容映射，按用户持久化收藏；数据库原歌单 ID 和成员不变。升级后请刷新插件并重新选择歌单，旧版电台普通歌单需在插件中新建电台歌单，不猜测改写私有存储。
- 实现 Songloft 电台批量导入、URL 去重与 Range 播放代理，持久化普通/电台歌单类型，报告重复、缺失和类型不符的跳过数量。
- 网易云 v0.1.3 / v0.1.6 原包配合模拟 HTTP 验证登录后 CDN；8 个 Songloft 原包、Miot 收藏实际增删、Radio 导入与 Subsonic/Radio Range 回归通过。不等于真实个人账号、私人服务器或音箱设备全功能验证。仅更新服务端与 Docker。

## v0.18.15: NetEase playback and plugin host compatibility fixes

Released: 2026-11-08

- Match MyGo's separation of plugin API permissions and public audio CDNs. Preserve private-network, DNS/dial and cross-origin credential protections without widening plugin fetch or arbitrary image proxy access.
- Show persistent source account/sign-in status, refresh after login/logout/return, and allow retry after lookup failures.
- Clear buffering on terminal media errors, reload failed resources from footer play, and exclude MyGo tracks from local transcoding rescue.
- Add Songloft browser SDK favorite refresh/generic host calls, progress and queue-reorder notifications, upstream song fields, and four-part numeric package-version validation/update ordering.
- Map Songloft built-in favorites to per-user favorites rather than ordinary playlist 1, sharing identity handling across HTTP/JS and player sources. Native playlist IDs/members remain intact. Reload plugins and reselect cached playlists after upgrading; recreate legacy radio playlists inside the radio plugin without rewriting opaque plugin storage.
- Add radio batch import, URL deduplication and Range audio proxying; persist playlist types and report skipped duplicates, missing songs and incompatible types.
- Test original NetEase v0.1.3/v0.1.6 with simulated login/CDN HTTP, eight original Songloft packages, Miot favorite mutations, Radio imports, and Subsonic/Radio Range playback. This does not authorize real personal accounts, private servers or speaker devices. Server and Docker only.

## 0.18.14：音乐源入口与插件兼容修复

发布日期 / Released: 2026-11-08

- 已安装 MyGo 插件新增「打开音乐源」，直达所选源；卡片说明总开关、单插件停用或缺少界面的原因，不再让用户猜入口在哪里。
- 进入和切换音乐源时自动加载首页，无需再手动点击一次「主页」。
- 修复仓库同时包含根清单、构建产物或测试清单时无法安装的问题；仍拒绝同层歧义清单、危险路径、原生能力和超限包。
- 逐项检查市场快照中的 50 个仓库，37 个可安装启用，13 个受原生能力或体积限制；公开每项结果，不将安装成功等同于完整账号和播放兼容。仅更新服务端与 Docker。

## v0.18.14: Music source entry and package compatibility fixes

Released: 2026-11-08

- Add Open music source to installed MyGo cards, opening the selected source; explain disabled ecosystem/plugin switches and missing source interfaces.
- Load the homepage automatically when opening or switching a music source.
- Accept a canonical root manifest alongside nested build/test manifests while still rejecting ambiguous peers, unsafe paths, native capabilities and oversized packages.
- Check all 50 repositories in the marketplace snapshot: 37 install and enable, while 13 require unsupported native capabilities or exceed package limits. Publish per-plugin findings without claiming complete account or playback compatibility. Server and Docker only.

## 0.18.13：插件体验与布局修复

发布日期 / Released: 2026-11-07

- MyGo 默认展示插件市场，支持直接安装、已安装识别及管理；手动安装折叠收纳，安装仍需确认来源与权限且默认停用。
- 修复 MyGo AES 参数顺序导致的网易云扫码登录错误，新增本地二维码展示及登录取消；使用 `sogud/mygo-music-netease@v0.1.3` 原包验证模拟扫码登录流程与账号隔离。
- 按启用插件的实际能力显示「音乐源」「插件工具」页签，没有对应能力不显示；保留管理员工具权限边界。
- MyGo / Songloft 删除插件改用可键盘操作、支持深色与减少动态效果的应用确认框。
- 修复插件设置导致底部播放器下方留白，以及黑胶收藏首页高度计算产生的多余滚动条；不隐藏正常内容滚动。
- 仅更新服务端与 Docker，不重发桌面安装包。模拟登录测试不等于真实个人账号授权。

## v0.18.13: Plugin experience and layout fixes

Released: 2026-11-07

- Open the MyGo marketplace first, install directly after source/permission review, identify installed packages, and keep manual installation collapsed. Installation remains disabled by default.
- Fix key-first AES compatibility for NetEase sign-in; render QR codes locally and support cancellation. Test the original `sogud/mygo-music-netease@v0.1.3` package with a simulated login and isolated accounts.
- Show Music sources and Plugin tools only for enabled, usable capabilities; preserve administrator-only frontend tools.
- Replace MyGo/Songloft browser deletion prompts with accessible, theme-aware application dialogs and reduced-motion support.
- Fix the blank band below the player in plugin settings and the unnecessary vinyl collection home scrollbar without clipping real content.
- Server and Docker release only. Simulated sign-in does not imply real personal account authorization.

## 0.18.12：双生态插件平台

发布日期 / Released: 2026-11-07

- 新增「启用Songloft插件」「启用mygo插件」两个独立开关，停用后可恢复，保留已安装插件及配置；Songloft 继续兼容现有 QuickJS 与 `.jsc` 包。
- 使用 MoeJS 运行原生 MyGo 流媒体音乐源，支持 GitHub topic 市场、仓库与 ZIP 安装，先预览来源及网络权限，再确认安装与手动启用。
- 从音乐库浏览 MyGo 音乐源，使用插件提供的搜索、播放、歌词、收藏和歌单操作；用户账号、设置、存储与队列按用户和来源隔离，远程曲目不写入共享歌曲库。
- 加强网络、重定向凭据与媒体取消保护；更新 Songloft 能力边界与第三方许可说明。需要原生进程、原生窗口登录、远端播放或私网访问的 MyGo 插件暂不支持。
- 本次更新服务端及 Docker 镜像，不重新发布独立桌面客户端。

## v0.18.12: Dual plugin ecosystems

Released: 2026-11-07

- Add independent, reversible Songloft and MyGo switches while retaining installed packages and settings; keep Songloft's QuickJS and `.jsc` compatibility.
- Run native MyGo streaming sources with MoeJS; discover GitHub topic plugins or install repositories and ZIPs after reviewing their source and network permissions. New installations remain disabled until enabled.
- Browse source-provided search, playback, lyrics, favorites and playlist actions from the library. Isolate accounts, settings, storage and queues per user and origin without inserting private tracks into the shared song library.
- Harden networking, redirect credentials and media cancellation; document Songloft capability limits and bundled licenses. MyGo plugins requiring native processes, native browser sign-in, remote playback or private networks remain unsupported.
- Update server binaries and Docker images only; no standalone desktop client republish.

---

## 0.18.11：修复深色设置菜单文字

发布日期 / Released: 2026-11-07

- 修复部分深色主题中，设置分类选中后文字变黑、难以辨认的问题。

## v0.18.11: Dark settings menu text fix

Released: 2026-11-07

- Fix unreadable black text on selected settings categories in some dark themes.

---

## 0.18.10：重新整理设置界面

发布日期 / Released: 2026-11-07

- 将播放与外观拆分为外观与显示、播放与声音、歌词设置和离线缓存，个人偏好、服务连接与管理选项分组展示，已有设置保持不变。
- 桌面采用分类侧栏，平板自动换行，手机使用紧凑的分类选择器；调整长文案、表单和开关对齐，优化主题选中与按压反馈，并支持减弱动态。
- 设置搜索支持跨分类定位，自动展开折叠选项并聚焦控件，同时保留普通用户的权限边界。

## v0.18.10: Reorganized settings

Released: 2026-11-07

- Separate appearance, playback and sound, lyrics, and offline storage, with clear personal, connection, and administration groups; preserve existing preferences.
- Use a desktop category rail, wrapping tablet navigation, and a compact phone picker; improve long labels, form and switch alignment, selection and press feedback, with reduced-motion support.
- Search across categories, reveal collapsed options, and focus their controls while preserving ordinary-user access boundaries.

---

## 0.18.9：磁带按钮修复与主题名称整理

发布日期 / Released: 2026-11-06

- 修复桌面磁带页收藏、音效和定时关闭按钮不响应，补齐按钮状态反馈；收藏变化同步到最近播放、最近添加和每日推荐。
- 中文界面的彩色黑胶、棱镜光谱和三款磁带统一使用纯中文名称，英文界面和已保存的主题选择保持不变。

## v0.18.9: Cassette controls and localized theme names

Released: 2026-11-06

- Fix unresponsive Favorite, Sound effects and Sleep timer buttons in desktop cassette players, restore button-state feedback, and synchronize favorites across recent and recommended songs.
- Use Chinese-only names for the marbled vinyl, prism and three cassette themes in Chinese; preserve English labels and saved theme selections.

---

## 0.18.8：重做立体磁带播放器

发布日期 / Released: 2026-11-05

- 对照 Rewind Echo 官方截图和预览视频重做三款磁带：补上真实壳体厚度、倒角、齿轮卷轴和换带动画，配上黑色卡座与机械按键。
- 桌面与手机均可浏览立体磁带架，切换倾斜与展开视图，选择专辑播放；磁带架独立分页，不受音乐库当前筛选影响。
- 长按磁带或点击曲目按钮查看专辑歌曲，选曲即播，并提供完整封面页、读取失败重试和键盘操作。

## v0.18.8: Rebuilt dimensional cassette player

Released: 2026-11-05

- Rebuild all three cassettes against Rewind Echo's official screenshots and previews, with modeled shell depth, bevels, toothed hubs and loading motion inside a black deck with mechanical keys.
- Browse an inclined or expanded cassette rack on desktop and mobile and play an album; the rack loads its own pages independently of library filters.
- Hold a cassette or use its tracks button to inspect and play album songs, with a full artwork page, retry controls and keyboard access.

---

## 0.18.7：桌面与手机磁带主题

发布日期 / Released: 2026-11-04

- 桌面首页与手机播放页新增「纸标磁带」「朱红磁带」「冰蓝磁带」三套主题，两端可独立选择并保存。
- 点击磁带可翻面查看专辑封面，左右拖动或划动切歌、长按打开播放队列，同时保留按钮与键盘操作。
- 播放时卷轴转动，暂停、切到后台或移出视野后停止；减弱动态模式保留慢速卷轴，关闭倾斜与翻面过渡。

## v0.18.7: Cassette themes for desktop and mobile

Released: 2026-11-04

- Add Paper, Red and Ice cassette themes to desktop and mobile players, with independently saved preferences.
- Click to flip, swipe or drag to change tracks, or hold for the queue; buttons and keyboard remain available.
- Reels stop when paused, hidden or off-screen; reduced motion keeps slow playback reels without tilt or flip transitions.

---

## 0.18.6：交换侧栏与关于页 Logo 大小

发布日期 / Released: 2026-10-29

- 交换桌面侧栏与关于页的 Logo 大小：侧栏缩小、关于页放大；紧凑侧栏仍等比例适配，手机端尺寸和「播放」分组文字保持不变。

## v0.18.6: Swap sidebar and About logo sizes

Released: 2026-10-29

- Swap the desktop sidebar and About logo sizes for a smaller sidebar logo and a larger About logo, while keeping compact navigation proportional, mobile sizes unchanged and the Playback heading intact.

---

## 0.18.5：侧栏 Logo 自适应放大

发布日期 / Released: 2026-10-29

- 放大侧栏顶部 Logo，按导航栏可用宽度等比例缩放，至少占侧栏宽度的一半；保留「播放」分组文字及其他页面的 Logo 尺寸。

## v0.18.5: Responsive sidebar logo

Released: 2026-10-29

- Enlarge the sidebar logo and scale it proportionally with the available navigation width to occupy at least half the sidebar width, while retaining the Playback heading and logo sizes on other pages.

---

## 0.18.4：恢复 Logo 可见大小

发布日期 / Released: 2026-10-29

- 裁掉新 Logo 周围多余的近透明留白，让侧栏、关于、登录和分享页中的图案恢复之前的可见大小，保持原有布局尺寸；同步应用图标并刷新页面缓存，不清除离线音乐。

## v0.18.4: Restore the logo's visible size

Released: 2026-10-29

- Trim excess nearly transparent padding from the new logo to restore its previous visible size in the sidebar, About, sign-in and share pages without changing layout dimensions; update app icons and refresh the shell cache without clearing offline music.

---

## 0.18.3：批量公开分享与新版 Logo

发布日期 / Released: 2026-10-29

- 曲库多选歌曲后可一次创建免登录收听的分享链接，最多 500 首，保留列表顺序；沿用分享有效期、取消分享与管理员分享开关，兼容已有歌曲、专辑和歌单链接。
- 普通用户不再看到媒体库设置、目录管理、扫描和上传入口；服务端同时限制目录读取、检查与修改。个人离线缓存设置移至「播放与外观」，日常播放和文件夹浏览保持可用。
- 公开分享只返回播放所需的展示信息，不再暴露曲目文件路径或音源私有数据；普通用户设置与匿名健康检查不返回曲库配置，Subsonic 扫描入口也限制为管理员。
- 采用 issue #9 提供的新 Logo，同步网页、PWA、favicon 与桌面图标资源；更新页面缓存，不清除已下载的离线音乐。
- README 补充 Damir 的 Soft Static 与 One light, every color 视频来源及独立实现说明。

## v0.18.3: Selected-song sharing and a new logo

Released: 2026-10-29

- Share a selection of up to 500 library songs in one anonymous playback link, preserving list order. Reuse expiry, revocation and the admin sharing switch while keeping existing song, album and playlist links compatible.
- Hide media-library settings, directory management, scanning and uploads from non-admin users, with matching server-side authorization. Move personal offline settings to Playback & appearance; retain playback and folder browsing.
- Return only safe playback/display metadata in public shares instead of private file paths and source data. Omit library configuration from member settings and anonymous health checks, and restrict Subsonic scans to administrators.
- Adopt the exact logo supplied in issue #9 across web, PWA, favicons and desktop icon assets. Refresh the shell cache without clearing downloaded music.
- Document Damir's Soft Static and One light, every color video references and the independent theme implementation in both READMEs.

---

## 0.18.2：唱针连接与外圈进度动效

发布日期 / Released: 2026-10-29

- 修复彩色黑胶主题的金属提手、唱臂与唱头之间的断开，缩放和切换播放状态时保持连接。
- 为粉色外圈添加随真实播放进度移动的光点，暂停时停住、跳转时同步，并适配紧凑窗口和减少动态效果设置。

## v0.18.2: Connected tonearm and outer progress cursor

Released: 2026-10-29

- Fix disconnected metal fingerlift, tube and headshell parts in Soft Static, keeping them attached across sizes and playback states.
- Add a pink outer-arc cursor that follows actual playback progress, stays in place when paused and follows seeking, with compact-window and reduced-motion support.

---

## 0.18.1：彩色黑胶与棱镜光谱

发布日期 / Released: 2026-10-29

- 桌面新增「彩色黑胶 · Soft Static」主题，保留大幅裁切的彩色唱片与金属唱臂，播放时转动、暂停时停在当前位置；中央显示当前歌词，没有歌词时显示曲目信息。
- 桌面新增「棱镜光谱 · Prism」主题，呈现白光入射、透光面板、彩色分光与倒影，支持分光开关和光谱颜色选择；光效为视觉演示，不是音频频谱分析。
- 两款主题都可在「设置 → 播放与外观 → 首页播放样式」选择，按用户保存，支持键盘操作和减少动态效果；移动端主题、在线电台与网络曲目的播放入口保持不变。

## v0.18.1: Soft Static and Prism player themes

Released: 2026-10-29

- Add the Soft Static desktop theme with a large cropped marbled record and metal tonearm. The record rotates during playback and holds its position when paused; the center shows current lyrics or track information when lyrics are unavailable.
- Add the Prism desktop theme with incoming white light, a translucent panel, a reflected spectrum, a split-light toggle and a spectrum color selector. The light is an optical visualization, not audio frequency analysis.
- Select either theme in Settings → Playback & appearance → Home player style, with per-user persistence, keyboard controls and reduced-motion support. Mobile themes and playback entry points for radio and network tracks remain unchanged.

---

## 0.18.0：Toaster Studio 与移动封面流修复

发布日期 / Released: 2026-10-27

- 新增默认关闭、按用户保存的 Toaster Studio，可在「设置 → 播放与外观」开启，并从桌面侧栏或手机「我的」进入。
- 使用当前浏览器播放的音乐进行节拍、调性和音符的近似分析，显示实时 Strudel 代码及频谱、光球、多米诺动效；支持复制、下载 Strudel、在外部编辑器打开，以及分析至少四小节后下载 MIDI。
- 复用现有播放器音频链路，暂停或静音时停止积累，切歌或拖动进度后重新分析，退出时释放分析资源。按需加载功能，无需新增服务。
- 修复移动端歌手专辑封面流中控制栏闪烁、被封面遮挡，以及长标题挤压播放按钮的问题；减少不可见封面的合成图层。

## v0.18.0: Toaster Studio and mobile Cover Flow fixes

Released: 2026-10-27

- Add an optional, per-user Toaster Studio, disabled by default. Enable it in Settings → Playback & appearance, then enter from desktop navigation or mobile My.
- Approximately reconstruct locally playing music as measured tempo/key, live Strudel code, and spectrum, orb or domino visuals. Copy or download Strudel, open it in the external editor, and export MIDI after at least four analysed bars.
- Reuse the existing playback audio graph, freeze accumulation during pauses or silence, reset on track changes or seeking, and release analysis resources on exit. Load the workspace on demand without an additional service.
- Fix flickering or obscured mobile artist-album Cover Flow controls and play buttons squeezed by long titles; reduce compositing layers for hidden artwork.

---

## 0.17.0 / Desktop 0.2.0：移动交互与自动连接

发布日期 / Released: 2026-10-22

- 桌面客户端自动探测 Connect、gRPC-Web 和 gRPC，支持普通 HTTP/1.1 反代与 Cloudflare Tunnel 公开域名；探测不携带凭据，登录只发送一次，设置显示实际协议。
- 三种桌面协议复用 Protobuf、鉴权、媒体分块与 Range；原有桌面接口开关同时控制全部协议。拒绝访问、证书错误、关闭接口、版本不匹配和登录失败不会触发凭据重试或明文降级。
- MyGo 与 mygo-runtime 升级至 0.6.2；连接页补充自动协商说明、显示密码、忙碌状态与输入保护，优化连接状态卡、字体、列表表头、面板关闭及焦点恢复。
- 移动播放器支持焦点隔离及顶层弹层关闭；键盘仅在输入框被遮挡时即时定位。滑动加入方向反转、停顿和多指取消保护，取消干扰阅读与原生滚动的整页拖拽动效。
- 修复 Docker 自选宿主端口时同时改动容器监听端口的问题，新增绑定地址配置和中英文端口、Tunnel、Caddy、Nginx、Access 排错说明。

## v0.17.0 / Desktop v0.2.0: Mobile usability and automatic transport

Released: 2026-10-22

- Automatically negotiate Connect, gRPC-Web, or native gRPC, including HTTP/1.1 proxies and Cloudflare Tunnel public hostnames. Probes carry no credentials; login is sent once and settings show the selected protocol.
- Reuse Protobuf, authentication, chunked media and byte ranges across all protocols. The desktop API switch disables every desktop transport, without affecting web APIs. Security, authentication and version failures do not trigger credential retries or an HTTP downgrade.
- Upgrade MyGo and mygo-runtime to 0.6.2. Refine connection guidance, password visibility, busy states, connection cards, typography, list headers, panel dismissal and focus restoration.
- Improve mobile focus isolation, nested dialog dismissal and keyboard visibility. Reject reversed, resting and multi-touch swipes; remove whole-page gesture motion that interfered with native scrolling.
- Separate Docker host publishing from the fixed container port. Document bind addresses, Tunnel origins, Caddy/Nginx, Access limitations and troubleshooting in Chinese and English.

---

## Desktop 0.1.3：修复 Buf 构建限流

发布日期 / Released: 2026-10-15

- 桌面构建工作流使用 GitHub token 下载 Buf，避免匿名 API 限流阻断安装包发布。

## Desktop v0.1.3: Buf CI rate limit fix

Released: 2026-10-15

- Authenticate Buf setup in CI so anonymous GitHub API rate limits cannot block package builds.

---

## Desktop 0.1.2：安装包构建修正

发布日期 / Released: 2026-10-15

- 桌面安装包工作流补齐复用网页播放器主题时所需的前端依赖，重新构建各平台安装包。

## Desktop v0.1.2: Package build fix

Released: 2026-10-15

- Install shared web player dependencies in the desktop packaging workflow before building platform packages.

---

## 0.16.1：桌面连接管理与反代说明

发布日期 / Released: 2026-10-15

- 服务与连接设置新增桌面 gRPC 启停开关，默认开启，关闭后拒绝新的桌面 gRPC 请求；网页接口继续可用。
- 桌面设置新增连接状态和手动重连入口，Cloudflared 帮助说明公开主机名不支持 gRPC 及私有网络 + WARP 的连接方式。
- 修复 Docker 构建时缺少本地 Protobuf 模块的问题。

## v0.16.1: Desktop connection controls and proxy guidance

Released: 2026-10-15

- Add an enabled-by-default desktop gRPC switch and a connection status and reconnect action in desktop settings.
- Explain Cloudflare Tunnel's public hostname gRPC limitation and its private network + WARP route in the settings help.
- Fix the Docker build's local Protobuf module copy.

---

## 0.16.0：桌面客户端协议与连接入口

发布日期 / Released: 2026-10-15

- 新增由 Buf 管理的 Protobuf/gRPC 桌面协议，覆盖登录、曲库、歌手、专辑、收藏、歌词、进度和支持拖动定位的音频流。
- 独立的 MyGo 桌面客户端提供首次连接、用户数据目录中的配置与会话文件、托盘、关闭行为设置和 `lark://` 音乐链接；中文显示“百灵音乐”，英文显示“Lark Music”。网页分享弹窗新增桌面端打开入口。
- 支持 MyGo 原生播放可按需读取的 MP3、WAV、Ogg；FLAC 和其他不兼容格式保留网页音频播放路径。接入已有黑胶、磁带主题及适度播放动画。
- 桌面构建工作流生成 macOS、Windows、Linux 和 Debian 安装产物。

## v0.16.0: Desktop protocol and client entry

Released: 2026-10-15

- Add a Buf-managed Protobuf/gRPC desktop protocol for login, library browsing, favorites, lyrics, progress, and seekable media streaming.
- Add a separate MyGo desktop client with first-run connection, per-user config and session files, tray controls, close behavior, localized Lark Music / 百灵音乐 naming, and `lark://` music links. Web sharing can open songs and albums in the app.
- Play seekable MP3, WAV and Ogg with MyGo native audio, keeping WebView playback for FLAC and other unsupported formats. Reuse the vinyl and cassette themes with restrained motion.
- Add desktop builds for macOS, Windows, Linux, and Debian packages.

---

## 0.15.3：列表对齐与字体缩放修正

发布日期 / Released: 2026-10-13

- 歌曲列表恢复从内容区左侧开始，保留紧凑列宽以及空间充足时直接显示全部操作的规则。
- 修正界面文字与按钮分别缩放时部分按钮文字未跟随文字设置的问题，并让“更多”菜单文字同步缩放。

## v0.15.3: Song alignment and text scaling

Released: 2026-10-13

- Align song lists with the left edge of the content while retaining compact columns and responsive action buttons.
- Make button labels and More menu text follow the text size setting when button size is adjusted separately.

---

## 0.15.2：歌曲列表自适应布局

发布日期 / Released: 2026-10-13

- 桌面歌曲列表收紧各列间距；空间充足时直接显示全部操作，空间不足时收起到“更多”，并随按钮大小设置调整操作列。

## v0.15.2: Responsive song lists

Released: 2026-10-13

- Tighten desktop song list spacing. Show all actions when they fit, otherwise use More, and size the actions column with the button size setting.

---

## 0.15.1：最近播放唱片、界面大小与 WAV 封面

发布日期 / Released: 2026-10-13

- 重新打开网页后，唱片室会显示最近播放的专辑，包括已播完的曲目和书架尚未加载的专辑；手动挑选唱片后，后台更新不会打断浏览。
- 将歌曲列表的播放按钮移到最右侧操作列，曲库、专辑、歌单、文件夹和网络搜索采用一致的位置；手机端保留封面，并修正桌面 Smartisan 搭配深色手机主题时的列表文字对比度。
- 设置的播放与外观中新增“界面显示大小”，支持文字大小、按钮大小分别调整，打开等比例调整后会同步两项，并可一键恢复默认；该偏好仅保存在当前设备。
- WAV 整轨和 CUE 虚拟轨的封面读取会先尝试内嵌图，再使用 taglib 读取，最后回退到同目录的 `cover`、`folder`、`front` 或 `album` 图片。

## v0.15.1: Recent records, interface size and WAV covers

Released: 2026-10-13

- Reopening Vinyl room now shows the most recently played album, including completed tracks and albums outside the loaded shelf, without interrupting manual browsing.
- Move play buttons to the final actions column in library, album, playlist, folder and network search song lists, while keeping mobile cover art visible and fixing list contrast when desktop Smartisan is paired with a dark mobile theme.
- Add Interface size controls under Playback & Appearance, with separate text and button sizes, optional linked scaling, restore defaults, and device-local persistence.
- WAV whole-file and CUE virtual-track covers now try embedded artwork, then taglib image reading, then same-folder `cover`, `folder`, `front` or `album` images.

---

## 0.15.0：私人唱片收藏与播放细节

发布日期 / Released: 2026-10-02

- 黑胶唱片室新增收藏专辑、收藏歌手两个图标筛选，可独立选择或合并；按整个曲库分页筛选，专辑去重，总数准确。
- 筛选保留唱机上的当前歌曲，支持快速切换、加载失败重试和空收藏返回全部唱片，并补充唱片位置提示与完整标题。
- 封面滑动与 iPod 的进度条方向键步进调整为 1 秒，提升键盘调进度的效率。
- 打磨封面滑动、iPod、黑胶、磁带和随身听主题的进度条焦点、操作命中范围及按压反馈，保留各主题材质和键盘即时响应。
- 改善唱片室空状态、按钮尺寸与曲目播放/暂停标签，并补充收藏隔离、分页、旧请求取消和播放连续性的测试。

## v0.15.0: Personal record collections and player details

Released: 2026-10-02

- Add favorite album and favorite artist icon filters to Vinyl room, with independent or combined selection, full-library pagination, deduplicated albums and accurate counts.
- Keep the playing record on the turntable while filtering; handle rapid changes, retries and empty collections, with shelf position indicators and full album titles.
- Use one-second keyboard seek steps in Album slide and iPod for useful position adjustments.
- Refine seek focus, hit areas and press feedback in Album slide, iPod, Vinyl, Cassette and Walkman while preserving their materials and immediate keyboard responses.
- Improve Vinyl room empty states, button sizes and track play/pause labels, backed by user isolation, pagination, stale-request and playback continuity tests.

---

## 0.14.4：Windows 播放动效修复

发布日期 / Released: 2026-09-29

- 修复 Windows 关闭系统动画效果后黑胶唱片室停转的问题；播放时唱片缓慢旋转，暂停后停止，同时恢复奔跑的小猫与复古唱机的唱片动效。

## v0.14.4: Windows playback motion

Released: 2026-09-29

- Restore slow record rotation in Vinyl room, Running kitten, and Gramophone when Windows animation effects are off; the records stop when playback pauses.

---

## 0.14.3：曲库排序菜单

发布日期 / Released: 2026-09-17

- 修复曲库排序菜单向左越界被裁切的问题，菜单现从按钮左侧对齐展开，排序选项可完整查看和点击。

## v0.14.3: Library sort menu

Released: 2026-09-17

- Fix the library sort menu being clipped beside the sidebar by aligning it with the button's left edge, keeping every option visible and clickable.

---

## 0.14.2：黑胶唱片室布局平衡

发布日期 / Released: 2026-09-12

- 统一黑胶唱片室标题、唱机、封套和唱片架的内容宽度与对齐，收紧左右场景间距。
- 唱片架按可见专辑整组居中，修正首尾位置偏向一侧的问题，并随窗口宽度调整展示数量。

## v0.14.2: Balanced vinyl room layout

Released: 2026-09-12

- Align the vinyl room heading, deck, sleeve and album shelf to a shared content width with tighter spacing between the two columns.
- Center the visible album group at either end of the shelf and adapt the number of displayed records to the available width.

---

## 0.14.1：桌面背景与实时频谱

发布日期 / Released: 2026-09-12

- 柔化桌面播放器背景，消除局部光斑和着色层露出的矩形色块，保留唱机、封套等部件的材质。
- 更新均衡器推子、零位刻度和深浅色外观，修正增益曲线被放大的问题，并改善短窗口操作。
- 底部 LIVE 区域改为真实音乐频谱，加入平滑衰减和峰值提示，支持音频重载、播放恢复及音效切换。

## v0.14.1: Desktop backgrounds and live spectrum

Released: 2026-09-12

- Soften desktop player backgrounds and remove rectangular glow and shader edges while preserving deck and sleeve materials.
- Refine equalizer faders, zero references and light/dark surfaces, correct exaggerated gain curves and improve short-window controls.
- Replace the generated LIVE waveform with a real music spectrum, smooth decay and peak indicators, including audio reload, playback recovery and EQ switching.

---

## 0.14.0：播放器主题与音乐动效

发布日期 / Released: 2026-09-10

- 重绘柔光唱片、复古唱机、舞台玻璃和蓝色光环，加入白色唱盘、木质音箱、琉璃唱片与环形光谱。
- 新增苔绿声波、深海回响、鎏金磁带和晴橘磁带，主题选择器支持画面预览，选择会随账号保存。
- 重绘桌面小猫的虎斑造型、跑步与蜷卧姿态，细化复古唱机的金属唱臂，并完善小屏、横屏、暂停和减弱动态效果。
- 暗场电台改为跟随当前歌曲的真实频谱与音量变化，修正音频重载后失去响应、强弱变化不明显和动效生硬的问题。

## v0.14.0: Player themes and music response

Released: 2026-09-10

- Redraw Soft vinyl, Gramophone, Stage glass and Blue halo with a white turntable, walnut speakers, a glass record and a circular spectrum.
- Add Moss waves, Deep sea, Amber tape and Clear tape, with visual theme previews and preferences saved to your account.
- Redraw the desktop tabby with running and sleeping poses, refine the metal tonearm, and improve small-screen, landscape, pause and reduced-motion behavior.
- Drive Mineradio from the current song’s spectrum and loudness, fixing lost response after audio reloads, flattened dynamics and abrupt motion.

---

## 0.13.0：黑胶唱片室同步与自适应布局

发布日期 / Released: 2026-09-08

- 从曲库、队列或底部播放栏切歌时，黑胶唱片室同步显示正在播放的专辑、封面与曲目，尚未加载到唱片架的专辑也能正确显示。
- 修正唱盘轴心偏移和外圈黑胶不旋转的问题，黑胶纹理与专辑封面一起转动，主轴和唱臂保持固定。
- 唱机、封套和唱片架根据窗口宽高自适应缩放，放大底部专辑封面，并增强选中前移与相邻唱片侧转的动效。

## v0.13.0: Vinyl room playback sync and adaptive layout

Released: 2026-09-08

- Keep the album, cover and active track in sync when playback changes from the library, queue or bottom player, including albums outside the loaded shelf pages.
- Align the record with the spindle and rotate the vinyl texture together with the album artwork while the spindle and tonearm remain stationary.
- Fit the deck, sleeve and album shelf to both window dimensions, with larger shelf covers and clearer forward and sideways album transitions.

---

## 0.12.3：黑胶唱片室

发布日期 / Released: 2026-09-08

- 新增桌面「黑胶唱片室」主题，可从立体唱片架挑选专辑、翻看曲目，并点击或拖动唱片上机播放。
- 采用 Vinyls 原站的唱机与唱针材质，加入唱片入场、落针、抬针和旋转动效，支持拖盘调进度、切歌、音量和播放模式控制。
- 主题配色跟随全局深浅主题，支持键盘浏览与减弱动态效果，并修正取消拖盘或拖动中切歌后的交互。

## v0.12.3: Vinyl room

Released: 2026-09-08

- Add a desktop Vinyl room theme with a perspective album shelf, flippable track listings, and click or drag to place a record on the turntable.
- Use the original Vinyls deck and tonearm materials with record-loading, tonearm and spin animations, plus scratch seeking, track navigation, volume and playback-mode controls.
- Follow global light and dark palettes, support keyboard browsing and reduced motion, and handle cancelled scratches and track changes during dragging.

---

## 0.12.2：悬停可读性与桌面布局调整

发布日期 / Released: 2026-09-07

- 修正暗色主题下曲库标签悬停时文字难以辨认的问题，调整工具栏按钮的悬停反馈。
- 缩小曲库操作按钮及专辑、歌手筛选控件的间距与尺寸。
- 调整首页曲库概览与最近动态的宽度比例，减少最近动态的横向留白。

## v0.12.2: Hover readability and desktop layout adjustments

Released: 2026-09-07

- Fix unreadable library tab labels on hover in dark themes and refine toolbar hover feedback.
- Tighten library action buttons and album and artist filter controls.
- Rebalance the home library summary and recent activity columns to reduce excess horizontal space.

---

## 0.12.1：桌面工作区与全页交互精修

发布日期 / Released: 2026-09-06

- **重整桌面曲库与浏览界面。** 侧栏、搜索栏、专辑卡片和底部播放栏采用更稳定的工作区层级；歌曲表头、歌名、歌手、专辑、音质、时长和操作按钮现在按列居中，在 1280、1920 和 2560px 下保持一致。
- **补齐桌面操作体验。** 支持 Ctrl/Cmd+K 聚焦搜索、空格切换播放；队列、投放、均衡器、MCP 帮助和分享弹窗支持焦点管理与 Escape；剪贴板不可用时会保留可手动复制的链接。
- **修正播放器与窄屏细节。** 11 种桌面播放器都可从首页直接播放，短屏下的磁带、黑胶、Walkman、音频示波器和奇点播放器不再被底栏遮挡，唱片封套、锤子唱机、复古唱机和小猫主题的版面也保持居中。
- **改善共享组件的可访问性。** 歌词行支持键盘跳播，目录浏览拆分为打开与播放两个独立按钮，歌手展廊的播放按钮不会再被容器快捷键拦截，公开分享和浅色主题中的对比度得到修正。

## v0.12.1: Desktop workspace and full-page interaction refinement

Released: 2026-09-06

- **Reworked desktop library and browsing surfaces.** The sidebar, search bar, artwork cards, and playback dock now form a steadier workspace hierarchy, while song headers, titles, artists, albums, quality, duration, and actions stay column-centered at 1280, 1920, and 2560px.
- **Completed desktop interaction details.** Ctrl/Cmd+K focuses search and Space toggles playback; queue, cast, equalizer, MCP help, and sharing dialogs manage focus and Escape; clipboard failures keep a selectable link for manual copying.
- **Fixed player and compact-screen details.** All eleven desktop players can start from home, and cassette, vinyl, Walkman, audio-scope, and singularity controls stay clear of the playback dock on short screens. Album-slide, Smartisan, gramophone, and running-kitten layouts also remain centered.
- **Improved shared accessibility.** Lyric lines are keyboard-seekable, folder browsing separates open and play actions, Cover Flow play buttons keep their own keyboard action, and contrast is corrected for public sharing and light themes.

---

## 0.12.0：移动端收听体验改版

发布日期 / Released: 2026-09-05

- **重做八套主题的移动首页。** 专辑封面架、曲库快捷入口与最近播放让音乐更容易找到，最近播放和最近添加可以就地切换，各主题保留自己的配色与材质。
- **简化手机上的找歌与歌曲操作。** 底部新增常驻搜索入口，歌曲列表支持点击封面或标题播放，批量选择收进“多选”，更多操作改为可滚动的底部菜单，并可直接查看专辑和歌手。
- **统一八套播放器的操作。** 收藏、播放模式、队列和歌词拥有一致的位置，支持上滑展开、下滑收起与左右切歌，拖动进度时先预览、松手再跳播，多指操作和自动切歌会正确取消旧手势。
- **改善小屏阅读与触控。** 调整短屏和横屏布局，修正队列、设置与设备投放中的文字对比度，并补齐菜单焦点、键盘退出和减弱动态效果支持。

## v0.12.0: Mobile listening redesigned

Released: 2026-09-05

- **Redesigned the mobile home across all eight themes.** Album shelves, library shortcuts, and switchable recently played and recently added lists make music easier to find while preserving each theme's colors and materials.
- **Made browsing and song actions easier on phones.** Search has a permanent bottom tab, artwork and titles start playback, selection is available on demand, and a scrollable action sheet includes direct album and artist links.
- **Unified controls across all eight players.** Favorites, playback modes, queue, and lyrics share consistent positions, with swipe gestures to expand, dismiss, and change tracks, seek previews that commit on release, and cancellation when another finger or track interrupts a gesture.
- **Improved compact layouts and readability.** Short screens and landscape keep playback controls accessible, queue and settings text and device labels have better contrast, and action sheets support focus management, keyboard dismissal, and reduced motion.

---

## 0.11.8：歌曲表头与主题预览修正

发布日期 / Released: 2026-09-03

- **修正所有歌曲列表的表头映射。** 歌手继续显示在歌曲标题下方，后续表头改为专辑与音质，与每行实际内容保持一致。
- **补齐首页播放器的主题预览。** 11 个桌面播放器选项现在都使用对应的唱片、磁带、金属、纸张、暗场或太空材质，并在超宽屏与紧凑桌面上保持均衡分组。

## v0.11.8: Song headers and theme previews corrected

Released: 2026-09-03

- **Corrected headers across every song list.** Artist names remain beneath song titles, while the following headers now read Album and Quality to match the actual row content.
- **Completed the home-player theme previews.** All 11 desktop player choices now use matching vinyl, cassette, metal, paper, dark-stage, or space materials with balanced grouping on ultrawide and compact desktop layouts.

---

## 0.11.7：三款桌面唱机主题精修

发布日期 / Released: 2026-08-31

- **重做复古唱机的材质与配色。** 胡桃木机身、做旧缎面黄铜、唱臂、唱盘和控制台使用更克制的明暗层次，较长的歌曲标题也可使用两行排布。
- **让锤子唱机与小猫主题更有完整器材感。** 锤子唱机改为紧凑的深色金属舞台，小猫则拥有更自然的轮廓、四肢与尾巴步态，并会在暂停时入睡、在鼠标靠近时醒来。
- **完善主题选择与短屏体验。** 三款主题提供独立材质预览，在 1280 × 633 短屏下避开底部播放栏，同时补齐选中状态语义和减弱动态效果支持。

## v0.11.7: Three desktop turntable themes refined

Released: 2026-08-31

- **Reworked the gramophone materials and palette.** Walnut, aged satin brass, tonearm, platter, and console details now use more restrained depth, while longer song titles can wrap across two lines.
- **Gave the Smartisan and running-kitten themes a complete hardware presence.** The Smartisan player now uses a compact dark-metal stage, while the kitten has a more natural silhouette, articulated gait and tail, a sleeping pause state, and a pointer-aware wake response.
- **Improved theme selection and short-screen behavior.** Each theme has its own material preview, all three stay clear of the bottom player at 1280 × 633, and selection semantics and reduced-motion behavior are now complete.

---

## 0.11.6：主题与播放器体验精修

发布日期 / Released: 2026-08-29

- **统一主题的阅读层级。** 21 套全局主题现在使用更稳定的文字、强调按钮与材质对比，系统字体也会优先匹配 macOS、Windows 和移动平台。
- **完善桌面与移动布局。** 中等宽度和短屏桌面不再拆散首页标题或遮挡空状态操作，八种移动播放器在小屏与横屏下都保留完整控件和足够的触控区域。
- **增强沉浸式播放器兼容性。** Neural Cathedral 和奇点吸积盘在设备无法创建 3D 画面时会显示静态主题场与完整播放控件，不再退出整个界面。
- **补齐交互与无障碍细节。** 登录页新增密码显示与提交反馈，设置导航和搜索支持完整键盘操作，主题播放器控制也会跟随界面语言并尊重减弱动态效果偏好。

## v0.11.6: Theme and player experience refinement

Released: 2026-08-29

- **Unified readability across themes.** All 21 global themes now use more consistent text, accent-control, and material contrast, with platform-native fonts preferred on macOS, Windows, and mobile.
- **Improved desktop and mobile layouts.** Medium-width and short desktop screens keep titles and empty-state actions visible, while all eight mobile players retain complete controls and comfortable touch targets on small and landscape screens.
- **Hardened immersive-player compatibility.** Neural Cathedral and Singularity Disk now preserve their full controls and show a static themed field when a device cannot create the 3D scene instead of taking down the interface.
- **Completed interaction and accessibility details.** Authentication adds password visibility and pending feedback, settings navigation and search support full keyboard use, and themed player controls follow the selected language and reduced-motion preference.

---

## 0.11.5：目录校正结果即时同步

发布日期 / Released: 2026-08-27

- **修复校正成功后仍显示旧信息的问题。** 写入完成后会刷新歌曲、专辑、歌手、目录和首页数据，无需重新加载页面即可看到新信息。
- **简化目录校正流程。** 歌手目录默认选择歌手字段，专辑目录默认选择专辑字段；曲库根目录不再允许直接批量校正，完成后改为独立结果页，并明确显示预览、写入和刷新进度。

## v0.11.5: Immediate metadata-correction sync

Released: 2026-08-27

- **Fixed stale metadata after a successful correction.** Songs, albums, artists, folders, and home data now refresh after writeback, so updated information appears without reloading the page.
- **Streamlined the folder-correction flow.** Artist and album folders choose a matching default field, root-level bulk correction is disabled, and a dedicated completion screen with clearer progress labels replaces the previous return to the edit form.

---

## 0.11.4：按目录批量校正歌曲信息

发布日期 / Released: 2026-08-27

- **新增按目录校正。** 管理员可在真实目录浏览中递归选择歌曲，批量修改歌名、歌手、专辑、专辑艺人、流派、年份、语言、风格或音轨号，目标值默认使用当前目录名并允许编辑。
- **文件与曲库可独立更新。** “写入音频文件”和“更新曲库数据库”可分别勾选，执行前会预览影响歌曲与文件，完成后分别显示写入、更新与失败数量。
- **增强 FLAC Tag 写入可靠性。** 文件 Tag 写入后立即回读验证，验证失败时不会把对应数据库记录标记为已同步；专辑页原有批量写入也使用同一校验。
- **完善移动端安全操作。** 校正弹窗在 375px 与横屏下保持可操作，避免底部播放器遮挡确认按钮，并显示失败文件和原因。

## v0.11.4: Folder-based bulk metadata correction

Released: 2026-08-27

- **Added correction from real folders.** Administrators can recursively bulk-edit title, artist, album, album artist, genre, year, language, style, or track number, with the current folder name used as an editable default.
- **Separated file and library destinations.** Audio-file tags and the library database can be selected independently, with an impact preview before execution and separate result counts afterward.
- **Hardened FLAC tag writes.** Written tags are read back immediately; failed verification no longer allows the corresponding database row to appear synchronized. Existing album bulk writeback uses the same check.
- **Kept the safety flow usable on mobile.** The dialog remains operable at 375px and in landscape, stays above the mini player, and exposes failed files with their reasons.

---

## 0.11.3：播放器长标题可读性修正

发布日期 / Released: 2026-08-26

- **缩小并放宽两个沉浸式主题的歌曲标题。** 奇点吸积盘和 Neural Cathedral 现在允许长歌名自然换行，不再用过大的单行标题截断全名；移动端也使用独立字号边界。

## v0.11.3: Long player-title readability fix

Released: 2026-08-26

- **Improved long-title readability in both immersive themes.** Singularity Disk and Neural Cathedral now wrap long song names instead of truncating oversized single-line headings, with dedicated mobile type limits.

---

## 0.11.2：吸积盘状态轮换补齐

发布日期 / Released: 2026-08-25

- **恢复吸积盘参考实现的自动状态轮换。** 三种拓扑现在会按 10 秒节奏平滑切换，同时保留手动 SHIFT FIELD 控制和 reduced-motion 停止行为。

## v0.11.2: Accretion field rotation completion

Released: 2026-08-25

- **Restored the reference auto-cycle.** The three accretion topologies now transition smoothly every 10 seconds while keeping manual SHIFT FIELD control and stopping under reduced motion.

---

## 0.11.1：沉浸式主题视觉修正

发布日期 / Released: 2026-08-25

### 播放器主题

- **对齐 Neural Cathedral 参考实现。** 恢复递归神经树、噪声球体、阶段脉冲、突触节点与 Bloom 光晕，修正替换后视觉结构偏离的问题。
- **对齐奇点吸积盘参考实现。** 使用黑洞 rim aura、5000 个实例吸积条、Doppler 着色和三档镜头 / 吸积状态平滑过渡。
- **修复主题布局回归。** Neural Cathedral 的 HUD、画布、歌曲信息和播放控制现在拥有独立的桌面、移动端与横屏布局规则。

## v0.11.1: Immersive theme visual corrections

Released: 2026-08-25

### Player themes

- **Aligned Neural Cathedral with the reference implementation.** Restored recursive neural branches, noisy soma shading, staged impulses, synapse nodes, and Bloom glow.
- **Aligned the Singularity Disk with the reference implementation.** Uses the black-hole rim aura, 5,000 instanced accretion streaks, Doppler coloring, and smooth camera / field transitions.
- **Fixed the theme layout regression.** Neural Cathedral now has dedicated desktop, mobile, and landscape rules for its HUD, canvas, metadata, and transport controls.

---

## 0.11.0：沉浸式 Three.js 播放主题

发布日期 / Released: 2026-08-25

### 播放器主题

- **新增奇点吸积盘主题。** 首页播放器加入黑洞、吸积盘、HUD 遥测和可切换的稳定 / 湍流 / 相对论坍缩场景，同时沿用原有播放、进度和播放模式控制。
- **将蓝调音箱替换为 Neural Cathedral。** 现在使用可交互的神经网络、突触节点和脉冲状态 HUD，播放控制契约保持不变。
- **为暗场电台加入 Celestial Transmutation。** 开启暗场效果后才创建行星、星尘与轨道过渡的第二个 WebGL 层，关闭时不产生额外渲染循环。
- **补齐性能与可访问性边界。** Three.js 画布使用容器尺寸与 ResizeObserver，监听动态 reduced-motion，交互控件保留键盘焦点和 44px 触控目标。

## v0.11.0: Immersive Three.js player themes

Released: 2026-08-25

### Player themes

- **Added the Singularity Disk theme.** The home player now includes a black hole, accretion disk, HUD telemetry, and selectable stable / turbulence / relativistic-collapse fields while keeping the existing playback, seeking, and play-mode controls.
- **Replaced Audio Scope with Neural Cathedral.** The visual now uses an interactive neural network, synapse nodes, and signal-phase HUD without changing the playback contract.
- **Added Celestial Transmutation to Mineradio Stage.** Planet, star-dust, and orbital transitions are mounted as a second WebGL layer only when Mineradio effects are enabled, so the disabled path creates no extra render loop.
- **Covered performance and accessibility boundaries.** Three.js canvases use container sizing and ResizeObserver, react to live reduced-motion changes, and keep keyboard focus plus 44px touch targets on controls.

---

## 0.10.3：歌词插件选择界面优化

发布日期 / Released: 2026-08-23

### 歌词体验

- **修复全屏歌词界面错位。** 短屏桌面端不再因播放器占用隐式网格列而压缩歌词区域，标题、歌词和选择面板都会保持在可视范围内。
- **重新设计歌词候选列表。** 每个候选项会分别显示歌曲、歌手、插件来源和序号，长标题与长来源名称不会再互相挤压。
- **优化移动端布局。** 手机竖屏使用更大的触控区域，横屏会并排显示面板标题与选项卡，为候选列表保留更多空间。

## v0.10.3: Lyrics plugin picker improvements

Released: 2026-08-23

### Lyrics experience

- **Fixed full-screen lyrics alignment.** Short desktop viewports no longer collapse the lyrics area into an implicit grid column, keeping the header, lyrics, and picker visible.
- **Redesigned the lyrics candidate list.** Each candidate now separates the song, artist, plugin source, and index so long labels no longer compete for the same space.
- **Improved mobile layouts.** Portrait mode uses larger touch targets, while landscape mode places the picker header and tabs side by side to preserve room for candidates.

---

## 0.10.2：SongLoft 曲库 API 兼容性

发布日期 / Released: 2026-08-22

### 插件与曲库

- **补齐 SongLoft 曲库插件 API。** 支持曲库字段读取、筛选、统计、随机查询、远程歌曲写入、标签与歌词写回，以及歌单查询和维护。
- **对齐插件宿主认证与权限。** 插件通过宿主 token 访问曲库接口，并按 manifest 权限控制读写范围。
- **验证真实插件兼容性。** 使用官方插件矩阵覆盖 library-plus、lyrics、miot、radio、songloft-now-playing、stats 和 subsonic 的安装与生命周期。

## v0.10.2: SongLoft library API compatibility

Released: 2026-08-22

### Plugins and library

- **Completed the SongLoft library plugin API.** Library fields, facets, stats, random access, remote song creation, tag and lyric writeback, and playlist management are now supported.
- **Aligned host authentication and permissions.** Plugins use host tokens for library access, with read and write scope enforced from each manifest.
- **Verified real plugin compatibility.** The official matrix covers installation and lifecycle for library-plus, lyrics, miot, radio, songloft-now-playing, stats, and subsonic.

---

## 0.10.1：SongLoft 插件兼容性修复

发布日期 / Released: 2026-08-20

### 插件体验

- **修复部分插件导致页面无法访问的问题。** 插件权限为空时会稳定返回空数组，前端也会防御异常数据，`songloft-now-playing` 等真实插件不再使整个界面退出渲染。
- **让插件运行界面更接近 SongLoft。** 插件管理改为清晰的分隔列表，插件打开后进入独立工作区，移动端不再被设置搜索与分类导航挤占空间，关闭后会回到原来的操作位置。
- **补齐插件与 Lark 播放器的状态映射。** 插件音量与播放模式会按 SongLoft 约定双向同步，歌词、封面和歌单接口也兼容插件使用的请求格式。

完整 diff：`git log v0.10.0..v0.10.1`

---

## v0.10.1: SongLoft plugin compatibility fixes

Released: 2026-08-20

### Plugin experience

- **Prevented malformed plugin metadata from taking down the interface.** Empty permission fields now remain arrays and the frontend handles unexpected data defensively, so real plugins such as `songloft-now-playing` no longer unmount the application UI.
- **Aligned plugin presentation with SongLoft.** Management uses separated list rows, while opening a plugin enters a dedicated workspace that preserves space on mobile and restores focus to the original action when closed.
- **Completed the player-state mapping.** Plugin volume and playback modes now synchronize with Lark using SongLoft conventions, while lyrics, artwork, and playlist endpoints accept the request formats used by SongLoft plugins.

Full diff: `git log v0.10.0..v0.10.1`

---

## 0.9.44：移动端主题配色优化

发布日期 / Released: 2026-08-13

### 移动端主题

- **提高七种移动主题的文字对比度。** Precision Audio、软胶唱片、留声机、Indiewave、Editorial Pulse、Stage Glass 和 Blue Halo 现在使用更清晰的正文、次要文字与强调色，底部导航的小字也更易辨认。
- **统一首页与播放器的颜色层级。** 空状态按钮、首页标题、迷你播放器和展开播放器会使用同一套语义配色，浅色主题不再出现浅底浅字，深色主题也保留各自的材质与辨识度。
- **保护锤子经典主题与后续发版。** 锤子经典主题保持原样，并增加配色对比度、展开播放器和主题隔离检查，防止构建时重新引入低对比颜色。

完整 diff：`git log v0.9.43..v0.9.44`

---

## v0.9.44: Mobile theme palette refinement

Released: 2026-08-13

### Mobile themes

- **Improved text contrast across seven mobile themes.** Precision Audio, Soft Vinyl, Gramophone, Indiewave, Editorial Pulse, Stage Glass, and Blue Halo now use clearer body, secondary, and accent colors, including more legible bottom-navigation labels.
- **Aligned color hierarchy across the home screen and players.** Empty-state actions, section headings, the mini player, and the expanded player now share semantic palettes, avoiding pale text on light themes while preserving the material identity of darker themes.
- **Protected Smartisan Classic and future releases.** Smartisan Classic remains unchanged, while new contrast, expanded-player, and theme-isolation checks prevent low-contrast colors from returning during builds.

Full diff: `git log v0.9.43..v0.9.44`

---

## 0.9.43：移动端音乐体验细化

发布日期 / Released: 2026-08-13

### 移动端体验

- **让空曲库首页更明确。** 没有可播放内容时，首页只保留一个前往曲库的操作，并隐藏无法使用的迷你播放器，不再用重复空状态或虚假播放信息占据屏幕。
- **把迷你播放器和底部导航连成一体。** 播放信息、主要控制和四个导航入口现在拥有更稳定的尺寸、间距、按压反馈与安全区关系，更接近移动音乐应用的连续播放栏。
- **逐一修正八种移动播放主题。** 长中文标题可显示两行，所有主要播放控件至少为 44 × 44 像素，横竖屏布局保持完整，并提高复古唱机主题的文字与控制对比度。
- **收紧动效与边界细节。** 减少动态偏好、键盘焦点和触控反馈得到统一处理，锤子经典主题的唱盘也会稳定收在可视舞台内。

完整 diff：`git log v0.9.42..v0.9.43`

---

## v0.9.43: Mobile music experience refinement

Released: 2026-08-13

### Mobile experience

- **Made the empty-library home screen clearer.** When nothing is playable, the home screen keeps one route into the library and hides the unusable mini player instead of repeating empty states or showing false playback information.
- **Joined the mini player and bottom navigation into one system.** Playback information, primary controls, and the four navigation destinations now share more stable sizing, spacing, press feedback, and safe-area alignment.
- **Reviewed and corrected all eight mobile player themes.** Long Chinese titles can use two lines, primary playback controls are at least 44 by 44 pixels, portrait and landscape layouts remain complete, and Gramophone text and controls have stronger contrast.
- **Tightened motion and layout boundaries.** Reduced-motion behavior, keyboard focus, and touch feedback are consistent, while the Smartisan classic turntable stays within its visible stage.

Full diff: `git log v0.9.42..v0.9.43`

---

## 0.9.42：歌手与专辑收藏筛选

发布日期 / Released: 2026-08-11

### 收藏与浏览

- **在歌手和专辑页直接筛选收藏。** 新增带数量提示的爱心按钮，开启后变为红色，并且只显示当前账号收藏的内容。
- **保留原有组合筛选。** 收藏可以继续与歌手、首字母和分页配合使用，切换筛选或取消末页收藏时会自动回到有效页面。
- **让快速操作与多标签页保持一致。** 连续切换筛选、收藏或详情页时，旧请求不会覆盖新选择；账号在其他标签页变化时会安全刷新，局部加载失败仍保留上一次可用列表。
- **适配手机与窄屏。** 筛选工具栏改为单列布局，主要触控区至少为 44 × 44 像素，并补充收藏专用空状态。
- **补齐浏览与播放控件的无障碍信息。** 歌手搜索、首字母筛选、收藏按钮、播放进度和音量现在会向辅助技术提供完整状态和标签。

完整 diff：`git log v0.9.41..v0.9.42`

---

## v0.9.42: Favorite artist and album filters

Released: 2026-08-11

### Favorites and browsing

- **Filter favorites directly on artist and album pages.** A heart button now shows the matching count, turns red when active, and limits results to the current account's favorites.
- **Keep existing filters together.** Favorites continue to work with artist, initial, and page filters, while removing the last item on a page returns to a valid page automatically.
- **Keep rapid interactions and multiple tabs consistent.** Older requests no longer replace a newer filter, favorite, or detail state; account changes in another tab reload safely, while partial load failures retain the last usable list.
- **Adapt controls for phones and narrow screens.** The filter toolbar becomes a single column, primary touch targets are at least 44 by 44 pixels, and favorites have dedicated empty states.
- **Expose complete state to assistive technology.** Artist search, initial filters, favorite buttons, playback progress, and volume now provide appropriate labels and state.

Full diff: `git log v0.9.41..v0.9.42`

---

## 0.9.41：移动端质感与交互重塑

发布日期 / Released: 2026-08-11

### 移动端体验

- **重塑首页的信息层级。** 首页改为由封面主导的推荐入口，曲库、推荐专辑与歌曲列表使用更清晰的尺寸和留白关系，并在 320 像素窄屏与短横屏下自动调整布局。
- **统一播放器控制层。** 迷你播放器移除窄屏隐式溢出，全屏播放器降低辅助操作的视觉重量，音量改为连续轨道，同时保留每种唱片、磁带与设备主题的辨识度。
- **让手势更接近原生。** 下拉关闭和横向切换加入方向锁定与速度投影，按压反馈、触控目标、安全区、减少动态和减少透明度偏好得到统一处理。
- **细化音效与无障碍体验。** 音效预设增加可见名称，搜索框补齐组合框语义，底部导航提高文字对比度；移动首页通过 WCAG A/AA 自动检查且无已确认违规。
- **修复短横屏模式判定。** React 与 CSS 现在使用相同的移动端断点，避免短横屏错误渲染桌面首页后留下空白内容区。

完整 diff：`git log v0.9.40..v0.9.41`

---

## v0.9.41: Mobile interaction and visual refinement

Released: 2026-08-11

### Mobile experience

- **Reworked the home hierarchy.** The home screen now opens with an artwork-led recommendation, uses clearer scale and spacing for library and music sections, and adapts cleanly to 320-pixel phones and short landscape screens.
- **Unified playback controls.** The mini player no longer creates an implicit overflow column on narrow screens, while the expanded player quiets secondary actions, uses a continuous volume track, and preserves the identity of every record, cassette, and device theme.
- **Made gestures feel more physical.** Pull-down dismissal and horizontal navigation now use axis locking and velocity projection, with consistent press feedback, touch targets, safe areas, reduced-motion behavior, and reduced-transparency support.
- **Polished sound controls and accessibility.** Sound presets now have visible names, search exposes correct combobox semantics, and bottom navigation labels have stronger contrast; the mobile home passes automated WCAG A/AA checks with no confirmed violations.
- **Fixed short-landscape mode detection.** React and CSS now share the same mobile breakpoint, preventing the desktop home from rendering into an otherwise mobile shell with an empty content region.

Full diff: `git log v0.9.40..v0.9.41`

---

## 0.9.40：修复唱片封套的黑胶唱盘

发布日期 / Released: 2026-08-07

### 播放主题

- **恢复唱片封套主题的黑胶唱盘。** 唱片材质改为应用内置的沟槽与反光效果，不再依赖已失效的站外图片，因此播放时会稳定显示完整、不透明的黑胶唱片。
- **增加唱片材质回归检查。** 构建检查会阻止唱片重新依赖站外纹理，或在资源加载失败时退化成透明圆盘。

完整 diff：`git log v0.9.39..v0.9.40`

---

## v0.9.40: Album sleeve vinyl fix

Released: 2026-08-07

### Player themes

- **Restored the vinyl record in the Album sleeve theme.** The record now uses built-in groove and reflection effects instead of a failed remote image, so playback consistently shows a complete, opaque vinyl disc.
- **Added a vinyl material regression check.** Build checks now prevent the record from depending on a remote texture or becoming transparent when an asset cannot load.

Full diff: `git log v0.9.39..v0.9.40`

---

## 0.9.39：Windows 动效修复与移动端主题整理

发布日期 / Released: 2026-07-19

### 播放主题

- **恢复 Windows 上的播放状态动效。** 系统关闭动画效果时，唱片、磁带卷轴和均衡器仍会用更慢的机械动效表示正在播放，暂停后保持静止，装饰性动效则继续遵循减少动态偏好。
- **清理移动端主题的多余装饰。** 移除没有信息含义的氛围光、背景模糊、彩色辉光和厚重阴影，同时保留唱片沟槽、木纹、金属和磁带等与播放器对象直接相关的质感。

### 移动端体验

- **统一播放器控件的触控与无障碍体验。** 主要操作区至少为 44 × 44 像素，推荐歌曲播放按钮增加本地化读屏标签，音量反馈改用不会触发布局重排的缩放动画。
- **修复大屏手机横屏布局。** 低高度横屏现在使用移动端布局，展开播放器采用双栏结构并完整显示传输控制，页面不再出现横向溢出。

完整 diff：`git log v0.9.38..v0.9.39`

---

## v0.9.39: Windows motion fix and mobile theme polish

Released: 2026-07-19

### Player themes

- **Restored playback-state motion on Windows.** When system animations are disabled, records, cassette reels, and equalizers still use slower mechanical motion to show active playback, remain still when paused, and continue suppressing decorative effects under reduced-motion preferences.
- **Removed excess decoration from mobile themes.** Ambient lighting, background blur, colored glow, and heavy shadows are gone, while record grooves, wood grain, metal, and cassette textures remain where they describe the player itself.

### Mobile experience

- **Standardized touch and accessibility behavior across player controls.** Primary controls now provide at least a 44 × 44 pixel target, the recommended-song play button has a localized screen-reader label, and volume feedback uses a scale animation that avoids layout reflow.
- **Fixed large-phone landscape layouts.** Short landscape viewports now use the mobile layout, the expanded player switches to two columns with complete transport controls, and the page no longer overflows horizontally.

Full diff: `git log v0.9.38..v0.9.39`

---

## 0.9.38：暗场电台重构与奔跑小猫优化

发布日期 / Released: 2026-07-15

### 播放主题

- **把暗场电台重构为全屏舞台。** 桌面首页不再把效果放在普通卡片里，启动幕、封面粒子、歌词溢光、3D 歌单架和边缘导航现在共同组成一套完整的暗场空间。
- **提高暗场电台的播放稳定性。** 播放与暂停不会重建 WebGL 场景，WebGL 不可用时会显示静态兜底，减少动态模式会保留包含真实封面的稳定静帧。
- **保留外部播放来源的原有控制。** 在线电台和 Subsonic、Jellyfin、Plex 等网络曲库播放继续使用原来的接收器和底部播放器，不会被不兼容的全屏舞台抢占。
- **让奔跑的小猫真正沿唱片跑动。** 小猫改为独立的上半圈往返轨道，折返时保持直立并切换朝向，播放暂停后停在当前位置，按钮也增加了更短、更清晰的按压反馈。

完整 diff：`git log v0.9.37..v0.9.38`

---

## v0.9.38: Mineradio rebuild and Running kitten polish

Released: 2026-07-15

### Player themes

- **Rebuilt Mineradio as a full-screen stage.** The desktop home no longer places the effect inside a standard card, so the launch screen, cover particles, lyric glow, 3D playlist shelf, and edge navigation now form one complete dark-stage composition.
- **Improved Mineradio playback stability.** Play and pause no longer rebuild the WebGL scene, browsers without WebGL receive a static fallback, and reduced-motion mode keeps a stable frame containing the real cover.
- **Preserved the existing controls for external playback sources.** Online radio and Subsonic, Jellyfin, or Plex library playback continue to use their original receiver and bottom player instead of being taken over by an incompatible full-screen stage.
- **Made the Running kitten follow a real record path.** The kitten now runs back and forth along an independent upper groove, stays upright and changes direction at each turn, freezes in place when paused, and uses shorter, clearer button feedback.

Full diff: `git log v0.9.37..v0.9.38`

---

## 0.9.37：歌手专辑封面流

发布日期 / Released: 2026-07-14

### 新功能

- **新增歌手专辑视图切换。** 歌手详情页的专辑标签现在可以直接在紧凑网格和封面流之间切换，选择会继续通过现有用户偏好在刷新和重新登录后保持同步。
- **移植环形 3D 封面流。** 单份专辑列表支持循环浏览、景深、倒影、侧封面居中和大曲库计数，同时保留打开专辑与立即播放操作。

### 交互与体验

- **完善拖拽、滚轮和键盘操作。** 支持鼠标与触摸拖拽、滚轮吸附、左右键导航、Enter 打开和 Space 播放；键盘操作即时响应，减少动态模式取消位移动画，多点触控不会抢占当前手势。
- **适配桌面与移动端。** 视图按钮提供清晰焦点和至少 44px 的触控区域，封面流按舞台尺寸响应布局，移动端不会产生横向页面溢出。

### 致谢

- **补充封面流参考来源。** README、README_ZH 和 NOTICE 已注明 [opc8838-hub/cover-flow-showcase](https://github.com/opc8838-hub/cover-flow-showcase) 的参考范围、固定提交与 MIT 许可。

完整 diff：`git log v0.9.36..v0.9.37`

---

## v0.9.37: Artist album Cover Flow

Released: 2026-07-14

### Features

- **Added an in-page artist album view switcher.** The Albums tab can now switch directly between Compact grid and Cover Flow while continuing to sync the existing user preference across reloads and signed-in sessions.
- **Ported a circular 3D Cover Flow.** A single album list now provides continuous wrapping, depth, reflections, side-cover centering, and compact counting for large discographies while preserving separate open and play actions.

### Interaction and experience

- **Polished drag, wheel, and keyboard navigation.** Mouse and touch dragging, wheel snapping, arrow navigation, Enter to open, and Space to play are supported; keyboard actions stay immediate, reduced-motion mode removes positional animation, and secondary touch points cannot take over an active gesture.
- **Adapted the layout for desktop and mobile.** The view controls have visible focus and at least 44px touch targets, stage geometry responds to available space, and the mobile page does not overflow horizontally.

### Acknowledgements

- **Documented the Cover Flow reference.** README, README_ZH, and NOTICE now record the adapted scope, pinned commit, and MIT license for [opc8838-hub/cover-flow-showcase](https://github.com/opc8838-hub/cover-flow-showcase).

Full diff: `git log v0.9.36..v0.9.37`

---

## 0.9.36 — 曲库整理闭环与持久候选缓存

发布日期 / Released: 2026-07-11

### 新功能

- **增加曲库排序和待整理筛选。** 歌曲现在支持按加入曲库时间或文件名升降序排列，分页顺序稳定；待整理入口会自动收录缺少标题、艺术家或专辑信息的歌曲，并显示具体缺失原因。
- **跨刷新复用在线候选。** 元信息候选缓存 7 天、歌词候选缓存 24 小时，成功的空结果也会复用；缓存按用户和查询快照隔离，元信息变化后会自动失效。
- **支持主动重新在线查询。** 元信息和歌词候选都可以手动刷新，刷新失败时继续保留已有结果，不会让路径候选或编辑内容闪烁消失。
- **增加设置搜索。** 可直接搜索当前用户有权限查看的设置并跳转到对应分类和控件，普通用户不会在结果中看到管理员项目。

### 移动端与体验

- **优化移动端排序和设置搜索。** 排序使用触摸友好的底部选择层，主要控件保持至少 44px 触控区域；高频排序不播放列表重排动画，并完整支持减少动态效果偏好。

完整 diff：`git log v0.9.35..v0.9.36`

---

## v0.9.36 — Library curation workflow and persistent candidate cache

Released: 2026-07-11

### Features

- **Added library sorting and an automatic review filter.** Songs can be ordered by library-added time or filename in either direction with stable pagination. The review filter detects missing title, artist, or album information and explains each issue.
- **Reused online candidates across reloads.** Metadata candidates are cached for seven days and lyric candidates for 24 hours, including successful empty results. Entries are isolated by user and query snapshot and expire when relevant metadata changes.
- **Added explicit online refresh.** Metadata and lyric candidate panels can refresh on demand while preserving existing results when the refresh fails.
- **Added settings search.** Users can search settings they are allowed to see and jump to the relevant category and control; administrative settings are excluded for regular users before matching.

### Mobile and experience

- **Polished mobile sorting and settings search.** Sorting uses a touch-friendly bottom sheet, primary controls retain at least 44px targets, frequent sorting avoids list-reordering animation, and reduced-motion preferences are respected.

Full diff: `git log v0.9.35..v0.9.36`

---

## 0.9.35 — 设置分组与候选加载优化

发布日期 / Released: 2026-07-10

### 新功能

- **按实际任务重新规划设置页。** 设置现分为账户、播放与外观、媒体库、服务与连接、系统和用户管理六类；管理员项目按权限显示，移动端改用紧凑的横向分类栏和单列内容，不再被纵向设置导航占满首屏。
- **歌曲和专辑元信息优先显示路径解析结果。** 编辑器会先加载本地文件路径候选，立即允许选择，再异步追加在线曲目信息；在线查询失败不会清空本地候选或阻塞手动编辑。

### 修复

- **避免重复查询歌词和元信息候选。** 同一浏览器会话内会按歌曲或专辑复用成功结果和进行中的请求，空候选也会缓存；元信息写回后会主动失效相关缓存，页面刷新后仍会重新查询最新在线结果。

完整 diff：`git log v0.9.34..v0.9.35`

---

## v0.9.35 — Settings organization and candidate loading improvements

Released: 2026-07-10

### Features

- **Reorganized settings around real user tasks.** Settings are now divided into Account, Playback & appearance, Media library, Services & connections, System, and User management. Administrative categories remain permission-aware, while mobile uses a compact horizontal category rail and single-column content instead of a viewport-filling vertical menu.
- **Show path-derived song and album metadata first.** The editor loads the local file-path candidate immediately and appends online track information asynchronously. Online lookup failures no longer clear local candidates or block manual editing.

### Fixed

- **Prevented repeated lyric and metadata candidate searches.** Successful results, empty results, and in-flight requests are reused per song or album during the browser session. Metadata writeback invalidates affected entries, while a page reload still performs a fresh online lookup.

Full diff: `git log v0.9.34..v0.9.35`

---

## 0.9.34 — 修复 Walkman 3D 拖拽旋转

发布日期 / Released: 2026-07-07

### 修复

- **恢复 Walkman 3D 拖拽旋转。** 3D 随身听画布现在支持拖拽旋转机身视角，点击磁带/仓门仍会开合，点击机械按钮仍会触发播放、上一首、下一首和停止等控制。
- **补充 Walkman 引用仓库。** README、README_ZH 和 NOTICE 中补充 [GordenSun/Walkman](https://github.com/GordenSun/Walkman) 项目链接，明确 PC 版 Walkman 主题的参考来源。

完整 diff：`git log v0.9.33..v0.9.34`

---

## v0.9.34 — Fix Walkman 3D drag rotation

Released: 2026-07-07

### Fixed

- **Restored 3D drag rotation for the Walkman theme.** The 3D player canvas now rotates the body view on drag while short clicks on the cassette or door still toggle the tape bay and mechanical buttons still control playback.
- **Added the Walkman source attribution link.** README, README_ZH, and NOTICE now link to [GordenSun/Walkman](https://github.com/GordenSun/Walkman) as the referenced project for the desktop Walkman theme.

Full diff: `git log v0.9.33..v0.9.34`

---

## 0.9.33 — Walkman 桌面播放主题

发布日期 / Released: 2026-07-07

### 新功能

- **新增 PC 版 Walkman 随身听主题。** 首页播放样式新增 `Walkman 随身听`，完整接入 3D 机身、烟熏透明仓门、磁带卷轴、琥珀点阵屏和机械按钮反馈；播放、上一首、下一首、播放模式和进度仍复用 Lark 统一播放内核。
- **补齐 Walkman 偏好持久化。** 前端、本地缓存、后端用户偏好归一化和设置入口都支持 `walkman`，刷新或重新登录后不会回退到默认黑胶主题。
- **增加 WebGL 不可用降级。** 浏览器无法创建 WebGL context 时会显示静态 Walkman 轮廓 fallback，避免首页出现空白或控制台 WebGL 创建错误。

完整 diff：`git log v0.9.32..v0.9.33`

---

## v0.9.33 — Walkman desktop player theme

Released: 2026-07-07

### Features

- **Added the desktop Walkman player theme.** The home player style picker now includes `Walkman`, with a 3D body, smoked transparent door, cassette reels, amber dot-matrix display, and mechanical button feedback while playback, previous/next, play mode, and seeking remain driven by Lark's shared playback engine.
- **Persisted the Walkman preference end to end.** Frontend state, local cache, backend user-preference normalization, and the settings entry now accept `walkman`, so refreshes and new sessions no longer fall back to vinyl.
- **Added a WebGL-unavailable fallback.** Browsers that cannot create a WebGL context render a static Walkman fallback instead of a blank hero or WebGL creation errors.

Full diff: `git log v0.9.32..v0.9.33`

---

## 0.9.32 — 增加 DLNA 选项隐藏开关

发布日期 / Released: 2026-07-03

### 新功能

- **新增 `NO_DLNA_OPTION=true` 运行参数。** 开启后，前端设置页会隐藏所有 DLNA 设置项，播放器也不会显示 DLNA 投放入口；后端会强制关闭 DLNA 投放和 DLNA 曲库开关，适合 Docker bridge 等无法稳定使用 DLNA 的部署环境。

完整 diff：`git log v0.9.31..v0.9.32`

---

## v0.9.32 — Add DLNA option hiding flag

Released: 2026-07-03

### Features

- **Added the `NO_DLNA_OPTION=true` runtime flag.** When enabled, the settings UI hides every DLNA option, the player does not show DLNA cast controls, and the backend forces DLNA cast/library switches off for bridge-style deployments where DLNA is not viable.

Full diff: `git log v0.9.31..v0.9.32`

---

## 0.9.31 — 修复 DLNA 投放入口显示

发布日期 / Released: 2026-07-03

### 修复

- **关闭 DLNA 投放时隐藏播放器入口。** 当站点设置未开启“播放到其他设备”时，桌面播放器底栏和移动全屏播放器不再显示 DLNA 投放按钮，避免用户进入不可用的投放面板。

完整 diff：`git log v0.9.30..v0.9.31`

---

## v0.9.31 — Hide DLNA cast entry when disabled

Released: 2026-07-03

### Fixed

- **Hid player cast controls when DLNA casting is disabled.** When Site Settings has Play to device disabled, the desktop player bar and mobile full-screen player no longer show the DLNA cast button or open the unavailable cast panel.

Full diff: `git log v0.9.30..v0.9.31`

---

## 0.9.30 — DLNA 投放与曲库服务

发布日期 / Released: 2026-07-03

### 新功能

- **新增播放到 DLNA 设备。** 播放器新增“播放到其他设备”入口，可发现同一局域网内的 DLNA 电视、音箱、功放或播放器，并把当前本地曲库歌曲与百灵队列投放过去；下一首/上一首会继续发送同一队列中的歌曲。
- **新增可选 DLNA 曲库暴露。** 管理员可单独开启“作为 DLNA 曲库被发现”，让局域网内的 DLNA 客户端浏览歌曲、专辑、歌手、歌单和文件夹；该选项默认关闭，不会在百灵前端新增 DLNA 曲库浏览页。
- **新增 DLNA 连接设置。** 站点设置支持 DLNA 曲库名称、媒体 Base URL、允许客户端 IP 和监听网卡；当电视或播放器无法访问百灵媒体 URL 时，可把 Media base URL 设置为后端在局域网内可达的地址。
- **增加 DLNA 媒体安全边界。** DLNA 音频、封面和转码 URL 使用短期 HMAC token，支持 Range 请求和 DLNA 设备需要的传输头。

完整 diff：`git log v0.9.29..v0.9.30`

---

## v0.9.30 — DLNA casting and library service

Released: 2026-07-03

### Features

- **Added Play to DLNA devices.** The player now has a Play to device entry that discovers DLNA TVs, speakers, receivers, and renderers on the same LAN, then sends the current local-library song and Lark queue to the selected renderer.
- **Added optional DLNA library exposure.** Admins can separately enable Expose Lark as a DLNA library so LAN DLNA clients can browse songs, albums, artists, playlists, and folders. It defaults off and does not add a DLNA library browser inside the Lark frontend.
- **Added DLNA connection settings.** Site Settings now include the DLNA library name, Media base URL, allowed client IPs, and network interfaces. If a TV or player cannot reach Lark's media URLs, set Media base URL to the backend's reachable LAN address.
- **Added token-protected DLNA media URLs.** DLNA audio, cover, and transcode URLs use short-lived HMAC tokens, support Range requests, and include DLNA-friendly transfer headers.

Full diff: `git log v0.9.29..v0.9.30`

---

## 0.9.29 — 修复暗场电台点云兜底

发布日期 / Released: 2026-07-02

### 修复

- **修复暗场电台封面点云在 WebGL 不可用时消失的问题。** Mineradio 舞台现在会在 WebGL 初始化失败时启用 DOM 封面点云 fallback，并通过 `data-webgl-unavailable` 增强点云亮度，避免只剩黑胶和背景光。
- **加强暗场动效回归检查。** `pnpm test:mineradio-motion` 现在覆盖 DOM 点云 fallback、WebGL unavailable 标记和对应关键帧。

完整 diff：`git log v0.9.28..v0.9.29`

---

## v0.9.29 — Fix Mineradio cover-cloud fallback

Released: 2026-07-02

### Fixed

- **Fixed the Mineradio cover cloud disappearing when WebGL is unavailable.** The stage now renders a DOM cover-particle fallback and boosts it through `data-webgl-unavailable`, so the vinyl/cover area keeps visible point-cloud motion instead of falling back to a bare disc.
- **Strengthened Mineradio motion regression checks.** `pnpm test:mineradio-motion` now covers the DOM particle fallback, WebGL unavailable marker, and related keyframes.

Full diff: `git log v0.9.28..v0.9.29`

---

## 0.9.28 — 暗场电台原版效果通道

发布日期 / Released: 2026-07-02

### 优化与修复

- **接入 Mineradio 原版启动幕 shader。** 暗场电台启动层现在使用 WebGL loop shader，并保留 DOM 粒子、光线和 reduced-motion 降级。
- **补回封面点云拖拽惯性。** 封面粒子支持拖拽旋转、松手惯性衰减、节拍爆发和 DOM 抓取反馈，更接近原版舞台手感。
- **扩展 3D 歌单架舞台配件。** 歌单架新增连接粒子与底部反射层，并随音频、指针和 shelf 可见状态同步。
- **新增 Folia 风格歌词页模式。** 全屏歌词设置新增 Folia 海报、烟页、倾斜和光谱模式，分别映射 folia-major 的歌词轨、烟雾纸面、倾斜排版和发光碎片质感，并保留经典列表兜底。
- **补充许可证说明。** 项目许可证切换为 AGPL-3.0，并新增 `NOTICE.md` 标注 Mineradio 与 folia-major 参考来源。
- **加强暗场电台与歌词动效回归检查。** `pnpm test:mineradio-motion` 现在覆盖原版 shader、拖拽惯性、shelf extras、歌词溢光变量和 Folia 歌词页模式。

完整 diff：`git log v0.9.27..v0.9.28`

---

## v0.9.28 — Mineradio original effect channels

Released: 2026-07-02

### Improved and Fixed

- **Integrated the original-style Mineradio splash shader.** The dark radio entry layer now runs a WebGL loop shader while keeping DOM particles, light streaks, and reduced-motion fallback.
- **Restored cover-cloud drag inertia.** Cover particles now support drag rotation, release inertia, beat burst feedback, and DOM grab states for a closer stage feel.
- **Expanded the 3D playlist shelf stage.** The shelf gains connector particles and a floor reflection layer that follow audio, pointer, and shelf visibility state.
- **Added Folia-style full-lyrics modes.** Full-screen lyrics settings now include Folia Poster, Fume, Tilt, and Cadenza modes, mapping folia-major's lyric rail, smoky paper, tilted type, and glowing fragment feel while keeping Classic List as the fallback.
- **Added license notices.** The project is now AGPL-3.0 and includes `NOTICE.md` for Mineradio and folia-major attribution.
- **Strengthened Mineradio and lyrics motion regression checks.** `pnpm test:mineradio-motion` now covers the shader, drag inertia, shelf extras, lyric glow variables, and Folia full-lyrics modes.

Full diff: `git log v0.9.27..v0.9.28`

---

## 0.9.27 — 修复唱片封套黑胶层级

发布日期 / Released: 2026-07-02

### 优化与修复

- **恢复唱片封套黑胶显示。** 修复 Paper Shader 通用层级规则 specificity 过高，覆盖 `.album-slide-art-stack` 绝对定位，导致黑胶/封套堆叠错位的问题。
- **把动效裁进封套卡片。** 唱片封套主题现在在外层氛围之外，也会在卡片面板内部使用低强度 shader 纹理，同时保持文字、进度条和按钮在上层可读。
- **补充回归检查。** `pnpm test:paper-shaders` 现在会检查唱片封套必须使用低 specificity stacking rule，并保护 panel shader/content 层级。

完整 diff：`git log v0.9.26..v0.9.27`

---

## v0.9.27 — Fix album sleeve vinyl layering

Released: 2026-07-02

### Improved and Fixed

- **Restored the album sleeve vinyl.** Fixed the Paper Shader stacking rule specificity so it no longer overrides `.album-slide-art-stack` absolute positioning and breaks the vinyl/sleeve stack.
- **Clipped the motion texture into the sleeve card.** Album sleeve now keeps the outer ambience and adds a low-strength shader layer inside the card panel while text, progress, and controls stay above it.
- **Added regression coverage.** `pnpm test:paper-shaders` now checks the album sleeve low-specificity stacking rule and panel shader/content layering.

Full diff: `git log v0.9.26..v0.9.27`

---

## 0.9.26 — 全主题 Paper Shader 动效扩展

发布日期 / Released: 2026-07-02

### 优化与修复

- **扩展全主题动效质感。** 新增 `@paper-design/shaders-react` 封装层，为 Vinyl、Cassette、iPod、Smartisan、Gramophone、Running Kitten、Album Slide、Audio Scope、Mini 封面和播放器 mood 区分别接入契合主题的 shader。
- **补齐暗场电台与歌词界面氛围层。** Mineradio Stage 叠加光束与烟雾 shader，全屏歌词的沉浸景深界面新增动态 MeshGradient 和封面 Halftone 纹理。
- **覆盖移动端播放器主题。** 移动端 8 个播放器主题获得对应的玻璃、颗粒、脉冲、烟圈、液态金属等背景动效，并保留控件点击穿透。
- **加强动效回归检查。** 新增 `pnpm test:paper-shaders`，覆盖依赖、集中封装、主题接入、全屏歌词接入和 reduced-motion 静态降级。

完整 diff：`git log v0.9.25..v0.9.26`

---

## v0.9.26 — Paper Shader motion across player themes

Released: 2026-07-02

### Improved and Fixed

- **Expanded theme-specific motion texture.** Added a centralized `@paper-design/shaders-react` layer for Vinyl, Cassette, iPod, Smartisan, Gramophone, Running Kitten, Album Slide, Audio Scope, Mini artwork, and the player mood panel.
- **Filled in Mineradio and full-lyrics ambience.** Mineradio Stage now layers ray and smoke shaders, while immersive full-screen lyrics gain dynamic MeshGradient and cover-driven Halftone texture.
- **Covered mobile player themes.** The 8 mobile player variants now receive matching glass, grain, pulse, smoke-ring, and liquid-metal background effects while keeping controls click-through safe.
- **Strengthened motion regression checks.** Added `pnpm test:paper-shaders` for dependency, wrapper, theme integration, full-lyrics integration, and reduced-motion fallback coverage.

Full diff: `git log v0.9.25..v0.9.26`

---

## 0.9.25 — 暗场电台封面点云复刻增强

发布日期 / Released: 2026-07-01

### 优化与修复

- **补齐封面结构点云。** Mineradio Stage 的封面粒子改为更高密度网格，并新增封面边缘/深度纹理、上一封面 crossfade、暗色粒子可读描边和独立 bloom 层。
- **强化音乐驱动形变。** 点云 shader 现在采样封面颜色、边缘、亮度和深度，并由 bass、vocal、mid、treble、beat 与 12 路九宫格 ripple 共同驱动位移和相机冲击。
- **提升复刻验收锚点。** `pnpm test:mineradio-motion` 现在要求 cover depth/crossfade、12 路 region ripple、NormalBlending 主层和运行时 DOM 标记，避免退回普通点云增强。

完整 diff：`git log v0.9.24..v0.9.25`

---

## v0.9.25 — Mineradio cover-cloud fidelity pass

Released: 2026-07-01

### Improved and Fixed

- **Filled in the cover-structure particle cloud.** Mineradio Stage now uses a denser cover grid with cover edge/depth texture sampling, previous-cover crossfade, readable dark-particle rims, and a separate bloom layer.
- **Strengthened music-driven deformation.** The cover shader samples cover color, edge, luminance, and depth while bass, vocal, mid, treble, beat, and 12 region ripples drive displacement and camera punch.
- **Tightened fidelity checks.** `pnpm test:mineradio-motion` now requires cover depth/crossfade, 12 region ripples, a NormalBlending main layer, and runtime DOM markers so the feature cannot regress to generic point-cloud polish.

Full diff: `git log v0.9.24..v0.9.25`

---

## 0.9.24 — 暗场电台封面粒子与歌词景深

发布日期 / Released: 2026-07-01

### 优化与修复

- **复刻封面粒子舞台。** Mineradio Stage 会从当前封面采样像素生成 Three.js 粒子云，并保留封面加载失败时的暗场 fallback 粒子。
- **补齐音频响应。** 首页暗场电台现在会用播放音频驱动低频、中频、高频、能量和 beat pulse，让封面粒子、光束、光晕、频谱和 3D 歌单架跟随音乐变化。
- **分清首页舞台与全屏歌词。** 设置页文案明确“首页暗场电台效果”只控制桌面首页的封面粒子、音频响应和 3D 歌单架；“歌词显示效果”控制全屏歌词界面的沉浸景深。
- **增强全屏歌词界面。** 沉浸景深歌词新增封面投影、扫描光束、景深环和粒子层，并继续支持 reduced motion 降级。
- **加强回归检查。** `pnpm test:mineradio-motion` 现在覆盖封面粒子、音频响应标记、歌词界面景深和设置边界文案。

完整 diff：`git log v0.9.23..v0.9.24`

---

## v0.9.24 — Cover particles and lyric depth for Mineradio Stage

Released: 2026-07-01

### Improved and Fixed

- **Recreated the cover-particle stage.** Mineradio Stage now samples the current cover into a Three.js particle cloud while keeping a dark-stage fallback when cover extraction fails.
- **Added audio-reactive motion.** The desktop home Mineradio Stage now derives bass, mid, treble, energy, and beat pulse metrics from playback audio so cover particles, beams, aura, spectrum bars, and the 3D shelf react to music.
- **Separated home-stage and lyrics settings.** Settings copy now makes “Home Mineradio effects” control only the desktop home cover particles, audio response, and 3D shelf, while “Lyrics display” controls the full-screen lyrics view.
- **Enhanced the full-screen lyrics view.** Immersive lyrics gain cover projection, scan beam, depth rings, and particle layers, with reduced-motion fallback preserved.
- **Strengthened regression coverage.** `pnpm test:mineradio-motion` now checks cover particles, audio-reactive markers, lyrics depth, and settings-boundary copy.

Full diff: `git log v0.9.23..v0.9.24`

---

## 0.9.23 — 暗场电台沉浸动效增强

发布日期 / Released: 2026-07-01

### 优化与修复

- **补强暗场电影感。** Mineradio Stage 现在会在桌面首页收敛外层背景，新增烟雾漂移、中心点火光缝、斜向光幕和更密的 Three.js 粒子场，让启动幕和播放舞台更接近参考项目的黑场氛围。
- **补齐播放态细节。** 舞台控制台新增频谱脉冲，歌词切换使用 reveal 动效，低高度桌面会自动压缩频谱与舞台内距，避免控制按钮被底部播放栏裁切。
- **保护歌单架边界。** 无歌单时不再为右侧 shelf 预留空白；有真实歌单时继续显示 3D 实卡 shelf、选中浮起和歌词层级避让。
- **加强动效回归检查。** `pnpm test:mineradio-motion` 现在覆盖烟雾、光缝、频谱、歌词 reveal 和无歌单布局标记。

完整 diff：`git log v0.9.22..v0.9.23`

---

## v0.9.23 — Mineradio Stage immersion pass

Released: 2026-07-01

### Improved and Fixed

- **Strengthened the cinematic dark stage.** Mineradio Stage now darkens the desktop shell around the hero and adds drifting smoke, an ignition slit, diagonal light curtains, and a denser Three.js particle field so the splash and playback stage feel closer to the reference project's black-stage atmosphere.
- **Added playback-state detail.** The stage console now includes spectrum pulses, lyric changes use a reveal motion, and short desktop viewports compress the spectrum and stage spacing so transport controls stay visible above the bottom player.
- **Preserved playlist-shelf boundaries.** Empty libraries no longer reserve blank right-side shelf space; real playlists still render as 3D shelf cards with selected-card lift and lyric layer avoidance.
- **Strengthened motion regression coverage.** `pnpm test:mineradio-motion` now checks smoke, ignition slit, spectrum, lyric reveal, and no-shelf layout markers.

Full diff: `git log v0.9.22..v0.9.23`

---

## 0.9.22 — 播放舞台光束动效

发布日期 / Released: 2026-06-29

### 优化与修复

- **让播放界面射线动起来。** Mineradio Stage 的 WebGL 光束现在会在播放状态下做端点漂移、扇形呼吸、透明度脉冲和低亮度扫描光束，避免截图反馈中的静止射线感。
- **保持克制的暗场光效。** 新动效只调整 Three.js 光束几何、透明度和组变换，不新增重装饰层，不影响专辑页或普通卡片界面。
- **加强动效回归检查。** `pnpm test:mineradio-motion` 现在会检查动态光束几何和扫描光束通道，防止播放舞台退回静态光线。

完整 diff：`git log v0.9.21..v0.9.22`

---

## v0.9.22 — Playback-stage light beam motion

Released: 2026-06-29

### Improved and Fixed

- **Animated the playback-stage rays.** Mineradio Stage WebGL beams now drift their endpoints, breathe as a fan, pulse opacity, and add low-brightness sweep beams while playing, removing the static-ray feel from the playback view.
- **Kept the dark-stage lighting restrained.** The new motion only changes Three.js beam geometry, opacity, and group transforms, without adding heavy decorative layers or affecting album pages and regular cards.
- **Strengthened motion regression coverage.** `pnpm test:mineradio-motion` now checks the dynamic beam geometry and sweep beam channels so the stage does not regress to static rays.

Full diff: `git log v0.9.21..v0.9.22`

---

## 0.9.21 — 专辑页动效归位

发布日期 / Released: 2026-06-28

### 修复

- **修正 Mineradio 空卡片串到播放器主题。** 播放器没有歌单时不再渲染右侧空白 shelf / ghost cards，避免把本应属于专辑页的卡片堆叠动效显示在播放器舞台里。
- **补回专辑橱窗页动效。** 歌手详情页的专辑橱窗现在使用自己的卡片呼吸、扫光、封面漂移和播放按钮脉冲动效，和播放器主题解耦。
- **加强回归检查。** `pnpm test:mineradio-motion` 现在会禁止播放器空 shelf fallback 重新出现，并检查专辑橱窗动效通道。

完整 diff：`git log v0.9.20..v0.9.21`

---

## v0.9.21 — Album-page motion boundary fix

Released: 2026-06-28

### Fixed

- **Stopped empty Mineradio cards from leaking into the player theme.** The player no longer renders blank right-side shelf / ghost cards when there are no playlists, so album-style card motion does not appear inside the player stage.
- **Restored album showcase motion on the album page surface.** Artist detail album showcase cards now own their breathing, sweep, cover-drift, and play-control pulse animations independently from the player theme.
- **Strengthened the regression check.** `pnpm test:mineradio-motion` now forbids the player empty shelf fallback and checks the album showcase motion channels.

Full diff: `git log v0.9.20..v0.9.21`

---

## 0.9.20 — Mineradio 原版动效复刻

发布日期 / Released: 2026-06-28

### 优化与修复

- **对照原版代码重做暗场动效。** 这次读取并参考了 Mineradio 原版 `drawMineradioSplash()`、`makeShelfManager()`、`updateStageLyrics3D()` 和主 `animate()` 循环，把缺失的启动幕、歌单架、歌词和舞台连续动效补回百灵实现。
- **补强启动幕信号动画。** 启动页新增 dust 粒子、横向光束、信号碎片、中心扫描线和信号点扫动，进入前不再只是静态字标。
- **补强歌单架浮动交互。** 歌单卡片现在带持续呼吸、选中浮起、前后景深和播放态 Three.js 联动，更接近原版 `floatMix` / `breathPulse` 的手感。
- **补强歌词与舞台律动。** 歌词区新增可读外发光和粒子河，Three.js 背景粒子、光束、光晕、镜头和 3D shelf 都改为 elapsed-time 驱动。
- **新增 Mineradio 动效回归检查。** `pnpm test:mineradio-motion` 会检查这些关键动效通道，避免以后只留下静态外观。

完整 diff：`git log v0.9.19..v0.9.20`

---

## v0.9.20 — Mineradio original motion fidelity

Released: 2026-06-28

### Improved and Fixed

- **Rebuilt the dark-stage motion against the original source.** This pass read Mineradio's `drawMineradioSplash()`, `makeShelfManager()`, `updateStageLyrics3D()`, and main `animate()` loop, then restored the missing entry, shelf, lyric, and stage motion channels in Lark.
- **Strengthened the entry-screen signal animation.** The splash now includes dust particles, moving streaks, signal shards, a center sweep, and a moving signal blip instead of only a static wordmark.
- **Strengthened playlist-shelf motion.** Shelf cards now breathe continuously, lift when selected, preserve depth layering, and move with the Three.js stage, closer to the original `floatMix` / `breathPulse` feel.
- **Strengthened lyric and stage motion.** The lyric area now has readable outer glow and a particle river, while Three.js particles, beams, aura, camera, and shelf cards are driven by elapsed-time motion.
- **Added a Mineradio motion regression check.** `pnpm test:mineradio-motion` checks the required motion channels so future changes do not regress to a static skin.

Full diff: `git log v0.9.19..v0.9.20`

---

## 0.9.19 — 暗场电台复刻加强

发布日期 / Released: 2026-06-28

### 优化与修复

- **重做 Mineradio 风格启动幕。** 暗场电台现在有中心 wordmark、信号线、暗场网格、粒子背景和「点击进入」入口，支持鼠标点击、Enter 与 Space 进入舞台。
- **补齐歌单架交互。** 3D 歌单架使用真实歌单卡片质感，支持 hover/focus 浮起、方向键切换、滚轮切换和点击打开歌单详情。
- **强化舞台构图。** 封面唱片、播放控制、歌词字幕和右侧歌单架重新排布，避免上一版像普通玻璃卡片播放器。
- **修复低高度桌面遮挡。** 暗场舞台会在矮屏桌面中压缩高度和内距，避免被底部播放栏遮住；移动端继续自动降级为移动播放器。

完整 diff：`git log v0.9.18..v0.9.19`

---

## v0.9.19 — Mineradio stage fidelity pass

Released: 2026-06-28

### Improved and Fixed

- **Reworked the Mineradio-style entry screen.** Mineradio Stage now opens with a centered wordmark, signal line, dark grid, particle backdrop, and click-to-enter affordance with mouse, Enter, and Space support.
- **Completed playlist shelf interaction.** The 3D shelf now uses tangible playlist cards with hover/focus lift, arrow-key selection, wheel selection, and click-through to playlist details.
- **Strengthened the stage composition.** Album art, transport controls, live lyric text, and the right-side shelf were rearranged so the theme reads as a stage instead of a generic glass player.
- **Fixed low-height desktop overlap.** The stage compresses on short desktop viewports so the bottom player no longer covers it; mobile still falls back to the normal mobile player.

Full diff: `git log v0.9.18..v0.9.19`

---

## 0.9.18 — 暗场电台与 Mineradio 致敬效果

发布日期 / Released: 2026-06-28

### 新增与优化

- **新增 PC 端「暗场电台」首页播放样式。** 新主题使用暗场封面光晕、粒子星河、播放态漂移动效和精简播放控制，移动端继续使用现有移动播放器。
- **新增可切换的 3D 歌单架 / 歌词舞台。** 设置页新增独立开关；开启后暗场电台会显示歌词舞台和基于现有歌单数据的 3D 歌单架，关闭后仍保留基础暗场播放器。
- **持久化暗场沉浸开关。** 用户偏好接口、后端归一化和本地缓存都支持 `mineradio_stage_enabled`，跨会话不会丢失设置。
- **补充 Mineradio 借鉴说明。** README 与中文 README 明确说明暗场电台视觉和交互灵感借鉴自 XxHuberrr 的 Mineradio，并标明百灵中的实现是独立适配版本。

完整 diff：`git log v0.9.17..v0.9.18`

---

## v0.9.18 — Mineradio-inspired dark stage

Released: 2026-06-28

### Added and Improved

- **Added the desktop Mineradio Stage home player style.** The new theme uses dark cover glow, a particle field, playback-state drift, and focused transport controls while mobile keeps the existing mobile player.
- **Added a toggleable 3D playlist shelf / lyric stage.** Settings now include an independent switch; when enabled, Mineradio Stage shows a lyric stage and a 3D shelf backed by existing playlist data.
- **Persisted the immersive-stage switch.** User preferences, backend normalization, and local cache now support `mineradio_stage_enabled` so the setting survives refreshes and sessions.
- **Documented the Mineradio inspiration.** README and README_ZH now credit XxHuberrr's Mineradio as the visual and interaction inspiration and clarify that Lark's implementation is a separate adaptation.

Full diff: `git log v0.9.17..v0.9.18`

---

## 0.9.17 — 播放历史与 WMA 扫描修复

发布日期 / Released: 2026-06-22

### 修复与优化

- **修复空播放历史页反复刷新。** 历史页现在用显式加载状态区分“还没加载”和“已加载但为空”，避免没有播放记录时界面持续闪动。
- **修复首次播放不显示历史记录。** 第一次播放歌曲时也会立即插入乐观历史项，最近播放与历史时间线不再等到下一次刷新才出现。
- **补全 WMA 曲库支持。** `.wma` 文件现在会被目录扫描导入，落库 MIME 固定为 `audio/x-ms-wma`，并走现有自动转码播放路径。
- **补齐上传入口的 WMA 选择。** 曲库上传控件允许选择 `.wma` 文件。

完整 diff：`git log v0.9.16..v0.9.17`

---

## v0.9.17 — Playback history and WMA scan fixes

Released: 2026-06-22

### Fixed and Improved

- **Fixed repeated refreshes on an empty playback history.** The history view now tracks loaded state separately from empty results, so an empty timeline no longer keeps reloading and flickering.
- **Fixed the first played song not appearing in history.** Starting playback now prepends an optimistic history entry even when the timeline was empty.
- **Added WMA library support.** `.wma` files are imported during directory scans, stored with `audio/x-ms-wma`, and use the existing automatic transcode playback path.
- **Allowed WMA uploads from the UI.** Library upload controls now expose `.wma` in their file picker accept list.

Full diff: `git log v0.9.16..v0.9.17`

---

## 0.9.16 — 锤子唱机唱针与音量修复

发布日期 / Released: 2026-06-20

### 修复与优化

- **彻底移除锤子唱机唱针黑框。** PC 与移动端唱针改用无边缘污染的唱臂素材，顶帽和底座不再引用带不透明边缘的 `*-original.png`。
- **修正唱针帽与底座同心定位。** 顶帽、底座、唱臂和阴影共享同一个 hub 坐标，避免小圆帽偏离底座面板中心。
- **优化锤子移动主题音量显示。** 当前音量值改为绿色；播放时绿色音量格会轻微脉冲，暂停时保持稳定，并遵守 reduced-motion。
- **新增锤子唱针 CSS 回归检查。** `pnpm test:smartisan-tonearm` 会阻止重新引入污染素材或拆散顶帽/底座中心点。

完整 diff：`git log v0.9.15..v0.9.16`

---

## v0.9.16 — Smartisan tonearm and volume fixes

Released: 2026-06-20

### Fixed and Improved

- **Removed the Smartisan tonearm black box for good.** Desktop and mobile now use the cleaned tonearm asset and no longer reference `*-original.png` layers with opaque edge pixels.
- **Centered the cap and base on the same pivot.** The top cap, base disc, arm, and shadow share one hub coordinate so the small cap stays centered on the base plate.
- **Improved Smartisan mobile volume feedback.** Active volume bars are now green, pulse subtly while playing, stay steady while paused, and respect reduced motion.
- **Added a Smartisan tonearm CSS regression check.** `pnpm test:smartisan-tonearm` prevents reintroducing polluted assets or splitting the cap/base center.

Full diff: `git log v0.9.15..v0.9.16`

---

## 0.9.15 — 锤子唱机唱针定位修复

发布日期 / Released: 2026-06-20

### 修复与优化

- **修复移动端锤子唱机唱针底座压到唱片上。** 唱针底座、阴影、唱臂和顶帽重新使用局部唱针坐标系，底座不再跟随整张唱机台铺开。
- **修复 PC 端唱针帽偏离底座面板。** 顶帽回到右上底座圆盘区域，唱臂继续围绕同一锚点旋转。
- **恢复 Smartisan 唱针原始比例素材。** 分层素材使用 `*-original.png`，避免把短底座图拉伸到整根唱臂高度。

完整 diff：`git log v0.9.14..v0.9.15`

---

## v0.9.15 — Smartisan tonearm alignment fixes

Released: 2026-06-20

### Fixed and Improved

- **Fixed the mobile Smartisan tonearm base overlapping the record.** The base, shadow, arm, and top cap now share a local tonearm coordinate system instead of stretching across the whole deck.
- **Fixed the desktop tonearm cap drifting off the base plate.** The cap is back on the upper-right pivot disc while the arm keeps rotating around the same anchor.
- **Restored the original Smartisan tonearm asset ratios.** Layered assets now use the `*-original.png` files so short base artwork is not stretched to full arm height.

Full diff: `git log v0.9.14..v0.9.15`

---

## 0.9.14 — 奔跑的小猫主题收口修复

发布日期 / Released: 2026-06-15

### 修复与优化

- **移除奔跑的小猫主题里的唱针。** PC 首页该主题现在只保留水彩黑胶、小猫、唱片和播放控制，避免唱针块干扰画面理解。
- **让小猫与唱片同轴运动。** 小猫轨道嵌入唱片旋转层，跟随黑胶一起连续线性旋转，同时保留轻微跑步起伏。
- **修复专辑封面旋转不自然。** 唱片动画固定为 6.8 秒线性循环，不再被播放进度样式更新重建时间轴。
- **修正 PC 端唱盘显示范围。** 唱盘上移并收进场景边界，1024px 和 1440px 宽度下都不会露不全。
- **隐藏该主题的通用右侧 hero 文案。** 避免长标题在 PC 首页被挤压成异常换行，主题内部控制区继续显示曲名、歌手和进度。

完整 diff：`git log v0.9.13..v0.9.14`

---

## v0.9.14 — Running kitten theme cleanup

Released: 2026-06-15

### Fixed and Improved

- **Removed the tonearm from the Running kitten theme.** The desktop home player now focuses on the watercolor vinyl, kitten, record, and transport controls without the unclear needle block.
- **Moved the kitten into the record motion layer.** The kitten now rotates with the vinyl on the same axis while keeping a small running bob.
- **Made album-cover rotation continuous.** The record uses a fixed 6.8 second linear loop so progress updates no longer rebuild the animation timeline.
- **Fixed desktop platter bounds.** The platter is moved upward and kept inside the scene at both 1024px and 1440px desktop widths.
- **Hid generic hero copy for this theme.** Long titles no longer collapse into awkward wrapping beside the themed player; the theme's own console still shows track, artist, and progress.

Full diff: `git log v0.9.13..v0.9.14`

---

## 0.9.13 — 奔跑的小猫动效修正

发布日期 / Released: 2026-06-15

### 修复与优化

- **替换小猫为用户提供的 SVG 轮廓。** 跑猫主题现在使用更清晰的小猫剪影，并保留水彩黑胶场景的纸感和暖色描边。
- **修正小猫运动轨迹。** 小猫改为独立沿外圈轨道奔跑，不再像被绑定在黑胶唱片上；唱片旋转与小猫跑动保持播放态联动。
- **重做唱针结构与播放状态。** 唱针现在有明确的底座、杆身、唱头和针尖，播放时落到唱片上，停止时抬离唱片。
- **上移黑胶唱盘。** 首页播放器里的黑胶视觉位置更靠上，避免主体被底部区域压住。

完整 diff：`git log v0.9.12..v0.9.13`

---

## v0.9.13 — Running kitten motion fixes

Released: 2026-06-15

### Fixed and Improved

- **Replaced the kitten with the supplied SVG silhouette.** The Running kitten theme now uses a clearer kitten shape while keeping the watercolor vinyl paper texture and warm outline.
- **Corrected the kitten motion path.** The kitten now runs on an independent outer track instead of looking attached to the vinyl record; record spin and kitten motion remain tied to playback state.
- **Rebuilt the tonearm states.** The tonearm now has a clear base, wand, cartridge, and needle, drops onto the record while playing, and lifts away while stopped.
- **Moved the vinyl platter upward.** The desktop home player positions the record higher so the visual center is not pressed into the lower area.

Full diff: `git log v0.9.12..v0.9.13`

---

## 0.9.12 — 奔跑的小猫 PC 播放器主题

发布日期 / Released: 2026-06-15

### 新增与修复

- **新增 PC 端「奔跑的小猫」首页播放样式。** 新主题使用水彩风格黑胶场景、小猫外圈奔跑动效、唱针、进度轨道和精简播放控制，移动端主题列表保持不变。
- **修复新主题偏好保存。** 后端用户偏好白名单已支持 `running-kitten`，刷新后不会回退到默认黑胶唱机。
- **优化中宽 PC 布局与低动效模式。** 1024px 桌面宽度下播放器不会被底部播放栏遮挡；开启 reduced-motion 后唱片、小猫轨道和腿部动效会关闭，控制仍可使用。

完整 diff：`git log v0.9.11..v0.9.12`

---

## v0.9.12 — Running kitten desktop player theme

Released: 2026-06-15

### Added and Fixed

- **Added the desktop Running kitten home player style.** The theme uses a watercolor vinyl scene, kitten orbit motion, tonearm, progress rail, and simplified transport controls while leaving the mobile theme list unchanged.
- **Fixed persistence for the new theme.** Backend user preference normalization now accepts `running-kitten`, so refreshing no longer falls back to the default vinyl deck.
- **Improved mid-width desktop layout and reduced motion.** At 1024px desktop widths the player no longer gets covered by the bottom bar; with reduced motion enabled, record, kitten orbit, and step animations stop while controls remain usable.

Full diff: `git log v0.9.11..v0.9.12`

---

## 0.9.2 — 移动端黑胶主题细节修复

发布日期 / Released: 2026-06-09

### 新增与修复

- **新增移动端「复古唱机」播放主题。** 参考移动端主流音乐播放器的黑胶唱机表达，加入大黑胶、唱针、木纹箱体、扬声器网罩、铭牌、旋钮、指示灯和脚垫细节；无封面歌曲也会显示唱片中心标签。
- **新增 PC 端「复古唱机」首页播放样式。** 复刻移动端复古唱机的唱片、唱针、木纹箱体、扬声器格栅、铭牌、旋钮和指示灯细节，并接入同一套用户偏好保存逻辑。
- **统一移动端 mini 播放按钮形态。** 播放按钮恢复为 46×46 正圆，并保持图标居中、触控区域稳定和各主题专属对比度。
- **统一移动端黑胶/唱片动效。** 精密音频、柔光唱片、复古唱机、独立蓝调、舞台玻璃、锤子主题以及磁带转盘统一使用连续线性旋转，避免播放中短暂停顿或不同主题动效不一致。

完整 diff：`git log v0.9.1..v0.9.2`

---

## v0.9.2 — Mobile vinyl theme detail fixes

Released: 2026-06-09

### Added and Fixed

- **Added a mobile Gramophone player theme.** The new theme builds a richer vinyl deck with a large record, tonearm, wood cabinet, speaker grille, nameplate, knob, status light, and feet; tracks without covers still get a record-center label.
- **Added a desktop Gramophone home player style.** The desktop style carries over the record, tonearm, wood cabinet, speaker grille, nameplate, knob, and status light details, and persists through the same user preference path.
- **Unified the mobile mini-player play button shape.** The play button is back to a centered 46×46 circular control while keeping each theme's contrast tokens.
- **Unified mobile vinyl and record motion.** Precision Audio, Soft Vinyl, Gramophone, Indiewave, Stage Glass, Smartisan, and cassette reels now use the same continuous linear spin guard to avoid stutter and theme-by-theme motion drift.

Full diff: `git log v0.9.1..v0.9.2`

---

## 0.9.1 — 移动端播放控制修复

发布日期 / Released: 2026-06-09

### 修复

- **修复移动端 mini 播放器按钮对比度。** 播放、下一首和队列按钮改用移动端专用控制 token，浅色和暗色主题下都能保持清晰可见。
- **修复移动端黑胶旋转卡顿。** 黑胶、唱片和磁带转盘统一使用连续线性旋转动画，播放时不再反复重建动画时间轴导致短暂停顿。

完整 diff：`git log v0.9.0..v0.9.1`

---

## v0.9.1 — Mobile playback control fixes

Released: 2026-06-09

### Fixed

- **Fixed mobile mini-player control contrast.** Play, next, and queue controls now use dedicated mobile control tokens so they stay visible in both light and dark themes.
- **Fixed mobile vinyl rotation stutter.** Vinyl, record, and cassette reel visuals now share a continuous linear spin animation instead of repeatedly rebuilding the animation timeline while playing.

Full diff: `git log v0.9.0..v0.9.1`

---

## 0.9.0 — 移动端播放器与歌词体验升级

发布日期 / Released: 2026-06-09

### 新增与优化

- **重构移动端播放器主题体验。** 精密音频、柔光唱片、独立蓝调、iPod、舞台玻璃、蓝色光盘和锤子主题统一补齐移动端播放视觉、动效和控制栏可读性，浅色/深色主题的播放按钮不再反色失衡。
- **优化歌词偏移入口。** 歌词偏移不再写入数据库，也不再常驻遮挡歌词区；现在与歌词候选放在同一个歌词工具面板中，通过「选择歌词 / 歌词偏移」tab 切换，PC 和移动端一致。
- **收敛沉浸式歌词阅读轴。** 取消 upcoming 歌词从右侧进入再切到左侧的横向漂移，改为常规音乐播放器的单一左侧阅读轴，保留当前行渐变、纵深透明度和滚动锚点。
- **修复歌词偏移生效问题。** 负偏移不再被截断到 0，换歌或切换歌词候选也不会自动清空偏移，当前会话内调整会持续生效。

完整 diff：`git log v0.8.19..v0.9.0`

---

## v0.9.0 — Mobile player and lyrics experience upgrade

Released: 2026-06-09

### Added and Improved

- **Reworked mobile player theme UX.** Precision Audio, Soft Vinyl, Indiewave, iPod, Stage Glass, Blue Halo, and Smartisan themes now share clearer mobile playback visuals, motion, and control contrast across light and dark themes.
- **Moved lyrics offset into the lyrics tools panel.** Lyrics offset is no longer stored in the database and no longer stays pinned over the lyrics area; it now lives next to lyric candidates behind Candidates / Offset tabs on both desktop and mobile.
- **Stabilized immersive lyrics reading.** Upcoming lines no longer shift from right-aligned depth into left-aligned active text. Immersive lyrics now use a single left reading axis while keeping active-line gradients, depth opacity, and scroll anchoring.
- **Fixed lyrics offset behavior.** Negative offsets are no longer clamped back to zero, and changing songs or lyric candidates no longer clears the current session offset.

Full diff: `git log v0.8.19..v0.9.0`

---

## 0.8.19 — 移动端导航与历史记录修复

发布日期 / Released: 2026-06-09

### 修复

- **收敛移动端个人入口。** 移动端顶部不再在各页面显示账户菜单，个人相关入口统一放到「我的」页；桌面端顶部账户菜单保持不变。
- **修复播放历史按钮换行。** 历史记录单曲条目的操作区从固定 4 列网格改为紧凑单行操作栏，播放、重播、下一首、收藏、离线、加入歌单和分享按钮不会再因为数量变化换行。
- **增强移动端播放器主题可读性。** 精密音频的播放控制改为暖色高对比 token，独立蓝调的底部控制区改为更贴合蓝白主题的浅色面板。

完整 diff：`git log v0.8.18..v0.8.19`

---

## v0.8.19 — Mobile navigation and history fixes

Released: 2026-06-09

### Fixes

- **Consolidated mobile account entry points.** Mobile no longer shows the account menu in page headers; account-related actions live under the My page, while the desktop top-bar account menu is unchanged.
- **Fixed playback-history action wrapping.** Single-track history entries now use a compact one-line action strip instead of a fixed four-column grid, so play, restart, play-next, favorite, offline, playlist, and share actions stay on one row.
- **Improved mobile player theme readability.** Precision Audio playback controls now use warm high-contrast tokens, and Indiewave uses a lighter blue-white lower control panel that matches the theme.

Full diff: `git log v0.8.18..v0.8.19`

---

## 0.8.18 — 移动端播放器主题细节修复

发布日期 / Released: 2026-06-09

### 修复

- **统一移动端播放器主题配色。** 展开播放器的标题、作者/专辑、顶栏、操作按钮、播放控制、进度条和音量条统一读取移动端播放器可读性 token，浅色主题不再文字偏暗或控制按钮发灰。
- **补齐各主题播放动效。** 精密音频加入 VU 脉冲，独立蓝调保留唱片旋转并加入封套轻微浮动，蓝色光盘/磁带加入磁带轮和 VU 动效，锤子主题唱片旋转在移动端播放态下稳定生效。
- **收紧移动端布局细节。** 底部导航按实际 tab 数居中分配，曲库列表在移动端隐藏挤压的表头列，并在歌曲行补充 `艺术家 · 专辑` 信息。
- **尊重系统减少动态效果。** 开启 reduced-motion 后，移动端播放器主视觉旋转、VU、EQ 和进度闪光都会关闭。

完整 diff：`git log v0.8.17..v0.8.18`

---

## v0.8.18 — Mobile player theme polish

Released: 2026-06-09

### Fixes

- **Unified expanded mobile player colors.** Titles, artist/album text, top bar, action buttons, playback controls, progress, and volume now read from a single mobile player readability token layer, so light themes no longer render controls or text too dim.
- **Restored per-theme playing motion.** Precision Audio now has VU pulse, Indiewave keeps vinyl rotation with subtle sleeve float, Blue Halo/cassette gets reel and VU motion, and Smartisan Classic record rotation now stays active while playing on mobile.
- **Tightened mobile layout details.** Bottom navigation columns follow the actual tab count, and the mobile library list hides cramped desktop headers while showing `artist · album` metadata inside each song row.
- **Respected reduced-motion settings.** Mobile player rotations, VU/EQ animation, and progress glints are disabled when reduced motion is enabled.

Full diff: `git log v0.8.17..v0.8.18`

---

## 0.8.17 — 移动端播放器主题改造

发布日期 / Released: 2026-06-09

### 优化

- **重做移动端播放器主题主视觉。** 独立蓝调还原 PC 端唱片封套 + 滑出黑胶效果，Ipod 移植 PC 端 iPod 视觉，蓝色光环改为 PC 端磁带卡座风格。
- **保留并清理现有主题。** 柔光唱片、舞台玻璃和锤子经典保留原有方向；舞台玻璃移除左右声音图标和封面下方点阵，锤子经典移除顶部矩形条并稳定唱片旋转。
- **统一移动端布局和交互验收。** 展开播放器在 390px 移动视口下无横向滚动，保留音量、进度、歌词、队列和返回交互，并让无封面/默认状态尽量使用黑胶唱片视觉。

完整 diff：`git log v0.8.16..v0.8.17`

---

## v0.8.17 — Mobile player theme refresh

Released: 2026-06-09

### Improvements

- **Reworked mobile player theme visuals.** Indiewave now restores the desktop album-sleeve plus sliding-vinyl treatment, Ipod ports the desktop iPod visual, and Blue halo moves to a cassette-deck style based on the desktop cassette player.
- **Kept and cleaned existing themes.** Soft vinyl, Stage glass, and Smartisan classic keep their original direction; Stage glass drops the side speaker icons and lower dots, while Smartisan classic removes the top rectangle and stabilizes record rotation.
- **Tightened mobile layout and interaction checks.** The expanded player avoids horizontal overflow at a 390px mobile viewport, keeps volume, progress, lyrics, queue, and back interactions, and uses a vinyl-oriented default/no-cover presentation where appropriate.

Full diff: `git log v0.8.16..v0.8.17`

---

## 0.8.16 — 浅色主题歌词沉浸效果修复

发布日期 / Released: 2026-06-08

### 修复

- **修复浅色主题下沉浸歌词过暗的问题。** 沉浸歌词不再强制使用黑底白字，当前行、上下文歌词、背景和阴影都改为读取主题 token。
- **当前歌词行改为主题渐变。** 已唱部分使用 `text -> accent -> highlight` 的主题渐变，未唱部分保留主题文字的低透明态。
- **降低封面背景虚化强度。** 专辑封面层更清晰，仍保留柔和沉浸背景，不再糊成暗色块。

完整 diff：`git log v0.8.15..v0.8.16`

---

## v0.8.16 — Light-theme immersive lyrics fix

Released: 2026-06-08

### Fixes

- **Fixed immersive lyrics looking too dark in light themes.** Immersive lyrics no longer force a black-stage/white-text treatment; active text, surrounding lines, backdrop, and shadows now read from theme tokens.
- **Changed the active lyric line to a themed gradient.** Sung text now uses a `text -> accent -> highlight` gradient, while unsung text keeps the theme text color at lower opacity.
- **Reduced cover backdrop blur.** Album artwork remains more recognizable while still acting as a soft immersive backdrop.

Full diff: `git log v0.8.15..v0.8.16`

---

## 0.8.15 — Spotify 风格歌词滚动修正

发布日期 / Released: 2026-06-08

### 优化

- **重做沉浸式歌词的行级层次。** 当前行锚定在视图约 38% 位置，上下文按距离切换字号、透明度和左右对齐，形成更接近 Spotify 的纵深滚动效果。
- **增强当前歌词行的播放进度高亮。** 当前行使用白色/半透明分段渐变表现已唱与未唱部分；现有歌词源没有逐词时间时，按当前行到下一行的时间进度平滑过渡。
- **优化封面背景取色与移动端适配。** 沉浸背景会从封面采样主色并混入深色层，手机端保留可读字号、渐变遮罩和自由拖动歌词交互。

完整 diff：`git log v0.8.13..v0.8.15`

---

## v0.8.15 — Spotify-style lyrics scrolling fix

Released: 2026-06-08

### Improvements

- **Reworked immersive lyrics line depth.** The active line is anchored around 38% of the view, while surrounding lines shift size, opacity, and alignment by distance for a Spotify-like scrolling depth.
- **Enhanced active-line progress highlighting.** The active line now uses a white/translucent split gradient for sung versus upcoming text; when lyrics do not include word timing, Lark derives a smooth line-level progress from the next timed lyric.
- **Improved cover-tinted backdrop and mobile fit.** Immersive mode samples the cover tone into a dark backdrop while keeping readable mobile typography, fade masks, and free lyrics dragging intact.

Full diff: `git log v0.8.13..v0.8.15`

---

## 0.8.13 — 沉浸式歌词显示

发布日期 / Released: 2026-06-08

### 新功能

- **新增沉浸式歌词显示效果。** 全屏歌词页参考主流歌词应用，当前句清晰突出，上下文歌词以低透明度和虚化退后，背景继续使用封面与主题色承托。
- **新增个人歌词显示选项。** 个人设置中可以在“沉浸景深”和“经典列表”之间切换，偏好按用户保存。
- **保留歌词自由拖动交互。** 关闭“跟随歌词拖动播放”后仍可自由滚动阅读，只能通过居中行右侧按钮从该句播放；沉浸模式也为该按钮保留触控空间。

完整 diff：`git log v0.8.12..v0.8.13`

---

## v0.8.13 — Immersive lyrics display

Released: 2026-06-08

### Features

- **Added an immersive lyrics display.** The fullscreen lyrics view now follows mainstream lyrics-app treatment: the active line is crisp and prominent, surrounding lyrics recede with lower opacity and blur, and the cover/theme backdrop carries the mood.
- **Added a personal lyrics display preference.** Each user can choose between “Immersive depth” and “Classic list” in Profile settings.
- **Preserved free lyrics scrolling.** When “Follow playback while dragging lyrics” is disabled, users can still scroll freely and only the centered-line play button seeks; immersive mode reserves touch space for that button.

Full diff: `git log v0.8.12..v0.8.13`

---

## 0.8.12 — 侧栏选中态流光增强

发布日期 / Released: 2026-06-08

### 修复

- **增强侧栏当前页面动画的可见性。** 将上一版不明显的 1px 渐变位移改成沿主题边框环绕的流光高光。
- **修复移动端仍引用旧动画名的问题。** 底部导航选中态现在和桌面侧栏使用同一套主题流光边框。
- **继续遵循主题色与减少动态效果。** 高光颜色来自主题 token，系统减少动态效果开启时保持静态边框。

完整 diff：`git log v0.8.11..v0.8.12`

---

## v0.8.12 — Stronger sidebar active-state motion

Released: 2026-06-08

### Fixes

- **Made the sidebar active animation visibly perceptible.** The previous subtle 1px gradient shift is replaced with a theme-colored glint that travels around the active border.
- **Fixed the mobile nav override still referencing the old animation name.** Mobile bottom navigation now shares the same themed active-border treatment.
- **Kept theme and reduced-motion support.** The glint uses theme tokens, and reduced-motion mode keeps a static themed border.

Full diff: `git log v0.8.11..v0.8.12`

---

## 0.8.11 — 侧栏选中态动效优化

发布日期 / Released: 2026-06-08

### 优化

- **侧栏当前页面标识升级为流动渐变边框。** 选中态不再使用静态高亮，改为跟随主题色的低强度滚动边框。
- **保持主题色一致性。** 渐变颜色全部来自主题 token，并兼容 `smartisan-classic` 与移动端底部导航。
- **支持减少动态效果。** 系统开启减少动态效果时，选中边框停止动画，保留静态主题边框。

完整 diff：`git log v0.8.10..v0.8.11`

---

## v0.8.11 — Sidebar active-state motion polish

Released: 2026-06-08

### Improvements

- **Upgraded the sidebar active indicator to a flowing gradient border.** The selected page now uses a subtle theme-aware animated border instead of a static highlight.
- **Kept colors aligned with themes.** The gradient is driven by theme tokens and supports `smartisan-classic` plus the mobile bottom nav.
- **Respects reduced motion.** When reduced motion is enabled, the active border stays static while preserving the themed treatment.

Full diff: `git log v0.8.10..v0.8.11`

---

## 0.8.10 — 跨设备继续收听与曲库最新修复

发布日期 / Released: 2026-06-08

### 修复

- **修复跨设备继续收听只剩单曲的问题。** PC B 即使没有开启本机“启动时恢复播放队列”，点击继续收听也会使用 PC A 最近保存的完整播放 session。
- **空闲客户端不再清空服务器队列。** 未开始播放的设备启动时不会因为本机没有 current song 而删除其他设备保存的播放队列。
- **修复 queue/source 同步竞态。** 播放专辑、歌手或歌单时会把完整队列和来源上下文同一拍写入 session，避免后续保存把 source 清掉。
- **修复最近播放污染曲库最新的问题。** 播放状态不再刷新歌曲库存更新时间，曲库列表按入库时间排序，最近播放只进入播放历史。
- **澄清设置文案。** “保留播放队列”改为“启动时恢复播放队列”，明确它只控制本机启动自动恢复，不影响跨设备继续收听。

完整 diff：`git log v0.8.9..v0.8.10`

---

## v0.8.10 — Cross-device continue and library latest fixes

Released: 2026-06-08

### Fixes

- **Fixed cross-device continue restoring only one track.** PC B now uses PC A's latest full playback session when clicking continue, even if local launch-time queue restore is disabled.
- **Stopped idle clients from clearing the server queue.** A device with no current song no longer deletes another device's saved playback queue during startup.
- **Fixed the queue/source sync race.** Album, artist, and playlist playback now saves the full queue and source context in the same action, preventing later saves from clearing the source.
- **Fixed recently played songs leaking into library latest.** Playback state no longer refreshes song inventory timestamps, and the library list sorts by import time while recent playback stays in playback history.
- **Clarified the setting copy.** “Keep playback queue” is now “Restore queue on launch,” making clear that it controls local startup behavior only.

Full diff: `git log v0.8.9..v0.8.10`

---

## 0.8.9 — 播放历史与队列体验重构

发布日期 / Released: 2026-06-07

### 新功能

- **新增播放历史时间线。** 历史页按播放事件展示收听轨迹，支持日历和日期筛选，并适配移动端底部导航。
- **新增播放历史保留天数设置。** 站点设置可以配置历史记录保留天数，`0` 表示永久保留。

### 修复

- **分离曲库与播放行为。** 曲库继续只表达歌曲来源和库存，最近播放不再作为曲库入口的隐式逻辑。
- **统一播放队列与来源 session。** 队列、当前歌曲和专辑/歌手/歌单来源保存到同一个 session，旧 source 记录只用于迁移后删除，避免重启后只剩最近一首。
- **保留真实用户队列。** 重启和从历史续播时优先恢复保存的 `song_ids/current_id`，source 只作为上下文和兜底重建依据。

完整 diff：`git log v0.8.8..v0.8.9`

---

## v0.8.9 — Playback history and queue UX overhaul

Released: 2026-06-07

### Features

- **Added a playback history timeline.** The History view now shows listening events with calendar and date filtering, including mobile bottom-nav support.
- **Added playback history retention settings.** Site settings can retain history for a fixed number of days, with `0` meaning forever.

### Fixes

- **Separated library inventory from playback behavior.** The Library remains source and inventory management; recent plays no longer leak into library behavior.
- **Unified playback queue and source session storage.** Queue, current song, and album/artist/playlist context now share one session; legacy source records are migration-only and then deleted.
- **Preserved the real user queue.** Restart and history resume prefer saved `song_ids/current_id`; source context is only fallback reconstruction.

Full diff: `git log v0.8.8..v0.8.9`

---

## 0.8.7 — 专辑歌手同步修复

发布日期 / Released: 2026-06-06

### 修复

- **修复单艺人专辑的歌曲歌手同步。** 当专辑艺人已经改正确、但专辑内歌曲艺人仍统一停留在错误水印或旧值时，再次写入专辑元信息会同步修正每首歌的 `artist` 标签和歌曲行。
- **允许专辑元信息按当前字段重新写入。** 专辑编辑弹窗在勾选确认后可以重新写入当前专辑字段，用于修复源文件或歌曲行与界面显示不一致的半同步状态。

完整 diff：`git log v0.8.6..v0.8.7`

---

## v0.8.7 — Album artist sync fix

Released: 2026-06-06

### Fixes

- **Fixed song artist sync for single-artist albums.** When the album artist is already correct but every song in the album still has the same wrong watermark or stale artist, writing album metadata now updates each file's `artist` tag and the song rows.
- **Allowed album metadata to be rewritten with current fields.** The album metadata dialog can now write the current album fields after confirmation, which repairs half-synced source files or song rows.

Full diff: `git log v0.8.6..v0.8.7`

---

## 0.8.6 — 移动端播放体验与元信息写回修复

发布日期 / Released: 2026-06-06

### 新功能

- **重做移动端首页与播放界面。** 移动端新增更精致的迷你播放器、展开播放页、音效面板和首页信息层级，吸收桌面首页播放器的视觉效果，同时保留桌面端现有布局。

### 修复

- **修复专辑元信息写回。** 在专辑页编辑专辑名、专辑歌手、年份等信息时，会同步写回对应歌曲文件和歌曲记录，和单曲元信息编辑保持一致。
- **增强 WAV 元信息写回可靠性。** WAV `LIST/INFO` 写回改为流式重写，避免大文件整文件读入，并修复 chunk 解析和短写边界处理。

完整 diff：`git log v0.8.5..v0.8.6`

---

## v0.8.6 — Mobile playback polish and metadata writeback fixes

Released: 2026-06-06

### Features

- **Redesigned the mobile home and playback experience.** Mobile now has a more polished mini player, expanded now-playing view, sound panel, and home hierarchy, borrowing the desktop home player treatment while preserving the existing desktop layout.

### Fixes

- **Fixed album metadata writeback.** Editing album title, album artist, year, and related fields from the album page now writes the changes back to the matching audio files and song records, matching single-track metadata editing.
- **Hardened WAV metadata writeback.** WAV `LIST/INFO` updates now rewrite files as a stream instead of reading the full file into memory, with safer chunk parsing and short-write handling.

Full diff: `git log v0.8.5..v0.8.6`

---

## 0.8.5 — 后端并发与预热修复

发布日期 / Released: 2026-06-06

### 修复

- **限制曲库监听导入并发。** 文件监听事件改为固定 worker 队列处理，避免大量文件写入时无限创建导入 goroutine，并在停止监听时通过 context 取消后台导入。
- **修复转码预热生命周期。** 转码预热 reservation 与 shutdown 等待绑定，完成后释放 warm lease，避免同一路径预热被旧 lease 阻塞。
- **修复内存 KV 关闭竞态。** `MemoryStore.Close` 改为并发安全，重复或并发关闭不会触发关闭已关闭 channel 的 panic。

### 维护

- **减少在线 provider 热路径分配。** HTML 清理和年份解析复用包级正则，Kuwo 歌词格式化直接写入 builder。

完整 diff：`git log v0.8.4..v0.8.5`

---

## v0.8.5 — Backend concurrency and warmup fixes

Released: 2026-06-06

### Fixes

- **Bounded library watcher imports.** File watcher events now flow through a fixed worker queue, avoiding unbounded import goroutines during large writes and canceling background imports when watchers stop.
- **Fixed transcode warmup lifecycle.** Transcode warmup reservations are tied to shutdown waiting and release the warm lease on completion, preventing stale leases from blocking later warmups for the same path.
- **Fixed memory KV close races.** `MemoryStore.Close` is now concurrent-safe, so repeated or concurrent closes cannot panic by closing an already closed channel.

### Maintenance

- **Reduced online provider hot-path allocations.** HTML cleanup and year parsing reuse package-level regexps, and Kuwo lyric formatting writes directly to the builder.

Full diff: `git log v0.8.4..v0.8.5`

---

## 0.8.4 — 歌词拖动播放跟随开关

发布日期 / Released: 2026-06-05

### 新功能

- **新增个人歌词拖动播放跟随开关。** 用户可以在个人设置中关闭“跟随歌词拖动播放”，关闭后滚动歌词只用于阅读，不会自动调整播放进度，并可通过当前居中行右侧按钮从该句播放；开启后保持原来的拖动即跳转交互且隐藏该按钮。

### 修复

- **避免关闭开关后残留滚动定时器触发跳转。** 切换为自由阅读模式时会清理待执行的歌词 seek，歌词高亮保持原有行为，歌词行本身不会触发跳转。

完整 diff：`git log v0.8.3..v0.8.4`

---

## v0.8.4 — Lyric drag playback-follow toggle

Released: 2026-06-05

### Features

- **Added a personal lyric drag playback-follow toggle.** Users can turn off lyric drag seeking in profile settings so scrolling lyrics is only for reading and does not change playback progress, then use the centered-line play button to start from that line; turning it on keeps the previous drag-to-seek behavior and hides that button.

### Fixes

- **Prevented pending lyric scroll timers from seeking after the toggle is disabled.** Switching to free-reading mode clears any queued lyric seek while keeping lyric highlighting intact; lyric lines no longer seek unless the dedicated play button is clicked.

Full diff: `git log v0.8.3..v0.8.4`

---

## 0.8.3 — 曲库与专辑筛选区避让修复

发布日期 / Released: 2026-06-05

### 修复

- **修复用户菜单展开时遮挡曲库/专辑控件。** 曲库操作区、专辑歌手筛选和艺术家首字母筛选改为标题下方左对齐，避免落在右上角用户菜单浮层正下方。

完整 diff：`git log v0.8.2..v0.8.3`

---

## v0.8.3 — Library and album filter overlap fix

Released: 2026-06-05

### Fixes

- **Fixed the user menu covering library and album controls.** Library actions, album artist filtering, and artist initial filtering now align below the title on the left instead of sitting under the top-right user menu popover.

Full diff: `git log v0.8.2..v0.8.3`

---

## 0.8.2 — 曲库与专辑界面布局修复

发布日期 / Released: 2026-06-05

### 修复

- **修复曲库和专辑页面顶部区域挤压错位。** 顶栏搜索、离线状态和用户菜单现在使用稳定列布局，中等宽度下曲库操作区和专辑筛选器会主动换行。
- **修复移动端用户菜单触控区偏小。** 头像入口恢复到 44px 以上，搜索建议项也保持可点击高度，降低误触概率。

### 维护

- **分批拆分 `App.tsx`。** 抽出卡片网格、分页、用户菜单、鉴权页、播放列表弹窗、元数据编辑器和通用工具函数，降低后续维护风险。

完整 diff：`git log v0.8.1..v0.8.2`

---

## v0.8.2 — Library and album layout fixes

Released: 2026-06-05

### Fixes

- **Fixed cramped top areas on library and album views.** Topbar search, offline status, and user menu now use stable columns, while library actions and album filters wrap on medium-width screens.
- **Fixed undersized mobile user menu hit target.** The avatar trigger is back above 44px, and search suggestion rows keep a tappable height.

### Maintenance

- **Split `App.tsx` in batches.** Extracted card grids, pagination, user menu, auth view, playlist dialogs, metadata editor, and shared utility helpers to reduce maintenance risk.

Full diff: `git log v0.8.1..v0.8.2`

---

## 0.8.0 — 元信息编辑器可用性增强

发布日期 / Released: 2026-06-03

### 新功能

- **新增从文件路径解析元信息候选。** 单曲和专辑元信息编辑器会优先给出本地路径解析候选，适合现有音频标签已经错误、线上匹配关键词不可靠的场景。

### 修复

- **修复专辑元信息编辑难以手动输入。** 编辑器现在显式聚焦第一个可编辑字段，并约束上传封面控件的点击区域，避免透明文件输入影响其它字段。
- **替换元信息写入浏览器确认弹窗。** 二次确认改为应用内浮动弹窗，移动端使用底部 sheet，并支持键盘取消和焦点循环。
- **修正音轨号文件名解析。** `01 - 歌名` 这类路径不再把 `01` 误当作歌手，专辑候选也能从多碟目录推断专辑名和专辑艺人。

完整 diff：`git log v0.7.29..v0.8.0`

---

## v0.8.0 — Metadata editor usability improvements

Released: 2026-06-03

### Features

- **Added file-path metadata candidates.** Song and album metadata editors now surface local path-derived candidates first, useful when existing audio tags are wrong and online matching starts from unreliable keywords.

### Fixes

- **Fixed album metadata fields being hard to edit manually.** The editor now focuses the first editable field and confines the cover upload hit area so the transparent file input cannot interfere with other fields.
- **Replaced browser writeback confirmation.** The final confirmation now uses an in-app floating dialog, with a mobile bottom sheet plus keyboard cancel and focus cycling.
- **Fixed track-number filename parsing.** Paths like `01 - Title` no longer treat `01` as the artist, and album candidates can infer album title and album artist from multi-disc folders.

Full diff: `git log v0.7.29..v0.8.0`

---

## 0.7.29 — 移动端弹窗体验修复

发布日期 / Released: 2026-06-03

### 修复

- **修复歌词页元信息编辑弹窗移动端闪烁。** 编辑器改为头部、内容滚动区、底部操作三段式布局，并取消打开时自动聚焦输入框，避免软键盘触发布局反复重算。
- **修复元信息编辑底部操作不可达。** 候选和结果列表在移动端不再嵌套抢滚动，确认与写入按钮固定在弹窗底部区域。
- **优化定时关闭弹窗适配。** 桌面端改为紧凑双列布局，移动端改为底部 sheet，内容区单独滚动并保留安全区。
- **补齐移动播放器定时入口。** 移动端自定义播放器操作区新增定时关闭按钮，和桌面控制栏共享同一套定时状态。

完整 diff：`git log v0.7.28..v0.7.29`

---

## v0.7.29 — Mobile dialog UX fixes

Released: 2026-06-03

### Fixes

- **Fixed metadata editor flicker on mobile lyrics view.** The editor now uses fixed header, scrollable body, and fixed action rows, and no longer auto-focuses the title field on open.
- **Fixed unreachable metadata editor actions.** Candidate and result lists no longer compete for nested scrolling on mobile, keeping confirmation and writeback actions reachable.
- **Improved sleep timer dialog responsiveness.** Desktop now uses a compact two-column layout, while mobile uses a safe-area-aware bottom sheet with a dedicated scroll body.
- **Added the sleep timer entry to mobile player themes.** The custom mobile player action row now exposes the same sleep timer state as the desktop control bar.

Full diff: `git log v0.7.28..v0.7.29`

---

## 0.7.27 — 源文件元信息回写编辑器

发布日期 / Released: 2026-06-03

### 新功能

- **新增单曲/专辑元信息编辑器。** 歌词页可编辑单曲标题、歌手、专辑、年份和封面；专辑页可批量编辑专辑名、专辑艺人、年份和封面。
- **支持直接回写源音频文件。** 新增基于 `go.senan.xyz/taglib` 的 MP3/FLAC/M4A/OGG/WAV 等 Tag/封面回写；WAV 文本字段继续沿用内置 RIFF INFO 写入逻辑。
- **支持在线候选和手动输入。** 单曲使用在线歌曲候选，专辑使用在线专辑候选；用户也可以完全手动输入字段和封面 URL/上传封面。

### 体验与安全

- **增加二次确认。** 写入前必须勾选“确认修改源文件”，点击保存后还会再次弹出最终确认。
- **写入结果逐文件反馈。** 保存后展示已写入、跳过、失败的文件明细；CUE 虚拟曲目按真实音频文件去重写入。
- **封面缓存即时刷新。** 写入封面后返回 cover version，前端自动绕过旧封面缓存。

完整 diff：`git log v0.7.26..v0.7.27`

---

## v0.7.27 — Source metadata writeback editor

Released: 2026-06-03

### Features

- **Added song and album metadata editors.** The lyrics view can edit song title, artist, album, year, and cover; the album page can batch-edit album title, album artist, year, and cover.
- **Writes directly to source audio files.** Added `go.senan.xyz/taglib`-based tag/artwork writeback for MP3, FLAC, M4A, OGG, WAV, and related formats; WAV text fields keep using Lark's built-in RIFF INFO writer.
- **Supports candidates and manual entry.** Songs use online song candidates, albums use online album candidates, and users can still enter fields, cover URLs, or uploaded covers manually.

### UX and safety

- **Added two-step confirmation.** Users must explicitly confirm source-file modification, then accept a final confirmation before writing.
- **Shows per-file results.** The result list reports updated, skipped, and failed files; CUE virtual tracks are deduplicated by their real audio file.
- **Refreshes cover cache immediately.** Cover writeback returns a cover version so the frontend bypasses stale cached artwork.

Full diff: `git log v0.7.26..v0.7.27`

---

## 0.7.26 — CUE 异常格式兼容修复

发布日期 / Released: 2026-06-03

### 修复

- **修复无音频轨 CUE 导致扫描报黄。** `TRACK ... MODE1/2352` 等非音频 CUE 现在会被静默跳过，不再报告 `cue sheet has no audio tracks`。
- **避免坏 CUE 拦截真实整轨音频。** 没有 `TRACK ... AUDIO` 的 CUE 不再把 `FILE` 指向的音频标记为已由 CUE 接管，真实的 `CDImage.ape/flac/wav` 会继续按普通音频扫描。
- **兼容 CUE 中的 Unicode 空白。** CUE 分词现在使用 Unicode 空白识别，能处理全角空格、NBSP 等异常空白字符。

完整 diff：`git log v0.7.25..v0.7.26`

---

## v0.7.26 — CUE malformed format compatibility

Released: 2026-06-03

### Fixes

- **Fixed scan warnings from CUE files without audio tracks.** Non-audio CUE sheets such as `TRACK ... MODE1/2352` are now skipped quietly instead of reporting `cue sheet has no audio tracks`.
- **Prevented malformed CUE sheets from blocking real image audio.** CUE files without `TRACK ... AUDIO` no longer mark their `FILE` targets as CUE-managed, so real `CDImage.ape/flac/wav` files continue to scan normally.
- **Accepted Unicode whitespace in CUE sheets.** CUE tokenization now recognizes Unicode whitespace, including full-width spaces and NBSP.

Full diff: `git log v0.7.25..v0.7.26`

---

## 0.7.25 — 歌手首字母检索与封面兜底

发布日期 / Released: 2026-06-03

### 新功能

- **新增歌手名称归一与首字母检索。** 扫描与启动时会归并 `2.周杰伦`、`12.周杰伦`、`蔡依林_周杰伦` 等异常歌手名，并为歌手记录保存拼音/字母首字母。
- **新增歌手列表首字母筛选。** 歌手页现在支持 A-Z/# 检索；可点击字母来自全曲库歌手 initials，不受当前分页影响。

### 修复

- **修复缺封面导致播放器黑图。** 歌曲、专辑、歌手和公开分享封面缺失时，Web API 返回静态唱片兜底图，不再让播放控制栏收到 404。
- **补齐播放器主题封面失败兜底。** PC 和移动端播放器主题在封面图片加载失败时会回退到唱片/主题占位，避免锤子唱机、移动播放器和控制栏出现空图。

完整 diff：`git log v0.7.24..v0.7.25`

---

## v0.7.25 — Artist initials search + cover fallback

Released: 2026-06-03

### Features

- **Added artist-name normalization and initials indexing.** Startup and scans merge abnormal artist names such as `2.周杰伦`, `12.周杰伦`, and `蔡依林_周杰伦`, and persist pinyin/letter initials on artist records.
- **Added artist initials filtering.** The artist page now supports A-Z/# filtering; enabled initials are computed from the full library independently from the current page.

### Fixes

- **Fixed missing covers leaving player artwork blank.** Song, album, artist, and public-share cover APIs now return a static record fallback when no real cover exists instead of returning 404 to the web player.
- **Completed player-theme image fallbacks.** Desktop and mobile player themes now fall back to record/theme placeholders when artwork image loading fails, covering Smartisan decks, mobile players, and control-bar artwork.

Full diff: `git log v0.7.24..v0.7.25`

---

## 0.7.24 — 曲库缓存与模块拆分优化

发布日期 / Released: 2026-06-03

### 新功能

- **新增 DDIA 风格曲库缓存优化。** 歌曲、专辑、歌手、歌单和每日推荐的热路径现在复用结构化缓存、计数缓存和 singleflight 去重，降低 9000+ FLAC 曲库下的歌手专辑/曲目加载超时风险。
- **拆分后端曲库服务模块。** 原先超大的 `service.go` 拆分为缓存、目录、封面、文件夹、歌词、元数据、播放、扫描、设置和用户状态等模块，保留原有公共 API。

### 改进

- **前端应用类型与工具函数拆分。** `App.tsx` 的视图类型、常量和通用工具提取到独立文件，降低主组件维护成本。
- **SQLite 与缓存运行参数更稳健。** SQLite 连接池默认收敛为较保守配置，并提供 `LARK_SQLITE_MAX_OPEN_CONNS` / `LARK_SQLITE_MAX_IDLE_CONNS` 给低内存设备调节。

### 修复

- **保持缓存命中后的播放状态新鲜。** 缓存的歌曲列表只保存稳定曲库结构，每次读取重新叠加收藏、播放次数、最近播放和续播位置，避免 `MarkPlayed`/播放进度不触发大范围缓存失效时返回旧用户态。
- **修复 Needs lyrics 判断。** 智能歌单现在使用 `has_lyrics` 元数据字段判断缺歌词状态，避免把已检测到内嵌歌词但正文延迟加载的歌曲误判为缺歌词。
- **避免分层刷新旧请求覆盖新状态。** 前端 `refreshAll` 在每层请求返回后检查 generation，减少 80ms/300ms 分层加载带来的 stale UI 写回。

完整 diff：`git log v0.7.23..v0.7.24`

---

## v0.7.24 — Library cache optimization + module split

Released: 2026-06-03

### Features

- **Added DDIA-style library cache optimization.** Hot song, album, artist, playlist, and daily-mix paths now reuse structural caches, count caches, and singleflight deduplication to reduce artist album/song load timeouts on 9000+ FLAC libraries.
- **Split the backend library service modules.** The formerly large `service.go` is split into cache, catalog, cover, folder, lyrics, metadata, playback, scan, settings, and user-state modules while preserving the public API.

### Improvements

- **Extracted frontend app types and helpers.** `App.tsx` view types, constants, and common utilities now live in focused files to reduce main-component maintenance cost.
- **Made SQLite and cache runtime tuning safer.** SQLite pool defaults are more conservative and can be tuned with `LARK_SQLITE_MAX_OPEN_CONNS` / `LARK_SQLITE_MAX_IDLE_CONNS` on low-memory devices.

### Fixes

- **Keep playback state fresh after cache hits.** Cached song lists store stable library structure only; every read overlays favorites, play counts, last played, and resume position so playback writes do not need broad cache invalidation.
- **Fixed Needs lyrics classification.** The smart playlist now uses `has_lyrics` metadata instead of the lazily populated lyrics text column.
- **Prevent stale layered refresh writes.** Frontend `refreshAll` checks its generation after each layer returns, reducing stale UI writes from the 80ms/300ms staggered load.

Full diff: `git log v0.7.23..v0.7.24`

---

## 0.7.23 — 锤子移动端导航与深色唱机修复

发布日期 / Released: 2026-06-02

### 改进

- **优化 PC 锤子唱机唱针对齐。** 桌面端「锤子唱机」的唱针轴心现在按参考项目原始比例对齐右侧标题栏按钮中心，播放进度扫动时不再显得偏离右侧控制位。
- **适配深色主题下的锤子唱机。** 当站点使用深色主题、首页播放器选择「锤子唱机」时，唱机面板、标题栏、文字、进度条和模式按钮会切换到暗色 Smartisan 风格，不再出现突兀的全白播放器。

### 修复

- **移除移动端锤子首页重复导航。** 移动端「锤子经典」首页不再渲染顶部「为你推荐 / 曲库 / 收藏 / 歌单」内部 tabs，避免与底部主导航重复；其它移动端播放器主题保持原有首页 tabs。
- **修复移动端播放器右上空按钮。** 展开播放器标题栏右侧的布局占位不再复用按钮样式，保持居中布局但不可见、不可点击。

完整 diff：`git log v0.7.22..v0.7.23`

---

## v0.7.23 — Smartisan mobile nav + dark deck fixes

Released: 2026-06-02

### Improvements

- **Improved desktop Smartisan stylus alignment.** The Smartisan deck stylus pivot now follows the reference geometry and aligns with the right titlebar button center, so progress-driven movement no longer feels offset from the right-side control anchor.
- **Dark theme support for the Smartisan deck.** When a dark site theme is paired with the Smartisan deck home player, the deck panel, titlebar, text, progress rail, and mode button switch to a dark Smartisan treatment instead of a stark white surface.

### Fixes

- **Removed duplicate Smartisan mobile home navigation.** The mobile Smartisan classic home surface no longer renders the top "For You / Library / Favorites / Playlists" tabs, avoiding duplication with the bottom primary nav. Other mobile player themes keep their home tabs.
- **Fixed the empty top-right mobile player button.** The expanded player titlebar spacer no longer reuses button styling; it remains invisible and non-interactive while preserving centered title layout.

Full diff: `git log v0.7.22..v0.7.23`

---

## 0.7.22 — 锤子唱针动画与歌词背景修复

发布日期 / Released: 2026-06-02

### 改进

- **锤子唱机唱针跟随播放进度。** PC「锤子唱机」和移动端「锤子经典」播放器的唱针现在会在播放时进入唱片并随播放进度扫动；停止或无有效时长时，唱针回到唱片外侧。

### 修复

- **修复深色站点主题 + 锤子唱机的可读性。** 当站点使用 Spotify 等深色主题、首页播放器使用「锤子唱机」时，hero 文字、歌手/专辑链接和播放按钮改为锤子浅色唱机适配的黑/红配色，不再落在浅色唱机背景上发白。
- **修复 PC 和移动端小封面显示。** 底部播放栏、移动端收起播放器和移动首页卡片的小封面改为真实图片层渲染，避免被主题背景层覆盖成黑块或兜底纹理。
- **移除歌词页背景里的装饰播放器。** 全屏歌词页不再渲染模糊的装饰唱机，但仍保留当前唱片封面作为歌词背景。

完整 diff：`git log v0.7.21..v0.7.22`

---

## v0.7.22 — Smartisan needle motion + lyrics backdrop fixes

Released: 2026-06-02

### Improvements

- **Smartisan needle follows playback progress.** The desktop Smartisan deck and mobile Smartisan classic player now move the stylus onto the record while playing and sweep it with playback progress. When stopped or without a valid duration, the stylus parks outside the record.

### Fixes

- **Dark site theme + Smartisan deck readability.** When a dark site theme such as Spotify is paired with the Smartisan deck home player, hero text, artist/album links, and the play button now use readable Smartisan black/red treatment on the light deck background.
- **PC and mobile mini cover rendering.** Bottom player, mobile mini player, and mobile home cards now render cover art as an image layer so theme background rules cannot cover it with a black square or fallback texture.
- **Lyrics backdrop cleanup.** Fullscreen lyrics no longer renders the blurred decorative player, while keeping the current album cover as the lyrics backdrop.

Full diff: `git log v0.7.21..v0.7.22`

---

## 0.7.21 — 锤子唱机与移动端宽度修复

发布日期 / Released: 2026-06-02

### 新功能

- **新增 PC 端锤子唱机播放样式。** 「首页播放器样式」新增「锤子唱机」，使用 Smartisan Music 参考项目的 LP、唱片中心叠层、唱针、播放按钮和进度滑块资源，独立于移动端播放样式设置。

### 修复

- **修复移动端锤子主题首页宽度。** 锤子移动端首页 tab 现在固定为原版 titlebar 分栏，不再被通用移动端滚动胶囊样式覆盖，并补齐内容区左右内边距，避免横向溢出。
- **兼容旧锤子播放器配置。** 历史存储的 `smartisan` / `smartisan-classic` PC 播放器值会映射到新的「锤子唱机」样式。

完整 diff：`git log v0.7.20..v0.7.21`

---

## v0.7.21 — Smartisan deck + mobile width fix

Released: 2026-06-02

### New

- **Desktop Smartisan deck player style.** The desktop home player selector now includes "Smartisan deck", using LP, center-label overlay, stylus, playback button, and seek-thumb assets from the Smartisan Music reference project. This remains separate from the mobile player style setting.

### Fixes

- **Smartisan mobile home width.** Smartisan mobile tabs now stay as a fixed titlebar-style grid instead of being overridden by generic scroll-pill tab rules, with corrected content padding to avoid horizontal overflow.
- **Legacy Smartisan player value compatibility.** Stored desktop player values `smartisan` and `smartisan-classic` now resolve to the new Smartisan deck style.

Full diff: `git log v0.7.20..v0.7.21`

---

## 0.7.20 — 锤子音乐经典主题

发布日期 / Released: 2026-06-02

### 新功能

- **新增锤子音乐经典主题。** 设置色板新增「锤子经典」，PC 端还原 Smartisan Music 的白灰标题栏、分组列表、底部播放栏、红色主操作、蓝色辅助色和旧式按钮凹凸层次。
- **新增移动端锤子播放样式。** 手机端「移动端播放样式」新增「锤子经典」，展开播放器使用 Smartisan Music 经典黑胶 LP、唱针、标题条和红色状态灯资源。

### 资源与致谢

- 主题参考并致谢 [DE105/SmartisanMusic-Revived](https://github.com/DE105/SmartisanMusic-Revived)。引用的 Smartisan Music 视觉资产归各自权利人所有，仅用于学习、研究与保存目的。

完整 diff：`git log v0.7.19..v0.7.20`

---

## v0.7.20 — Smartisan Music classic theme

Released: 2026-06-02

### New

- **Smartisan Music classic theme.** Settings now includes a "Smartisan Classic" swatch. Desktop styling restores the white/gray Smartisan title bar, grouped list surfaces, bottom playback bar, red primary actions, blue secondary accent, and old-style pressed button depth.
- **Smartisan mobile player style.** The mobile player style selector now includes "Smartisan classic"; the expanded mobile player uses classic Smartisan Music LP, stylus, title bar, and red status-light assets.

### Credits

- Theme reference and credit: [DE105/SmartisanMusic-Revived](https://github.com/DE105/SmartisanMusic-Revived). Referenced Smartisan Music visual assets belong to their respective rights holders and are included only for learning, research, and preservation.

Full diff: `git log v0.7.19..v0.7.20`

---

## 0.7.19 — 移动端收尾 + 设置分组

发布日期 / Released: 2026-06-01

### 新功能

- **移动曲库行操作折叠。** 移动端（≤720px）把 4 个次要操作（下一首播放、缓存离线、加入歌单、分享）合并到右侧的「更多」按钮（DotsThree），点击展开 fixed 定位的浮层菜单。心形按钮仍然常驻（最高频操作）。桌面端布局不变。
- **设置分组折叠（SettingsSection）。** 新增 `SettingsSection` 组件，把「历史播放位置」「主页播放样式」「移动端主页播放样式」「艺人/专辑显示样式」4 个卡片改为可点击头部 + 可折叠 body。每个分组默认展开，用户可单独收起。

### 改进

- 移动底部导航激活态：active tab 顶部出现 18×3 px 的强调色胶囊（带 0.28s 缩放淡入动画），叠加在原有填充背景之上。
- 移动顶栏：gap 10→8、内边距 12→8、用户菜单按钮 44→38 px，整体更紧凑。
- HI-FI ORBIT 卡片：标签前加 5 px 强调色圆点（2.2s 呼吸动画），加 135° 渐变光泽和内阴影，层次更立体。

### i18n

- 新增 `more`（zh: 更多 / en: More），用于「更多」按钮的可访问性标签。

完整 diff：`git log v0.7.18..v0.7.19`

---

## v0.7.19 — Mobile follow-ups + settings accordion

Released: 2026-06-01

### New

- **Mobile song row action collapse.** On screens ≤720px, the 4 secondary actions (play next, cache offline, add to playlist, share) are folded into a single "..." (DotsThree) button on the right. Tapping it opens a `position: fixed` popover anchored to the button. The heart button stays visible (most common action). Desktop layout unchanged.
- **Settings accordion.** New `SettingsSection` component: clickable header (title + description + caret) with collapsible body. 4 cards now use it: playback resume, home player style, mobile home player style, artist/album display style. Each section can be independently collapsed/expanded.

### Improvements

- Mobile bottom nav active tab: an 18×3 px accent pill animates in above the active icon (0.28s scale + fade), layered on top of the existing filled background.
- Mobile top bar: gap 10→8, padding-bottom 12→8, user-menu trigger 44→38 px — overall tighter.
- HI-FI ORBIT card: 5 px accent dot before the label pulses (2.2s breath), subtle 135° gradient sheen, inset shadow for depth.

### i18n

- `more` key added (zh: 更多 / en: More) for the new collapse button's aria-label.

Full diff: `git log v0.7.18..v0.7.19`

---

## 0.7.18 — UI/UX 集中打磨

发布日期 / Released: 2026-06-01

### 新功能

- **20 套主题，色板化选择。** 主题入口从原来的下拉框换成「设置 → 站点」里的 20 格色板，每格都是实时预览，深/浅色用小圆点区分，当前主题会显示强调色描边。
- **空状态统一组件。** 新增通用 `EmptyState` 组件，收藏夹等页面统一使用三种风格（default / compact / rich）。
- **专辑 / 歌手页标题。** 详情页顶部加面包屑标题（例如「专辑 / Driftwood」），方便用户确认所在位置。
- **歌词匹配失败兜底。** 在线歌词和歌曲不匹配时，全屏歌词顶部显示「匹配可能不准」徽章。
- **全屏歌词布局优化。** 长歌曲名不再顶到右侧操作按钮。
- **曲库行质量列。** `2024 · MP3 · 44.1kHz` 单元不再被截断，鼠标悬停可见完整 title。

### 改进

- 5 套原创浅色主题（奶白陶瓷 / 燕麦拿铁 / 薄荷苏打 / 樱花宣纸 / 黄昏琥珀）重新调整 `--muted`，正文文字对比度从 3.4:1 提升到 4.5:1 以上。
- 致敬版浅色主题（apple-light / spotify-light / netease-light / winamp-light / foobar-light）同步对齐对比度。
- 主题切换加 0.32s 平滑过渡，shell / 卡片 / 按钮 / 输入框颜色平滑变化。
- 主内容区底部补上播放器高度的间距，最后一行歌曲不再被播放器遮挡。
- 设置 tab 选中态加强调色圆点 + 投影。
- 曲库顶部留白收紧，标题与控件之间更紧凑。
- 桌面端曲库 / 收藏 / 卡片网格的 h2 标题恢复可见。
- 「快速开始」占位文案改为「从这里开始」，避免重复感。

### 修复

- 修复桌面端 `.library-view > .section-head > h2` 被意外 `display:none` 导致标题缺失。
- 修复浅色主题正文/辅色对比度过低（<4.5:1）。
- 修复全屏歌词长标题与操作按钮重叠。
- 修复主题选择器中 inline style 覆盖色板 CSS 选择器。

### 20 套主题清单

- **原创深色 5 套**：深空极夜 / 琥珀胶片 / 霓虹珊瑚 / 冰川极光 / 碳黑燃绿
- **原创浅色 5 套**：奶白陶瓷 / 燕麦拿铁 / 薄荷苏打 / 樱花宣纸 / 黄昏琥珀
- **致敬 10 套**（各深浅一版）：Apple Music / Spotify / 网易云 / Winamp / Foobar2000

完整 diff：`git log v0.7.17..v0.7.18`

---

## v0.7.18 — UI/UX polish pass

Released: 2026-06-01

### New

- **20-swatch theme picker.** The 20-option dropdown is replaced with a 20-swatch color grid in Settings → Site. Each swatch is a live preview, shows a small dot for dark vs. light variants, and gets an accent ring on the active theme.
- **Shared `EmptyState` component.** Favorites and other library surfaces use the new component with three variants (default / compact / rich).
- **Breadcrumb page titles.** Album and artist detail views show a `Album / Driftwood`-style title at the top.
- **Lyrics match guard.** When an online lyrics source loads for a song it doesn't really match, a "Match may be off" badge appears in the full lyrics header.
- **Full lyrics layout fix.** Long song titles no longer overlap the action buttons.
- **Song row quality column.** The `2024 · MP3 · 44.1kHz` cell no longer truncates; quality info also shows on hover via `title`.

### Improvements

- The 5 original light themes (Milk Porcelain / Oat Latte / Mint Soda / Sakura Washi / Dusk Amber) had `--muted` rebalanced to meet 4.5:1 contrast (was ~3.4:1).
- Tribute light themes (apple-light / spotify-light / netease-light / winamp-light / foobar-light) tuned to match.
- Theme switches now have a 0.32s smooth fade across shell / cards / buttons / inputs.
- Main content area now leaves room for the bottom player, so the last row is never hidden.
- Settings tab has a theme-accent dot + glow on the active tab.
- Library top spacing tightened, controls sit closer to the title.
- Desktop section heads (library / favorites / card grid) now show their `h2` again.
- "Quick start" placeholder copy rewritten to "Start here" to feel less generic.

### Fixes

- `.library-view > .section-head > h2` was hidden on `min-width:721px`; restored to `display:block`.
- Light theme body/secondary text contrast was below 4.5:1; fixed across all 10 light themes.
- Full-lyrics long title overlapped the action buttons; resolved via grid layout.
- Theme picker swatch CSS selectors were being overridden by inline `style`; inline style removed.

### Theme inventory (20)

- **5 original dark**: Deep Space Noir, Amber Film, Neon Coral, Arctic Aurora, Carbon Volt
- **5 original light**: Milk Porcelain, Oat Latte, Mint Soda, Sakura Washi, Dusk Amber
- **10 tributes** (each dark + light): Apple Music, Spotify, NetEase, Winamp, Foobar2000

Full diff: `git log v0.7.17..v0.7.18`

---

## Earlier versions / 早期版本

For the full history of changes, see the git log:

```bash
git log --oneline --decorate
```

Earlier versions (`v0.6.x`, `v0.7.0`–`v0.7.17`) included:

- v0.7.17 — 移动曲库管理 + CUE 支持
- v0.7.16 — 字体和原生质感打磨
- v0.6.x — 早期迭代
