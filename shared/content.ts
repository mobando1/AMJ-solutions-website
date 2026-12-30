// Content edited from the visual editor. The site's original copy lives in the
// components as defaults; only what the owner changed is stored here.

export interface ListEntry {
  id: string;
  /** Id of the original item this one was built from (icon, fallback copy…). */
  from: string;
}

export interface SiteContent {
  text: Record<string, string>;
  image: Record<string, string>;
  list: Record<string, ListEntry[]>;
  hidden: string[];
}

export const emptyContent = (): SiteContent => ({ text: {}, image: {}, list: {}, hidden: [] });

/** Contact details reused across the header, footer, contact and legal pages. */
export const SETTINGS = {
  'site.email': 'ana@amjsolutionsgroup.com',
  'site.phone': '(210) 606-3073',
  'site.location': 'Boca Raton, Florida',
  'site.linkedin': 'https://linkedin.com/in/ana-joanicot-nelson-42a63718',
  'site.booking': 'https://outlook.office.com/book/amjsolutionsgroup@amjsolutionsgroup.com/',
} as const;

export type SettingKey = keyof typeof SETTINGS;

export function isValidSetting(key: string, value: string): boolean {
  switch (key) {
    case 'site.email':
      return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);
    case 'site.phone':
      return value.replace(/\D/g, '').length >= 7;
    case 'site.linkedin':
    case 'site.booking':
      try {
        return new URL(value).protocol === 'https:';
      } catch {
        return false;
      }
    default:
      return value.trim().length > 0;
  }
}

/** tel: link for a phone written the way people write it. Ten digits means US. */
export function phoneHref(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return `tel:+${digits.length === 10 ? `1${digits}` : digits}`;
}

const KEY = /^[a-z0-9][A-Za-z0-9._-]{0,199}$/;
const UPLOAD = /^\/uploads\/[a-f0-9]{32}\.(webp|png|jpg)$/;
const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** Returns a clean copy, or null when the data isn't something the editor could have produced. */
export function parseContent(input: unknown): SiteContent | null {
  if (!isObject(input)) return null;
  const { text, image, list, hidden } = input;
  if (!isObject(text) || !isObject(image) || !isObject(list) || !Array.isArray(hidden)) return null;

  const out = emptyContent();
  for (const [key, value] of Object.entries(text)) {
    if (!KEY.test(key) || typeof value !== 'string' || value.length > 5000) return null;
    if (key in SETTINGS && !isValidSetting(key, value)) return null;
    out.text[key] = value;
  }
  for (const [key, value] of Object.entries(image)) {
    if (!KEY.test(key) || typeof value !== 'string' || !UPLOAD.test(value)) return null;
    out.image[key] = value;
  }
  for (const [key, value] of Object.entries(list)) {
    if (!KEY.test(key) || !Array.isArray(value) || value.length > 100) return null;
    const seen = new Set<string>();
    out.list[key] = [];
    for (const entry of value) {
      if (!isObject(entry) || typeof entry.id !== 'string' || typeof entry.from !== 'string') return null;
      if (!KEY.test(entry.id) || !KEY.test(entry.from) || seen.has(entry.id)) return null;
      seen.add(entry.id);
      out.list[key].push({ id: entry.id, from: entry.from });
    }
  }
  for (const key of hidden) {
    if (typeof key !== 'string' || !KEY.test(key)) return null;
    if (!out.hidden.includes(key)) out.hidden.push(key);
  }
  return out;
}
