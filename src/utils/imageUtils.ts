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

function loadImageElement(
  src: string,
  isHeic: boolean,
  language: 'en' | 'hi'
): Promise<HTMLImageElement> {
  const isHi = language === 'hi';
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(
        new Error(
          isHeic
            ? isHi
              ? 'यह HEIC/HEIF फ़ोटो आपके वर्तमान ब्राउज़र में नहीं खुल पा रही। iPhone कैमरा सेटिंग में "Most Compatible" (JPEG) चुनें या JPEG/PNG के रूप में निर्यात करें।'
              : 'This HEIC/HEIF photo cannot be decoded by your current browser. On iPhone, choose "Most Compatible" (JPEG) in Camera settings or share/export as JPEG or PNG.'
            : isHi
              ? 'यह इमेज फ़ाइल पढ़ी नहीं जा सकी। कृपया मान्य JPEG, PNG या WebP फ़ोटो चुनें।'
              : 'Unable to decode this image file. Please select a valid JPEG, PNG, or WebP photograph.'
        )
      );
    image.src = src;
  });
}

export async function compressImageFile(
  file: File,
  language: 'en' | 'hi' = 'en'
): Promise<ProcessedImagePayload> {
  const isHi = language === 'hi';

  if (!file || file.size === 0) {
    throw new Error(
      isHi
        ? 'चयनित फ़ाइल खाली है। कृपया गैलरी से दूसरी फ़ोटो चुनें।'
        : 'Selected file is empty. Please choose another photograph from your gallery.'
    );
  }

  const { allowed, isHeic } = isSupportedGalleryFile(file);
  if (!allowed) {
    throw new Error(
      isHi
        ? 'असमर्थित फ़ाइल प्रारूप। कृपया JPEG, PNG या WebP फ़ोटो चुनें।'
        : 'Unsupported file format. Please choose a JPEG, PNG, or WebP photograph.'
    );
  }

  if (file.size > MAX_INPUT_BYTES) {
    throw new Error(
      isHi
        ? 'चयनित फ़ोटो 15 MB से बड़ी है। कृपया छोटी फ़ोटो चुनें।'
        : 'Selected image is larger than 15 MB. Please choose a smaller photograph.'
    );
  }

  let img: HTMLImageElement;
  if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
    const objectUrl = URL.createObjectURL(file);
    try {
      img = await loadImageElement(objectUrl, isHeic, language);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } else {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () =>
        reject(
          new Error(
            isHi
              ? 'चयनित इमेज फ़ाइल पढ़ी नहीं जा सकी।'
              : 'Could not read the selected image file.'
          )
        );
      reader.readAsDataURL(file);
    });
    img = await loadImageElement(dataUrl, isHeic, language);
  }

  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;
  if (!width || !height) {
    throw new Error(
      isHi
        ? 'फ़ोटो के आयाम (dimensions) पढ़े नहीं जा सके। कृपया दूसरी फ़ोटो चुनें।'
        : 'Could not determine image dimensions. Please select another photograph.'
    );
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
    throw new Error(
      isHi
        ? 'इस ब्राउज़र में इमेज प्रोसेसिंग उपलब्ध नहीं है।'
        : 'Image processing is unavailable in this browser.'
    );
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
    throw new Error(
      isHi
        ? 'अपलोड के लिए फ़ोटो तैयार नहीं की जा सकी। कृपया दूसरी फ़ोटो आज़माएँ।'
        : 'Failed to encode photograph for upload. Please try another image.'
    );
  }

  if (sizeBytes > MAX_OUTPUT_BYTES) {
    throw new Error(
      isHi
        ? 'कम्प्रेस की गई फ़ोटो अभी भी 5 MB से अधिक है। कृपया कम रिज़ॉल्यूशन वाली फ़ोटो चुनें।'
        : 'Compressed photograph still exceeds 5 MB. Please crop or use a lower resolution image.'
    );
  }

  return {
    dataUrl: compressedUrl,
    base64,
    mimeType: 'image/jpeg',
    sizeBytes,
    fileName: file.name,
  };
}

export function captureVideoFrame(
  video: HTMLVideoElement,
  language: 'en' | 'hi' = 'en'
): ProcessedImagePayload {
  const isHi = language === 'hi';
  if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
    throw new Error(
      isHi
        ? 'कैमरा पूर्वावलोकन अभी तैयार नहीं है। कृपया लाइव वीडियो दिखने के बाद फ़ोटो खींचें।'
        : 'Camera preview is not ready yet. Please wait for the live preview to appear before capturing.'
    );
  }
  const canvas = document.createElement('canvas');
  const maxDim = 1280;
  let width = video.videoWidth;
  let height = video.videoHeight;
  if (width > maxDim || height > maxDim) {
    const ratio = Math.min(maxDim / width, maxDim / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error(
      isHi
        ? 'कैमरा कैप्चर कैनवास उपलब्ध नहीं है।'
        : 'Camera capture canvas unavailable.'
    );
  }
  ctx.drawImage(video, 0, 0, width, height);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
  const base64 = dataUrl.split(',')[1] || '';
  if (!base64) {
    throw new Error(
      isHi
        ? 'कैमरे से फ़ोटो सहेजी नहीं जा सकी। कृपया पुनः प्रयास करें।'
        : 'Could not encode captured camera frame. Please try again.'
    );
  }
  return {
    dataUrl,
    base64,
    mimeType: 'image/jpeg',
    sizeBytes: Math.ceil((base64.length * 3) / 4),
  };
}
