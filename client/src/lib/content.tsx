// Editable content. Pages wrap their copy in <T>, <Photo>, <Items>… with the
// original text as the default. Visitors get plain output; when the owner is
// signed in, the editor supplies its own versions of these pieces through `ui`.
import {
  Children, createContext, Fragment, isValidElement, useContext, useEffect, useMemo, useState,
  type ComponentType, type ImgHTMLAttributes, type ReactElement, type ReactNode,
} from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  emptyContent, parseContent, phoneHref, SETTINGS,
  type ListEntry, type SettingKey, type SiteContent,
} from '@shared/content';
import { ICONS } from './icons';

export interface TextProps { id: string; children: string }
export interface PhotoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'id'> {
  id: string;
  src: string;
  alt: string;
  /** Fills its container behind other content (e.g. the home banner). */
  background?: boolean;
}
export interface IconProps { id: string; icon: LucideIcon; className?: string; strokeWidth?: number }
export interface ItemsProps<D> {
  id: string;
  items: (D & { id: string })[];
  children: (item: D & { id: string }, key: string, index: number) => ReactElement;
  /** How the items flow on the page. */
  layout?: 'grid' | 'stack';
}
export interface BlockProps { id: string; name: string; children: ReactNode }
export interface SectionsProps { id: string; children: ReactNode }

/** What the editor swaps in while someone is editing. */
export interface EditorUi {
  Text: ComponentType<TextProps>;
  Photo: ComponentType<PhotoProps>;
  Icon: ComponentType<IconProps>;
  Items: ComponentType<ItemsProps<any>>;
  Sections: ComponentType<{ id: string; blocks: ReactElement<BlockProps>[] }>;
  Setting: ComponentType<{ name: SettingKey; children?: ReactNode }>;
  LogoStripNote: ComponentType;
}

interface ContentContextValue { content: SiteContent; ui: EditorUi | null }

function readPublished(): SiteContent {
  try {
    const raw = document.getElementById('site-content')?.textContent;
    return (raw && parseContent(JSON.parse(raw))) || emptyContent();
  } catch {
    return emptyContent();
  }
}

export const ContentContext = createContext<ContentContextValue>({ content: emptyContent(), ui: null });
export const useContent = () => useContext(ContentContext);

/** Remembers in this browser that the owner signed in. Not a credential: the server decides. */
export const EDITOR_FLAG = 'amj-editor';
export function hasEditorFlag() {
  try {
    return localStorage.getItem(EDITOR_FLAG) === '1';
  } catch {
    return false;
  }
}

type EditorProvider = ComponentType<{ children: ReactNode; onSignedOut: () => void }>;

export function ContentProvider({ children }: { children: ReactNode }) {
  const value = useMemo(() => ({ content: readPublished(), ui: null }), []);
  const [Editor, setEditor] = useState<EditorProvider | null>(null);

  useEffect(() => {
    if (!hasEditorFlag() || window.location.pathname === '/admin') return;
    // Downloaded only for the owner; visitors never pay for it.
    import('@/editor').then((m) => setEditor(() => m.default)).catch(console.error);
  }, []);

  const site = <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
  return Editor ? <Editor onSignedOut={() => setEditor(null)}>{children}</Editor> : site;
}

export function T(props: TextProps) {
  const { content, ui } = useContent();
  if (ui) return <ui.Text {...props} />;
  return <>{content.text[props.id] ?? props.children}</>;
}

export function Photo(props: PhotoProps) {
  const { content, ui } = useContent();
  if (ui) return <ui.Photo {...props} />;
  const { id, src, alt, background, ...rest } = props;
  return <img {...rest} src={content.image[id] ?? src} alt={content.text[`${id}.alt`] ?? alt} />;
}

export function EditableIcon(props: IconProps) {
  const { content, ui } = useContent();
  if (ui) return <ui.Icon {...props} />;
  const { id, icon, ...rest } = props;
  const Icon = ICONS[content.text[id]] ?? icon;
  return <Icon {...rest} />;
}

/** The saved order of a list, matched back to the original items. */
export function resolveItems<D extends { id: string }>(entries: ListEntry[] | undefined, items: D[]) {
  const source = entries ?? items.map(({ id }) => ({ id, from: id }));
  return source.flatMap((entry) => {
    const item = items.find(({ id }) => id === entry.from);
    return item ? [{ entry, item }] : [];
  });
}

export function useItems<D extends { id: string }>(id: string, items: D[]) {
  const { content } = useContent();
  return resolveItems(content.list[id], items);
}

export function Items<D>(props: ItemsProps<D>) {
  const { ui } = useContent();
  const resolved = useItems(props.id, props.items);
  if (ui) return <ui.Items {...props} />;
  return (
    <>
      {resolved.map(({ entry, item }, index) => (
        <Fragment key={entry.id}>{props.children(item, `${props.id}.${entry.id}`, index)}</Fragment>
      ))}
    </>
  );
}

/** One section of a page. Only meaningful inside <Sections>. */
export function Block({ children }: BlockProps) {
  return <>{children}</>;
}

/** Saved section order, plus any section added to the site since it was saved. */
export function orderBlocks<B extends { props: BlockProps }>(blocks: B[], entries?: ListEntry[]): B[] {
  if (!entries) return blocks;
  const position = new Map(entries.map(({ id }, index) => [id, index]));
  const known = blocks
    .filter((b) => position.has(b.props.id))
    .sort((a, b) => position.get(a.props.id)! - position.get(b.props.id)!);
  return [...known, ...blocks.filter((b) => !position.has(b.props.id))];
}

export function Sections({ id, children }: SectionsProps) {
  const { content, ui } = useContent();
  const blocks = orderBlocks(
    Children.toArray(children).filter((c): c is ReactElement<BlockProps> => isValidElement(c)),
    content.list[id],
  );
  if (ui) return <ui.Sections id={id} blocks={blocks} />;
  return <>{blocks.filter((b) => !content.hidden.includes(`${id}.${b.props.id}`))}</>;
}

export function useSetting(name: SettingKey): string {
  return useContent().content.text[name] ?? SETTINGS[name];
}

export function useContactLinks() {
  const email = useSetting('site.email');
  const phone = useSetting('site.phone');
  return { email: `mailto:${email}`, phone: phoneHref(phone), linkedin: useSetting('site.linkedin') };
}

/** Shows a contact detail. In the editor, clicking it opens the contact panel. */
export function Setting({ name, children }: { name: SettingKey; children?: ReactNode }) {
  const { ui } = useContent();
  const value = useSetting(name);
  if (ui) return <ui.Setting name={name}>{children}</ui.Setting>;
  return <>{children ?? value}</>;
}
