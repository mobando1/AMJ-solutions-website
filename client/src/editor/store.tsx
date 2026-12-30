import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { emptyContent, type SiteContent } from '@shared/content';
import { api, ApiError, type EditorState } from './api';
import type { Strings } from './strings';

// --- Undo history --------------------------------------------------------

interface History { past: SiteContent[]; present: SiteContent; future: SiteContent[]; key: string | null }
type Action =
  | { type: 'update'; change: (content: SiteContent) => SiteContent; key: string | null }
  | { type: 'undo' | 'redo' | 'pause' };

function reducer(state: History, action: Action): History {
  const { past, present, future } = state;
  switch (action.type) {
    case 'update': {
      const next = action.change(present);
      if (next === present) return state;
      // Typing in one text is a single undo step, not one per letter.
      const sameStep = action.key !== null && action.key === state.key;
      return { past: sameStep ? past : [...past.slice(-99), present], present: next, future: [], key: action.key };
    }
    case 'undo':
      if (!past.length) return state;
      return { past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future], key: null };
    case 'redo':
      if (!future.length) return state;
      return { past: [...past, present], present: future[0], future: future.slice(1), key: null };
    case 'pause':
      return state.key === null ? state : { ...state, key: null };
  }
}

const sorted = <V,>(record: Record<string, V>) =>
  Object.keys(record).sort().map((key) => [key, record[key]] as const);
const fingerprint = (c: SiteContent) =>
  JSON.stringify([sorted(c.text), sorted(c.image), sorted(c.list), [...c.hidden].sort()]);

// --- Draft ---------------------------------------------------------------

export type SaveStatus = 'saved' | 'saving' | 'offline' | 'session' | 'conflict';

export function useDraft(initial: EditorState) {
  const [history, dispatch] = useReducer(reducer, {
    past: [], present: initial.draft, future: [], key: null,
  });
  const content = history.present;
  const [published, setPublished] = useState(initial.published);
  const [status, setStatus] = useState<SaveStatus>('saved');

  const latest = useRef(content);
  latest.current = content;
  const saved = useRef(initial.draft);
  const revision = useRef(initial.revision);
  const running = useRef<Promise<void> | null>(null);

  /** Saves until the server has the latest content. Throws if it can't. */
  const flush = useCallback((): Promise<void> => {
    running.current ??= (async () => {
      // Start on the next tick: with nothing to save this would otherwise finish
      // before being assigned, leaving a finished save marked as running for good.
      await Promise.resolve();
      try {
        while (saved.current !== latest.current) {
          setStatus('saving');
          const sending = latest.current;
          const result = await api.saveDraft(sending, revision.current);
          revision.current = result.revision;
          saved.current = sending;
        }
        setStatus('saved');
      } catch (error) {
        const code = error instanceof ApiError ? error.code : 'network';
        setStatus(code === 'session' || code === 'conflict' ? code : 'offline');
        throw error;
      } finally {
        running.current = null;
      }
    })();
    return running.current;
  }, []);

  useEffect(() => {
    if (saved.current === content) return;
    const timer = setTimeout(() => flush().catch(() => {}), 700);
    return () => clearTimeout(timer);
  }, [content, flush]);

  useEffect(() => {
    if (status !== 'offline') return;
    const timer = setInterval(() => flush().catch(() => {}), 5000);
    return () => clearInterval(timer);
  }, [status, flush]);

  useEffect(() => {
    if (status === 'conflict') return; // Reloading is the way out; don't argue about it.
    const warn = (event: BeforeUnloadEvent) => {
      if (saved.current !== latest.current) event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [status]);

  const publish = useCallback(async () => {
    await flush();
    const sending = saved.current;
    try {
      await api.publish(revision.current);
    } catch (error) {
      if (error instanceof ApiError && (error.code === 'session' || error.code === 'conflict')) setStatus(error.code);
      throw error;
    }
    setPublished(sending);
  }, [flush]);

  const update = useCallback(
    (change: (content: SiteContent) => SiteContent, key: string | null = null) =>
      dispatch({ type: 'update', change, key }),
    [],
  );

  return {
    content,
    published,
    // From the first keystroke: "saved" must never be shown early.
    status: status === 'saved' && saved.current !== content ? ('saving' as const) : status,
    changed: useMemo(() => fingerprint(content) !== fingerprint(published), [content, published]),
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    undo: useCallback(() => dispatch({ type: 'undo' }), []),
    redo: useCallback(() => dispatch({ type: 'redo' }), []),
    pause: useCallback(() => dispatch({ type: 'pause' }), []),
    update,
    flush,
    publish,
  };
}

// --- Changes -------------------------------------------------------------

export const setText = (id: string, value: string, original: string) => (c: SiteContent): SiteContent => {
  const text = { ...c.text };
  if (value === original) delete text[id];
  else text[id] = value;
  return { ...c, text };
};

export const setImage = (id: string, url: string | null) => (c: SiteContent): SiteContent => {
  const image = { ...c.image };
  if (url) image[id] = url;
  else delete image[id];
  return { ...c, image };
};

function mapKeys<V>(record: Record<string, V>, change: (key: string) => string[]) {
  return Object.fromEntries(Object.entries(record).flatMap(([key, value]) => change(key).map((k) => [k, value])));
}

/** Everything edited inside one item is stored under its prefix; this copies it to another. */
export function copyItem(c: SiteContent, from: string, to: string): SiteContent {
  const change = (key: string) => (key.startsWith(`${from}.`) ? [key, `${to}${key.slice(from.length)}`] : [key]);
  return { ...c, text: mapKeys(c.text, change), image: mapKeys(c.image, change), list: mapKeys(c.list, change) };
}

export function forgetItem(c: SiteContent, prefix: string): SiteContent {
  const change = (key: string) => (key.startsWith(`${prefix}.`) ? [] : [key]);
  return { ...c, text: mapKeys(c.text, change), image: mapKeys(c.image, change), list: mapKeys(c.list, change) };
}

export const newId = () => `n${Math.random().toString(36).slice(2, 10)}`;
export { emptyContent };

// --- Context -------------------------------------------------------------

export type Panel =
  | { kind: 'photo'; id: string; src: string; alt: string }
  | { kind: 'icon'; id: string }
  | { kind: 'contact'; field?: string }
  | { kind: 'history' }
  | { kind: 'tour' };

export interface EditorTools {
  t: Strings;
  update: ReturnType<typeof useDraft>['update'];
  pause: () => void;
  open: (panel: Panel) => void;
  notify: (message: string, undoable?: boolean) => void;
  /** Uploads a photo and places it. Resolves to false (after telling the user) if it fails. */
  placePhoto: (id: string, file: File) => Promise<boolean>;
}

export const EditorContext = createContext<EditorTools | null>(null);
export const useEditor = () => useContext(EditorContext)!;
