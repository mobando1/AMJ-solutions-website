import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ContentContext, EDITOR_FLAG } from '@/lib/content';
import { api, ApiError, type EditorState } from './api';
import Bar from './Bar';
import { Modal, Panels } from './panels';
import { preparePhoto } from './photo';
import { ui } from './pieces';
import SignInForm from './SignInForm';
import { EditorContext, setImage, useDraft, type EditorTools, type Panel } from './store';
import { initialLang, rememberLang, STRINGS } from './strings';
import './editor.css';

const TOUR_KEY = 'amj-editor-tour';

interface Props { children: ReactNode; onSignedOut: () => void }

export default function EditorLoader({ children, onSignedOut }: Props) {
  const [state, setState] = useState<EditorState | null>(null);
  useEffect(() => {
    api.state().then(setState).catch((error) => {
      if (error instanceof ApiError && error.code === 'session') localStorage.removeItem(EDITOR_FLAG);
      onSignedOut();
    });
  }, []);
  // Same page as before until the draft arrives.
  return state ? <Editor initial={state}>{children}</Editor> : <>{children}</>;
}

/** Keeps typed text plain, and links from navigating while their label is being edited. */
function usePageGuards(undo: () => void, redo: () => void) {
  useEffect(() => {
    const textAt = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>('[data-amj-text]') : null;

    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const piece = event.target.closest('.amj-text, .amj-photo, .amj-icon, .amj-tools');
      const link = event.target.closest('a');
      if (piece && link) event.preventDefault();
    };
    const onBeforeInput = (event: InputEvent) => {
      if (!textAt(event.target)) return;
      if (/^(format|insertParagraph|insertLineBreak|insertFromDrop)/.test(event.inputType)) event.preventDefault();
    };
    const onPaste = (event: ClipboardEvent) => {
      if (!textAt(event.target)) return;
      event.preventDefault();
      const text = event.clipboardData?.getData('text/plain').replace(/\s+/g, ' ') ?? '';
      document.execCommand('insertText', false, text);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const text = textAt(event.target);
      if (text && (event.key === 'Enter' || event.key === 'Escape') && !event.isComposing) {
        event.preventDefault();
        text.blur();
        return;
      }
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'z') return;
      if (text || (event.target instanceof Element && event.target.matches('input, textarea'))) return;
      event.preventDefault();
      if (event.shiftKey) redo();
      else undo();
    };
    const onDragStart = (event: DragEvent) => {
      if (event.target instanceof Element && event.target.closest('a')) event.preventDefault();
    };

    // While a file is dragged in, show every spot that accepts it. A miss must not open the file.
    let hide: ReturnType<typeof setTimeout>;
    const onDragOver = (event: DragEvent) => {
      if (!event.dataTransfer?.types.includes('Files')) return;
      event.preventDefault();
      document.body.classList.add('amj-dragging-file');
      clearTimeout(hide);
      hide = setTimeout(() => document.body.classList.remove('amj-dragging-file'), 200);
    };
    const onDrop = (event: DragEvent) => {
      if (event.dataTransfer?.types.includes('Files')) event.preventDefault();
    };

    document.addEventListener('click', onClick, true);
    document.addEventListener('beforeinput', onBeforeInput);
    document.addEventListener('paste', onPaste);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('dragstart', onDragStart);
    window.addEventListener('dragover', onDragOver);
    window.addEventListener('drop', onDrop);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('beforeinput', onBeforeInput);
      document.removeEventListener('paste', onPaste);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('dragstart', onDragStart);
      window.removeEventListener('dragover', onDragOver);
      window.removeEventListener('drop', onDrop);
      clearTimeout(hide);
      document.body.classList.remove('amj-dragging-file');
    };
  }, [undo, redo]);
}

function Editor({ initial, children }: { initial: EditorState; children: ReactNode }) {
  const draft = useDraft(initial);
  const { content, update, pause, undo, redo, flush } = draft;
  const [lang, setLang] = useState(initialLang);
  const t = STRINGS[lang];
  const [preview, setPreview] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(() => (localStorage.getItem(TOUR_KEY) ? null : { kind: 'tour' }));
  const [toast, setToast] = useState<{ message: string; undoable: boolean } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>();

  usePageGuards(undo, redo);

  // "Undo" in the message only makes sense until something else changes.
  const toastContent = useRef<{ toast: unknown; content: unknown }>();
  useEffect(() => {
    if (!toast?.undoable) return;
    if (toastContent.current?.toast !== toast) toastContent.current = { toast, content };
    else if (toastContent.current.content !== content) setToast(null);
  }, [toast, content]);

  const notify = useCallback((message: string, undoable = false) => {
    clearTimeout(toastTimer.current);
    setToast({ message, undoable });
    toastTimer.current = setTimeout(() => setToast(null), 6000);
  }, []);

  const tools = useMemo<EditorTools>(() => ({
    t, update, pause, notify, open: setPanel,
    placePhoto: async (id, file) => {
      try {
        const { url } = await api.photo(await preparePhoto(file));
        update(setImage(id, url));
        notify(t.photoChanged, true);
        return true;
      } catch (error) {
        const code = error instanceof ApiError ? error.code : '';
        notify(code === 'format' ? t.photoErrFormat : code === 'size' ? t.photoErrSize : t.photoErrOther);
        return false;
      }
    },
  }), [t, update, pause, notify]);

  const value = useMemo(() => ({ content, ui: preview ? null : ui }), [content, preview]);

  const publish = async () => {
    setPublishing(true);
    try {
      await draft.publish();
      notify(t.published);
    } catch {
      notify(t.publishFailed);
    }
    setPublishing(false);
  };

  const signOut = async () => {
    try {
      await flush();
      await api.signOut();
    } catch {
      return notify(t.errNetwork);
    }
    localStorage.removeItem(EDITOR_FLAG);
    window.location.reload();
  };

  return (
    <EditorContext.Provider value={tools}>
      <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
      {createPortal(
        <>
          <Bar
            t={t}
            draft={draft}
            preview={preview}
            publishing={publishing}
            onPreview={setPreview}
            onPublish={publish}
            onOpen={setPanel}
            onDiscard={() => { update(() => draft.published); notify(t.discarded, true); }}
            onLanguage={() => { const next = lang === 'es' ? 'en' : 'es'; rememberLang(next); setLang(next); }}
            onSignOut={signOut}
          />
          {toast && (
            <div className="amj-ui amj-toast" role="status">
              <span>{toast.message}</span>
              {toast.undoable && <button type="button" onClick={() => { undo(); setToast(null); }}>{t.undo}</button>}
            </div>
          )}
        </>,
        document.body,
      )}
      <Panels
        panel={panel}
        content={content}
        locale={lang}
        onClose={() => {
          if (panel?.kind === 'tour') localStorage.setItem(TOUR_KEY, '1');
          pause();
          setPanel(null);
        }}
      />
      {draft.status === 'session' && (
        <Modal title={t.expiredTitle} text={t.expiredText}>
          <SignInForm t={t} onDone={() => flush().catch(() => {})} />
        </Modal>
      )}
      {draft.status === 'conflict' && (
        <Modal title={t.conflictTitle} text={t.conflictText}>
          <div className="amj-actions">
            <button type="button" className="amj-primary" onClick={() => window.location.reload()}>{t.conflictReload}</button>
          </div>
        </Modal>
      )}
    </EditorContext.Provider>
  );
}
