// What the page's editable pieces turn into while someone is editing.
import { useLayoutEffect, useRef, useState, type CSSProperties, type DragEvent, type KeyboardEvent, type ReactElement } from 'react';
import { createPortal } from 'react-dom';
import {
  closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove, rectSortingStrategy, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  ArrowDown, ArrowUp, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Copy, EyeOff, GripVertical, ImageUp, Plus, Trash2,
} from 'lucide-react';
import type { ListEntry } from '@shared/content';
import {
  useContent, useItems, useSetting, type BlockProps, type EditorUi, type IconProps, type ItemsProps, type PhotoProps, type TextProps,
} from '@/lib/content';
import { ICONS } from '@/lib/icons';
import { copyItem, forgetItem, newId, setText, useEditor } from './store';

const clean = (value: string) => value.replace(/[\u00a0\n\r\t]/g, ' ');

function Text({ id, children }: TextProps) {
  const { content } = useContent();
  const { t, update, pause, notify } = useEditor();
  const value = content.text[id] ?? children;
  const ref = useRef<HTMLSpanElement>(null);
  const before = useRef(value);

  // The browser owns the text while typing; only write when it really differs,
  // otherwise the cursor would jump.
  useLayoutEffect(() => {
    const el = ref.current!;
    if (clean(el.textContent ?? '') !== value) el.textContent = value;
  }, [value]);

  return (
    <span
      ref={ref}
      className="amj-text"
      data-amj-text=""
      contentEditable
      suppressContentEditableWarning
      role="textbox"
      aria-label={t.editText}
      spellCheck
      onFocus={() => {
        before.current = value;
      }}
      onInput={(event) => {
        const next = clean(event.currentTarget.textContent ?? '').slice(0, 5000);
        if (next.trim()) update(setText(id, next, children), `text:${id}`);
      }}
      onBlur={(event) => {
        const el = event.currentTarget;
        const next = clean(el.textContent ?? '').trim().slice(0, 5000);
        if (next) {
          el.textContent = next;
          if (next !== value) update(setText(id, next, children), `text:${id}`);
        } else {
          el.textContent = before.current;
          if (before.current !== value) update(setText(id, before.current, children), `text:${id}`);
          notify(t.textEmpty);
        }
        pause();
      }}
    />
  );
}

const pressable = (action: () => void) => ({
  role: 'button',
  tabIndex: 0,
  onClick: action,
  onKeyDown: (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  },
});

const hasFiles = (event: DragEvent) => event.dataTransfer.types.includes('Files');

