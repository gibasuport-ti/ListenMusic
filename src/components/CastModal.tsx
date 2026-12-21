import { useState, useEffect, type FormEvent } from 'react';
import QRCode from 'qrcode';
import {
  Cast,
  Tv,
  Wifi,
  X,
  CheckCircle2,
  Loader2,
  PictureInPicture,
  AlertCircle,
  Monitor,
  Music,
  QrCode,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react';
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
  hasCustomCastReceiver?: boolean;
  tvSessionCode?: string | null;
  tvSessionUrl?: string | null;
  tvPairingStatus?: 'idle' | 'waiting' | 'connected';
  tvPairingError?: string | null;
  onPromptCast: () => void;
  onPromptPresentation?: () => void;
  onStartTvCode?: () => Promise<{ code: string; url: string } | null>;
  onConnectTvCode?: (code: string) => Promise<boolean>;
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
  hasCustomCastReceiver = false,
  tvSessionCode,
  tvSessionUrl,
  tvPairingStatus = 'idle',
  tvPairingError,
  onPromptCast,
  onPromptPresentation,
  onStartTvCode,
  onConnectTvCode,
  onDisconnectCast,
  onTogglePictureInPicture,
  isPipActive = false,
}: CastModalProps) {
  const [inputCode, setInputCode] = useState('');
  const [isStartingCode, setIsStartingCode] = useState(false);
  const [isConnectingCode, setIsConnectingCode] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    if (!tvSessionUrl) {
      setQrDataUrl(null);
      return;
    }
    QRCode.toDataURL(tvSessionUrl, {
      width: 180,
      margin: 1,
      color: { dark: '#000000', light: '#ffffff' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl(null);
      });
    return () => {
      active = false;
    };
  }, [tvSessionUrl]);

  if (!isOpen) return null;

  const isConnected = connectionState === 'connected';
  const isConnecting = connectionState === 'connecting';
  const tvShortUrl =
    typeof window !== 'undefined' && (window.location.protocol === 'http:' || window.location.protocol === 'https:')
      ? `${window.location.host}/tv`
      : '/tv';

  const statusBadge = isConnected
    ? { text: 'Transmitindo', cls: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' }
    : isConnecting || tvPairingStatus === 'waiting'
    ? { text: 'Aguardando TV', cls: 'bg-amber-500/20 text-amber-400 border-amber-500/30 animate-pulse' }
    : discoveryState === 'available'
    ? { text: 'TV pronta', cls: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' }
    : { text: 'Smart TV / Cast', cls: 'bg-blue-500/20 text-blue-400 border-blue-500/30' };

  const handleGenerateCode = async () => {
    if (!onStartTvCode) return;
    setIsStartingCode(true);
    try {
      await onStartTvCode();
    } finally {
      setIsStartingCode(false);
    }
  };

  const handleSubmitCode = async (e: FormEvent) => {
    e.preventDefault();
    if (!onConnectTvCode) return;
    setIsConnectingCode(true);
    try {
      await onConnectTvCode(inputCode);
    } finally {
      setIsConnectingCode(false);
    }
  };

  const handleCopyUrl = async () => {
    if (!tvSessionUrl) return;
    try {
      await navigator.clipboard.writeText(tvSessionUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const formattedCode =
    tvSessionCode && tvSessionCode.length === 6
      ? `${tvSessionCode.slice(0, 3)} ${tvSessionCode.slice(3)}`
      : tvSessionCode;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-zinc-950 border border-white/10 rounded-3xl p-5 sm:p-7 shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/15 blur-[90px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 blur-[90px] rounded-full pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-600/25 shrink-0">
              <Cast className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2 flex-wrap">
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
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-4 space-y-4">
          {currentSong && (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-3 flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-zinc-900 flex items-center justify-center">
                <LocalImage
                  src={currentSong.coverUrl || undefined}
                  alt={currentSong.title}
                  className="w-full h-full object-cover"
                  fallback={<Music className="w-5 h-5 text-zinc-600" />}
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
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-emerald-400 font-bold text-sm min-w-0">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="truncate">Transmitindo em: {connectedDevice || 'Smart TV'}</span>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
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
            <>
              {/* 1. Automatic Cast / AirPlay / Chromecast (1-tap zero-code for HTTP/local always, and YouTube when Custom CAF Receiver is configured) */}
              {(!isYouTube || hasCustomCastReceiver) && (
                <div className="bg-gradient-to-br from-blue-950/50 via-zinc-900 to-zinc-900 border border-blue-500/40 rounded-2xl p-4 shadow-xl space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-bold text-white text-sm sm:text-base">Conectar &amp; Transmitir Direto (Sem Código)</h4>
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {hasCustomCastReceiver
                        ? 'Toque uma vez para transmitir YouTube e vídeos locais direto no Chromecast, Android TV ou Google TV — sem código e sem sair do app.'
                        : 'Transmite vídeos e músicas locais diretamente na tela de Chromecast, Android TV, Google TV e Apple TV — sem código e sem travar na tela inicial.'}
                    </p>
                  </div>

                  <Button
                    onClick={onPromptCast}
                    disabled={isConnecting}
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
                  >
                    {isConnecting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Conectando à TV...</span>
                      </>
                    ) : (
                      <>
                        <Tv className="w-4 h-4" />
                        <span>Buscar TV &amp; Transmitir</span>
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* 2. Honest explanation when YouTube 1-tap Custom Cast Receiver ID isn't configured yet */}
              {isYouTube && !hasCustomCastReceiver && (
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-3.5 text-xs text-blue-100 leading-relaxed space-y-1.5">
                  <p>
                    <strong>Por que vídeos do YouTube não conectam sem código neste servidor?</strong> O receptor padrão gratuito do Chromecast (<em>Default Media Receiver</em>) só reproduz arquivos de vídeo diretos — se abrir um vídeo do YouTube nele, a TV congela naquela tela.
                  </p>
                  <p className="text-blue-200/90">
                    Este app já vem com o receptor próprio pronto (<code className="text-[11px] bg-black/35 px-1 py-0.5 rounded">/tv-receiver.html?cast=1</code>). Ao configurar um ID de receptor do Google Cast Console (<code>VITE_CAST_RECEIVER_ID</code>), a transmissão do YouTube passa a funcionar com <strong>1 toque e sem código</strong>. Enquanto isso, use o pareamento rápido abaixo!
                  </p>
                </div>
              )}
              {onStartTvCode && onConnectTvCode && (
                <div className="bg-emerald-950/25 border border-emerald-500/35 rounded-2xl p-4 space-y-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-white text-sm flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Qualquer Smart TV por Código</span>
                      </h4>
                      <p className="text-[11px] text-zinc-300 leading-relaxed">
                        Funciona em <strong>Samsung, LG, Roku, Fire TV, Android TV, Xbox</strong> e qualquer TV com navegador — mesmo quando o Chromecast não encontra a TV.
                      </p>
                    </div>
                  </div>

                  {tvPairingError && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-2.5 flex items-start gap-2 text-[11px] text-red-200">
                      <AlertCircle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                      <span>{tvPairingError}</span>
                    </div>
                  )}

                  {tvSessionCode ? (
                    <div className="bg-black/45 border border-emerald-500/30 rounded-2xl p-3.5 space-y-3">
                      <div className="flex flex-col sm:flex-row items-center gap-3">
                        {qrDataUrl && (
                          <img
                            src={qrDataUrl}
                            alt="QR Code para abrir na Smart TV"
                            className="w-28 h-28 rounded-xl bg-white p-1.5 shrink-0"
                          />
                        )}
                        <div className="flex-1 text-center sm:text-left min-w-0 space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                            Abra na Smart TV:
                          </p>
                          <p className="text-xs font-mono text-zinc-200 break-all">{tvShortUrl}</p>
                          <p className="text-[10px] text-zinc-400 pt-1">ou digite o código na TV:</p>
                          <div className="text-2xl font-black tracking-[0.18em] text-white tabular-nums">
                            {formattedCode}
                          </div>
                          <p className="text-[11px] text-amber-300 flex items-center justify-center sm:justify-start gap-1.5 pt-0.5">
                            <Loader2 className="w-3 h-3 animate-spin" />
                            <span>Aguardando a TV abrir o link...</span>
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          onClick={handleCopyUrl}
                          variant="outline"
                          className="flex-1 h-9 rounded-xl bg-white/5 hover:bg-white/10 border-white/15 text-xs font-semibold text-white cursor-pointer"
                        >
                          {copied ? <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 mr-1.5" />}
                          {copied ? 'Link copiado!' : 'Copiar link da TV'}
                        </Button>
                        <Button
                          type="button"
                          onClick={onDisconnectCast}
                          variant="ghost"
                          className="h-9 px-3 rounded-xl text-xs text-zinc-400 hover:text-white cursor-pointer"
                        >
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <form onSubmit={handleSubmitCode} className="flex gap-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={7}
                          value={inputCode}
                          onChange={(e) => setInputCode(e.target.value.replace(/[^\d\s]/g, '').slice(0, 7))}
                          placeholder="Código de 6 dígitos da TV"
                          className="flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-black/50 border border-white/15 text-white placeholder:text-zinc-500 text-sm font-mono tracking-widest focus:outline-none focus:border-emerald-400"
                        />
                        <Button
                          type="submit"
                          disabled={isConnectingCode || inputCode.replace(/\D/g, '').length !== 6}
                          className="h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shrink-0 cursor-pointer disabled:opacity-40"
                        >
                          {isConnectingCode ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              <span>Conectar</span>
                              <ArrowRight className="w-3.5 h-3.5 ml-1" />
                            </>
                          )}
                        </Button>
                      </form>
                      <button
                        type="button"
                        onClick={handleGenerateCode}
                        disabled={isStartingCode}
                        className="w-full h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-emerald-300 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {isStartingCode ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <QrCode className="w-3.5 h-3.5" />
                        )}
                        <span>Gerar link / QR Code para abrir na Smart TV</span>
                      </button>
                      <p className="text-[10px] text-zinc-400 text-center">
                        No navegador da Smart TV, acesse <span className="text-zinc-200 font-mono">{tvShortUrl}</span> para ver o código de 6 dígitos.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* Secondary in-app options */}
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
                  <p className="text-xs font-bold text-white truncate">Segunda Tela</p>
                  <p className="text-[10px] text-zinc-400 truncate">HDMI / Miracast</p>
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
          <div className="bg-zinc-900/60 border border-white/5 rounded-2xl p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-zinc-300 font-semibold text-xs">
              <Wifi className="w-4 h-4 text-blue-400" />
              <span>Por que minha TV pode não aparecer na busca?</span>
            </div>
            <ul className="text-[11px] text-zinc-400 space-y-1 list-disc list-inside leading-relaxed">
              <li><strong>Samsung (Tizen), LG (webOS) e Roku</strong> não usam Google Cast — use o <strong>código de 6 dígitos acima</strong> (funciona em todas!).</li>
              <li>Na busca automática, TV e aparelho devem estar no <strong>mesmo Wi-Fi</strong> (sem VPN nem rede de visitantes).</li>
              <li>Se estiver no <strong>iPhone/iPad</strong>, use <strong>Safari (AirPlay)</strong> ou o código de 6 dígitos.</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-end shrink-0">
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
