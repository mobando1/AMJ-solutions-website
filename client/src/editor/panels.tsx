import { useEffect, useRef, useState, type DragEvent, type FormEvent, type ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ImageUp, X } from 'lucide-react';
import { isValidSetting, SETTINGS, type SettingKey, type SiteContent } from '@shared/content';
import { ICONS } from '@/lib/icons';
import { api } from './api';
import { emptyContent, setImage, setText, useEditor, type Panel } from './store';

export function Modal({ title, text, wide, onClose, children }: {
  title: string; text?: string; wide?: boolean; onClose?: () => void; children: ReactNode;
}) {
  const editor = useEditor();
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose?.()}>
      <Dialog.Portal>
        <Dialog.Overlay className="amj-ui amj-overlay" />
        <Dialog.Content className={`amj-ui amj-dialog ${wide ? 'is-wide' : ''}`} {...(text ? {} : { 'aria-describedby': undefined })}>
          <Dialog.Title>{title}</Dialog.Title>
          {text && <Dialog.Description>{text}</Dialog.Description>}
          {children}
          {onClose && (
            <Dialog.Close className="amj-close" aria-label={editor.t.close}><X /></Dialog.Close>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function PhotoPanel({ panel, content, onClose }: { panel: Extract<Panel, { kind: 'photo' }>; content: SiteContent; onClose: () => void }) {
  const { t, update, placePhoto } = useEditor();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const altKey = `${panel.id}.alt`;

  const use = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    const placed = await placePhoto(panel.id, file);
    setBusy(false);
    if (placed) onClose();
  };

  return (
    <Modal title={t.photoTitle} text={t.photoText} onClose={onClose}>
      <div
        className={`amj-drop ${over ? 'is-over' : ''}`}
        onDragOver={(e: DragEvent) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e: DragEvent) => { e.preventDefault(); setOver(false); use(e.dataTransfer.files[0]); }}
      >
        <img src={content.image[panel.id] ?? panel.src} alt="" />
        <button type="button" className="amj-primary" disabled={busy} onClick={() => input.current?.click()}>
          <ImageUp /> {busy ? t.uploading : t.choosePhoto}
        </button>
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { use(e.target.files?.[0]); e.target.value = ''; }} />
      </div>
      <div className="amj-field">
        <label htmlFor="amj-alt">{t.photoAlt}</label>
        <input
          id="amj-alt"
          maxLength={300}
          value={content.text[altKey] ?? panel.alt}
          onChange={(e) => update(setText(altKey, e.target.value, panel.alt), `text:${altKey}`)}
        />
        <small>{t.photoAltHelp}</small>
      </div>
      <div className="amj-actions">
        {content.image[panel.id] && (
          <button type="button" className="amj-quiet" onClick={() => update(setImage(panel.id, null))}>{t.photoOriginal}</button>
        )}
        <button type="button" className="amj-secondary" onClick={onClose}>{t.done}</button>
      </div>
    </Modal>
  );
}

function IconPanel({ id, content, onClose }: { id: string; content: SiteContent; onClose: () => void }) {
  const { t, update } = useEditor();
  return (
    <Modal title={t.iconTitle} onClose={onClose}>
      <div className="amj-icons">
        {Object.entries(ICONS).map(([name, Shape]) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={content.text[id] === name}
            onClick={() => { update(setText(id, name, '')); onClose(); }}
          >
            <Shape />
          </button>
        ))}
      </div>
    </Modal>
  );
}

