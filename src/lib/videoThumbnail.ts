import { getAudioLocal, getMediaLocal, saveMediaLocal, saveMetadataLocal } from './localDb';

/**
 * Extracts a JPEG thumbnail Blob from a video File or Blob using an offscreen <video> + <canvas>.
 * Seeks slightly past t=0 (~15% or 1.2s) to avoid black fade-in frames, with safe fallback to frame 0.
 */
export function extractVideoThumbnail(videoSource: Blob): Promise<Blob | null> {
  return new Promise((resolve) => {
    if (typeof document === 'undefined' || !videoSource) {
      resolve(null);
      return;
    }

    const video = document.createElement('video');
    const url = URL.createObjectURL(videoSource);
    let settled = false;

    const cleanup = () => {
      try {
        video.pause();
        video.removeAttribute('src');
        video.load();
      } catch {}
      URL.revokeObjectURL(url);
    };

    const finish = (blob: Blob | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      cleanup();
      resolve(blob);
    };

    const captureFrame = () => {
      try {
        const vw = video.videoWidth;
        const vh = video.videoHeight;
        if (!vw || !vh) {
          finish(null);
          return;
        }
        const maxWidth = 640;
        const scale = vw > maxWidth ? maxWidth / vw : 1;
        const cw = Math.max(1, Math.round(vw * scale));
        const ch = Math.max(1, Math.round(vh * scale));

        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          finish(null);
          return;
        }
        ctx.drawImage(video, 0, 0, cw, ch);
        canvas.toBlob(
          (blob) => finish(blob || null),
          'image/jpeg',
          0.85
        );
      } catch {
        finish(null);
      }
    };

    const timeoutId = window.setTimeout(() => {
      if (video.readyState >= 2 && video.videoWidth > 0) {
        captureFrame();
      } else {
        finish(null);
      }
    }, 6000);

    video.preload = 'auto';
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', 'true');

    video.onloadeddata = () => {
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      const targetTime = dur > 0.6 ? Math.min(1.5, dur * 0.15) : 0;
      if (targetTime > 0.05) {
        try {
          video.currentTime = targetTime;
        } catch {
          captureFrame();
        }
      } else {
        captureFrame();
      }
    };

    video.onseeked = () => {
      captureFrame();
    };

    video.onerror = () => {
      finish(null);
    };

    video.src = url;
    try {
      video.load();
    } catch {
      finish(null);
    }
  });
}

const backfillInProgress = new Set<string>();

/**
 * Ensures previously uploaded local videos without a real thumbnail (empty or picsum placeholder)
 * get their original video frame extracted and saved in IndexedDB.
 */
export async function backfillMissingVideoThumbnails(songs: any[]): Promise<boolean> {
  let updatedAny = false;
  for (const song of songs) {
    if (!song || song.type !== 'video' || song.source === 'youtube') continue;
    if (!song.audioUrl || !song.audioUrl.startsWith('local://')) continue;
    const hasRealCover = Boolean(
      song.coverUrl &&
      !song.coverUrl.includes('picsum.photos')
    );
    if (hasRealCover || backfillInProgress.has(song.id)) continue;

    backfillInProgress.add(song.id);
    try {
      const mediaId = song.audioUrl.replace('local://', '');
      const existingThumb = await getMediaLocal(`thumb_${mediaId}`);
      if (existingThumb) {
        await saveMetadataLocal({ ...song, coverUrl: `local://thumb_${mediaId}` });
        updatedAny = true;
        continue;
      }

      const videoBlob = await getAudioLocal(mediaId);
      if (!videoBlob) continue;

      const thumbBlob = await extractVideoThumbnail(videoBlob);
      if (thumbBlob) {
        const thumbId = `thumb_${mediaId}`;
        await saveMediaLocal(thumbId, thumbBlob);
        await saveMetadataLocal({ ...song, coverUrl: `local://${thumbId}` });
        updatedAny = true;
      }
    } catch {
      // Ignore non-decodable videos safely
    } finally {
      backfillInProgress.delete(song.id);
    }
  }
  return updatedAny;
}
