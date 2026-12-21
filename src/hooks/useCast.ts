import { useState, useEffect, useCallback, useRef, type RefObject } from 'react';
import { toast } from 'sonner';

declare global {
  interface Window {
    __onGCastApiAvailable?: (isAvailable: boolean) => void;
    __lmGCastAvailable?: boolean;
    cast?: any;
    chrome?: any;
    PresentationRequest?: any;
  }
  interface HTMLMediaElement {
    webkitShowPlaybackTargetPicker?: () => void;
  }
}

export type CastConnectionState = 'disconnected' | 'connecting' | 'connected';
export type CastDiscoveryState = 'checking' | 'available' | 'no_devices' | 'unsupported';
export type CastMode = 'google-cast' | 'tv-code' | 'presentation' | 'remote' | 'airplay' | null;

export interface CastPayload {
  mediaUrl?: string;
  blobUrl?: string;
  videoId?: string;
  title?: string;
  subtitle?: string;
  artist?: string;
  coverUrl?: string;
  contentType?: string;
  currentTime?: number;
  volume?: number;
  muted?: boolean;
  rate?: number;
}

const DEFAULT_RECEIVER_APP_ID = 'CC1AD845';
const CUSTOM_CAST_NAMESPACE = 'urn:x-cast:com.listenmusic.tv';

function normalizeCastAppId(raw?: string | null): string | null {
  const clean = String(raw || '').trim();
  return /^[A-Fa-f0-9]{8}$/.test(clean) ? clean.toUpperCase() : null;
}

const ENV_CUSTOM_RECEIVER_ID = normalizeCastAppId(
  (import.meta as any)?.env?.VITE_CAST_RECEIVER_ID
);

function buildReceiverUrl(payload?: CastPayload): string {
  const base = new URL('./tv-receiver.html', window.location.href);
  if (payload?.videoId && /^[\w-]{11}$/.test(payload.videoId)) {
    base.searchParams.set('v', payload.videoId);
  } else if (payload?.mediaUrl && /^https?:\/\//i.test(payload.mediaUrl)) {
    base.searchParams.set('url', payload.mediaUrl);
  }
  if (payload?.title) base.searchParams.set('title', payload.title);
  if (payload?.subtitle) base.searchParams.set('artist', payload.subtitle);
  if (typeof payload?.currentTime === 'number' && Number.isFinite(payload.currentTime) && payload.currentTime > 0) {
    base.searchParams.set('t', String(Math.floor(payload.currentTime)));
  }
  return base.toString();
}

function isHttpOrigin(): boolean {
  return typeof window !== 'undefined' && (window.location.protocol === 'http:' || window.location.protocol === 'https:');
}

