import { useState, useEffect, useCallback, useRef, type RefObject } from 'react';
import { toast } from 'sonner';

declare global {
  interface Window {
    __onGCastApiAvailable?: (isAvailable: boolean) => void;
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
export type CastMode = 'google-cast' | 'presentation' | 'remote' | 'airplay' | null;

export interface CastPayload {
  mediaUrl?: string;
  videoId?: string;
  title?: string;
  subtitle?: string;
  coverUrl?: string;
  contentType?: string;
  currentTime?: number;
  volume?: number;
  muted?: boolean;
}

const DEFAULT_RECEIVER_APP_ID = 'CC1AD845';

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

export function useCast(mediaElementRef: RefObject<HTMLMediaElement | null>) {
  const [isCastAvailable, setIsCastAvailable] = useState<boolean>(true);
  const [connectionState, setConnectionState] = useState<CastConnectionState>('disconnected');
  const [connectedDevice, setConnectedDevice] = useState<string | null>(null);
  const [castMode, setCastMode] = useState<CastMode>(null);
  const [discoveryState, setDiscoveryState] = useState<CastDiscoveryState>('checking');
  const [castError, setCastError] = useState<string | null>(null);

  const [isGoogleCastReady, setIsGoogleCastReady] = useState<boolean>(false);
  const [isAirPlaySupported, setIsAirPlaySupported] = useState<boolean>(false);
  const [isRemotePlaybackSupported, setIsRemotePlaybackSupported] = useState<boolean>(false);
  const [isPresentationSupported, setIsPresentationSupported] = useState<boolean>(false);

  const availabilityWatchIdRef = useRef<number | null>(null);
  const presentationConnRef = useRef<any>(null);
  const pendingPayloadRef = useRef<CastPayload | null>(null);
  const gcastStateListenerRef = useRef<any>(null);

  const loadMediaIntoGoogleCastSession = useCallback(async (session: any, payload?: CastPayload | null) => {
    if (!session || !payload?.mediaUrl || !/^https?:\/\//i.test(payload.mediaUrl)) return false;
    if (!window.chrome?.cast?.media) return false;

    const contentType = payload.contentType || (payload.mediaUrl.includes('.webm') ? 'video/webm' : 'video/mp4');
    const mediaInfo = new window.chrome.cast.media.MediaInfo(payload.mediaUrl, contentType);
    mediaInfo.metadata = new window.chrome.cast.media.GenericMediaMetadata();
    mediaInfo.metadata.title = payload.title || 'ListenMusic';
    mediaInfo.metadata.subtitle = payload.subtitle || 'ListenMusic';
    if (payload.coverUrl && /^https?:\/\//i.test(payload.coverUrl)) {
      mediaInfo.metadata.images = [{ url: payload.coverUrl }];
    }
    mediaInfo.streamType = window.chrome.cast.media.StreamType.BUFFERED;
    mediaInfo.contentType = contentType;

    const request = new window.chrome.cast.media.LoadRequest(mediaInfo);
    request.autoplay = true;
    if (typeof payload.currentTime === 'number' && Number.isFinite(payload.currentTime) && payload.currentTime > 0) {
      request.currentTime = payload.currentTime;
    }

    await session.loadMedia(request);
    return true;
  }, []);

  // 1. Initialize Google Cast SDK (official Default Media Receiver CC1AD845)
  useEffect(() => {
    const setupGoogleCast = () => {
      try {
        if (!window.cast?.framework?.CastContext || !window.chrome?.cast) return;
        const context = window.cast.framework.CastContext.getInstance();
        const receiverAppId =
          window.chrome.cast.media?.DEFAULT_MEDIA_RECEIVER_APP_ID || DEFAULT_RECEIVER_APP_ID;

        context.setOptions({
          receiverApplicationId: receiverAppId,
          autoJoinPolicy: window.chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED,
        });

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
            if (castMode === 'google-cast') {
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
            if (pendingPayloadRef.current?.mediaUrl) {
              loadMediaIntoGoogleCastSession(session, pendingPayloadRef.current).catch(() => {});
            }
            toast.success(`Transmitindo para ${name}!`);
          } else if (sState === SessionState.SESSION_ENDED) {
            setConnectionState('disconnected');
            setConnectedDevice(null);
            setCastMode(null);
            toast.info('Transmissão finalizada.');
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
      } catch (err) {
        console.warn('[Cast] Google Cast init error:', err);
      }
    };

    if (window.cast?.framework) {
      setupGoogleCast();
    } else {
      window.__onGCastApiAvailable = (isAvailable: boolean) => {
        if (isAvailable) setupGoogleCast();
      };
    }

    return () => {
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

  // 2. Detect W3C Presentation API support & watch availability
  useEffect(() => {
    const canPresent =
      typeof window !== 'undefined' &&
      typeof window.PresentationRequest === 'function' &&
      (window.location.protocol === 'http:' || window.location.protocol === 'https:');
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
        setConnectionState('disconnected');
        setConnectedDevice(null);
        setCastMode(null);
        toast.info('Desconectado da TV.');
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
      setDiscoveryState((prev) => (prev === 'checking' ? 'unsupported' : prev));
    }, 2500);
    return () => clearTimeout(fallbackTimer);
  }, [mediaElementRef.current]);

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
        setConnectionState('disconnected');
        setConnectedDevice(null);
        setCastMode(null);
      }
    };
    conn.onterminate = () => {
      if (presentationConnRef.current === conn) {
        presentationConnRef.current = null;
        setConnectionState('disconnected');
        setConnectedDevice(null);
        setCastMode(null);
      }
    };
  }, []);

  // 4. Send playback control commands to active TV receiver
  const sendCastCommand = useCallback((cmd: Record<string, any>) => {
    const conn = presentationConnRef.current;
    if (conn && conn.state === 'connected') {
      try {
        conn.send(JSON.stringify(cmd));
        return true;
      } catch {}
    }
    if (castMode === 'google-cast' && window.cast?.framework?.CastContext) {
      try {
        const session = window.cast.framework.CastContext.getInstance().getCurrentSession();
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
  }, [castMode]);

  // 5. Launch TV Receiver via W3C Presentation API (preserves user gesture!)
  const requestCastPresentation = useCallback((payload?: CastPayload) => {
    setCastError(null);
    pendingPayloadRef.current = payload || null;

    if (typeof window.PresentationRequest !== 'function') {
      setCastError('Este navegador não oferece busca direta de tela (Presentation API). Use Chrome/Edge na mesma rede Wi-Fi.');
      return false;
    }
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
      setCastError('Para transmitir via receptor TV, abra o aplicativo em HTTP/HTTPS na mesma rede Wi-Fi.');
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
          setCastError('Nenhuma TV/Chromecast encontrada na mesma rede Wi-Fi. Verifique se a TV está ligada e no mesmo Wi-Fi.');
        } else if (err?.name === 'NotAllowedError') {
          setCastError('O navegador bloqueou a janela de seleção da TV. Toque novamente no botão.');
        } else {
          setCastError('Não foi possível conectar à TV agora. Verifique a rede Wi-Fi.');
        }
      });
      return true;
    } catch {
      setConnectionState('disconnected');
      setCastError('Falha ao iniciar busca de TV neste navegador.');
      return false;
    }
  }, [bindPresentationConnection]);

  // 6. Primary Cast Trigger — called SYNCHRONOUSLY inside click handler to preserve user gesture!
  const requestCast = useCallback((payload?: CastPayload) => {
    setCastError(null);
    pendingPayloadRef.current = payload || null;
    const media = mediaElementRef.current;
    const isHttpMedia = Boolean(payload?.mediaUrl && /^https?:\/\//i.test(payload.mediaUrl));
    const isYouTube = Boolean(payload?.videoId);

    // For YouTube videos, project directly via our app's own TV Receiver (NEVER redirect to YouTube!)
    if (isYouTube) {
      if (isPresentationSupported) {
        return requestCastPresentation(payload);
      }
      if (window.cast?.framework?.CastContext && isGoogleCastReady) {
        try {
          const context = window.cast.framework.CastContext.getInstance();
          setConnectionState('connecting');
          context.requestSession().catch((err: any) => {
            setConnectionState('disconnected');
            if (err !== 'cancel' && err?.message !== 'cancel') {
              setCastError('Nenhuma TV compatível encontrada na mesma rede Wi-Fi.');
            }
          });
          return true;
        } catch {}
      }
      setCastError('Seu navegador não suporta transmissão direta de vídeo incorporado. Use Google Chrome ou Microsoft Edge na mesma rede Wi-Fi.');
      return false;
    }

    // For HTTP(S) direct media streams: Google Cast SDK (CC1AD845) first
    if (isHttpMedia && window.cast?.framework?.CastContext && isGoogleCastReady) {
      try {
        const context = window.cast.framework.CastContext.getInstance();
        setConnectionState('connecting');
        context.requestSession().then(() => {
          const session = context.getCurrentSession();
          if (session) {
            loadMediaIntoGoogleCastSession(session, payload).catch(() => {});
          }
        }).catch((err: any) => {
          setConnectionState('disconnected');
          if (err !== 'cancel' && err?.message !== 'cancel') {
            setCastError('Nenhuma TV/Chromecast encontrada na mesma rede Wi-Fi.');
          }
        });
        return true;
      } catch {}
    }

    // For local (<video> blob:) media: Remote Playback API first (triggers native TV picker immediately!)
    if (media?.remote && typeof media.remote.prompt === 'function' && media.currentSrc) {
      try {
        media.disableRemotePlayback = false;
        media.remote.prompt().catch((err: any) => {
          if (err?.name === 'AbortError') return;
          if (err?.name === 'NotFoundError') {
            setCastError('Nenhuma Smart TV ou Chromecast encontrado para este vídeo local. Confira se a TV está na mesma rede Wi-Fi.');
          } else if (err?.name === 'NotSupportedError') {
            setCastError('Este formato de vídeo local exige espelhamento da tela (Smart View / Transmitir guia no Chrome/Edge).');
          } else {
            setCastError('Não foi possível abrir a busca de TV para este arquivo local.');
          }
        });
        return true;
      } catch {}
    }

    // Apple AirPlay (Safari / iOS / macOS)
    if (media && typeof media.webkitShowPlaybackTargetPicker === 'function') {
      try {
        media.webkitShowPlaybackTargetPicker();
        return true;
      } catch {}
    }

    // Presentation API fallback
    if (isPresentationSupported) {
      return requestCastPresentation(payload);
    }

    setCastError('Nenhum recurso de transmissão direta disponível neste navegador. Use Chrome/Edge ou Safari (AirPlay) na mesma rede Wi-Fi.');
    return false;
  }, [mediaElementRef, isGoogleCastReady, isPresentationSupported, requestCastPresentation, loadMediaIntoGoogleCastSession]);

  // 7. Disconnect active Cast or Presentation session
  const disconnectCast = useCallback(async () => {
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
  }, []);

  return {
    isCastAvailable,
    connectionState,
    connectedDevice,
    castMode,
    discoveryState,
    castError,
    isGoogleCastReady,
    isAirPlaySupported,
    isRemotePlaybackSupported,
    isPresentationSupported,
    requestCast,
    requestCastPresentation,
    sendCastCommand,
    disconnectCast,
    clearCastError: () => setCastError(null),
  };
}
