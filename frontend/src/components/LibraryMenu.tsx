import { X } from "@phosphor-icons/react";
import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { MOBILE_VIEWPORT_QUERY } from "../constants";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "./LibraryMenu.css";

const itemSelector = 'button[role^="menuitem"]:not(:disabled)';

export function LibraryMenu({ anchor, label, detail, closeLabel, className, align, onClose, children }: {
  anchor: HTMLButtonElement;
  label: string;
  detail?: string;
  closeLabel: string;
  className: string;
  align: "start" | "end";
  onClose: () => void;
  children: ReactNode;
}) {
  const mobile = useMediaQuery(MOBILE_VIEWPORT_QUERY);
  const menuRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const sheet = sheetRef.current;
    const popup = popupRef.current;
    const position = () => {
      if (!popup) return;
      const button = anchor.getBoundingClientRect();
      if (!button.width) { onClose(); return; }
      const gap = 6;
      const margin = 8;
      const above = button.top - gap - margin;
      const below = window.innerHeight - button.bottom - gap - margin;
      const size = menu.getBoundingClientRect();
      const flip = size.height > below && above > below;
      const height = Math.max(0, Math.min(size.height, flip ? above : below));
      const left = align === "start" ? button.left : button.right - size.width;
      popup.style.left = `${Math.max(margin, Math.min(left, window.innerWidth - size.width - margin))}px`;
      popup.style.top = `${flip ? button.top - gap - height : button.bottom + gap}px`;
      popup.style.maxHeight = `${height}px`;
    };
    const outside = (event: PointerEvent) => {
      if (popup && event.target instanceof Node && !popup.contains(event.target) && !anchor.contains(event.target)) onClose();
    };
    const scroll = (event: Event) => {
      if (popup && event.target instanceof Node && !popup.contains(event.target)) onClose();
    };
    sheet?.showModal();
    position();
    const first = menu.querySelector<HTMLButtonElement>('[aria-checked="true"]') ?? menu.querySelector<HTMLButtonElement>(itemSelector);
    first?.focus({ preventScroll: true });
    if (sheet) first?.scrollIntoView({ block: "nearest", behavior: "instant" });
    const observer = new ResizeObserver(position);
    if (popup) {
      observer.observe(anchor);
      observer.observe(menu);
      window.addEventListener("resize", position);
      window.addEventListener("scroll", scroll, true);
      document.addEventListener("pointerdown", outside);
    }
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", scroll, true);
      document.removeEventListener("pointerdown", outside);
      const restore = menu.contains(document.activeElement) || sheet?.contains(document.activeElement);
      sheet?.close();
      if (restore && anchor.isConnected) anchor.focus({ preventScroll: true });
    };
  }, [align, anchor, mobile, onClose]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" || (!mobile && event.key === "Tab")) {
      if (event.key === "Escape") event.preventDefault();
      anchor.focus({ preventScroll: true });
      onClose();
      return;
    }
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>(itemSelector) ?? []);
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
      : event.key === "ArrowDown" ? (current + 1) % items.length
      : event.key === "ArrowUp" ? (current + items.length - 1) % items.length : -1;
    if (next >= 0) { event.preventDefault(); items[next].focus(); }
  };
  const menu = <div ref={menuRef} role="menu" aria-label={label} className={className} onKeyDown={onKeyDown}>{children}</div>;
  return createPortal(mobile ? (
    <dialog ref={sheetRef} className="library-menu-sheet" aria-label={label}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="library-menu-surface">
        <div className="library-menu-heading">
          <div><strong>{label}</strong>{detail && <small>{detail}</small>}</div>
          <button type="button" aria-label={closeLabel} onClick={onClose}><X aria-hidden="true" /></button>
        </div>
        {menu}
      </div>
    </dialog>
  ) : <div className="library-menu-popup" ref={popupRef}>{menu}</div>, anchor.closest(".app-shell") ?? document.body);
}
