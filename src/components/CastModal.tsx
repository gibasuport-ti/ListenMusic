import { Cast, Tv, Wifi, X, CheckCircle2, Loader2, PictureInPicture, AlertCircle, Monitor, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LocalImage } from './LocalImage';
import type { CastDiscoveryState } from '@/src/hooks/useCast';

interface CastModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSong: {
    id: string;
    title: string;
    artist: string;
    coverUrl?: string;
    audioUrl?: string;
    source?: string;
    type?: string;
  } | null;
  connectionState: 'disconnected' | 'connecting' | 'connected';
  connectedDevice: string | null;
  discoveryState: CastDiscoveryState;
  castError: string | null;
  isPresentationSupported: boolean;
  isYouTube: boolean;
  onPromptCast: () => void;
  onPromptPresentation?: () => void;
  onDisconnectCast: () => void;
  onTogglePictureInPicture?: () => void;
  isPipActive?: boolean;
}

export function CastModal({
  isOpen,
  onClose,
  currentSong,
  connectionState,
  connectedDevice,
  discoveryState,
  castError,
  isPresentationSupported,
  isYouTube,
  onPromptCast,
  onPromptPresentation,
  onDisconnectCast,
  onTogglePictureInPicture,
  isPipActive = false
}: CastModalProps) {
  if (!isOpen) return null;

  const isConnected = connectionState === 'connected';
  const isConnecting = connectionState === 'connecting';

  const statusBadge = isConnected
    ? { text: 'Transmitindo', cls: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' }
    : isConnecting
    ? { text: 'Buscando...', cls: 'bg-amber-500/20 text-amber-400 border-amber-500/30 animate-pulse' }
    : discoveryState === 'available'
    ? { text: 'TV pronta', cls: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' }
    : discoveryState === 'no_devices'
    ? { text: 'Procurando Wi-Fi', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/30' }
    : { text: 'Smart TV / Cast', cls: 'bg-blue-500/20 text-blue-400 border-blue-500/30' };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-zinc-950 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/15 blur-[90px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 blur-[90px] rounded-full pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-600/25">
              <Cast className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2 flex-wrap">
                Transmitir para TV
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${statusBadge.cls}`}>
                  {statusBadge.text}
                </span>
              </h3>
              <p className="text-xs text-zinc-400">Transmissão direta pelo aplicativo na sua TV.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-5 space-y-5">
          {currentSong && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 flex items-center gap-3.5">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-zinc-900 flex items-center justify-center">
                <LocalImage
                  src={currentSong.coverUrl || undefined}
                  alt={currentSong.title}
                  className="w-full h-full object-cover"
                  fallback={<Music className="w-6 h-6 text-zinc-600" />}
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block mb-0.5">
                  Mídia Pronta para Transmissão
                </span>
                <p className="text-sm font-bold text-white truncate">{currentSong.title}</p>
                <p className="text-xs text-zinc-400 truncate">{currentSong.artist}</p>
              </div>
            </div>
          )}

          {castError && (
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-3.5 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{castError}</span>
            </div>
          )}

          {isConnected ? (
            <div className="bg-emerald-950/40 border-2 border-emerald-500/40 rounded-2xl p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Transmitindo em: {connectedDevice || 'Smart TV'}</span>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                O vídeo está sendo transmitido diretamente pelo aplicativo. Use os controles do player para pausar, avançar ou ajustar o volume.
              </p>
              <Button
                onClick={onDisconnectCast}
                variant="outline"
                className="w-full h-11 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border-red-500/30 text-xs font-bold cursor-pointer"
              >
                Desconectar da TV
              </Button>
            </div>
          ) : (
            <div className="bg-gradient-to-br from-blue-950/50 via-zinc-900 to-zinc-900 border-2 border-blue-500/40 rounded-2xl p-5 shadow-xl space-y-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-white text-base">Transmitir Direto pelo App</h4>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    Sem sair do app
                  </span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Localiza <strong>Chromecast, Android TV, Google TV, Samsung Smart TV, LG webOS</strong> e <strong>Apple TV (AirPlay)</strong> na mesma rede Wi-Fi e exibe o vídeo diretamente na tela da TV.
                </p>
              </div>

              <Button
                onClick={onPromptCast}
                disabled={isConnecting}
                className="w-full h-13 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Procurando TVs na rede...</span>
                  </>
                ) : (
                  <>
                    <Tv className="w-5 h-5" />
                    <span>Buscar TV &amp; Transmitir</span>
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Secondary in-app options (NO external YouTube redirect) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {!isYouTube && isPresentationSupported && onPromptPresentation && !isConnected && (
              <button
                type="button"
                onClick={onPromptPresentation}
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 text-left transition-all flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
                  <Monitor className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">Receptor TV</p>
                  <p className="text-[10px] text-zinc-400 truncate">Projetar tela na TV</p>
                </div>
              </button>
            )}

            {onTogglePictureInPicture && (
              <button
                type="button"
                onClick={onTogglePictureInPicture}
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 text-left transition-all flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-zinc-300 group-hover:text-blue-400 shrink-0">
                  <PictureInPicture className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">
                    {isPipActive ? 'Desativar PiP' : 'Janela Flutuante'}
                  </p>
                  <p className="text-[10px] text-zinc-400 truncate">Picture-in-Picture</p>
                </div>
              </button>
            )}
          </div>

          {/* Device Detection Tips */}
          <div className="bg-zinc-900/60 border border-white/5 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-zinc-300 font-semibold text-xs">
              <Wifi className="w-4 h-4 text-blue-400" />
              <span>Dicas para encontrar sua TV</span>
            </div>
            <ul className="text-[11px] text-zinc-400 space-y-1.5 list-disc list-inside">
              <li>A <strong>TV</strong> e este <strong>aparelho</strong> precisam estar no <strong>mesmo Wi-Fi</strong> (sem rede de visitantes ou VPN ativa).</li>
              <li>Use <strong>Google Chrome</strong> ou <strong>Microsoft Edge</strong> (no celular Android ou PC) para descoberta completa de Chromecast / Android TV / Google TV.</li>
              <li>No iPhone/iPad/Mac (Safari), o seletor usa <strong>AirPlay</strong> automaticamente.</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-end shrink-0">
          <Button
            onClick={onClose}
            variant="ghost"
            className="text-zinc-400 hover:text-white text-xs h-9 px-5 rounded-xl cursor-pointer"
          >
            Fechar
          </Button>
        </div>
      </div>
    </div>
  );
}
