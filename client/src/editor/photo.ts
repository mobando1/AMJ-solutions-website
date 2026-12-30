import { ApiError } from './api';

const MAX_SIDE = 2400;

/** Shrinks a photo to web size. Re-encoding also drops hidden data such as GPS location. */
export async function preparePhoto(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode().catch(() => {
      throw new ApiError('format');
    });
    const vector = file.type === 'image/svg+xml';
    const width = image.naturalWidth || 800;
    const height = image.naturalHeight || 800;
    const largest = Math.max(width, height);
    const scale = vector ? 1000 / largest : Math.min(1, MAX_SIDE / largest);

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height);

    const encode = (type: string, quality?: number) =>
      new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
    let blob = await encode('image/webp', 0.88);
    // Safari may not write WebP and hands back a heavy PNG; photos are better as JPEG.
    if (blob && blob.type !== 'image/webp' && file.type === 'image/jpeg') blob = await encode('image/jpeg', 0.88);
    if (!blob) throw new ApiError('format');
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}
