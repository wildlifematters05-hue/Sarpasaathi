export interface ProcessedImagePayload {
  dataUrl: string;
  base64: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  sizeBytes: number;
}

const MAX_DIMENSION = 1280;
const MAX_OUTPUT_BYTES = 5 * 1024 * 1024;

export async function compressImageFile(file: File): Promise<ProcessedImagePayload> {
  const validTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
  if (!validTypes.has(file.type)) {
    throw new Error('Unsupported file format. Please choose a JPEG, PNG, or WebP image.');
  }

  if (file.size > 15 * 1024 * 1024) {
    throw new Error('Selected image is larger than 15 MB. Please choose a smaller photograph.');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Unable to decode image. Please try another photograph.'));
    image.src = dataUrl;
  });

  let width = img.width;
  let height = img.height;
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    const ratio = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Image processing is unavailable in this browser.');
  }
  ctx.drawImage(img, 0, 0, width, height);

  const compressedUrl = canvas.toDataURL('image/jpeg', 0.85);
  const base64 = compressedUrl.split(',')[1] || '';
  const sizeBytes = Math.ceil((base64.length * 3) / 4);

  if (sizeBytes > MAX_OUTPUT_BYTES) {
    throw new Error('Compressed photograph still exceeds 5 MB. Please crop or use a lower resolution image.');
  }

  return {
    dataUrl: compressedUrl,
    base64,
    mimeType: 'image/jpeg',
    sizeBytes,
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
