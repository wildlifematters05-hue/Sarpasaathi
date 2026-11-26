export interface ProcessedImagePayload {
  dataUrl: string;
  base64: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  sizeBytes: number;
  fileName?: string;
}

const MAX_DIMENSION = 1280;
const MAX_INPUT_BYTES = 15 * 1024 * 1024;
const MAX_OUTPUT_BYTES = 5 * 1024 * 1024;

function isSupportedGalleryFile(file: File): { allowed: boolean; isHeic: boolean } {
  const mime = (file.type || '').toLowerCase();
  const ext = (file.name.split('.').pop() || '').toLowerCase();

  const isHeic =
    mime === 'image/heic' ||
    mime === 'image/heif' ||
    ext === 'heic' ||
    ext === 'heif';

  const allowedMimes = new Set([
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/heic',
    'image/heif',
  ]);
  const allowedExts = new Set(['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif']);

  if (mime && allowedMimes.has(mime)) {
    return { allowed: true, isHeic };
  }
  if (!mime && allowedExts.has(ext)) {
    return { allowed: true, isHeic };
  }
  return { allowed: false, isHeic };
}

function loadImageElement(src: string, isHeic: boolean): Promise<HTMLImageElement> {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(
        new Error(
          isHeic
            ? 'This HEIC/HEIF photo cannot be decoded by your current browser. On iPhone, choose "Most Compatible" (JPEG) in Camera settings or share/export as JPEG or PNG.'
            : 'Unable to decode this image file. Please select a valid JPEG, PNG, or WebP photograph.'
        )
      );
    image.src = src;
  });
}

export async function compressImageFile(file: File): Promise<ProcessedImagePayload> {
  if (!file || file.size === 0) {
    throw new Error('Selected file is empty. Please choose another photograph from your gallery.');
  }

  const { allowed, isHeic } = isSupportedGalleryFile(file);
  if (!allowed) {
    throw new Error('Unsupported file format. Please choose a JPEG, PNG, or WebP photograph.');
  }

  if (file.size > MAX_INPUT_BYTES) {
    throw new Error('Selected image is larger than 15 MB. Please choose a smaller photograph.');
  }

  let img: HTMLImageElement;
  if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
    const objectUrl = URL.createObjectURL(file);
    try {
      img = await loadImageElement(objectUrl, isHeic);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } else {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Could not read the selected image file.'));
      reader.readAsDataURL(file);
    });
    img = await loadImageElement(dataUrl, isHeic);
  }

  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;
  if (!width || !height) {
    throw new Error('Could not determine image dimensions. Please select another photograph.');
  }

  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    const ratio = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
    width = Math.max(1, Math.round(width * ratio));
    height = Math.max(1, Math.round(height * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Image processing is unavailable in this browser.');
  }
  ctx.drawImage(img, 0, 0, width, height);

  let compressedUrl = canvas.toDataURL('image/jpeg', 0.85);
  let base64 = compressedUrl.split(',')[1] || '';
  let sizeBytes = Math.ceil((base64.length * 3) / 4);

  if (sizeBytes > MAX_OUTPUT_BYTES) {
    compressedUrl = canvas.toDataURL('image/jpeg', 0.68);
    base64 = compressedUrl.split(',')[1] || '';
    sizeBytes = Math.ceil((base64.length * 3) / 4);
  }

  if (!base64) {
    throw new Error('Failed to encode photograph for upload. Please try another image.');
  }

  if (sizeBytes > MAX_OUTPUT_BYTES) {
    throw new Error('Compressed photograph still exceeds 5 MB. Please crop or use a lower resolution image.');
  }

  return {
    dataUrl: compressedUrl,
    base64,
    mimeType: 'image/jpeg',
    sizeBytes,
    fileName: file.name,
  };
}

export function captureVideoFrame(video: HTMLVideoElement): ProcessedImagePayload {
  const canvas = document.createElement('canvas');
  const maxDim = 1280;
  let width = video.videoWidth || 960;
  let height = video.videoHeight || 720;
  if (width > maxDim || height > maxDim) {
    const ratio = Math.min(maxDim / width, maxDim / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Camera capture canvas unavailable.');
  }
  ctx.drawImage(video, 0, 0, width, height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
  const base64 = dataUrl.split(',')[1] || '';
  return {
    dataUrl,
    base64,
    mimeType: 'image/jpeg',
    sizeBytes: Math.ceil((base64.length * 3) / 4),
  };
}
