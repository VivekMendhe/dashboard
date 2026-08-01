import { memo, useEffect, useRef, useState } from 'react';

/* ================================================================== */
/*  Types                                                               */
/* ================================================================== */

export interface ToolbarItem {
  id: string;
  label: string;
  icon: string;
  onClick: () => void;
  badge?: string;
  fontWeight?: number;
}

/* ================================================================== */
/*  ToolsMenu — dropdown list in the header, next to JSON               */
/* ================================================================== */

export const ToolsMenu = memo(function ToolsMenu({
  items,
  badges,
}: {
  items: ToolbarItem[];
  badges?: Record<string, string>;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  /* Close on outside click / Escape */
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="wt-menu" ref={rootRef}>
      <button
        className={`wt-menu-trigger ${open ? 'active' : ''}`}
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="menu"
        aria-expanded={open}
        title="Tools"
      >
        🧰 Tools ▾
      </button>

      {open && (
        <div className="wt-menu-popover" role="menu" aria-label="Tools">
          {items.map((item) => (
            <button
              key={item.id}
              role="menuitem"
              className="wt-menu-item"
              style={item.fontWeight ? { fontWeight: item.fontWeight } : undefined}
              onClick={() => { item.onClick(); setOpen(false); }}
            >
              <span className="wt-menu-icon">{item.icon}</span>
              <span className="wt-menu-label">{item.label}</span>
              {(badges?.[item.id] ?? item.badge) && <span className="wt-badge">{badges?.[item.id] ?? item.badge}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
});