export function useCast(mediaElementRef: RefObject<HTMLMediaElement | null>) {
  const [isCastAvailable, setIsCastAvailable] = useState<boolean>(true);
  const [connectionState, setConnectionState] = useState<CastConnectionState>('disconnected');
  const [connectedDevice, setConnectedDevice] = useState<string | null>(null);
  const [castMode, setCastMode] = useState<CastMode>(null);
  const [discoveryState, setDiscoveryState] = useState<CastDiscoveryState>('checking');
  const [castError, setCastError] = useState<string | null>(null);

  const [isGoogleCastReady, setIsGoogleCastReady] = useState<boolean>(false);
  const [customReceiverId, setCustomReceiverId] = useState<string | null>(ENV_CUSTOM_RECEIVER_ID);
  const [isAirPlaySupported, setIsAirPlaySupported] = useState<boolean>(false);
  const [isRemotePlaybackSupported, setIsRemotePlaybackSupported] = useState<boolean>(false);
  const [isPresentationSupported, setIsPresentationSupported] = useState<boolean>(false);

  // Smart TV 6-digit Pairing Relay state (works on Samsung, LG, Roku, Fire TV, Android TV, etc.)
  const [tvSessionCode, setTvSessionCode] = useState<string | null>(null);
  const [tvSessionUrl, setTvSessionUrl] = useState<string | null>(null);
  const [tvPairingStatus, setTvPairingStatus] = useState<'idle' | 'waiting' | 'connected'>('idle');
  const [tvPairingError, setTvPairingError] = useState<string | null>(null);

  const availabilityWatchIdRef = useRef<number | null>(null);
  const presentationConnRef = useRef<any>(null);
  const tvEventSourceRef = useRef<EventSource | null>(null);
  const tvCodeRef = useRef<string | null>(null);
  const pendingPayloadRef = useRef<CastPayload | null>(null);
  const gcastInitializedRef = useRef<boolean>(false);
  const gcastAppliedAppIdRef = useRef<string | null>(null);
  const gcastStateListenerRef = useRef<any>(null);
  const castModeRef = useRef<CastMode>(null);
  const customReceiverIdRef = useRef<string | null>(ENV_CUSTOM_RECEIVER_ID);
  const uploadedMediaRef = useRef<{ sourceKey: string; mediaId: string; url: string; contentType: string } | null>(null);
  const uploadPromiseRef = useRef<{ sourceKey: string; promise: Promise<CastPayload | null> } | null>(null);

  useEffect(() => {
    customReceiverIdRef.current = customReceiverId;
  }, [customReceiverId]);

  useEffect(() => {
    if (ENV_CUSTOM_RECEIVER_ID || !isHttpOrigin()) return;
    fetch('/api/config/public')
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => {
        const runtimeId = normalizeCastAppId(cfg?.cast_receiver_id);
        if (runtimeId) {
          customReceiverIdRef.current = runtimeId;
          setCustomReceiverId(runtimeId);
          if (window.cast?.framework?.CastContext && window.chrome?.cast && gcastAppliedAppIdRef.current !== runtimeId) {
            try {
              window.cast.framework.CastContext.getInstance().setOptions({
                receiverApplicationId: runtimeId,
                autoJoinPolicy: window.chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED,
              });
              gcastAppliedAppIdRef.current = runtimeId;
            } catch {}
          }
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    castModeRef.current = castMode;
  }, [castMode]);

  const cleanupUploadedMedia = useCallback(() => {
    const prev = uploadedMediaRef.current;
    if (!prev) return;
    uploadedMediaRef.current = null;
    uploadPromiseRef.current = null;
    fetch(`/api/tv/media/${encodeURIComponent(prev.mediaId)}`, { method: 'DELETE' }).catch(() => {});
  }, []);

  // Upload a local blob:/file URL to our bounded Range-capable relay so Chromecast (CC1AD845) & Smart TVs can play it!
  const ensurePlayableHttpUrl = useCallback(async (payload?: CastPayload | null): Promise<CastPayload | null> => {
    if (!payload) return null;
    if (payload.mediaUrl && /^https?:\/\//i.test(payload.mediaUrl)) return payload;
    if (payload.videoId) return payload;
    const localSrc = payload.blobUrl;
    if (!localSrc || !localSrc.startsWith('blob:') || !isHttpOrigin()) return payload;

    const cached = uploadedMediaRef.current;
    if (cached && cached.sourceKey === localSrc) {
      return { ...payload, mediaUrl: cached.url, contentType: cached.contentType };
    }
    if (uploadPromiseRef.current && uploadPromiseRef.current.sourceKey === localSrc) {
      const existing = await uploadPromiseRef.current.promise;
      return existing ? { ...payload, mediaUrl: existing.mediaUrl, contentType: existing.contentType } : payload;
    }

    const doUpload = (async (): Promise<CastPayload | null> => {
      toast.loading('Preparando vídeo/áudio para a TV...', { id: 'lm-cast-upload' });
      try {
        const blobRes = await fetch(localSrc);
        const blob = await blobRes.blob();
        if (!blob || blob.size === 0) throw new Error('Arquivo vazio');
        if (blob.size > 150 * 1024 * 1024) {
          toast.error('Arquivo acima de 150 MB. Use espelhamento de tela (Smart View / Transmitir guia).', { id: 'lm-cast-upload' });
          return payload;
        }
        const mime = (blob.type && (blob.type.startsWith('video/') || blob.type.startsWith('audio/')))
          ? blob.type.split(';')[0]
          : (payload.contentType || 'video/mp4');

        const uploadRes = await fetch('/api/tv/media', {
          method: 'POST',
          headers: { 'Content-Type': mime },
          body: blob,
        });
        if (!uploadRes.ok) {
          const errJson = await uploadRes.json().catch(() => ({}));
          throw new Error(errJson.error || 'Falha ao enviar mídia para a TV');
        }
        const data = await uploadRes.json();
        const fullUrl = `${window.location.origin}${data.url}`;
        if (cached && cached.mediaId !== data.mediaId) {
          fetch(`/api/tv/media/${encodeURIComponent(cached.mediaId)}`, { method: 'DELETE' }).catch(() => {});
        }
        uploadedMediaRef.current = {
          sourceKey: localSrc,
          mediaId: data.mediaId,
          url: fullUrl,
          contentType: data.contentType || mime,
        };
        toast.success('Mídia pronta para transmitir na TV!', { id: 'lm-cast-upload' });
        return { ...payload, mediaUrl: fullUrl, contentType: data.contentType || mime };
      } catch (err: any) {
        toast.error(err?.message || 'Não foi possível preparar este arquivo para a TV.', { id: 'lm-cast-upload' });
        return payload;
      } finally {
        if (uploadPromiseRef.current?.sourceKey === localSrc) {
          uploadPromiseRef.current = null;
        }
      }
    })();

    uploadPromiseRef.current = { sourceKey: localSrc, promise: doUpload };
    return doUpload;
  }, []);

  const loadMediaIntoGoogleCastSession = useCallback(async (session: any, payload?: CastPayload | null) => {
    if (!session) return false;
    const resolved = await ensurePlayableHttpUrl(payload);
    if (!resolved) return false;

    // When using our Custom CAF Web Receiver, send YouTube videoId OR HTTP media directly
    // over our custom namespace — zero code, zero redirect to YouTube app!
    if (customReceiverIdRef.current && typeof session.sendMessage === 'function') {
      if (resolved.videoId || (resolved.mediaUrl && /^https?:\/\//i.test(resolved.mediaUrl))) {
        await session.sendMessage(CUSTOM_CAST_NAMESPACE, {
          type: 'load',
          videoId: resolved.videoId,
          mediaUrl: resolved.mediaUrl,
          title: resolved.title || 'ListenMusic',
          artist: resolved.subtitle || resolved.artist || 'ListenMusic',
          currentTime: resolved.currentTime || 0,
          volume: typeof resolved.volume === 'number' ? resolved.volume : 1,
          muted: Boolean(resolved.muted),
          rate: typeof resolved.rate === 'number' ? resolved.rate : 1,
        });
        return true;
      }
      return false;
    }

    if (!resolved.mediaUrl || !/^https?:\/\//i.test(resolved.mediaUrl)) {
      return false;
    }
    if (!window.chrome?.cast?.media) return false;

    const contentType = resolved.contentType || (resolved.mediaUrl.includes('.webm') ? 'video/webm' : 'video/mp4');
    const mediaInfo = new window.chrome.cast.media.MediaInfo(resolved.mediaUrl, contentType);
    mediaInfo.metadata = new window.chrome.cast.media.GenericMediaMetadata();
    mediaInfo.metadata.title = resolved.title || 'ListenMusic';
    mediaInfo.metadata.subtitle = resolved.subtitle || resolved.artist || 'ListenMusic';
    if (resolved.coverUrl && /^https?:\/\//i.test(resolved.coverUrl)) {
      mediaInfo.metadata.images = [{ url: resolved.coverUrl }];
    }
    mediaInfo.streamType = window.chrome.cast.media.StreamType.BUFFERED;
    mediaInfo.contentType = contentType;

    const request = new window.chrome.cast.media.LoadRequest(mediaInfo);
    request.autoplay = true;
    if (typeof resolved.currentTime === 'number' && Number.isFinite(resolved.currentTime) && resolved.currentTime > 0) {
      request.currentTime = resolved.currentTime;
    }

    await session.loadMedia(request);
    return true;
  }, [ensurePlayableHttpUrl]);

  // 1. Initialize Google Cast SDK (Custom CAF Web Receiver when configured, else CC1AD845 for local/HTTP media)
  useEffect(() => {
    const setupGoogleCast = () => {
      if (gcastInitializedRef.current) return true;
      try {
        if (!window.cast?.framework?.CastContext || !window.chrome?.cast) return false;
        const context = window.cast.framework.CastContext.getInstance();
        const receiverAppId =
          customReceiverIdRef.current ||
          window.chrome.cast.media?.DEFAULT_MEDIA_RECEIVER_APP_ID ||
          DEFAULT_RECEIVER_APP_ID;

        context.setOptions({
          receiverApplicationId: receiverAppId,
          autoJoinPolicy: window.chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED,
        });
        gcastAppliedAppIdRef.current = receiverAppId;

        gcastInitializedRef.current = true;
        setIsGoogleCastReady(true);
        setIsCastAvailable(true);

        const updateFromCastState = (cs: string) => {
          const CastState = window.cast.framework.CastState;
          if (cs === CastState.CONNECTED) {
            setDiscoveryState('available');
            setConnectionState('connected');
            setCastMode('google-cast');
            const session = context.getCurrentSession();
            setConnectedDevice(session?.getCastDevice()?.friendlyName || 'Chromecast / TV');
          } else if (cs === CastState.CONNECTING) {
            setDiscoveryState('available');
            setConnectionState('connecting');
          } else if (cs === CastState.NOT_CONNECTED) {
            setDiscoveryState('available');
            if (castModeRef.current === 'google-cast') {
              setConnectionState('disconnected');
              setConnectedDevice(null);
              setCastMode(null);
            }
          } else if (cs === CastState.NO_DEVICES_AVAILABLE) {
            setDiscoveryState((prev) => (prev === 'available' ? prev : 'no_devices'));
          }
        };

        try {
          const currentCastState = context.getCastState();
          if (currentCastState) updateFromCastState(currentCastState);
        } catch {}

        const onCastStateChanged = (event: any) => {
          updateFromCastState(event.castState);
        };
        const onSessionStateChanged = (event: any) => {
          const sState = event.sessionState;
          const SessionState = window.cast.framework.SessionState;
          if (sState === SessionState.SESSION_STARTING) {
            setConnectionState('connecting');
            setCastError(null);
          } else if (
            sState === SessionState.SESSION_STARTED ||
            sState === SessionState.SESSION_RESUMED
          ) {
            const session = context.getCurrentSession();
            const name = session?.getCastDevice()?.friendlyName || 'Chromecast / Smart TV';
            setConnectionState('connected');
            setCastMode('google-cast');
            setConnectedDevice(name);
            setCastError(null);
            // ALWAYS load media into CC1AD845; if there's no playable stream, close session cleanly
            // instead of leaving the TV stuck on the "Default Media Receiver" splash screen!
            loadMediaIntoGoogleCastSession(session, pendingPayloadRef.current)
              .then((loaded) => {
                if (!loaded) {
                  try { session?.endSession?.(true); } catch {}
                  setConnectionState('disconnected');
                  setConnectedDevice(null);
                  setCastMode(null);
                  setCastError('Este tipo de mídia (como vídeo do YouTube) não roda direto no Default Media Receiver do Chromecast. Use "Qualquer Smart TV por Código (/tv)" logo abaixo para exibir o vídeo em tela cheia na TV!');
                } else {
                  toast.success(`Transmitindo para ${name}!`);
                }
              })
              .catch(() => {
                try { session?.endSession?.(true); } catch {}
                setConnectionState('disconnected');
                setConnectedDevice(null);
                setCastMode(null);
                setCastError('A TV não conseguiu reproduzir este formato no Default Media Receiver. Use "Qualquer Smart TV por Código (/tv)" abaixo ou espelhamento de tela.');
              });
          } else if (sState === SessionState.SESSION_ENDED) {
            if (castModeRef.current === 'google-cast') {
              setConnectionState('disconnected');
              setConnectedDevice(null);
              setCastMode(null);
              toast.info('Transmissão finalizada.');
            }
          }
        };

        gcastStateListenerRef.current = { onCastStateChanged, onSessionStateChanged };
        context.addEventListener(
          window.cast.framework.CastContextEventType.CAST_STATE_CHANGED,
          onCastStateChanged
        );
        context.addEventListener(
          window.cast.framework.CastContextEventType.SESSION_STATE_CHANGED,
          onSessionStateChanged
        );
        return true;
      } catch (err) {
        console.warn('[Cast] Google Cast init error:', err);
        return false;
      }
    };

    if (setupGoogleCast()) return;

    const handleReadyEvent = () => { setupGoogleCast(); };
    window.addEventListener('lm-gcast-ready', handleReadyEvent);

    const prevCallback = window.__onGCastApiAvailable;
    window.__onGCastApiAvailable = (isAvailable: boolean) => {
      window.__lmGCastAvailable = Boolean(isAvailable);
      if (typeof prevCallback === 'function') {
        try { prevCallback(isAvailable); } catch {}
      }
      if (isAvailable) setupGoogleCast();
    };

    // Poll briefly in case SDK loaded between index.html pre-hook and React mount
    let attempts = 0;
    const poll = setInterval(() => {
      attempts += 1;
      if (setupGoogleCast() || attempts >= 35) {
        clearInterval(poll);
      }
    }, 300);

    return () => {
      clearInterval(poll);
      window.removeEventListener('lm-gcast-ready', handleReadyEvent);
      try {
        if (window.cast?.framework?.CastContext && gcastStateListenerRef.current) {
          const ctx = window.cast.framework.CastContext.getInstance();
          ctx.removeEventListener(
            window.cast.framework.CastContextEventType.CAST_STATE_CHANGED,
            gcastStateListenerRef.current.onCastStateChanged
          );
          ctx.removeEventListener(
            window.cast.framework.CastContextEventType.SESSION_STATE_CHANGED,
            gcastStateListenerRef.current.onSessionStateChanged
          );
        }
      } catch {}
    };
  }, [loadMediaIntoGoogleCastSession]);

  // 2. Detect W3C Presentation API support
  useEffect(() => {
    const canPresent =
      typeof window !== 'undefined' &&
      typeof window.PresentationRequest === 'function' &&
      isHttpOrigin();
    setIsPresentationSupported(canPresent);
    if (!canPresent) return;

    let cancelled = false;
    let availabilityObj: any = null;
    try {
      const req = new window.PresentationRequest(buildReceiverUrl());
      if (typeof req.getAvailability === 'function') {
        req.getAvailability().then((avail: any) => {
          if (cancelled) return;
          availabilityObj = avail;
          if (avail.value) setDiscoveryState('available');
          avail.onchange = () => {
            if (avail.value) setDiscoveryState('available');
          };
        }).catch(() => {});
      }
    } catch {}

    return () => {
      cancelled = true;
      if (availabilityObj) availabilityObj.onchange = null;
    };
  }, []);

  // 3. Detect Remote Playback API & AirPlay on <video>
  useEffect(() => {
    const media = mediaElementRef.current;
    if (!media) return;

    try {
      media.disableRemotePlayback = false;
    } catch {}

    if (typeof media.webkitShowPlaybackTargetPicker === 'function') {
      setIsAirPlaySupported(true);
      setIsCastAvailable(true);
      setDiscoveryState((prev) => (prev === 'checking' ? 'available' : prev));
    }

    if (media.remote) {
      setIsRemotePlaybackSupported(true);
      setIsCastAvailable(true);

      const handleConnecting = () => {
        setConnectionState('connecting');
        setCastError(null);
      };
      const handleConnect = () => {
        setConnectionState('connected');
        setCastMode('remote');
        setConnectedDevice('Smart TV / Dispositivo');
        setCastError(null);
        toast.success('Conectado à TV com sucesso!');
      };
      const handleDisconnect = () => {
        if (castModeRef.current === 'remote') {
          setConnectionState('disconnected');
          setConnectedDevice(null);
          setCastMode(null);
          toast.info('Desconectado da TV.');
        }
      };

      media.remote.addEventListener('connecting', handleConnecting);
      media.remote.addEventListener('connect', handleConnect);
      media.remote.addEventListener('disconnect', handleDisconnect);

      if (typeof media.remote.watchAvailability === 'function') {
        media.remote.watchAvailability((available: boolean) => {
          if (available) {
            setDiscoveryState('available');
          }
        }).then((id: number) => {
          availabilityWatchIdRef.current = id;
        }).catch(() => {
          setDiscoveryState((prev) => (prev === 'checking' ? 'available' : prev));
        });
      }

      return () => {
        media.remote?.removeEventListener('connecting', handleConnecting);
        media.remote?.removeEventListener('connect', handleConnect);
        media.remote?.removeEventListener('disconnect', handleDisconnect);
        if (availabilityWatchIdRef.current !== null && media.remote?.cancelWatchAvailability) {
          media.remote.cancelWatchAvailability(availabilityWatchIdRef.current).catch(() => {});
        }
      };
    }

    const fallbackTimer = setTimeout(() => {
      setDiscoveryState((prev) => (prev === 'checking' ? 'no_devices' : prev));
    }, 2500);
    return () => clearTimeout(fallbackTimer);
  }, [mediaElementRef.current]);

  // Cleanup SSE on unmount
  useEffect(() => {
    return () => {
      if (tvEventSourceRef.current) {
        try { tvEventSourceRef.current.close(); } catch {}
        tvEventSourceRef.current = null;
      }
    };
  }, []);

  const sendTvRelayCommand = useCallback(async (code: string, cmd: Record<string, any>) => {
    try {
      const res = await fetch(`/api/tv/session/${encodeURIComponent(code)}/command`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cmd),
      });
      return res.ok;
    } catch {
      return false;
    }
  }, []);

  const attachControllerSse = useCallback((code: string, payload?: CastPayload | null) => {
    if (tvEventSourceRef.current) {
      try { tvEventSourceRef.current.close(); } catch {}
    }
    const es = new EventSource(`/api/tv/session/${encodeURIComponent(code)}/events?role=controller`);
    tvEventSourceRef.current = es;

    es.addEventListener('tv_status', (ev: MessageEvent) => {
      try {
        const data = JSON.parse(ev.data);
        if (data.closed) {
          setTvPairingStatus('idle');
          setTvSessionCode(null);
          setTvSessionUrl(null);
          tvCodeRef.current = null;
          if (castModeRef.current === 'tv-code') {
            setConnectionState('disconnected');
            setConnectedDevice(null);
            setCastMode(null);
          }
          return;
        }
        if (data.tvConnected) {
          setTvPairingStatus('connected');
          setConnectionState('connected');
          setCastMode('tv-code');
          setConnectedDevice(`Smart TV (${code.slice(0, 3)} ${code.slice(3)})`);
          setCastError(null);
          setTvPairingError(null);
          const loadPayload = payload || pendingPayloadRef.current;
          if (loadPayload && (loadPayload.videoId || (loadPayload.mediaUrl && /^https?:\/\//i.test(loadPayload.mediaUrl)))) {
            sendTvRelayCommand(code, { type: 'load', ...loadPayload });
          }
          toast.success('Smart TV conectada pelo código!');
        } else {
          setTvPairingStatus('waiting');
          if (castModeRef.current === 'tv-code') {
            setConnectionState('connecting');
          }
        }
      } catch {}
    });

    es.onerror = () => {
      // EventSource reconnects automatically
    };
  }, [sendTvRelayCommand]);

  // 4. Create a new 6-digit Smart TV pairing code (works on Samsung, LG, Roku, Fire TV, Android TV, PC)
  const startTvCodeSession = useCallback(async (payload?: CastPayload) => {
    setTvPairingError(null);
    setCastError(null);
    pendingPayloadRef.current = payload || null;

    if (!isHttpOrigin()) {
      setTvPairingError('Abra o ListenMusic pela versão web (HTTP/HTTPS) para gerar o código da Smart TV.');
      return null;
    }

    try {
      const res = await fetch('/api/tv/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      if (!res.ok) throw new Error('Falha ao criar sessão de TV.');
      const data = await res.json();
      const code = String(data.code || '');
      if (!/^\d{6}$/.test(code)) throw new Error('Código de TV inválido.');

      tvCodeRef.current = code;
      const url = `${window.location.origin}/tv?code=${code}`;
      setTvSessionCode(code);
      setTvSessionUrl(url);
      setTvPairingStatus(data.tvConnected ? 'connected' : 'waiting');

    // Queue media immediately so the TV plays the instant it opens /tv?code=...
      const readyPayload = await ensurePlayableHttpUrl(payload);
      if (readyPayload && (readyPayload.videoId || (readyPayload.mediaUrl && /^https?:\/\//i.test(readyPayload.mediaUrl)))) {
        await sendTvRelayCommand(code, { type: 'load', ...readyPayload });
      }
      attachControllerSse(code, readyPayload);
      return { code, url };
    } catch {
      setTvPairingError('Não foi possível conectar ao servidor para gerar o código da TV.');
      return null;
    }
  }, [attachControllerSse, sendTvRelayCommand, ensurePlayableHttpUrl]);

  // 5. Pair with an existing Smart TV displaying a 6-digit code on /tv
  const connectToTvCode = useCallback(async (rawCode: string, payload?: CastPayload) => {
    const clean = String(rawCode || '').replace(/\D/g, '');
    if (clean.length !== 6) {
      setTvPairingError('Digite os 6 números exibidos na tela da sua TV.');
      return false;
    }
    setTvPairingError(null);
    setCastError(null);
    pendingPayloadRef.current = payload || null;

    try {
      const checkRes = await fetch(`/api/tv/session/${encodeURIComponent(clean)}`);
      if (checkRes.status === 404) {
        setTvPairingError('Código não encontrado. Abra o endereço /tv na Smart TV e confira os 6 números.');
        return false;
      }
      if (!checkRes.ok) {
        setTvPairingError('Não foi possível verificar o código agora. Tente novamente.');
        return false;
      }
      const info = await checkRes.json();
      tvCodeRef.current = clean;
      setTvSessionCode(clean);
      setTvSessionUrl(`${window.location.origin}/tv?code=${clean}`);
      const readyPayload = await ensurePlayableHttpUrl(payload);
      attachControllerSse(clean, readyPayload);

      if (readyPayload && (readyPayload.videoId || (readyPayload.mediaUrl && /^https?:\/\//i.test(readyPayload.mediaUrl)))) {
        await sendTvRelayCommand(clean, { type: 'load', ...readyPayload });
      }

      if (info.tvConnected) {
        setTvPairingStatus('connected');
        setConnectionState('connected');
        setCastMode('tv-code');
        setConnectedDevice(`Smart TV (${clean.slice(0, 3)} ${clean.slice(3)})`);
        toast.success('Transmitindo diretamente para sua Smart TV!');
      } else {
        setTvPairingStatus('waiting');
        setConnectionState('connecting');
      }
      return true;
    } catch {
      setTvPairingError('Erro de rede ao conectar à Smart TV. Verifique sua conexão.');
      return false;
    }
  }, [attachControllerSse, sendTvRelayCommand, ensurePlayableHttpUrl]);

  const bindPresentationConnection = useCallback((conn: any, payload?: CastPayload) => {
    presentationConnRef.current = conn;
    setConnectionState('connecting');
    setCastError(null);

    const onConnect = () => {
      setConnectionState('connected');
      setCastMode('presentation');
      setConnectedDevice('Smart TV (App)');
      setCastError(null);
      if (payload) {
        try {
          conn.send(JSON.stringify({ type: 'load', ...payload }));
        } catch {}
      }
      toast.success('Transmitindo diretamente para a TV!');
    };

    conn.onconnect = onConnect;
    if (conn.state === 'connected') onConnect();

    conn.onclose = () => {
      if (presentationConnRef.current === conn) {
        presentationConnRef.current = null;
        if (castModeRef.current === 'presentation') {
          setConnectionState('disconnected');
          setConnectedDevice(null);
          setCastMode(null);
        }
      }
    };
    conn.onterminate = () => {
      if (presentationConnRef.current === conn) {
        presentationConnRef.current = null;
        if (castModeRef.current === 'presentation') {
          setConnectionState('disconnected');
          setConnectedDevice(null);
          setCastMode(null);
        }
      }
    };
  }, []);

  // 6. Send playback control commands to active TV receiver (Presentation, Google Cast, or TV Code Relay)
  const sendCastCommand = useCallback((cmd: Record<string, any>) => {
    if (tvCodeRef.current && castModeRef.current === 'tv-code') {
      const code = tvCodeRef.current;
      if (cmd.type === 'load') {
        ensurePlayableHttpUrl(cmd as CastPayload).then((resolved) => {
          if (resolved && (resolved.videoId || (resolved.mediaUrl && /^https?:\/\//i.test(resolved.mediaUrl)))) {
            sendTvRelayCommand(code, { type: 'load', ...resolved });
          }
        }).catch(() => {});
        return true;
      }
      sendTvRelayCommand(code, cmd);
      return true;
    }
    const conn = presentationConnRef.current;
    if (conn && conn.state === 'connected') {
      try {
        conn.send(JSON.stringify(cmd));
        return true;
      } catch {}
    }
    if (castModeRef.current === 'google-cast' && window.cast?.framework?.CastContext) {
      try {
        const session = window.cast.framework.CastContext.getInstance().getCurrentSession();
        if (session && customReceiverIdRef.current && typeof session.sendMessage === 'function') {
          if (cmd.type === 'load') {
            loadMediaIntoGoogleCastSession(session, cmd as CastPayload).catch(() => {});
            return true;
          }
          session.sendMessage(CUSTOM_CAST_NAMESPACE, cmd).catch?.(() => {});
          return true;
        }
        if (session && cmd.type === 'load') {
          loadMediaIntoGoogleCastSession(session, cmd as CastPayload).catch(() => {});
          return true;
        }
        const mediaSession = session?.getMediaSession();
        if (mediaSession && window.chrome?.cast?.media) {
          if (cmd.type === 'play') {
            mediaSession.play(new window.chrome.cast.media.PlayRequest(), () => {}, () => {});
            return true;
          }
          if (cmd.type === 'pause') {
            mediaSession.pause(new window.chrome.cast.media.PauseRequest(), () => {}, () => {});
            return true;
          }
          if (cmd.type === 'seek' && typeof cmd.time === 'number') {
            const sr = new window.chrome.cast.media.SeekRequest();
            sr.currentTime = cmd.time;
            mediaSession.seek(sr, () => {}, () => {});
            return true;
          }
          if (cmd.type === 'volume' && typeof cmd.volume === 'number') {
            const targetVol = cmd.muted ? 0 : Math.max(0, Math.min(1, cmd.volume));
            session.setVolume(targetVol).catch?.(() => {});
            return true;
          }
        }
      } catch {}
    }
    return false;
  }, [sendTvRelayCommand, ensurePlayableHttpUrl, loadMediaIntoGoogleCastSession]);

  // 7. Launch TV Receiver via W3C Presentation API (secondary screen / Miracast / wired HDMI)
  const requestCastPresentation = useCallback((payload?: CastPayload) => {
    setCastError(null);
    pendingPayloadRef.current = payload || null;

    if (typeof window.PresentationRequest !== 'function') {
      setCastError('Este navegador não oferece busca direta de tela (Presentation API). Use o código de 6 dígitos da Smart TV logo abaixo!');
      return false;
    }
    if (!isHttpOrigin()) {
      setCastError('Para transmitir via receptor TV, abra o aplicativo em HTTP/HTTPS ou use o código de 6 dígitos da Smart TV.');
      return false;
    }

    try {
      const receiverUrl = buildReceiverUrl(payload);
      const req = new window.PresentationRequest(receiverUrl);
      setConnectionState('connecting');
      req.start().then((conn: any) => {
        bindPresentationConnection(conn, payload);
      }).catch((err: any) => {
        setConnectionState('disconnected');
        if (err?.name === 'AbortError') return;
        if (err?.name === 'NotFoundError') {
          setCastError('Nenhuma TV com Chromecast foi detectada automaticamente. Se sua TV for Samsung, LG, Roku ou Fire TV, use "Conectar por Código da TV" abaixo!');
        } else if (err?.name === 'NotAllowedError') {
          setCastError('O navegador bloqueou a janela de seleção da TV. Toque novamente no botão.');
        } else {
          setCastError('Não foi possível conectar automaticamente. Use "Conectar por Código da TV" abaixo para conectar qualquer Smart TV.');
        }
      });
      return true;
    } catch {
      setConnectionState('disconnected');
      setCastError('Falha ao iniciar busca automática. Use "Conectar por Código da TV" abaixo.');
      return false;
    }
  }, [bindPresentationConnection]);

  // 8. Primary Cast Trigger — called SYNCHRONOUSLY inside click handler to preserve user gesture!
  const requestCast = useCallback((payload?: CastPayload) => {
    setCastError(null);
    pendingPayloadRef.current = payload || null;
    const media = mediaElementRef.current;
    const isYtVideo = Boolean(payload?.videoId);
    const isBlobMedia = Boolean((payload?.blobUrl && payload.blobUrl.startsWith('blob:')) || (media?.currentSrc && media.currentSrc.startsWith('blob:')));

    // With a Custom CAF Web Receiver ID, Chromecast plays BOTH YouTube & local media directly with ZERO code!
    const hasCustomReceiver = Boolean(customReceiverIdRef.current);

    // CRITICAL: NEVER launch Google's Default Media Receiver (CC1AD845) for YouTube videoIds!
    // CC1AD845 cannot play YouTube links and leaves the TV frozen on "Default Media Receiver".
    if (isYtVideo && !hasCustomReceiver) {
      setCastError('Para transmitir vídeos do YouTube direto no Chromecast com 1 toque (sem código), falta configurar o Custom Web Receiver (VITE_CAST_RECEIVER_ID). Enquanto isso, use "Qualquer Smart TV por Código (/tv)" abaixo!');
      return false;
    }

    // FIRST: Google Cast SDK (Custom CAF Web Receiver for YouTube+local, or CC1AD845 for local/HTTP media)
    if (window.cast?.framework?.CastContext && isGoogleCastReady && ((hasCustomReceiver && isYtVideo) || payload?.mediaUrl || isBlobMedia)) {
      try {
        const context = window.cast.framework.CastContext.getInstance();
        setConnectionState('connecting');
        // Kick off upload immediately in parallel while user picks their TV!
        if (isBlobMedia) {
          ensurePlayableHttpUrl(payload).then((resolved) => {
            if (resolved?.mediaUrl) pendingPayloadRef.current = resolved;
          }).catch(() => {});
        }
        context.requestSession().catch((err: any) => {
          setConnectionState('disconnected');
          if (err === 'cancel' || err?.message === 'cancel') return;
          if (err === 'session_error' || err === 'receiver_unavailable') {
            setCastError('Nenhuma TV com Chromecast respondeu na rede Wi-Fi. Se sua TV for Samsung, LG, Roku ou Fire TV, use "Qualquer Smart TV por Código"!');
          } else {
            setCastError('Nenhuma Smart TV com Google Cast encontrada. Conecte qualquer TV usando "Qualquer Smart TV por Código"!');
          }
        });
        return true;
      } catch {}
    }

    // SECOND: Apple AirPlay (Safari / iOS / macOS)
    if (media && typeof media.webkitShowPlaybackTargetPicker === 'function') {
      try {
        media.webkitShowPlaybackTargetPicker();
        return true;
      } catch {}
    }

    // THIRD: W3C Remote Playback API (works best for HTTP(S) <video> streams)
    if (!isBlobMedia && media?.remote && typeof media.remote.prompt === 'function' && media.currentSrc) {
      try {
        media.disableRemotePlayback = false;
        media.remote.prompt().catch((err: any) => {
          if (err?.name === 'AbortError') return;
          if (err?.name === 'NotFoundError' || err?.name === 'NotSupportedError') {
            setCastError('Nenhuma Smart TV compatível encontrada automaticamente. Use "Qualquer Smart TV por Código" (Samsung, LG, Roku, Fire TV e Android TV)!');
          } else {
            setCastError('Não foi possível abrir a busca automática de TV. Use "Qualquer Smart TV por Código".');
          }
        });
        return true;
      } catch {}
    }

    // FOURTH: W3C Presentation API (secondary screen / Miracast / wired HDMI)
    if (isPresentationSupported) {
      return requestCastPresentation(payload);
    }

    setCastError('Use "Qualquer Smart TV por Código" acima para transmitir direto na TV sem travar!');
    return false;
  }, [mediaElementRef, isGoogleCastReady, isPresentationSupported, requestCastPresentation, ensurePlayableHttpUrl]);

  // 9. Disconnect active Cast, Presentation, or TV Code Relay session
  const disconnectCast = useCallback(async () => {
    cleanupUploadedMedia();
    if (tvEventSourceRef.current) {
      try { tvEventSourceRef.current.close(); } catch {}
      tvEventSourceRef.current = null;
    }
    if (tvCodeRef.current) {
      const code = tvCodeRef.current;
      tvCodeRef.current = null;
      fetch(`/api/tv/session/${encodeURIComponent(code)}/close`, { method: 'POST' }).catch(() => {});
    }
    setTvSessionCode(null);
    setTvSessionUrl(null);
    setTvPairingStatus('idle');
    setTvPairingError(null);

    if (presentationConnRef.current) {
      try {
        presentationConnRef.current.send(JSON.stringify({ type: 'stop' }));
        presentationConnRef.current.terminate();
      } catch {}
      presentationConnRef.current = null;
    }
    if (window.cast?.framework?.CastContext) {
      try {
        window.cast.framework.CastContext.getInstance().endCurrentSession(true);
      } catch {}
    }
    setConnectionState('disconnected');
    setConnectedDevice(null);
    setCastMode(null);
    setCastError(null);
  }, [cleanupUploadedMedia]);

  return {
    isCastAvailable,
    connectionState,
    connectedDevice,
    castMode,
    discoveryState,
    castError,
    isGoogleCastReady,
    hasCustomCastReceiver: Boolean(customReceiverId),
    isAirPlaySupported,
    isRemotePlaybackSupported,
    isPresentationSupported,
    tvSessionCode,
    tvSessionUrl,
    tvPairingStatus,
    tvPairingError,
    requestCast,
    requestCastPresentation,
    startTvCodeSession,
    connectToTvCode,
    sendCastCommand,
    disconnectCast,
    clearCastError: () => {
      setCastError(null);
      setTvPairingError(null);
    },
  };
}