function ContactPanel({ field, content, onClose }: { field?: string; content: SiteContent; onClose: () => void }) {
  const { t, update } = useEditor();
  const keys = Object.keys(SETTINGS) as SettingKey[];
  const [values, setValues] = useState(() =>
    Object.fromEntries(keys.map((k) => [k, content.text[k] ?? SETTINGS[k]])) as Record<SettingKey, string>);
  const [checked, setChecked] = useState(false);
  const invalid = (key: SettingKey) => !isValidSetting(key, values[key].trim());

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setChecked(true);
    const wrong = keys.find(invalid);
    if (wrong) return document.getElementById(wrong)?.focus();
    update((c) => keys.reduce((next, k) => setText(k, values[k].trim(), SETTINGS[k])(next), c));
    onClose();
  };

  return (
    <Modal title={t.contactTitle} text={t.contactText} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        {keys.map((key) => {
          const [label, help, problem] = t.fields[key];
          const bad = checked && invalid(key);
          return (
            <div className="amj-field" key={key}>
              <label htmlFor={key}>{label}</label>
              <input
                id={key}
                autoFocus={key === (field ?? keys[0])}
                maxLength={500}
                value={values[key]}
                aria-invalid={bad}
                aria-describedby={`${key}-help`}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
              />
              <small id={`${key}-help`} className={bad ? 'amj-error' : ''}>{bad ? problem : help}</small>
            </div>
          );
        })}
        <div className="amj-actions"><button type="submit" className="amj-primary">{t.save}</button></div>
      </form>
    </Modal>
  );
}

function HistoryPanel({ locale, onClose }: { locale: string; onClose: () => void }) {
  const { t, update, notify } = useEditor();
  const [versions, setVersions] = useState<number[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    api.history().then((r) => setVersions(r.versions)).catch(() => setFailed(true));
  }, []);

  const bring = async (load: () => Promise<SiteContent>) => {
    try {
      const content = await load();
      update(() => content);
      notify(t.restored, true);
      onClose();
    } catch {
      setFailed(true);
    }
  };
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeStyle: 'short' });

  return (
    <Modal title={t.historyTitle} text={t.historyText} onClose={onClose}>
      {failed && <p className="amj-error" role="alert">{t.historyFailed}</p>}
      {versions?.length === 0 && <p className="amj-note">{t.historyEmpty}</p>}
      <ul className="amj-versions">
        {versions?.map((id, index) => (
          <li key={id}>
            <span>{date.format(id)}{index === 0 && <em>{t.historyCurrent}</em>}</span>
            <button type="button" className="amj-secondary" onClick={() => bring(async () => (await api.version(id)).content)}>{t.restore}</button>
          </li>
        ))}
        <li>
          <span>{t.historyOriginal}</span>
          <button type="button" className="amj-secondary" onClick={() => bring(async () => emptyContent())}>{t.restore}</button>
        </li>
      </ul>
    </Modal>
  );
}

function TourPanel({ onClose }: { onClose: () => void }) {
  const { t } = useEditor();
  const [step, setStep] = useState(0);
  const [title, text] = t.tour[step];
  const last = step === t.tour.length - 1;
  return (
    <Modal title={title} text={text} onClose={onClose}>
      <div className="amj-demo" aria-hidden="true" key={step}>
        {step === 0 && <div className="amj-demo-text"><span>Protect what you've built</span><i /></div>}
        {step === 1 && <div className="amj-demo-photo"><span /><b /></div>}
        {step === 2 && <div className="amj-demo-cards"><span /><span /><span /></div>}
        {step === 3 && <div className="amj-demo-publish"><span>{t.publish}</span></div>}
      </div>
      <div className="amj-actions is-tour">
        <span className="amj-steps">{step + 1} / {t.tour.length}</span>
        {step > 0 && <button type="button" className="amj-quiet" onClick={() => setStep(step - 1)}>{t.back}</button>}
        <button type="button" className="amj-primary" onClick={() => (last ? onClose() : setStep(step + 1))}>
          {last ? t.start : t.next}
        </button>
      </div>
    </Modal>
  );
}

export function Panels({ panel, content, locale, onClose }: {
  panel: Panel | null; content: SiteContent; locale: string; onClose: () => void;
}) {
  switch (panel?.kind) {
    case 'photo': return <PhotoPanel panel={panel} content={content} onClose={onClose} />;
    case 'icon': return <IconPanel id={panel.id} content={content} onClose={onClose} />;
    case 'contact': return <ContactPanel field={panel.field} content={content} onClose={onClose} />;
    case 'history': return <HistoryPanel locale={locale} onClose={onClose} />;
    case 'tour': return <TourPanel onClose={onClose} />;
    default: return null;
  }
}
