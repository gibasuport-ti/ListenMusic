import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Volume1,
  VolumeX,
  Maximize,
  Minimize,
  Cast,
  PictureInPicture,
  X,
  Gauge,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export interface VideoControlsOverlayProps {
  title: string;
  artist?: string;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  played: number; // 0..1
  buffered: number; // 0..1
  duration: number; // seconds
  playbackRate: number;
  isFullscreen: boolean;
  isCastAvailable: boolean;
  castState: 'disconnected' | 'connecting' | 'connected';
  connectedDevice: string | null;
  isPipSupported: boolean;
  isPipActive: boolean;
  isYouTube: boolean;
  onTogglePlay: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSeekChange: (fraction: number) => void;
  onSeekCommit: (fraction: number) => void;
  onSeekDelta: (seconds: number) => void;
  onToggleMute: () => void;
  onVolumeChange: (vol: number) => void;
  onPlaybackRateChange: (rate: number) => void;
  onToggleFullscreen: () => void;
  onOpenCast: () => void;
  onDisconnectCast: () => void;
  onTogglePip: () => void;
  onClose: () => void;
}

function formatYtTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function VideoControlsOverlay({
  title,
  artist,
  isPlaying,
  isMuted,
  volume,
  played,
  buffered,
  duration,
  playbackRate,
  isFullscreen,
  isCastAvailable,
  castState,
  connectedDevice,
  isPipSupported,
  isPipActive,
  isYouTube,
  onTogglePlay,
  onPrevious,
  onNext,
  onSeekChange,
  onSeekCommit,
  onSeekDelta,
  onToggleMute,
  onVolumeChange,
  onPlaybackRateChange,
  onToggleFullscreen,
  onOpenCast,
  onDisconnectCast,
  onTogglePip,
  onClose,
}: VideoControlsOverlayProps) {
  const [controlsVisible, setControlsVisible] = useState(true);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const [hoverFraction, setHoverFraction] = useState<number | null>(null);
  const [isHoveringBar, setIsHoveringBar] = useState(false);
  const [skipFlash, setSkipFlash] = useState<{ side: 'left' | 'right'; seq: number } | null>(null);

  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const lastTapRef = useRef<{ time: number; x: number } | null>(null);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const skipTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');
  const scrubbingRef = useRef(false);
  const lastScrubFracRef = useRef(0);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHide = useCallback(
    (delay = 2800) => {
      clearHideTimer();
      if (isPlaying && !scrubbingRef.current && !showSpeedMenu && !isHoveringBar) {
        hideTimerRef.current = setTimeout(() => {
          setControlsVisible(false);
          setShowSpeedMenu(false);
        }, delay);
      }
    },
    [isPlaying, showSpeedMenu, isHoveringBar, clearHideTimer]
  );

  const wakeControls = useCallback(() => {
    setControlsVisible(true);
    scheduleHide(2800);
  }, [scheduleHide]);

  useEffect(() => {
    if (!isPlaying || isScrubbing || showSpeedMenu || isHoveringBar) {
      setControlsVisible(true);
      clearHideTimer();
      return;
    }
    scheduleHide(2800);
    return clearHideTimer;
  }, [isPlaying, isScrubbing, showSpeedMenu, isHoveringBar, scheduleHide, clearHideTimer]);

  useEffect(() => {
    return () => {
      clearHideTimer();
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      if (skipTimerRef.current) clearTimeout(skipTimerRef.current);
    };
  }, [clearHideTimer]);

  const triggerSkipFlash = useCallback((side: 'left' | 'right') => {
    setSkipFlash({ side, seq: Date.now() });
    if (skipTimerRef.current) clearTimeout(skipTimerRef.current);
    skipTimerRef.current = setTimeout(() => setSkipFlash(null), 650);
  }, []);

  const getFractionFromClientX = useCallback((clientX: number) => {
    const el = progressRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  }, []);

  // Global drag tracking so scrubbing never drops when a finger leaves the thin progress bar
  useEffect(() => {
    if (!isScrubbing) return;
    const onMove = (e: PointerEvent | TouchEvent) => {
      const clientX =
        'touches' in e
          ? (e.touches[0]?.clientX ?? e.changedTouches[0]?.clientX)
          : e.clientX;
      if (typeof clientX !== 'number') return;
      const f = getFractionFromClientX(clientX);
      lastScrubFracRef.current = f;
      onSeekChange(f);
      setHoverFraction(f);
    };
    const onEnd = () => {
      if (!scrubbingRef.current) return;
      scrubbingRef.current = false;
      setIsScrubbing(false);
      onSeekCommit(lastScrubFracRef.current);
      setHoverFraction(null);
      wakeControls();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onEnd);
    window.addEventListener('pointercancel', onEnd);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd);
    window.addEventListener('touchcancel', onEnd);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onEnd);
      window.removeEventListener('pointercancel', onEnd);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
      window.removeEventListener('touchcancel', onEnd);
    };
  }, [isScrubbing, getFractionFromClientX, onSeekChange, onSeekCommit, wakeControls]);

  const startScrubAt = (clientX: number) => {
    scrubbingRef.current = true;
    setIsScrubbing(true);
    const f = getFractionFromClientX(clientX);
    lastScrubFracRef.current = f;
    onSeekChange(f);
    setHoverFraction(f);
    clearHideTimer();
    setControlsVisible(true);
  };

  const handleProgressPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    lastPointerTypeRef.current = e.pointerType || 'mouse';
    startScrubAt(e.clientX);
  };

  const handleProgressTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    lastPointerTypeRef.current = 'touch';
    if (e.touches[0]) {
      startScrubAt(e.touches[0].clientX);
    }
  };

  const handleProgressPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (e.pointerType === 'touch') return;
    const f = getFractionFromClientX(e.clientX);
    setHoverFraction(f);
  };

  const handlePointerActivity = (e: React.PointerEvent<HTMLDivElement>) => {
    lastPointerTypeRef.current = e.pointerType || 'mouse';
    if (e.pointerType === 'mouse') {
      wakeControls();
    }
  };

  const handleSurfaceClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (showSpeedMenu) {
      setShowSpeedMenu(false);
      return;
    }

    const isTouch =
      lastPointerTypeRef.current === 'touch' ||
      (e.nativeEvent as PointerEvent)?.pointerType === 'touch' ||
      window.matchMedia?.('(pointer: coarse)').matches;

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = rect.width > 0 ? (e.clientX - rect.left) / rect.width : 0.5;
    const now = Date.now();

    if (isTouch) {
      const prev = lastTapRef.current;
      if (prev && now - prev.time < 280) {
        if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
        lastTapRef.current = null;
        if (relX < 0.35) {
          onSeekDelta(-10);
          triggerSkipFlash('left');
          wakeControls();
          return;
        }
        if (relX > 0.65) {
          onSeekDelta(10);
          triggerSkipFlash('right');
          wakeControls();
          return;
        }
        onToggleFullscreen();
        return;
      }
      lastTapRef.current = { time: now, x: relX };
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      tapTimerRef.current = setTimeout(() => {
        setControlsVisible((v) => {
          if (!isPlaying) return true;
          const next = !v;
          if (next) {
            scheduleHide(2800);
          } else {
            clearHideTimer();
          }
          return next;
        });
      }, 250);
      return;
    }

    // Desktop: single click toggles play/pause, double click toggles fullscreen
    if (e.detail === 2) {
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      onToggleFullscreen();
      return;
    }
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    tapTimerRef.current = setTimeout(() => {
      onTogglePlay();
      wakeControls();
    }, 180);
  };

  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const clampedPlayed = Math.max(0, Math.min(1, Number.isFinite(played) ? played : 0));
  const clampedBuffered = Math.max(clampedPlayed, Math.min(1, Number.isFinite(buffered) ? buffered : 0));
  const currentSec = clampedPlayed * (Number.isFinite(duration) ? duration : 0);
  const effectiveVisible = controlsVisible || !isPlaying || isScrubbing || showSpeedMenu;

  return (
    <div
      className={cn(
        'yt-hud-root absolute inset-0 z-20 select-none flex flex-col justify-between overflow-hidden touch-manipulation',
        isFullscreen && 'yt-hud-fs',
        !effectiveVisible && isFullscreen ? 'cursor-none' : 'cursor-default'
      )}
      onPointerDown={handlePointerActivity}
      onPointerMove={handlePointerActivity}
      onMouseLeave={() => {
        if (lastPointerTypeRef.current === 'touch') return;
        setIsHoveringBar(false);
        setHoverFraction(null);
        setShowSpeedMenu(false);
        if (isPlaying && !scrubbingRef.current) {
          scheduleHide(550);
        }
      }}
      onClick={handleSurfaceClick}
    >
      {/* Double-tap Seek Feedback Ripples */}
      {skipFlash && (
        <div
          key={skipFlash.seq}
          className={cn(
            'pointer-events-none absolute top-0 bottom-0 w-1/3 flex flex-col items-center justify-center bg-white/15',
            skipFlash.side === 'left' ? 'left-0 rounded-r-full' : 'right-0 rounded-l-full'
          )}
        >
          {skipFlash.side === 'left' ? (
            <RotateCcw className={cn('text-white', isFullscreen ? 'w-10 h-10' : 'w-6 h-6')} />
          ) : (
            <RotateCw className={cn('text-white', isFullscreen ? 'w-10 h-10' : 'w-6 h-6')} />
          )}
          <span className={cn('font-bold text-white mt-1', isFullscreen ? 'text-sm' : 'text-[10px]')}>
            {skipFlash.side === 'left' ? '-10s' : '+10s'}
          </span>
        </div>
      )}

      {/* Top Gradient Bar inside Video */}
      <div
        className={cn(
          'yt-hud-top relative z-30 flex items-center justify-between gap-1.5 bg-gradient-to-b from-black/85 via-black/40 to-transparent transition-opacity duration-200',
          isFullscreen
            ? 'px-3 sm:px-5 pt-[max(12px,env(safe-area-inset-top,12px))] pb-6 pl-[max(12px,env(safe-area-inset-left,12px))] pr-[max(12px,env(safe-area-inset-right,12px))]'
            : 'px-2 pt-1.5 pb-2',
          effectiveVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => {
          if (lastPointerTypeRef.current !== 'touch') setIsHoveringBar(true);
        }}
        onMouseLeave={() => {
          if (lastPointerTypeRef.current !== 'touch') setIsHoveringBar(false);
        }}
      >
        <div className="min-w-0 flex-1 pr-1">
          <div
            className={cn(
              'font-semibold text-white truncate drop-shadow leading-tight',
              isFullscreen ? 'text-sm sm:text-base md:text-lg' : 'text-[11px]'
            )}
          >
            {title}
          </div>
          {artist && isFullscreen && (
            <div className="text-zinc-300/90 truncate drop-shadow text-xs md:text-sm leading-tight mt-0.5">
              {artist}
            </div>
          )}
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          {castState === 'connected' && isFullscreen && (
            <button
              type="button"
              onClick={onDisconnectCast}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-600/85 hover:bg-emerald-500 text-white text-[10px] font-bold transition-colors mr-1"
              title="Desconectar da TV"
            >
              <Cast className="w-3 h-3 animate-pulse" />
              <span className="truncate max-w-[110px]">{connectedDevice || 'Smart TV'}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          {isCastAvailable && (
            <button
              type="button"
              onClick={onOpenCast}
              className={cn(
                'flex items-center justify-center rounded-full text-white hover:bg-white/20 active:bg-white/25 transition-colors touch-manipulation',
                isFullscreen ? 'w-10 h-10' : 'w-7 h-7',
                castState === 'connected' && 'text-emerald-400',
                castState === 'connecting' && 'text-amber-400 animate-pulse'
              )}
              title="Transmitir para TV"
            >
              <Cast className={isFullscreen ? 'w-5 h-5' : 'w-3.5 h-3.5'} />
            </button>
          )}
          {isPipSupported && !isYouTube && isFullscreen && (
            <button
              type="button"
              onClick={onTogglePip}
              className={cn(
                'flex items-center justify-center rounded-full text-white hover:bg-white/20 active:bg-white/25 transition-colors touch-manipulation w-10 h-10',
                isPipActive && 'text-blue-400'
              )}
              title="Janela Flutuante (PiP)"
            >
              <PictureInPicture className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className={cn(
              'flex items-center justify-center rounded-full text-white hover:bg-white/20 active:bg-white/25 transition-colors touch-manipulation',
              isFullscreen ? 'w-10 h-10' : 'w-7 h-7'
            )}
            title={isFullscreen ? 'Sair da tela cheia' : 'Ocultar vídeo'}
          >
            <X className={isFullscreen ? 'w-5 h-5' : 'w-4 h-4'} />
          </button>
        </div>
      </div>

      {/* Center YouTube Controls (Previous / Big Play-Pause / Next) */}
      <div
        className={cn(
          'relative z-30 flex items-center justify-center transition-opacity duration-200 pointer-events-none',
          isFullscreen ? 'gap-6 sm:gap-10' : 'gap-4',
          effectiveVisible ? 'opacity-100' : 'opacity-0'
        )}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrevious();
            wakeControls();
          }}
          className={cn(
            'pointer-events-auto flex items-center justify-center rounded-full bg-black/55 hover:bg-black/80 active:scale-95 text-white backdrop-blur-sm transition-transform touch-manipulation',
            isFullscreen ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-8 h-8'
          )}
          title="Anterior"
        >
          <SkipBack className={cn('fill-current', isFullscreen ? 'w-5 h-5 sm:w-6 sm:h-6' : 'w-3.5 h-3.5')} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onTogglePlay();
            wakeControls();
          }}
          className={cn(
            'pointer-events-auto flex items-center justify-center rounded-full bg-black/65 hover:bg-black/85 active:scale-95 text-white backdrop-blur-sm border border-white/15 transition-transform touch-manipulation',
            isFullscreen ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-10 h-10'
          )}
          title={isPlaying ? 'Pausar' : 'Reproduzir'}
        >
          {isPlaying ? (
            <Pause className={cn('fill-current', isFullscreen ? 'w-7 h-7 sm:w-9 sm:h-9' : 'w-4 h-4')} />
          ) : (
            <Play className={cn('fill-current ml-0.5', isFullscreen ? 'w-7 h-7 sm:w-9 sm:h-9' : 'w-4 h-4')} />
          )}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
            wakeControls();
          }}
          className={cn(
            'pointer-events-auto flex items-center justify-center rounded-full bg-black/55 hover:bg-black/80 active:scale-95 text-white backdrop-blur-sm transition-transform touch-manipulation',
            isFullscreen ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-8 h-8'
          )}
          title="Próximo"
        >
          <SkipForward className={cn('fill-current', isFullscreen ? 'w-5 h-5 sm:w-6 sm:h-6' : 'w-3.5 h-3.5')} />
        </button>
      </div>

      {/* Bottom YouTube Control Bar inside Video */}
      <div
        className={cn(
          'yt-hud-bottom relative z-30 flex flex-col justify-end bg-gradient-to-t from-black/92 via-black/65 to-transparent transition-opacity duration-200',
          isFullscreen
            ? 'px-3 sm:px-5 pt-6 pb-[max(12px,env(safe-area-inset-bottom,12px))] pl-[max(12px,env(safe-area-inset-left,12px))] pr-[max(12px,env(safe-area-inset-right,12px))]'
            : 'px-2 pt-3 pb-1',
          effectiveVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => {
          if (lastPointerTypeRef.current !== 'touch') setIsHoveringBar(true);
        }}
        onMouseLeave={() => {
          if (lastPointerTypeRef.current !== 'touch') {
            setIsHoveringBar(false);
            setHoverFraction(null);
          }
        }}
      >
        {/* Connected cast pill on narrow fullscreen */}
        {castState === 'connected' && isFullscreen && (
          <div className="sm:hidden mb-1 flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg bg-emerald-600/85 text-white text-[10px] font-bold">
            <span className="truncate">TV: {connectedDevice || 'Smart TV'}</span>
            <button type="button" onClick={onDisconnectCast} className="uppercase underline shrink-0">
              Parar
            </button>
          </div>
        )}

        {/* Full-Width YouTube Red Scrub Progress Bar (generous touch hit target!) */}
        <div
          ref={progressRef}
          onPointerDown={handleProgressPointerDown}
          onPointerMove={handleProgressPointerMove}
          onTouchStart={handleProgressTouchStart}
          onMouseLeave={() => !isScrubbing && setHoverFraction(null)}
          className={cn(
            'group/bar relative w-full flex items-center cursor-pointer touch-none',
            isFullscreen ? 'h-8' : 'h-6'
          )}
        >
          {/* Hover / Scrub time preview pill */}
          {hoverFraction !== null && duration > 0 && (
            <div
              className="pointer-events-none absolute -top-6 -translate-x-1/2 px-1.5 py-0.5 rounded bg-black/90 text-white text-[10px] font-semibold tabular-nums border border-white/15"
              style={{ left: `${Math.max(8, Math.min(92, hoverFraction * 100))}%` }}
            >
              {formatYtTime(hoverFraction * duration)}
            </div>
          )}

          {/* Track background */}
          <div
            className={cn(
              'relative w-full bg-white/25 rounded-full overflow-visible transition-all duration-150',
              isFullscreen ? 'h-[3px] group-hover/bar:h-[5px]' : 'h-[3px]',
              isScrubbing && 'h-[5px]'
            )}
          >
            {/* Buffered track */}
            <div
              className="absolute top-0 bottom-0 left-0 bg-white/40 rounded-full"
              style={{ width: `${clampedBuffered * 100}%` }}
            />
            {/* Hover preview track */}
            {hoverFraction !== null && hoverFraction > clampedPlayed && (
              <div
                className="absolute top-0 bottom-0 left-0 bg-white/30 rounded-full"
                style={{ width: `${hoverFraction * 100}%` }}
              />
            )}
            {/* YouTube Red Played track */}
            <div
              className="absolute top-0 bottom-0 left-0 bg-[#ff0000] rounded-full"
              style={{ width: `${clampedPlayed * 100}%` }}
            />
            {/* Red Scrubber Dot — always visible on mobile for clear touch affordance */}
            <div
              className={cn(
                'absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full bg-[#ff0000] shadow transition-transform duration-150',
                isFullscreen ? 'w-3.5 h-3.5' : 'w-3 h-3',
                isScrubbing
                  ? 'scale-125'
                  : 'scale-100 md:scale-0 md:group-hover/bar:scale-100'
              )}
              style={{ left: `${clampedPlayed * 100}%` }}
            />
          </div>
        </div>

        {/* Bottom Controls Row */}
        <div className="flex items-center justify-between gap-1 text-white">
          {/* Left side */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 min-w-0">
            <button
              type="button"
              onClick={onTogglePlay}
              className={cn(
                'flex items-center justify-center rounded-full hover:bg-white/15 active:bg-white/25 transition-colors shrink-0 touch-manipulation',
                isFullscreen ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-7 h-7'
              )}
              title={isPlaying ? 'Pausar' : 'Reproduzir'}
            >
              {isPlaying ? (
                <Pause className={cn('fill-current', isFullscreen ? 'w-5 h-5' : 'w-3.5 h-3.5')} />
              ) : (
                <Play className={cn('fill-current ml-0.5', isFullscreen ? 'w-5 h-5' : 'w-3.5 h-3.5')} />
              )}
            </button>

            {isFullscreen && (
              <button
                type="button"
                onClick={onNext}
                className="flex items-center justify-center rounded-full hover:bg-white/15 active:bg-white/25 transition-colors shrink-0 touch-manipulation w-9 h-9 sm:w-10 sm:h-10"
                title="Próximo vídeo"
              >
                <SkipForward className="fill-current w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            )}

            {/* Volume group */}
            <div className="group/vol flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={onToggleMute}
                className={cn(
                  'flex items-center justify-center rounded-full hover:bg-white/15 active:bg-white/25 transition-colors touch-manipulation',
                  isFullscreen ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-7 h-7'
                )}
                title={isMuted ? 'Ativar som' : 'Silenciar'}
              >
                <VolumeIcon className={isFullscreen ? 'w-5 h-5' : 'w-3.5 h-3.5'} />
              </button>
              {isFullscreen && (
                <div className="hidden md:flex items-center w-0 group-hover/vol:w-20 focus-within:w-20 overflow-hidden transition-all duration-200">
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                    aria-label="Volume do vídeo"
                    className="yt-vol-slider w-20"
                  />
                </div>
              )}
            </div>

            {/* Time readout */}
            <span
              className={cn(
                'tabular-nums text-zinc-200 whitespace-nowrap select-none',
                isFullscreen ? 'text-[11px] sm:text-sm ml-0.5 sm:ml-1' : 'text-[10px]'
              )}
            >
              {formatYtTime(currentSec)}
              <span className="text-zinc-400"> / {formatYtTime(duration)}</span>
            </span>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            {/* Speed menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowSpeedMenu((v) => !v);
                  clearHideTimer();
                  setControlsVisible(true);
                }}
                className={cn(
                  'flex items-center justify-center gap-1 rounded-full hover:bg-white/15 active:bg-white/25 transition-colors font-semibold tabular-nums touch-manipulation',
                  isFullscreen ? 'h-9 px-2 sm:px-2.5 text-xs' : 'h-7 px-1.5 text-[10px]'
                )}
                title="Velocidade de reprodução"
              >
                {isFullscreen && <Gauge className="w-4 h-4 hidden sm:block" />}
                <span>{playbackRate}x</span>
              </button>
              {showSpeedMenu && (
                <div
                  className={cn(
                    'absolute bottom-full right-0 py-1 rounded-xl bg-zinc-900/95 border border-white/15 shadow-2xl backdrop-blur-md min-w-[92px] max-h-[55vh] overflow-y-auto z-50',
                    isFullscreen ? 'mb-9' : 'mb-6'
                  )}
                >
                  {SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => {
                        onPlaybackRateChange(rate);
                        setShowSpeedMenu(false);
                        wakeControls();
                      }}
                      className={cn(
                        'w-full px-3 py-2 text-left text-xs flex items-center justify-between hover:bg-white/10 active:bg-white/15 transition-colors touch-manipulation',
                        playbackRate === rate ? 'text-[#ff4444] font-bold' : 'text-zinc-200'
                      )}
                    >
                      <span>{rate === 1 ? 'Normal' : `${rate}x`}</span>
                      {playbackRate === rate && <span>•</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Fullscreen toggle */}
            <button
              type="button"
              onClick={onToggleFullscreen}
              className={cn(
                'flex items-center justify-center rounded-full hover:bg-white/15 active:bg-white/25 transition-colors touch-manipulation',
                isFullscreen ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-7 h-7'
              )}
              title={isFullscreen ? 'Sair da Tela Cheia' : 'Tela Cheia'}
            >
              {isFullscreen ? (
                <Minimize className="w-5 h-5" />
              ) : (
                <Maximize className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
