import type { SiteContent } from '@shared/content';

export class ApiError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

async function call<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const isFile = body instanceof Blob;
  let response: Response;
  try {
    response = await fetch(`/api/editor${path}`, {
      method,
      headers: {
        'X-AMJ-Editor': '1',
        ...(body === undefined ? {} : { 'Content-Type': isFile ? 'application/octet-stream' : 'application/json' }),
      },
      body: body === undefined ? undefined : isFile ? body : JSON.stringify(body),
    });
  } catch {
    throw new ApiError('network');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(data.error ?? 'server');
  return data;
}

export interface EditorState { draft: SiteContent; published: SiteContent; revision: string }

export const api = {
  signIn: (password: string) => call('/login', 'POST', { password }),
  signOut: () => call('/logout', 'POST'),
  state: () => call<EditorState>('/state'),
  saveDraft: (content: SiteContent, revision: string) =>
    call<{ revision: string }>('/draft', 'PUT', { content, revision }),
  publish: (revision: string) => call('/publish', 'POST', { revision }),
  history: () => call<{ versions: number[] }>('/history'),
  version: (id: number) => call<{ content: SiteContent }>(`/history/${id}`),
  photo: (photo: Blob) => call<{ url: string }>('/photo', 'POST', photo),
};
