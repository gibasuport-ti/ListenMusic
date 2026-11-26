import { useState, useEffect } from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Music, Loader2, ShieldCheck, WifiOff, HardDrive, FileCode } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { downloadStandaloneHtml } from '@/src/lib/downloadHtml';

export function Auth() {
  const { loginWithGoogle, continueAsGuest } = useAuth();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogin = async () => {
    if (!isOnline) {
      toast.info("Você está offline. Entrando automaticamente no Modo Offline.");
      continueAsGuest();
      return;
    }

    setIsLoggingIn(true);
    try {
      await loginWithGoogle();
    } catch (error: any) {
      console.error("Login error:", error);
      if (error.code === 'auth/popup-blocked') {
        toast.error("O popup de login foi bloqueado pelo seu navegador. Por favor, permita popups para este site.");
      } else {
        toast.error("Erro ao entrar com Google. Tente novamente ou use o Modo Offline.");
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] text-white p-6 overflow-hidden relative">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center space-y-8 max-w-md w-full z-10 bg-white/5 backdrop-blur-2xl p-8 md:p-12 rounded-[40px] border border-white/10 shadow-2xl"
      >
        <div className="flex flex-col items-center space-y-4">
          <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-600/20">
            <Music className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-white">ListenMusic</h1>
        </div>
        
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-white tracking-tight">Sua música, seu jeito.</h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Acesse suas faixas favoritas, faça uploads locais e reproduza 100% offline no seu dispositivo.
          </p>
        </div>

        {!isOnline && (
          <div className="w-full p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center gap-3 text-amber-300 text-xs font-semibold">
            <WifiOff className="w-4 h-4 shrink-0 text-amber-400" />
            <span>Sem internet detectada. Use o Modo Offline para ouvir suas músicas salvas.</span>
          </div>
        )}

        <div className="w-full space-y-3">
          <Button 
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-2xl text-base transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center space-x-3 h-auto"
          >
            {isLoggingIn ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5 bg-white rounded-full p-0.5" alt="" />
                <span>Entrar com Google</span>
              </>
            )}
          </Button>

          <Button 
            onClick={continueAsGuest}
            variant="outline"
            className="w-full bg-white/5 hover:bg-white/10 border-white/15 text-white font-bold py-5 rounded-2xl text-sm transition-all flex items-center justify-center space-x-2.5 h-auto active:scale-98"
          >
            <HardDrive className="w-4 h-4 text-emerald-400" />
            <span>Usar Modo Offline (Sem Login)</span>
          </Button>

          <button
            type="button"
            onClick={downloadStandaloneHtml}
            className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-semibold py-3.5 px-4 rounded-2xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <FileCode className="w-4 h-4 text-blue-400" />
            <span>Baixar HTML Completo para APK</span>
          </button>

          <div className="flex items-center justify-center space-x-2 text-zinc-500 pt-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Armazenamento 100% Local no Navegador</span>
          </div>
        </div>

        <p className="text-[10px] text-zinc-600 text-center font-medium max-w-[240px] leading-relaxed">
          Ao entrar, você concorda com nossos <span className="text-zinc-400 hover:text-blue-400 cursor-pointer transition-colors">Termos de Uso</span> e <span className="text-zinc-400 hover:text-blue-400 cursor-pointer transition-colors">Políticas de Privacidade</span>.
        </p>
      </motion.div>

      {/* Footer Branding */}
      <div className="absolute bottom-10 text-zinc-700 text-[10px] font-bold uppercase tracking-[0.3em]">
        ListenMusic &copy; 2026
      </div>
    </div>
  );
}
