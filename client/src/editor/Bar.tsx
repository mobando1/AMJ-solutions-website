import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import {
  CircleHelp, ChevronUp, Contact, Eye, History, Languages, LogOut, MoreHorizontal, Pencil, Redo2, RotateCcw, Undo2,
} from 'lucide-react';
import butterfly from '@assets/ChatGPT Image Oct 22 2025 from Crear Prompt_1761182134105.webp';
import type { Panel, useDraft } from './store';
import type { Strings } from './strings';

/** The logo's butterfly: folded when the site is up to date, open when there's something to publish. */
export function Wings({ open }: { open: boolean }) {
  return (
    <span className={`amj-wings ${open ? 'is-open' : ''}`} aria-hidden="true">
      <i style={{ backgroundImage: `url("${butterfly}")` }} />
      <i style={{ backgroundImage: `url("${butterfly}")` }} />
    </span>
  );
}

function Menu({ label, trigger, className = '', children }: {
  label: string; trigger: ReactNode; className?: string; children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  return (
    <div className={`amj-menu ${className}`} ref={root}>
      <button type="button" ref={button} aria-label={label} title={label} aria-expanded={open} onClick={() => setOpen(!open)}>{trigger}</button>
      {open && <div className="amj-menu-list">{children(() => setOpen(false))}</div>}
    </div>
  );
}

export default function Bar({ t, draft, preview, publishing, onPreview, onPublish, onOpen, onDiscard, onLanguage, onSignOut }: {
  t: Strings;
  draft: ReturnType<typeof useDraft>;
  preview: boolean;
  publishing: boolean;
  onPreview: (on: boolean) => void;
  onPublish: () => void;
  onOpen: (panel: Panel) => void;
  onDiscard: () => void;
  onLanguage: () => void;
  onSignOut: () => void;
}) {
  const [location, navigate] = useLocation();
  const status =
    draft.status === 'saving' ? t.saving
    : draft.status !== 'saved' ? t.notSaved
    : draft.changed ? t.unpublished : t.upToDate;

  if (preview) {
    return (
      <div className="amj-ui amj-bar is-preview" role="toolbar" aria-label={t.toolbar}>
        <button type="button" className="amj-primary" onClick={() => onPreview(false)}><Pencil /> {t.backToEditing}</button>
      </div>
    );
  }

  return (
    <div className="amj-ui amj-bar" role="toolbar" aria-label={t.toolbar}>
      <Wings open={draft.changed} />
      <Menu
        label={t.page}
        className="is-pages"
        trigger={<><span>{t.pages[location] ?? t.otherPage}</span><ChevronUp /></>}
      >
        {(close) => Object.entries(t.pages).map(([path, name]) => (
          <button key={path} type="button" aria-current={path === location ? 'page' : undefined} onClick={() => { navigate(path); close(); }}>
            {name}
          </button>
        ))}
      </Menu>
      <span className="amj-rule" />
      <button type="button" onClick={draft.undo} disabled={!draft.canUndo} title={t.undo} aria-label={t.undo}><Undo2 /></button>
      <button type="button" onClick={draft.redo} disabled={!draft.canRedo} title={t.redo} aria-label={t.redo}><Redo2 /></button>
      <button type="button" className="amj-preview" onClick={() => onPreview(true)} title={t.preview} aria-label={t.preview}>
        <Eye /> <span>{t.preview}</span>
      </button>
      <Menu label={t.more} trigger={<MoreHorizontal />}>
        {(close) => {
          const item = (icon: ReactNode, name: string, action: () => void, disabled = false) => (
            <button type="button" disabled={disabled} onClick={() => { close(); action(); }}>{icon} {name}</button>
          );
          return (
            <>
              {item(<Contact />, t.menuContact, () => onOpen({ kind: 'contact' }))}
              {item(<History />, t.menuHistory, () => onOpen({ kind: 'history' }))}
              {item(<RotateCcw />, t.menuDiscard, onDiscard, !draft.changed)}
              {item(<CircleHelp />, t.menuHelp, () => onOpen({ kind: 'tour' }))}
              {item(<Languages />, t.menuLanguage, onLanguage)}
              {item(<LogOut />, t.menuSignOut, onSignOut)}
            </>
          );
        }}
      </Menu>
      <span className="amj-rule" />
      <span className="amj-status" role="status">{status}</span>
      <button type="button" className="amj-primary" onClick={onPublish} disabled={!draft.changed || publishing}>
        {publishing ? t.publishing : t.publish}
      </button>
    </div>
  );
}
