// Video Cache Manager for ListenMusic PWA (Modo Metrô Offline)
// Uses the Cache API (caches.open) to store .mp4 files on the device

export const VIDEO_CACHE_NAME = 'listenmusic-metro-videos-v1';
export const SHELL_CACHE_NAME = 'listenmusic-shell-v1';

/**
 * Checks whether a video URL is already saved in the local Cache API
 */
export async function isVideoCached(videoUrl: string): Promise<boolean> {
  if (!('caches' in window) || !videoUrl) return false;

  try {
    let checkUrl = videoUrl;
    if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
      checkUrl = `/api/video/proxy?url=${encodeURIComponent(videoUrl)}`;
    }
    const targetUrl = new URL(checkUrl, window.location.href).href;

    const videoCache = await caches.open(VIDEO_CACHE_NAME);
    
    // Check proxy URL or targetUrl
    let match = await videoCache.match(targetUrl, { ignoreSearch: true });
    if (match) return true;
    
    // Check original URL
    match = await videoCache.match(videoUrl, { ignoreSearch: true });
    if (match) return true;

    // Check shell cache as well (for pre-cached sample videos)
    const shellCache = await caches.open(SHELL_CACHE_NAME);
    const shellMatch = await shellCache.match(videoUrl, { ignoreSearch: true });
    return !!shellMatch;
  } catch (err) {
    console.warn('[CacheAPI] Erro ao verificar cache do vídeo:', err);
    return false;
  }
}

/**
 * Downloads a video using fetch and saves it into Cache API with progress tracking and CORS detection
 */
export async function downloadVideoToCache(
  videoUrl: string,
  onProgress?: (percent: number, loadedBytes: number, totalBytes: number) => void
): Promise<boolean> {
  if (!('caches' in window)) {
    throw new Error('A API de Cache não é suportada neste navegador.');
  }

  // Pre-normalize URL
  const targetUrl = new URL(videoUrl, window.location.href).href;

  try {
    // 1. Initiate fetch with CORS verification
    const response = await fetch(targetUrl, {
      method: 'GET',
      mode: 'cors',
      credentials: 'omit',
    });

    if (!response.ok) {
      if (response.status === 0 || response.type === 'opaque') {
        throw new Error('Bloqueio de CORS ou resposta opaca. O servidor de origem não liberou o download offline.');
      }
      throw new Error(`Falha no download (HTTP ${response.status}: ${response.statusText})`);
    }

    const contentLength = response.headers.get('content-length');
    const totalBytes = contentLength ? parseInt(contentLength, 10) : 0;

    // 2. If body is streamable and onProgress is provided, track progress
    let responseData: Blob;

    if (response.body && onProgress && totalBytes > 0) {
      const reader = response.body.getReader();
      const chunks: Uint8Array[] = [];
      let loadedBytes = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          loadedBytes += value.length;
          const percent = Math.min(100, Math.round((loadedBytes / totalBytes) * 100));
          onProgress(percent, loadedBytes, totalBytes);
        }
      }

      responseData = new Blob(chunks, { 
        type: response.headers.get('content-type') || 'video/mp4' 
      });
    } else {
      // Fallback for browsers or server responses without Content-Length
      responseData = await response.blob();
      if (onProgress) onProgress(100, responseData.size, responseData.size);
    }

    // 3. Store the downloaded Blob in Cache API as a standard 200 OK Response
    const videoCache = await caches.open(VIDEO_CACHE_NAME);
    const cachedResponse = new Response(responseData, {
      status: 200,
      statusText: 'OK',
      headers: {
        'Content-Type': response.headers.get('content-type') || 'video/mp4',
        'Content-Length': String(responseData.size),
        'Accept-Ranges': 'bytes',
        'X-Cached-By': 'ListenMusic-Metro-Mode',
        'X-Cached-At': new Date().toISOString(),
      },
    });

    await videoCache.put(targetUrl, cachedResponse);

    // Also store by relative path if applicable
    if (videoUrl !== targetUrl) {
      const relativeResponse = new Response(responseData, {
        status: 200,
        statusText: 'OK',
        headers: {
          'Content-Type': response.headers.get('content-type') || 'video/mp4',
          'Content-Length': String(responseData.size),
          'Accept-Ranges': 'bytes',
        },
      });
      await videoCache.put(videoUrl, relativeResponse);
    }

    // Notify application
    window.dispatchEvent(new CustomEvent('video-cache-updated', { detail: { videoUrl } }));
    return true;
  } catch (error: any) {
    console.error('[CacheAPI] Erro ao salvar vídeo offline:', error);
    if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
      throw new Error('Falha de rede ou bloqueio de CORS ao baixar o vídeo. Verifique se o vídeo permite acesso entre origens.');
    }
    throw error;
  }
}

/**
 * Removes a video from the Cache API
 */
export async function removeVideoFromCache(videoUrl: string): Promise<boolean> {
  if (!('caches' in window) || !videoUrl) return false;

  try {
    const videoCache = await caches.open(VIDEO_CACHE_NAME);
    const targetUrl = new URL(videoUrl, window.location.href).href;
    const deleted1 = await videoCache.delete(targetUrl, { ignoreSearch: true });
    const deleted2 = await videoCache.delete(videoUrl, { ignoreSearch: true });
    
    window.dispatchEvent(new CustomEvent('video-cache-updated', { detail: { videoUrl } }));
    return deleted1 || deleted2;
  } catch (err) {
    console.warn('[CacheAPI] Erro ao remover vídeo do cache:', err);
    return false;
  }
}

/**
 * Retrieves a direct Blob ObjectURL from Cache API for fail-safe offline playback
 */
export async function getCachedVideoBlobUrl(videoUrl: string): Promise<string | null> {
  if (!('caches' in window) || !videoUrl) return null;

  try {
    const videoCache = await caches.open(VIDEO_CACHE_NAME);
    let match = await videoCache.match(videoUrl, { ignoreSearch: true });

    if (!match) {
      const targetUrl = new URL(videoUrl, window.location.href).href;
      match = await videoCache.match(targetUrl, { ignoreSearch: true });
    }

    if (!match) {
      const shellCache = await caches.open(SHELL_CACHE_NAME);
      match = await shellCache.match(videoUrl, { ignoreSearch: true });
    }

    if (match) {
      const blob = await match.blob();
      return URL.createObjectURL(blob);
    }
    return null;
  } catch (err) {
    console.warn('[CacheAPI] Erro ao obter Blob URL:', err);
    return null;
  }
}

/**
 * Retrieves list of all URLs currently cached in the video cache
 */
export async function getAllCachedVideos(): Promise<{ url: string; size?: number }[]> {
  if (!('caches' in window)) return [];

  try {
    const videoCache = await caches.open(VIDEO_CACHE_NAME);
    const requests = await videoCache.keys();
    const results = [];

    for (const req of requests) {
      results.push({ url: req.url });
    }
    return results;
  } catch (err) {
    console.warn('[CacheAPI] Erro ao listar vídeos no cache:', err);
    return [];
  }
}
