import React from 'react';
import { Cast, Tv, Wifi, X, CheckCircle2, Loader2, ExternalLink, PictureInPicture, Volume2, ShieldCheck, Radio, Smartphone, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { extractYouTubeVideoId } from '@/src/lib/youtubeUtils';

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
  onPromptCast: () => void;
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
  onPromptCast,
  onDisconnectCast,
  onTogglePictureInPicture,
  isPipActive = false
}: CastModalProps) {
  if (!isOpen) return null;

  const isConnected = connectionState === 'connected';
  const isConnecting = connectionState === 'connecting';
  const isYouTube = currentSong?.source === 'youtube' || 
    (currentSong?.audioUrl && (currentSong.audioUrl.includes('youtube.com') || currentSong.audioUrl.includes('youtu.be')));
  const videoId = currentSong?.audioUrl ? extractYouTubeVideoId(currentSong.audioUrl) : null;

  const handleOpenYouTubePair = () => {
    if (videoId) {
      window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank', 'noopener,noreferrer');
    } else {
      window.open('https://www.youtube.com/pair', '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg bg-zinc-950 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/15 blur-[90px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 blur-[90px] rounded-full pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-600/25">
              <Cast className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                Transmitir para TV
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${
                  isConnected 
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                    : isConnecting
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/30 animate-pulse'
                    : 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                }`}>
                  {isConnected ? 'Transmitindo' : isConnecting ? 'Conectando...' : 'Chromecast / Smart TV'}
                </span>
              </h3>
              <p className="text-xs text-zinc-400">Envie o vídeo e o som diretamente para a sua televisão.</p>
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
          {/* Current Track Preview */}
          {currentSong && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 flex items-center gap-3.5">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-black">
                <img 
                  src={currentSong.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop'} 
                  alt="" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block mb-0.5">
                  Mídia Pronta para Transmissão
                </span>
                <p className="text-sm font-bold text-white truncate">
                  {currentSong.title}
                </p>
                <p className="text-xs text-zinc-400 truncate">
                  {currentSong.artist}
                </p>
              </div>
            </div>
          )}

          {/* Connection Status Box */}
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
                O áudio e o vídeo estão sendo reproduzidos na sua TV. Você pode controlar o volume e a reprodução pelo aplicativo.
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
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-base">Detectar & Transmitir</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      Automático
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Localiza aparelhos <strong>Chromecast, Android TV, Google TV, Samsung Smart TV, LG webOS</strong> ou <strong>Apple TV (AirPlay)</strong> na mesma rede Wi-Fi.
                  </p>
                </div>
              </div>

              <Button
                onClick={onPromptCast}
                disabled={isConnecting}
                className="w-full h-13 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
              >
                {isConnecting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Conectando ao dispositivo...</span>
                  </>
                ) : (
                  <>
                    <Cast className="w-5 h-5" />
                    <span>Buscar Dispositivos & Transmitir</span>
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Quick TV Options */}
          <div className="space-y-2.5">
            <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              Outras Formas de Transmissão
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {/* Picture in Picture */}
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
                    <p className="text-[10px] text-zinc-400 truncate">
                      Picture-in-Picture
                    </p>
                  </div>
                </button>
              )}

              {/* YouTube TV Direct App */}
              {isYouTube && (
                <button
                  type="button"
                  onClick={handleOpenYouTubePair}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 text-left transition-all flex items-center gap-3 cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-600/20 text-red-400 flex items-center justify-center shrink-0">
                    <Tv className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate flex items-center gap-1">
                      YouTube na TV
                      <ExternalLink className="w-3 h-3 text-zinc-400" />
                    </p>
                    <p className="text-[10px] text-zinc-400 truncate">
                      Abrir ou Parear com TV
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Device Detection Help / How it works */}
          <div className="bg-zinc-900/60 border border-white/5 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-zinc-300 font-semibold text-xs">
              <Wifi className="w-4 h-4 text-blue-400" />
              <span>Dicas para detectar sua TV</span>
            </div>
            <ul className="text-[11px] text-zinc-400 space-y-1.5 list-disc list-inside">
              <li>Certifique-se de que a <strong>TV</strong> e este <strong>aparelho</strong> estão na <strong>mesma rede Wi-Fi</strong>.</li>
              <li>Compatível nativamente com <strong>Chromecast, Android TV, Google TV, Samsung Smart TV (Tizen), LG webOS</strong> e <strong>Apple TV (AirPlay)</strong>.</li>
              <li>No Chrome / Edge, a janela oficial do navegador exibirá todos os aparelhos de transmissão encontrados na sua casa.</li>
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
