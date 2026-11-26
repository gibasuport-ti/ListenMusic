import React, { useState } from 'react';
import { usePWAInstall } from '@/src/hooks/usePWAInstall';
import { DownloadCloud, Smartphone, X, Check, Share, PlusSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const PWAInstallButton: React.FC<{ className?: string; compact?: boolean }> = ({ 
  className = '',
  compact = false 
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // If already running as an installed PWA on home screen, hide
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop flow
  if (isInstallable) {
    return (
      <Button
        onClick={install}
        size={compact ? "sm" : "default"}
        className={`bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium shadow-lg shadow-blue-500/20 border border-blue-400/30 transition-all ${className}`}
      >
        <DownloadCloud className="w-4 h-4 mr-2" />
        {compact ? "Instalar App" : "Instalar App (Offline / Metrô)"}
      </Button>
    );
  }

  // iOS Safari flow (beforeinstallprompt is not supported by WebKit)
  if (isIOS) {
    return (
      <>
        <Button
          onClick={() => setShowIOSGuide(true)}
          size={compact ? "sm" : "default"}
          variant="outline"
          className={`border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 text-xs ${className}`}
        >
          <Smartphone className="w-3.5 h-3.5 mr-1.5 text-blue-400" />
          Instalar no iPhone
        </Button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-2xl bg-zinc-950 border border-zinc-800 p-6 shadow-2xl relative text-left">
              <button 
                onClick={() => setShowIOSGuide(false)}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
                <Smartphone className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-bold text-white">Instalar no iPhone / iPad</h3>
              <p className="mt-1 text-xs text-zinc-400">
                Adicione o ListenMusic à tela de início para assistir seus vídeos no metrô sem internet:
              </p>

              <div className="mt-4 space-y-3 text-sm text-zinc-300">
                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-zinc-900 border border-zinc-800/80">
                  <Share className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">1. Toque em Compartilhar</span>
                    <p className="text-xs text-zinc-400">No botão central da barra inferior do Safari.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-2.5 rounded-xl bg-zinc-900 border border-zinc-800/80">
                  <PlusSquare className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">2. Adicionar à Tela de Início</span>
                    <p className="text-xs text-zinc-400">Role a lista para baixo e selecione esta opção.</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium"
              >
                Entendi
              </Button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
