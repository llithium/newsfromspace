"use client";

import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

type TriggerProps = {
  "aria-controls": string;
  "aria-expanded": boolean;
  "aria-haspopup": "menu";
  onClick: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  ref: React.RefObject<HTMLButtonElement | null>;
};

type DisclosureMenuProps = {
  align?: "start" | "end";
  children: ReactNode;
  label: string;
  trigger: (props: TriggerProps) => ReactNode;
};

export default function DisclosureMenu({
  align = "start",
  children,
  label,
  trigger,
}: DisclosureMenuProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const getItems = () =>
    Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>(
        '[role="menuitem"], [role="menuitemradio"]',
      ) ?? [],
    );

  const focusItem = (index: number) => {
    const items = getItems();
    if (!items.length) return;
    items[(index + items.length) % items.length]?.focus();
  };

  const openAndFocus = (last = false) => {
    setOpen(true);
    requestAnimationFrame(() => {
      const items = getItems();
      items[last ? items.length - 1 : 0]?.focus();
    });
  };

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openAndFocus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openAndFocus(true);
    }
  };

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = getItems();
    const current = items.indexOf(document.activeElement as HTMLElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusItem(current + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusItem(current - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusItem(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusItem(items.length - 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div className="disclosure-menu" ref={rootRef}>
      {trigger({
        "aria-controls": id,
        "aria-expanded": open,
        "aria-haspopup": "menu",
        onClick: () => {
          if (open) setOpen(false);
          else openAndFocus();
        },
        onKeyDown: onTriggerKeyDown,
        ref: triggerRef,
      })}
      {open ? (
        <div
          aria-label={label}
          className={`disclosure-menu__panel disclosure-menu__panel--${align}`}
          id={id}
          onClick={() => setOpen(false)}
          onKeyDown={onMenuKeyDown}
          ref={menuRef}
          role="menu"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