function Photo({ id, src, alt, background, className = '', ...rest }: PhotoProps) {
  const { content } = useContent();
  const { t, open, placePhoto } = useEditor();
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);

  const current = content.image[id] ?? src;
  const description = content.text[`${id}.alt`] ?? alt;
  const edit = () => {
    setSpot(null);
    open({ kind: 'photo', id, src, alt });
  };
  const locate = (el: Element) => {
    const box = el.getBoundingClientRect();
    setSpot({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };
  const dropTarget = {
    onDragOver: (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      setOver(true);
      if (!background) locate(event.currentTarget);
    },
    onDragLeave: () => {
      setOver(false);
      setSpot(null);
    },
    onDrop: async (event: DragEvent) => {
      event.preventDefault();
      setOver(false);
      setSpot(null);
      const file = event.dataTransfer.files[0];
      if (!file) return;
      setBusy(true);
      await placePhoto(id, file);
      setBusy(false);
    },
  };

  if (background) {
    return (
      <>
        <img {...rest} className={className} src={current} alt={description} />
        <div className={`amj-backdrop ${over ? 'is-over' : ''}`} {...dropTarget}>
          <span>{t.dropPhoto}</span>
        </div>
        <button type="button" className="amj-backdrop-button" onClick={edit} disabled={busy}>
          <ImageUp /> {busy ? t.uploading : t.changeBackground}
        </button>
      </>
    );
  }

  return (
    <>
      <img
        {...rest}
        {...pressable(edit)}
        {...dropTarget}
        className={`${className} amj-photo ${over ? 'is-over' : ''} ${busy ? 'is-busy' : ''}`}
        src={current}
        alt={description}
        draggable={false}
        aria-label={`${t.changePhoto}: ${description}`}
        onMouseEnter={(event) => locate(event.currentTarget)}
        onMouseLeave={() => setSpot(null)}
        onWheel={() => setSpot(null)}
      />
      {spot && !busy && createPortal(
        <span className="amj-ui amj-photo-label" style={{ left: spot.x, top: spot.y }}>
          <ImageUp /> {over ? t.dropPhoto : t.changePhoto}
        </span>,
        document.body,
      )}
    </>
  );
}

function Icon({ id, icon, className = '', strokeWidth }: IconProps) {
  const { content } = useContent();
  const { t, open } = useEditor();
  const Shape = ICONS[content.text[id]] ?? icon;
  return (
    <span className="amj-icon" title={t.changeIcon} aria-label={t.changeIcon} {...pressable(() => open({ kind: 'icon', id }))}>
      <Shape className={className} strokeWidth={strokeWidth} />
    </span>
  );
}

// --- Lists ---------------------------------------------------------------

const flash = (key: string) =>
  requestAnimationFrame(() => {
    const el = document.querySelector(`[data-amj-item="${window.CSS.escape(key)}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el?.animate([{ outlineColor: 'var(--amj-blue)' }, { outlineColor: 'transparent' }], { duration: 1600 });
  });

function Items({ id, items, children, layout = 'grid' }: ItemsProps<{}>) {
  const { t, update, notify } = useEditor();
  const resolved = useItems(id, items);
  const entries = resolved.map(({ entry }) => entry);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const setList = (list: ListEntry[]) => update((c) => ({ ...c, list: { ...c.list, [id]: list } }));
  const move = (from: number, to: number) => setList(arrayMove(entries, from, to));
  const duplicate = (index: number) => {
    const copy = { id: newId(), from: entries[index].from };
    update((c) => {
      const next = copyItem(c, `${id}.${entries[index].id}`, `${id}.${copy.id}`);
      const list = [...entries.slice(0, index + 1), copy, ...entries.slice(index + 1)];
      return { ...next, list: { ...next.list, [id]: list } };
    });
    notify(t.added);
    setTimeout(() => flash(`${id}.${copy.id}`), 60);
  };
  const remove = (index: number) => {
    update((c) => {
      const rest = forgetItem(c, `${id}.${entries[index].id}`);
      return { ...rest, list: { ...rest.list, [id]: entries.filter((_, i) => i !== index) } };
    });
    notify(t.removed, true);
  };
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    move(entries.findIndex((e) => e.id === active.id), entries.findIndex((e) => e.id === over.id));
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext
        items={entries.map((e) => e.id)}
        strategy={layout === 'grid' ? rectSortingStrategy : verticalListSortingStrategy}
      >
        {resolved.map(({ entry, item }, index) => (
          <Item
            key={entry.id}
            id={entry.id}
            itemKey={`${id}.${entry.id}`}
            layout={layout}
            onPrev={index > 0 ? () => move(index, index - 1) : undefined}
            onNext={index < entries.length - 1 ? () => move(index, index + 1) : undefined}
            onDuplicate={() => duplicate(index)}
            onRemove={entries.length > 1 ? () => remove(index) : undefined}
          >
            {children(item, `${id}.${entry.id}`, index)}
          </Item>
        ))}
      </SortableContext>
      <button type="button" className={`amj-add is-${layout}`} onClick={() => duplicate(entries.length - 1)}>
        <Plus /> {t.add}
      </button>
    </DndContext>
  );
}

interface ItemProps {
  id: string;
  itemKey: string;
  layout: 'grid' | 'stack';
  children: ReactElement;
  onPrev?: () => void;
  onNext?: () => void;
  onDuplicate: () => void;
  onRemove?: () => void;
}

function Item({ id, itemKey, layout, children, onPrev, onNext, onDuplicate, onRemove }: ItemProps) {
  const { t } = useEditor();
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style: CSSProperties = { transform: CSS.Translate.toString(transform), transition };
  const Prev = layout === 'grid' ? ChevronLeft : ChevronUp;
  const Next = layout === 'grid' ? ChevronRight : ChevronDown;
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`amj-item is-${layout} ${isDragging ? 'is-dragging' : ''}`}
      data-amj-item={itemKey}
    >
      {children}
      <div className="amj-ui amj-tools">
        <button type="button" className="amj-grip" ref={setActivatorNodeRef} {...attributes} {...listeners} title={t.drag} aria-label={t.drag}>
          <GripVertical />
        </button>
        <button type="button" onClick={onPrev} disabled={!onPrev} title={t.movePrev} aria-label={t.movePrev}><Prev /></button>
        <button type="button" onClick={onNext} disabled={!onNext} title={t.moveNext} aria-label={t.moveNext}><Next /></button>
        <button type="button" onClick={onDuplicate} title={t.duplicate} aria-label={t.duplicate}><Copy /></button>
        <button type="button" onClick={onRemove} disabled={!onRemove} title={t.remove} aria-label={t.remove}><Trash2 /></button>
      </div>
    </div>
  );
}

// --- Sections ------------------------------------------------------------

function Sections({ id, blocks }: { id: string; blocks: ReactElement<BlockProps>[] }) {
  const { content } = useContent();
  const { t, update } = useEditor();
  const ids = blocks.map((b) => b.props.id);

  const move = (from: number, to: number) => {
    const list = arrayMove(ids, from, to).map((b) => ({ id: b, from: b }));
    update((c) => ({ ...c, list: { ...c.list, [id]: list } }));
    setTimeout(() => {
      document.querySelector(`[data-amj-section="${window.CSS.escape(ids[from])}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };
  const setHidden = (key: string, hide: boolean) =>
    update((c) => ({ ...c, hidden: hide ? [...c.hidden, key] : c.hidden.filter((k) => k !== key) }));

  return (
    <>
      {blocks.map((block, index) => {
        const key = `${id}.${block.props.id}`;
        if (content.hidden.includes(key)) {
          return (
            <div key={key} className="amj-ui amj-hidden-section" data-amj-section={block.props.id}>
              <EyeOff /> <span>{t.hiddenSection}: <b>{block.props.name}</b></span>
              <button type="button" onClick={() => setHidden(key, false)}>{t.show}</button>
            </div>
          );
        }
        return (
          <div key={key} className="amj-section" data-amj-section={block.props.id}>
            {block}
            <div className="amj-ui amj-section-tools">
              <span>{block.props.name}</span>
              <button type="button" disabled={index === 0} onClick={() => move(index, index - 1)} title={t.moveUp} aria-label={t.moveUp}><ArrowUp /></button>
              <button type="button" disabled={index === blocks.length - 1} onClick={() => move(index, index + 1)} title={t.moveDown} aria-label={t.moveDown}><ArrowDown /></button>
              <button type="button" onClick={() => setHidden(key, true)} title={t.hide} aria-label={t.hide}><EyeOff /></button>
            </div>
          </div>
        );
      })}
    </>
  );
}

const Setting: EditorUi['Setting'] = ({ name, children }) => {
  const { t, open } = useEditor();
  const value = useSetting(name);
  return (
    <span className="amj-text" data-amj-setting="" title={t.editContact} {...pressable(() => open({ kind: 'contact', field: name }))}>
      {children ?? value}
    </span>
  );
};

function LogoStripNote() {
  const { t } = useEditor();
  const target = () => document.querySelector('[data-amj-item^="shared.logos."]');
  return (
    <button
      type="button"
      className="amj-ui amj-strip-note"
      onClick={() => target()?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
    >
      <ArrowDown /> {t.logosNote}
    </button>
  );
}

export const ui: EditorUi = { Text, Photo, Icon, Items, Sections, Setting, LogoStripNote };
