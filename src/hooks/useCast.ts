import { useState, useEffect, useCallback, useRef, type RefObject } from 'react';
import { toast } from 'sonner';

declare global {
  interface Window {
    __onGCastApiAvailable?: (isAvailable: boolean) => void;
    cast?: any;
    chrome?: any;
  }
  interface HTMLMediaElement {
    webkitShowPlaybackTargetPicker?: () => void;
  }
}

export type CastConnectionState = 'disconnected' | 'connecting' | 'connected';

export function useCast(mediaElementRef: RefObject<HTMLMediaElement | null>) {
  const [isCastAvailable, setIsCastAvailable] = useState<boolean>(false);
  const [connectionState, setConnectionState] = useState<CastConnectionState>('disconnected');
  const [connectedDevice, setConnectedDevice] = useState<string | null>(null);
  const [isGoogleCastReady, setIsGoogleCastReady] = useState<boolean>(false);
  const [isAirPlaySupported, setIsAirPlaySupported] = useState<boolean>(false);
  const [isRemotePlaybackSupported, setIsRemotePlaybackSupported] = useState<boolean>(false);
  const availabilityWatchIdRef = useRef<number | null>(null);

  // 1. Initialize Google Cast SDK callback
  useEffect(() => {
    const setupGoogleCast = () => {
      try {
        if (window.cast?.framework?.CastContext) {
          const context = window.cast.framework.CastContext.getInstance();
          
          // Use default receiver ID if not provided, for maximum compatibility
          const receiverAppId = window.chrome?.cast?.media?.DEFAULT_MEDIA_RECEIVER_APP_ID || '4F8B3483';
          
          context.setOptions({
            receiverApplicationId: receiverAppId,
            autoJoinPolicy: window.chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED
          });

          setIsGoogleCastReady(true);
          console.log('[Cast] Google Cast SDK Initialized with App ID:', receiverAppId);

          // Listen for session state changes
          context.addEventListener(
            window.cast.framework.CastContextEventType.SESSION_STATE_CHANGED,
            (event: any) => {
              const state = event.sessionState;
              console.log('[Cast] Session state changed:', state);
              if (state === window.cast.framework.SessionState.SESSION_STARTING) {
                setConnectionState('connecting');
              } else if (state === window.cast.framework.SessionState.SESSION_STARTED || state === window.cast.framework.SessionState.SESSION_RESUMED) {
                setConnectionState('connected');
                const session = context.getCurrentSession();
                const name = session?.getCastDevice()?.friendlyName || 'Chromecast / TV';
                setConnectedDevice(name);
                toast.success(`Transmitindo para ${name}!`);
              } else if (state === window.cast.framework.SessionState.SESSION_ENDED) {
                setConnectionState('disconnected');
                setConnectedDevice(null);
                toast.info('Transmissão finalizada.');
              }
            }
          );
        }
      } catch (err) {
        console.warn('[Cast] Error initializing CastContext:', err);
      }
    };

    if (window.cast?.framework) {
      setupGoogleCast();
    } else {
      window.__onGCastApiAvailable = (isAvailable: boolean) => {
        if (isAvailable) {
          setupGoogleCast();
        }
      };
    }
  }, []);

  // 2. Initialize Remote Playback API & AirPlay on media element
  useEffect(() => {
    const media = mediaElementRef.current;
    if (!media) return;

    // Check Safari AirPlay
    if (typeof media.webkitShowPlaybackTargetPicker === 'function') {
      setIsAirPlaySupported(true);
      setIsCastAvailable(true);
    }

    // Check W3C Remote Playback API
    if (media.remote) {
      setIsRemotePlaybackSupported(true);
      setIsCastAvailable(true);

      const handleConnecting = () => {
        setConnectionState('connecting');
      };

      const handleConnect = () => {
        setConnectionState('connected');
        setConnectedDevice('Smart TV / Dispositivo Remoto');
        toast.success('Conectado à TV com sucesso!');
      };

      const handleDisconnect = () => {
        setConnectionState('disconnected');
        setConnectedDevice(null);
        toast.info('Desconectado da TV.');
      };

      media.remote.addEventListener('connecting', handleConnecting);
      media.remote.addEventListener('connect', handleConnect);
      media.remote.addEventListener('disconnect', handleDisconnect);

      // Watch availability of cast devices
      if (typeof media.remote.watchAvailability === 'function') {
        media.remote.watchAvailability((available) => {
          if (available) {
            setIsCastAvailable(true);
          }
        }).then((id) => {
          availabilityWatchIdRef.current = id;
        }).catch(() => {
          // Some browsers reject watchAvailability in incognito or iframe; fallback gracefully
          setIsCastAvailable(true);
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
    } else {
      // Default fallback: browsers typically support casting dialog via presentation or menu
      setIsCastAvailable(true);
    }
  }, [mediaElementRef.current]);

  // 3. Prompt user with native Cast / AirPlay device picker
  const requestCast = useCallback(async (customMediaUrl?: string, title?: string, coverUrl?: string, subtitle?: string) => {
    const media = mediaElementRef.current;

    // Try Google Cast SDK session request first (native Google Cast dialog in Chrome/Edge)
    if (window.cast?.framework?.CastContext) {
      try {
        const context = window.cast.framework.CastContext.getInstance();
        await context.requestSession();
        
        // If session was granted and we have a media URL, load it into the Cast receiver
        const session = context.getCurrentSession();
        if (session && customMediaUrl && window.chrome?.cast?.media) {
          console.log('[Cast] Loading media into session:', customMediaUrl);
          
          const mediaInfo = new window.chrome.cast.media.MediaInfo(customMediaUrl, 'video/mp4');
          mediaInfo.metadata = new window.chrome.cast.media.GenericMediaMetadata();
          mediaInfo.metadata.title = title || 'ListenMusic Video';
          mediaInfo.metadata.subtitle = subtitle || 'ListenMusic';
          if (coverUrl) {
            mediaInfo.metadata.images = [{ url: coverUrl }];
          }
          
          // Set stream type and content type explicitly
          mediaInfo.streamType = window.chrome.cast.media.StreamType.BUFFERED;
          mediaInfo.contentType = 'video/mp4'; // Chromecast handles m4a/mp4 through video tag in default receiver
          
          const request = new window.chrome.cast.media.LoadRequest(mediaInfo);
          request.autoplay = true;
          
          await session.loadMedia(request);
          console.log('[Cast] Media load request sent successfully');
        }
        return true;
      } catch (castErr: any) {
        if (castErr !== 'cancel' && castErr?.message !== 'cancel') {
          console.warn('[Cast] CastContext prompt fallback:', castErr);
        }
      }
    }

    // Try W3C Remote Playback API (supported on Chrome, Edge, Android)
    if (media?.remote && typeof media.remote.prompt === 'function') {
      try {
        await media.remote.prompt();
        return true;
      } catch (remoteErr: any) {
        if (remoteErr?.name !== 'AbortError' && remoteErr?.name !== 'NotAllowedError') {
          console.warn('[Cast] Remote Playback prompt error:', remoteErr);
        }
      }
    }

    // Try Apple AirPlay
    if (media && typeof media.webkitShowPlaybackTargetPicker === 'function') {
      try {
        media.webkitShowPlaybackTargetPicker();
        return true;
      } catch (airPlayErr) {
        console.warn('[Cast] AirPlay prompt error:', airPlayErr);
      }
    }

    // Try Picture-in-Picture as fallback for floating on desktop
    if (media && document.pictureInPictureEnabled && !document.pictureInPictureElement) {
      try {
        await media.requestPictureInPicture();
        toast.success('Vídeo em modo Picture-in-Picture!');
        return true;
      } catch (pipErr) {
        console.warn('[Cast] PiP fallback error:', pipErr);
      }
    }

    return false;
  }, [mediaElementRef]);

  // 4. Disconnect current Cast session
  const disconnectCast = useCallback(async () => {
    if (window.cast?.framework?.CastContext) {
      try {
        const context = window.cast.framework.CastContext.getInstance();
        context.endCurrentSession(true);
      } catch {}
    }
    setConnectionState('disconnected');
    setConnectedDevice(null);
  }, []);

  return {
    isCastAvailable,
    connectionState,
    connectedDevice,
    isGoogleCastReady,
    isAirPlaySupported,
    isRemotePlaybackSupported,
    requestCast,
    disconnectCast
  };
}
