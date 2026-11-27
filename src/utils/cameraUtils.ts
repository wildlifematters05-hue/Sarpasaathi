export type CameraErrorKind =
  | 'insecure_context'
  | 'unsupported'
  | 'permission_denied'
  | 'not_found'
  | 'hardware_busy'
  | 'unknown';

export async function requestCameraStreamWithFallback(
  getUserMedia: (constraints: MediaStreamConstraints) => Promise<MediaStream>
): Promise<MediaStream> {
  const attempts: MediaStreamConstraints[] = [
    {
      video: {
        facingMode: { ideal: 'environment' },
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    },
    {
      video: {
        facingMode: 'environment',
      },
      audio: false,
    },
    {
      video: true,
      audio: false,
    },
  ];

  let lastError: unknown = null;

  for (const constraints of attempts) {
    try {
      const stream = await getUserMedia(constraints);
      const tracks = typeof stream.getVideoTracks === 'function' ? stream.getVideoTracks() : [];
      if (tracks.length === 0) {
        if (typeof stream.getTracks === 'function') {
          stream.getTracks().forEach((track) => track.stop());
        }
        const noTrackErr = new Error('No active video track returned by camera.');
        noTrackErr.name = 'NotFoundError';
        throw noTrackErr;
      }
      return stream;
    } catch (error) {
      lastError = error;
      const errName = error instanceof Error ? error.name : '';
      if (
        errName === 'NotAllowedError' ||
        errName === 'PermissionDeniedError' ||
        errName === 'SecurityError'
      ) {
        throw error;
      }
    }
  }

  throw lastError ?? new Error('Unable to acquire camera stream.');
}

export function classifyCameraError(error: unknown): CameraErrorKind {
  const name = error instanceof Error ? error.name : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
    return 'permission_denied';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'not_found';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError' || name === 'AbortError') {
    return 'hardware_busy';
  }
  return 'unknown';
}

export function stopMediaStream(stream: MediaStream | null | undefined): void {
  if (!stream || typeof stream.getTracks !== 'function') return;
  stream.getTracks().forEach((track) => {
    try {
      track.stop();
    } catch {
      // Ignore individual track stop errors during teardown
    }
  });
}

export async function attachAndPlayVideoStream(
  video: HTMLVideoElement,
  stream: MediaStream,
  options?: {
    isCancelled?: () => boolean;
    metadataTimeoutMs?: number;
  }
): Promise<void> {
  const isCancelled = options?.isCancelled ?? (() => false);
  const metadataTimeoutMs = options?.metadataTimeoutMs ?? 4000;

  // Enforce mobile browser compatibility attributes (especially iOS Safari)
  video.autoplay = true;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('autoplay', '');
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');

  if (video.srcObject !== stream) {
    video.srcObject = stream;
  }

  if (video.readyState < 1) {
    await new Promise<void>((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        video.removeEventListener('loadedmetadata', done);
        video.removeEventListener('canplay', done);
        resolve();
      };
      const timer = window.setTimeout(done, metadataTimeoutMs);
      video.addEventListener('loadedmetadata', done, { once: true });
      video.addEventListener('canplay', done, { once: true });
    });
  }

  if (isCancelled()) return;

  await video.play();

  // Wait briefly for actual decoded frame dimensions if metadata reported 0x0 initially
  if ((video.videoWidth === 0 || video.videoHeight === 0) && !isCancelled()) {
    await new Promise<void>((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        video.removeEventListener('loadeddata', checkReady);
        video.removeEventListener('playing', checkReady);
        video.removeEventListener('resize', checkReady);
        resolve();
      };
      const checkReady = () => {
        if (video.videoWidth > 0 && video.videoHeight > 0) {
          done();
        }
      };
      const timer = window.setTimeout(done, 1500);
      video.addEventListener('loadeddata', checkReady);
      video.addEventListener('playing', checkReady);
      video.addEventListener('resize', checkReady);
      checkReady();
    });
  }
}
