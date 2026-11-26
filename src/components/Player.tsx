import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Maximize2, ListMusic, Heart, HardDrive, Monitor, Video, Music as MusicIcon, X, SlidersHorizontal, Settings2, Minimize2, Zap, Waves, Activity, CircleDot, BarChart3, Layers, ShieldCheck, Download, Cast, PictureInPicture, Tv } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toast } from 'sonner';
import { cn } from '@/src/lib/utils';
import { getAudioLocal } from '@/src/lib/localDb';
import { LocalImage } from './LocalImage';
import { Visualizer, type VisualizerStyle } from './Visualizer';

import { getCleanNoAdYouTubeUrl, getStandardYouTubeUrl } from '@/src/lib/youtubeUtils';
import { getCachedVideoBlobUrl } from '@/src/lib/videoCache';
import ReactPlayer from 'react-player/youtube';
import { useCast } from '@/src/hooks/useCast';
import { CastModal } from './CastModal';

interface Song {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  audioUrl: string;
  source: 'local' | 'youtube';
  type?: 'audio' | 'video';
}

interface PlayerProps {
  currentSong: Song | null;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  onNext: () => void;
  onPrevious: () => void;
  id?: string;
}

export function Player({ currentSong, isPlaying, setIsPlaying, onNext, onPrevious, id }: PlayerProps) {
  const [volume, setVolume] = useState(0.5);
  const [played, setPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSeeking, setIsSeeking] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [eqGains, setEqGains] = useState<number[]>(new Array(10).fill(0));
  const [preampGain, setPreampGain] = useState(0); // in dB
  const [isEqEnabled, setIsEqEnabled] = useState(true);
  const [activeUrl, setActiveUrl] = useState<string | null>(null);
  const [audioReady, setAudioReady] = useState(false);
  const [visStyle, setVisStyle] = useState<VisualizerStyle>('spectrum');
  const [isFullscreenVis, setIsFullscreenVis] = useState(false);
  const [isCastModalOpen, setIsCastModalOpen] = useState(false);
  const [isPipActive, setIsPipActive] = useState(false);

  const mediaRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<any>(null);

  const videoContainerRef = useRef<HTMLDivElement>(null);
  const blobUrlRef = useRef<string | null>(null);

  // Cast & Transmission Hook
  const {
    isCastAvailable,
    connectionState,
    connectedDevice,
    requestCast,
    disconnectCast
  } = useCast(mediaRef);

  const handlePromptCast = () => {
    // Chromecast receiver needs a fully qualified URL.
    const fullUrl = activeUrl 
      ? (activeUrl.startsWith('http') ? activeUrl : `${window.location.origin}${activeUrl}`)
      : undefined;

    // Use artist as subtitle in Cast metadata for better TV display
    requestCast(fullUrl, currentSong?.title, currentSong?.coverUrl, currentSong?.artist);
  };

  const handleTogglePip = async () => {
    const media = mediaRef.current;
    if (!media) return;
    try {
      const doc = document as any;
      if (doc.pictureInPictureElement) {
        await doc.exitPictureInPicture();
        setIsPipActive(false);
      } else if (doc.pictureInPictureEnabled) {
        await (media as any).requestPictureInPicture();
        setIsPipActive(true);
      }
    } catch (err) {
      console.warn("PiP error:", err);
      toast.info("Picture-in-Picture não disponível para este formato.");
    }
  };

  // Audio Context Ref
  const audioContextRef = useRef<AudioContext | null>(null);
  const connectedMediaElRef = useRef<HTMLVideoElement | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const filtersRef = useRef<BiquadFilterNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);
  const masterVolumeRef = useRef<GainNode | null>(null);
  const limiterRef = useRef<DynamicsCompressorNode | null>(null);

  const EQ_FREQUENCIES = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];

  // Robust type detection
  const isVideo = currentSong?.type === 'video';
  const isYouTube = currentSong?.source === 'youtube' || (
    Boolean(currentSong?.audioUrl) && 
    !currentSong?.audioUrl.startsWith('local://') && 
    !currentSong?.audioUrl.startsWith('blob:') && 
    (currentSong.audioUrl.includes('youtube.com') || currentSong.audioUrl.includes('youtu.be') || currentSong.audioUrl.includes('youtube-nocookie.com'))
  );

  // Refs holding latest EQ/Amp/Volume/isYouTube state for AudioContext statechange & gesture unlockers
  const latestAudioParamsRef = useRef({ eqGains, isEqEnabled, preampGain, volume, isMuted, isYouTube });
  latestAudioParamsRef.current = { eqGains, isEqEnabled, preampGain, volume, isMuted, isYouTube };

  const syncAudioNodes = () => {
    const gCtx = audioContextRef.current;
    if (!gCtx) return;
    const {
      eqGains: curEq,
      isEqEnabled: curEnabled,
      preampGain: curPreamp,
      volume: curVol,
      isMuted: curMuted
    } = latestAudioParamsRef.current;

    const now = gCtx.currentTime;
    if (gainNodeRef.current) {
      const multiplier = Math.pow(10, curPreamp / 15);
      if (Number.isFinite(multiplier)) {
        gainNodeRef.current.gain.cancelScheduledValues(now);
        gainNodeRef.current.gain.value = multiplier;
        gainNodeRef.current.gain.setTargetAtTime(multiplier, now, 0.01);
      }
    }
    if (filtersRef.current.length > 0) {
      filtersRef.current.forEach((filter, i) => {
        const val = curEnabled ? curEq[i] : 0;
        if (Number.isFinite(val)) {
          filter.gain.cancelScheduledValues(now);
          filter.gain.value = val;
          filter.gain.setTargetAtTime(val, now, 0.01);
        }
      });
    }
    if (masterVolumeRef.current) {
      const targetVol = curMuted ? 0 : curVol;
      if (Number.isFinite(targetVol)) {
        masterVolumeRef.current.gain.cancelScheduledValues(now);
        masterVolumeRef.current.gain.value = targetVol;
        masterVolumeRef.current.gain.setTargetAtTime(targetVol, now, 0.01);
      }
    }
  };

  // Initialize Audio Context on user interaction/play
  const initAudio = () => {
    if (latestAudioParamsRef.current.isYouTube) {
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume().catch(() => {});
      }
      return; 
    }
    const media = mediaRef.current;
    if (!media) return;

    if (audioContextRef.current && connectedMediaElRef.current === media) {
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume().then(syncAudioNodes).catch(console.error);
      } else {
        syncAudioNodes();
      }
      return;
    }

    try {
      // Create Context
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = audioContextRef.current || new AudioContextClass();
      audioContextRef.current = ctx;

      // Source - CRITICAL: Can only be created once per element
      const source = ctx.createMediaElementSource(media);
      connectedMediaElRef.current = media;
      sourceNodeRef.current = source;

      // Analyser for visualizer
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      // gainNodeRef (Preamp/Amplifier)
      const preamp = ctx.createGain();
      const initialMultiplier = Math.pow(10, preampGain / 15); // Slightly more aggressive curve
      preamp.gain.value = Number.isFinite(initialMultiplier) ? initialMultiplier : 1;
      gainNodeRef.current = preamp;

      // EQ Filters
      const filters = EQ_FREQUENCIES.map((freq, i) => {
        const filter = ctx.createBiquadFilter();
        if (i === 0) {
          filter.type = 'lowshelf';
        } else if (i === EQ_FREQUENCIES.length - 1) {
          filter.type = 'highshelf';
        } else {
          filter.type = 'peaking';
          filter.Q.value = 1.4; // Slightly narrower for 10-band precision
        }
        filter.frequency.value = freq;
        const gainVal = isEqEnabled ? eqGains[i] : 0;
        filter.gain.value = Number.isFinite(gainVal) ? gainVal : 0;
        return filter;
      });
      filtersRef.current = filters;

      // Master Volume
      const masterVolume = ctx.createGain();
      const initialVol = isMuted ? 0 : volume;
      masterVolume.gain.value = Number.isFinite(initialVol) ? initialVol : 0.5;
      masterVolumeRef.current = masterVolume;

      // Transparent Brickwall Limiter (knee=0 so quiet video dialogue isn't squashed before +dB boost)
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -0.3;
      limiter.knee.value = 0;
      limiter.ratio.value = 20;
      limiter.attack.value = 0.001;
      limiter.release.value = 0.06;
      limiterRef.current = limiter;

      // Build chain: Source -> Analyser -> Preamp -> EQ Banks -> Master Volume -> Limiter -> Destination
      source.connect(analyser);
      analyser.connect(preamp);
      let lastNode: AudioNode = preamp;
      filters.forEach(filter => {
        lastNode.connect(filter);
        lastNode = filter;
      });

      lastNode.connect(masterVolume);
      masterVolume.connect(limiter);
      limiter.connect(ctx.destination);

      if (!audioContextRef.current) {
        ctx.addEventListener('statechange', () => {
          if (ctx.state === 'running') {
            syncAudioNodes();
          }
        });
      }
      audioContextRef.current = ctx;

      setAudioReady(true);
      syncAudioNodes();
      if (ctx.state === 'suspended') {
        ctx.resume().then(syncAudioNodes).catch(console.error);
      }
      console.log("Audio Engine Connected Root Level");
    } catch (err) {
      console.error("Web Audio API Failure:", err);
    }
  };

  useEffect(() => {
    if ((isVideo || isYouTube) && !showVideo && isPlaying) {
      setShowVideo(true);
    }
  }, [isVideo, isYouTube, isPlaying]);

  useEffect(() => {
    const media = mediaRef.current;
    
    const targetVol = isMuted ? 0 : volume;
    
    if (isYouTube) {
      // ReactPlayer handles its own volume
      return;
    }

    if (!media) return;

    if (!audioReady) {
      // Fallback to native volume if context not ready
      if (Number.isFinite(targetVol)) {
        media.volume = targetVol;
      }
    } else {
      // AudioContext is ready: Use Master Volume and keep media at full for highest fidelity
      media.volume = 1;
      
      if (masterVolumeRef.current && audioContextRef.current) {
        const gCtx = audioContextRef.current;
        if (gCtx.state === 'suspended') gCtx.resume().catch(() => {});
        
        masterVolumeRef.current.gain.cancelScheduledValues(gCtx.currentTime);
        masterVolumeRef.current.gain.setTargetAtTime(targetVol, gCtx.currentTime, 0.01);
      }
    }
  }, [volume, isMuted, audioReady]);

  useEffect(() => {
    const media = mediaRef.current;
    if (!media) return;

    const unlockAudio = () => {
      if (!latestAudioParamsRef.current.isYouTube) {
        initAudio();
      }
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume().then(syncAudioNodes).catch(() => {});
      }
    };

    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('click', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const resolveUrl = async () => {
      if (!currentSong) return;
      
      if (isYouTube) {
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
          setErrorStatus("Offline - Requer Internet");
          toast.warning("Músicas do YouTube precisam de internet. Baixe o arquivo ou importe faixas locais para ouvir offline.");
          setIsPlaying(false);
          setActiveUrl(null);
          return;
        }
        setActiveUrl(null);
        setErrorStatus(null);
        return;
      }

      setActiveUrl(null);
      try {
        let finalUrl = currentSong.audioUrl;
        if (finalUrl.startsWith('local://')) {
          const localId = finalUrl.replace('local://', '');
          const blob = await getAudioLocal(localId);
          if (blob) {
            if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
            const blobUrl = URL.createObjectURL(blob);
            blobUrlRef.current = blobUrl;
            finalUrl = blobUrl;
          } else {
            setErrorStatus("Arquivo perdido");
            toast.error("Arquivo local não encontrado.");
            setIsPlaying(false);
            return;
          }
        } else {
          // Check if video is cached in Cache API for offline / metro playback
          try {
            const cachedBlobUrl = await getCachedVideoBlobUrl(finalUrl);
            if (cachedBlobUrl) {
              if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
              blobUrlRef.current = cachedBlobUrl;
              finalUrl = cachedBlobUrl;
            }
          } catch (cacheErr) {
            console.warn("Could not retrieve cached video blob:", cacheErr);
          }
        }
        setActiveUrl(finalUrl);
        setErrorStatus(null);
      } catch (err) {
        console.error("Error resolving URL:", err);
        setErrorStatus("Erro ao carregar");
      }
    };

    resolveUrl();
  }, [currentSong?.id]);

  useEffect(() => {
    if (isYouTube) {
      if (mediaRef.current) {
        mediaRef.current.pause();
      }
      return; // Sync happens via ReactPlayer props
    }

    const media = mediaRef.current;
    if (!media || !activeUrl) return;

    const syncPlayback = async () => {
      if (!activeUrl) return;

      try {
        // Only set src if it actually changed to avoid unnecessary reloads
        // Chrome sometimes appends a slash or normalizes, so we check if the activeUrl is contained
        if (!media.src.includes(activeUrl) && media.src !== activeUrl) {
          console.log("Loading new source:", activeUrl);
          media.pause();
          media.src = activeUrl;
          media.load();
        }

        if (isPlaying) {
          initAudio();
          if (media.paused) {
            // Ensure audio context is resumed before playing
            if (audioContextRef.current?.state === 'suspended') {
              await audioContextRef.current.resume().catch(() => {});
            }
            await media.play();
          }
        } else {
          if (!media.paused) {
            media.pause();
          }
        }
      } catch (err: any) {
        if (err.name === 'NotAllowedError') {
          setErrorStatus("Clique para tocar");
        } else if (err.name === 'NotSupportedError') {
          console.error("Not Supported Source:", activeUrl);
          setErrorStatus("Formato inválido");
          toast.error("Este arquivo não pode ser reproduzido.");
        } else if (err.name !== 'AbortError') {
          console.error("Playback Sync Error:", err.name, err.message);
          setErrorStatus("Erro no Player");
        }
        setIsPlaying(false);
      }
    };

    syncPlayback();
  }, [activeUrl, isPlaying]);

  useEffect(() => {
    if (filtersRef.current.length > 0 && audioContextRef.current) {
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume().then(syncAudioNodes).catch(() => {});
      }
      syncAudioNodes();
    }
  }, [eqGains, isEqEnabled, audioReady]);

  useEffect(() => {
    if (gainNodeRef.current && audioContextRef.current) {
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume().then(syncAudioNodes).catch(() => {});
      }
      syncAudioNodes();
    }
  }, [preampGain, audioReady]);

  const updateEqGain = (index: number, value: number) => {
    if (!Number.isFinite(value)) return;
    initAudio();
    const newGains = [...eqGains];
    newGains[index] = value;
    latestAudioParamsRef.current = { ...latestAudioParamsRef.current, eqGains: newGains };
    setEqGains(newGains);
    syncAudioNodes();
  };

  const handleTimeUpdate = () => {
    if (mediaRef.current && !isSeeking) {
      setPlayed(mediaRef.current.currentTime / mediaRef.current.duration || 0);
    }
  };

  const handleLoadedMetadata = () => {
    if (mediaRef.current) {
      setDuration(mediaRef.current.duration);
    }
  };

  const handleSeekChange = (value: number[]) => {
    setIsSeeking(true);
    setPlayed(value[0]);
  };

  const handleSeekCommit = (value: number[]) => {
    const targetTime = value[0] * duration;
    if (isYouTube && playerRef.current) {
      playerRef.current.seekTo(targetTime, 'seconds');
    } else if (mediaRef.current && Number.isFinite(duration) && duration > 0) {
      if (Number.isFinite(targetTime)) {
        mediaRef.current.currentTime = targetTime;
      }
    }
    setIsSeeking(false);
  };

  const handleToggleFullscreen = () => {
    const container = videoContainerRef.current;
    if (!container) return;

    const doc = document as any;
    if (doc.fullscreenElement || doc.webkitFullscreenElement || doc.mozFullScreenElement || doc.msFullscreenElement) {
      if (doc.exitFullscreen) doc.exitFullscreen();
      else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen();
      else if (doc.mozCancelFullScreen) doc.mozCancelFullScreen();
      else if (doc.msExitFullscreen) doc.msExitFullscreen();
    } else {
      const v = container as any;
      if (v.requestFullscreen) v.requestFullscreen();
      else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
      else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); // Specific for iOS
      else if (v.mozRequestFullScreen) v.mozRequestFullScreen();
      else if (v.msRequestFullscreen) v.msRequestFullscreen();
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const date = new Date(seconds * 1000);
    const mm = date.getUTCMinutes();
    const ss = date.getUTCSeconds().toString().padStart(2, '0');
    return `${mm}:${ss}`;
  };
  return (
    <>
      {/* Fullscreen Visualizer Overlay */}
      <div className={cn(
        "fixed inset-0 z-[100] bg-black/95 transition-all duration-500 flex flex-col items-center justify-center p-8",
        isFullscreenVis ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none scale-110"
      )}>
        <div className="absolute top-8 right-8 z-[110] flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
            {[
              { id: 'spectrum', icon: Activity, label: 'Espectro' },
              { id: 'lightning', icon: Zap, label: 'Raio' },
              { id: 'wave', icon: Waves, label: 'Onda' },
              { id: 'circles', icon: CircleDot, label: 'Círculos' },
              { id: 'bars', icon: BarChart3, label: 'Barras' },
              { id: 'particles', icon: Layers, label: 'Partículas' }
            ].map((s) => (
              <Button
                key={s.id}
                variant="ghost"
                size="icon"
                onClick={() => setVisStyle(s.id as VisualizerStyle)}
                className={cn(
                  "w-10 h-10 rounded-full transition-all",
                  visStyle === s.id ? "bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]" : "text-zinc-400 hover:text-white"
                )}
                title={s.label}
              >
                <s.icon className="w-5 h-5" />
              </Button>
            ))}
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsFullscreenVis(false)}
            className="w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/20"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        <div className="w-full h-full max-w-6xl mx-auto flex flex-col items-center justify-center space-y-12">
          <div className="w-full h-96 relative">
             <Visualizer 
                analyser={analyserRef.current} 
                isPlaying={isPlaying} 
                style={visStyle}
                className="opacity-100 w-full h-full drop-shadow-[0_0_30px_rgba(59,130,246,0.4)]" 
              />
          </div>

          <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase">{currentSong?.title}</h2>
            <p className="text-xl text-zinc-400 font-medium">{currentSong?.artist}</p>
          </div>

          <div className="flex items-center space-x-12 pt-8">
            <Button variant="ghost" size="icon" onClick={onPrevious} className="text-white hover:bg-white/10 transition-all hover:scale-110 w-16 h-16 rounded-full border border-white/5">
              <SkipBack className="w-8 h-8 fill-current" />
            </Button>
            <Button 
              onClick={() => {
                initAudio();
                setIsPlaying(!isPlaying);
              }}
              className="w-24 h-24 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all hover:scale-110 active:scale-95"
            >
              {isPlaying ? <Pause className="w-10 h-10 fill-current" /> : <Play className="w-10 h-10 fill-current ml-2" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={onNext} className="text-white hover:bg-white/10 transition-all hover:scale-110 w-16 h-16 rounded-full border border-white/5">
              <SkipForward className="w-8 h-8 fill-current" />
            </Button>
          </div>
        </div>
      </div>

      {/* Video Container */}
      <div 
        ref={videoContainerRef}
        className={cn(
        "fixed bottom-[164px] right-4 md:bottom-28 md:right-8 w-64 md:w-96 aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10 z-50 transition-all duration-500 group/video",
        ((isVideo || isYouTube) && showVideo) ? "scale-100 opacity-100 translate-y-0" : "scale-75 opacity-0 translate-y-20 pointer-events-none"
      )}>
          {/* Media Player element (<video> kept mounted so WebAudio Amplifier/EQ stays connected across YouTube switches) */}
          {isYouTube && currentSong && (
            <ReactPlayer
              ref={playerRef}
              url={getStandardYouTubeUrl(currentSong.audioUrl)}
              playing={isPlaying}
              volume={Math.min(1, Math.max(0, volume * (preampGain >= 0 ? Math.min(2.5, Math.pow(10, preampGain / 20)) : Math.pow(10, preampGain / 20))))}
              muted={isMuted}
              width="100%"
              height="100%"
              controls={false}
              onProgress={(state) => !isSeeking && setPlayed(state.played)}
              onDuration={(duration) => setDuration(duration)}
              onEnded={onNext}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full"
            />
          )}
          <video
            ref={mediaRef}
            src={!isYouTube ? (activeUrl || undefined) : undefined}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onLoadedData={() => {
              initAudio();
              syncAudioNodes();
            }}
            onPlay={() => {
              initAudio();
              syncAudioNodes();
            }}
            onPlaying={() => {
              initAudio();
              syncAudioNodes();
            }}
            onEnded={onNext}
            playsInline
            webkit-playsinline="true"
            crossOrigin={activeUrl && !activeUrl.startsWith('blob:') && !activeUrl.startsWith('data:') ? 'anonymous' : undefined}
            className={cn(
              "w-full h-full object-contain cursor-pointer",
              isYouTube ? "hidden" : "block"
            )}
            onDoubleClick={handleToggleFullscreen}
            onClick={() => {
              if (isPlaying) {
                mediaRef.current?.pause();
                setIsPlaying(false);
              } else {
                initAudio();
                mediaRef.current?.play().catch(() => {});
                setIsPlaying(true);
              }
            }}
            onError={(e) => {
              if (isYouTube) return;
              const target = e.target as HTMLVideoElement;
              if (target.crossOrigin && activeUrl && !activeUrl.startsWith('blob:')) {
                console.warn("CORS retry without crossOrigin for:", activeUrl);
                target.removeAttribute('crossorigin');
                target.load();
                if (isPlaying) target.play().catch(() => {});
                return;
              }
              const errorMsg = target.error?.message || "Erro de formato ou rede";
              const errorCode = target.error?.code;
              console.error("Player Error:", errorCode, errorMsg);
              setErrorStatus(`Erro ${errorCode}`);
              if (isPlaying) {
                toast.error(`Erro: ${errorMsg}`);
              }
              setIsPlaying(false);
            }}
          />
        
        {/* Connected to TV Banner */}
        {connectionState === 'connected' && (
          <div className="absolute bottom-2 left-2 right-2 bg-black/85 backdrop-blur-md rounded-xl p-2.5 flex items-center justify-between border border-emerald-500/40 text-xs shadow-xl z-20">
            <span className="flex items-center gap-2 text-emerald-400 font-bold truncate">
              <Cast className="w-4 h-4 shrink-0 animate-pulse" />
              <span className="truncate">Transmitindo em: {connectedDevice || 'Smart TV'}</span>
            </span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                disconnectCast();
              }}
              className="text-[10px] text-red-400 hover:text-red-300 font-bold ml-2 uppercase px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 transition-colors shrink-0"
            >
              Parar
            </button>
          </div>
        )}

        {/* Overlay Action Buttons */}
        <div className="absolute top-2 right-2 md:opacity-0 md:group-hover/video:opacity-100 transition-opacity flex flex-col space-y-2 z-20">
          {/* Cast button */}
          {isCastAvailable && (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={(e) => {
                e.stopPropagation();
                setIsCastModalOpen(true);
              }}
              className={cn(
                "w-10 h-10 md:w-8 md:h-8 rounded-full border transition-all",
                connectionState === 'connected'
                  ? "bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400 shadow-lg shadow-emerald-500/30"
                  : connectionState === 'connecting'
                  ? "bg-amber-500/80 text-white border-amber-400 animate-pulse"
                  : "bg-black/60 md:bg-black/50 hover:bg-black/80 text-white border-white/10"
              )}
              title="Transmitir para TV / Chromecast"
            >
              <Cast className="w-5 h-5 md:w-4 md:h-4" />
            </Button>
          )}

          {/* Picture in Picture */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={(e) => {
              e.stopPropagation();
              handleTogglePip();
            }}
            className={cn(
              "w-10 h-10 md:w-8 md:h-8 rounded-full border transition-all",
              isPipActive ? "bg-blue-600 text-white border-blue-400" : "bg-black/60 md:bg-black/50 hover:bg-black/80 text-white border-white/10"
            )}
            title="Janela Flutuante (Picture-in-Picture)"
          >
            <PictureInPicture className="w-5 h-5 md:w-4 md:h-4" />
          </Button>

          {/* Fullscreen */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={(e) => {
              e.stopPropagation();
              handleToggleFullscreen();
            }}
            className="w-10 h-10 md:w-8 md:h-8 bg-black/60 md:bg-black/50 hover:bg-black/80 text-white rounded-full border border-white/10"
            title="Tela Cheia"
          >
            <Maximize2 className="w-5 h-5 md:w-4 md:h-4" />
          </Button>
          
          {/* Close */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={(e) => {
              e.stopPropagation();
              setShowVideo(false);
            }}
            className="w-10 h-10 md:w-8 md:h-8 bg-red-500/60 md:bg-red-500/50 hover:bg-red-500/80 text-white rounded-full border border-red-500/20"
            title="Fechar vídeo"
          >
            <X className="w-5 h-5 md:w-4 md:h-4" />
          </Button>
        </div>
      </div>

      {currentSong && (
        <div id={id} className="fixed bottom-[74px] md:relative md:bottom-0 left-0 right-0 flex flex-col z-40">
          {/* Sound Visualizer - Dedicated Space between list and player */}
          <div className="h-10 md:h-14 bg-black/60 backdrop-blur-xl border-t border-white/5 flex items-center justify-center overflow-hidden relative group/vis">
            <Visualizer 
              analyser={analyserRef.current} 
              isPlaying={isPlaying} 
              style={visStyle}
              className="opacity-90 max-w-4xl mx-auto drop-shadow-[0_0_15px_rgba(59,130,246,0.2)]" 
            />
            
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-2 opacity-0 group-hover/vis:opacity-100 transition-opacity">
              <div className="flex items-center bg-black/40 rounded-full border border-white/10 p-0.5">
                {[
                  { id: 'spectrum', icon: Activity },
                  { id: 'lightning', icon: Zap },
                  { id: 'wave', icon: Waves },
                  { id: 'circles', icon: CircleDot }
                ].map((s) => (
                  <Button
                    key={s.id}
                    variant="ghost"
                    size="icon"
                    onClick={() => setVisStyle(s.id as VisualizerStyle)}
                    className={cn(
                      "w-6 h-6 p-0 rounded-full",
                      visStyle === s.id ? "text-blue-400 bg-white/5" : "text-zinc-500"
                    )}
                  >
                    <s.icon className="w-3.5 h-3.5" />
                  </Button>
                ))}
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setIsFullscreenVis(true)}
                className="w-8 h-8 rounded-full text-zinc-500 hover:text-white"
              >
                <Maximize2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Player controls bar */}
          <div className="relative h-20 md:h-28 bg-black/90 md:bg-black/80 backdrop-blur-3xl border-t border-white/5 px-4 md:px-6 flex items-center justify-between shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
          {/* Progress Bar (Top) - Enhanced for touch/drag */}
          <div className="absolute top-0 left-0 right-0 h-1.5 z-50">
            <Slider 
              value={[played]} 
              max={1} 
              step={0.001} 
              onValueChange={handleSeekChange}
              onValueCommitted={handleSeekCommit}
              className="absolute top-0 left-0 right-0 h-full cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
            />
            <div className="absolute top-0 left-0 right-0 h-1 pointer-events-none bg-white/5">
              <div 
                className="h-full bg-blue-500 shadow-[0_0_10px_#3b82f6] transition-all duration-150" 
                style={{ width: `${played * 100}%` }}
              />
            </div>
          </div>

          {/* Song Info - Clickable to toggle play */}
          <div 
            onClick={() => {
              if (isPlaying) {
                setIsPlaying(false);
              } else {
                initAudio();
                setIsPlaying(true);
              }
            }}
            className="flex items-center space-x-3 md:space-x-4 w-auto md:w-1/4 min-w-0 md:min-w-[240px] cursor-pointer group hover:bg-white/5 active:scale-95 transition-all p-2 rounded-xl"
            title={isPlaying ? "Pausar" : "Reproduzir"}
          >
            <div className="relative flex-shrink-0">
              <LocalImage 
                src={currentSong.coverUrl || undefined} 
                className="w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl shadow-2xl object-cover border border-white/10" 
                fallback={
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl bg-zinc-800 flex items-center justify-center">
                    {isVideo || isYouTube ? (
                      <Video className="w-6 h-6 text-blue-400/70" />
                    ) : (
                      <MusicIcon className="w-6 h-6 text-zinc-600" />
                    )}
                  </div>
                }
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg md:rounded-xl">
                {isPlaying ? <Pause className="w-6 h-6 text-white fill-current" /> : <Play className="w-6 h-6 text-white fill-current ml-1" />}
              </div>
            </div>
            <div className="flex flex-col truncate pr-2">
              <div className="flex items-center space-x-2 truncate">
                {isVideo ? (
                  <Video className="w-3 h-3 text-blue-400 flex-shrink-0" />
                ) : (
                  <MusicIcon className="w-3 h-3 text-zinc-400 flex-shrink-0" />
                )}
                <span className="text-xs md:text-sm font-bold text-white truncate">
                  {currentSong.title}
                </span>
              </div>
              <span className="text-[10px] md:text-xs text-zinc-400 truncate">
                {currentSong.artist}
              </span>
              {connectionState === 'connected' && (
                <span className="text-[9px] text-emerald-400 font-bold flex items-center gap-1">
                  <Cast className="w-2.5 h-2.5 animate-pulse" />
                  Transmitindo: {connectedDevice || 'Smart TV'}
                </span>
              )}
              {errorStatus && (
                <span className="text-[8px] md:text-[10px] text-red-500 truncate font-bold animate-pulse">
                  {errorStatus}
                </span>
              )}
            </div>
          </div>

          {/* Main Controls */}
          <div className="flex items-center md:flex-col md:items-center space-x-4 md:space-x-0 md:flex-1 md:max-w-xl md:px-8">
            <div className="flex items-center space-x-4 md:space-x-8 md:mb-2">
              {(isVideo || isYouTube) && (
                <div className="flex items-center space-x-1">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setShowVideo(!showVideo)}
                    className={cn(
                      "w-8 h-8 rounded-full transition-all",
                      showVideo ? "bg-blue-500/20 text-blue-400" : "text-zinc-500 hover:text-white"
                    )}
                    title={showVideo ? "Ocultar vídeo" : "Mostrar vídeo"}
                  >
                    <Monitor className="w-4 h-4" />
                  </Button>
                  {isCastAvailable && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => setIsCastModalOpen(true)}
                      className={cn(
                        "w-8 h-8 rounded-full transition-all relative",
                        connectionState === 'connected'
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : connectionState === 'connecting'
                          ? "bg-amber-500/20 text-amber-400 animate-pulse"
                          : "text-zinc-500 hover:text-white"
                      )}
                      title={connectionState === 'connected' ? `Transmitindo em ${connectedDevice || 'TV'}` : "Transmitir para TV (Chromecast / Smart TV)"}
                    >
                      <Cast className="w-4 h-4" />
                      {connectionState === 'connected' && (
                        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400" />
                      )}
                    </Button>
                  )}
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={handleToggleFullscreen}
                    className="w-8 h-8 rounded-full text-zinc-500 hover:text-white hidden md:flex"
                    title="Tela Cheia"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </Button>
                </div>
              )}
              <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white transition-colors hidden md:flex">
                <Shuffle className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={onPrevious} className="text-zinc-400 hover:text-white transition-all hover:scale-110">
                <SkipBack className="w-5 h-5 md:w-6 md:h-6 fill-current" />
              </Button>
              <Button 
                onClick={() => {
                  initAudio();
                  setIsPlaying(!isPlaying);
                }}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white hover:bg-white/90 text-black flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-90"
              >
                {isPlaying ? <Pause className="w-5 h-5 md:w-6 md:h-6 fill-current" /> : <Play className="w-5 h-5 md:w-6 md:h-6 fill-current ml-1" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={onNext} className="text-zinc-400 hover:text-white transition-all hover:scale-110">
                <SkipForward className="w-5 h-5 md:w-6 md:h-6 fill-current" />
              </Button>
              <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white transition-colors hidden md:flex">
                <Repeat className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="hidden md:flex items-center space-x-3 w-full">
              <span className="text-[10px] font-medium text-zinc-500 w-10 text-right tabular-nums">
                {formatTime(played * duration)}
              </span>
              <Slider 
                value={[played]} 
                max={1} 
                step={0.001} 
                onValueChange={handleSeekChange}
                onValueCommitted={handleSeekCommit}
                className="flex-1"
              />
              <span className="text-[10px] font-medium text-zinc-500 w-10 tabular-nums">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume & Extra */}
          <div className="flex items-center justify-end space-x-2 md:space-x-4 w-auto md:w-1/4 md:min-w-[240px] px-2 md:px-0">
            <Popover>
              <PopoverTrigger
                className={cn(
                  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 h-10 w-10 md:mr-2",
                  isEqEnabled ? "text-blue-500 bg-blue-500/10" : "text-zinc-500 hover:bg-muted"
                )}
                title="Equalizador de Qualidade"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </PopoverTrigger>
              <PopoverContent className="w-[calc(100vw-32px)] md:w-[480px] bg-zinc-900 border-white/10 p-4 md:p-6 rounded-2xl shadow-2xl" side="top" align="end" sideOffset={20}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold flex items-center gap-2">
                        <Settings2 className="w-4 h-4 text-blue-500" />
                        Equalizador Profissional
                      </h4>
                      <p className={cn(
                        "text-[10px] uppercase tracking-widest font-bold mt-0.5",
                        isYouTube ? "text-amber-400" : isVideo ? "text-emerald-400" : "text-zinc-500"
                      )}>
                        {isYouTube
                          ? "YouTube (Iframe) • Amp Ativo até 100%"
                          : isVideo
                          ? "Vídeo Local • 10 Bandas + Amp (+24dB) Ativos"
                          : "Resolução de 10 Bandas • Precisão Studio"}
                      </p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      disabled={isYouTube}
                      className={cn(
                        "text-[10px] font-black uppercase tracking-tighter px-3 h-7 rounded-full transition-all",
                        isEqEnabled && !isYouTube ? "bg-green-500/20 text-green-500 border border-green-500/20" : "bg-red-500/20 text-red-500 border border-red-500/20"
                      )}
                      onClick={() => {
                        initAudio();
                        const next = !isEqEnabled;
                        latestAudioParamsRef.current = { ...latestAudioParamsRef.current, isEqEnabled: next };
                        setIsEqEnabled(next);
                        syncAudioNodes();
                      }}
                    >
                      {isEqEnabled ? "Ativado" : "Desativado"}
                    </Button>
                  </div>

                  {isYouTube && (
                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-[11px] text-amber-200/90 leading-snug">
                      O navegador bloqueia filtros de frequência em players externos do YouTube. O <strong>Amp</strong> continua ajustando o volume; para usar as 10 bandas em vídeos, importe o vídeo na aba <strong>Upload</strong>.
                    </div>
                  )}
                  
                  <div className="flex justify-between items-end h-56 gap-1 pt-2 px-1">
                    <div className="flex flex-col items-center w-10 h-full border-r border-white/5 pr-2 shrink-0 group/amp">
                      <span className="text-[9px] font-black text-blue-500 mb-2 uppercase tracking-tighter text-center h-6 flex items-center group-hover/amp:text-blue-400 transition-colors pointer-events-none">Amp</span>
                      <div className="h-36 w-full flex items-center justify-center relative">
                        <Slider
                          orientation="vertical"
                          value={[preampGain]}
                          min={-12}
                          max={24}
                          step={0.5}
                          onValueChange={(val) => {
                            initAudio();
                            latestAudioParamsRef.current = { ...latestAudioParamsRef.current, preampGain: val[0] };
                            setPreampGain(val[0]);
                            syncAudioNodes();
                          }}
                          className="h-full"
                        />
                      </div>
                      <div className="w-full text-center h-5 mt-2 flex items-center justify-center pointer-events-none">
                        <span className={cn(
                          "text-[9px] font-mono font-bold tabular-nums transition-colors",
                          preampGain > 0 ? "text-blue-500" : "text-zinc-500"
                        )}>
                          {preampGain > 0 ? `+${preampGain}` : preampGain}
                        </span>
                      </div>
                    </div>
 
                    <div className="flex flex-1 justify-between gap-1 h-full overflow-x-auto overflow-y-hidden no-scrollbar pb-1">
                      {EQ_FREQUENCIES.map((freq, i) => (
                        <div key={freq} className="flex flex-col items-center w-8 h-full shrink-0 group/band"> 
                          <span className="text-[8px] font-black text-zinc-600 h-6 mb-2 flex items-end justify-center pb-0.5 group-hover/band:text-zinc-400 transition-colors pointer-events-none">
                            {freq >= 1000 ? `${freq / 1000}k` : freq}
                          </span>
                          <div className="h-36 w-full flex items-center justify-center relative">
                            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/5 -translate-x-1/2 pointer-events-none" />
                            <Slider
                              orientation="vertical"
                              value={[eqGains[i]]}
                              min={-12}
                              max={18}
                              step={0.5}
                              onValueChange={(val) => updateEqGain(i, val[0])}
                              disabled={!isEqEnabled || isYouTube}
                              className="h-full"
                            />
                          </div>
                          <div className="w-full text-center h-5 mt-2 flex items-center justify-center pointer-events-none">
                            <span className={cn(
                              "text-[8px] font-mono tabular-nums transition-colors",
                              eqGains[i] > 0 ? "text-blue-400" : "text-zinc-500"
                            )}>
                              {eqGains[i] > 0 ? `+${eqGains[i].toFixed(1)}` : eqGains[i].toFixed(1)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
 
                  <div className="pt-4 border-t border-white/5 flex gap-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="flex-1 text-[10px] font-bold text-zinc-400 hover:text-white uppercase tracking-tighter"
                      onClick={() => {
                        initAudio();
                        const zero = new Array(10).fill(0);
                        latestAudioParamsRef.current = { ...latestAudioParamsRef.current, eqGains: zero, preampGain: 0 };
                        setEqGains(zero);
                        setPreampGain(0);
                        syncAudioNodes();
                      }}
                    >
                      Resetar
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      disabled={isYouTube}
                      className="flex-1 text-[10px] font-bold text-blue-400 hover:text-blue-300 uppercase tracking-tighter"
                      onClick={() => {
                        initAudio();
                        const preset = [8, 6, 4, 0, -2, -1, 2, 5, 7, 9];
                        latestAudioParamsRef.current = { ...latestAudioParamsRef.current, eqGains: preset, isEqEnabled: true };
                        setIsEqEnabled(true);
                        setEqGains(preset);
                        syncAudioNodes();
                      }}
                    >
                      Reforço V
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      disabled={isYouTube}
                      className="flex-1 text-[10px] font-bold text-purple-400 hover:text-purple-300 uppercase tracking-tighter"
                      onClick={() => {
                        initAudio();
                        const preset = [12, 10, 5, 0, 0, 0, 0, 0, 0, 0];
                        latestAudioParamsRef.current = { ...latestAudioParamsRef.current, eqGains: preset, isEqEnabled: true };
                        setIsEqEnabled(true);
                        setEqGains(preset);
                        syncAudioNodes();
                      }}
                    >
                      Super Bass
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <div className="flex items-center space-x-3 group">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-zinc-500 hover:text-white p-0 h-auto w-auto"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted || volume === 0 ? <Volume2 className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5" />}
              </Button>
              <div className="w-24">
                <Slider 
                  value={[isMuted ? 0 : volume]} 
                  max={1} 
                  step={0.01} 
                  onValueChange={(val) => setVolume(val[0])}
                  className="cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    )}

      {/* Chromecast & TV Transmission Modal */}
      <CastModal
        isOpen={isCastModalOpen}
        onClose={() => setIsCastModalOpen(false)}
        currentSong={currentSong}
        connectionState={connectionState}
        connectedDevice={connectedDevice}
        onPromptCast={handlePromptCast}
        onDisconnectCast={disconnectCast}
        onTogglePictureInPicture={handleTogglePip}
        isPipActive={isPipActive}
      />
    </>
  );
}
