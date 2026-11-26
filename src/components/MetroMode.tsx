import React, { useState, useEffect } from 'react';
import { Train, CheckCircle2, Wifi, WifiOff, Sparkles, HardDrive, Play, Video, RefreshCw, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PWAInstallButton } from './PWAInstallButton';
import { isVideoCached, getAllCachedVideos } from '@/src/lib/videoCache';
import { useOnlineStatus } from '@/src/hooks/useOnlineStatus';
import { motion } from 'motion/react';
import { toast } from 'sonner';

interface MetroVideo {
  id: string;
  title: string;
  artist: string;
  videoUrl: string;
  duration: string;
  size: string;
  description: string;
  type: 'video';
  source: 'local';
}

const DEMO_METRO_VIDEOS: MetroVideo[] = [
  {
    id: 'metro-demo-1',
    title: 'Modo Metrô - Synthwave Vibes',
    artist: 'ListenMusic Originals',
    videoUrl: './videos/demo-metro.mp4',
    duration: '0:12',
    size: '130 KB',
    description: 'Visual vibrante otimizado para reprodução offline no metrô com áudio sintetizado.',
    type: 'video',
    source: 'local',
  },
  {
    id: 'metro-demo-2',
    title: 'Noite Urbana - Lo-Fi Beats',
    artist: 'Chill Station',
    videoUrl: './videos/lofi-city.mp4',
    duration: '0:14',
    size: '154 KB',
    description: 'Beats tranquilos para relaxar em viagens urbanas sem sinal de celular.',
    type: 'video',
    source: 'local',
  },
  {
    id: 'metro-demo-3',
    title: 'Viagem de Trem - Soundscape',
    artist: 'Metro Ambient',
    videoUrl: './videos/viagem-trem.mp4',
    duration: '0:15',
    size: '162 KB',
    description: 'Paisagem sonora relaxante gravada para deslocamentos e viagens.',
    type: 'video',
    source: 'local',
  },
];

export function MetroMode({ onPlay }: { onPlay: (song: any) => void }) {
  const isOnline = useOnlineStatus();
  const [cachedStatus, setCachedStatus] = useState<Record<string, boolean>>({});
  const [isSimulatingOffline] = useState(false);

  // Refresh cache status for all demo videos
  const checkAllCache = async () => {
    const statuses: Record<string, boolean> = {};
    for (const v of DEMO_METRO_VIDEOS) {
      statuses[v.videoUrl] = await isVideoCached(v.videoUrl);
    }
    setCachedStatus(statuses);
  };

  useEffect(() => {
    checkAllCache();
    const handleUpdate = () => checkAllCache();
    window.addEventListener('video-cache-updated', handleUpdate);
    return () => window.removeEventListener('video-cache-updated', handleUpdate);
  }, []);

  const totalSaved = Object.values(cachedStatus).filter(Boolean).length;

  const handlePlayVideo = (video: MetroVideo) => {
    onPlay({
      id: video.id,
      title: video.title,
      artist: video.artist,
      audioUrl: video.videoUrl,
      coverUrl: '',
      type: 'video',
      source: 'local',
    });
    toast.info(`Reproduzindo "${video.title}" no Modo Metrô`);
  };

  return (
    <div className="p-4 md:p-10 space-y-10 max-w-5xl mx-auto">
      {/* Header Banner */}
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950/70 via-indigo-950/40 to-zinc-950 border border-blue-500/20 p-6 md:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center space-x-2.5">
              <span className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-inner">
                <Train className="w-6 h-6" />
              </span>
              <span className="text-xs uppercase font-extrabold tracking-widest text-blue-400">
                Offline PWA Experience
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Modo Metrô & Offline
            </h1>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Assista aos seus vídeos favoritos sem depender de internet.
            </p>
          </div>

          <div className="flex flex-col gap-3 shrink-0">
            {/* PWA Install Button */}
            <PWAInstallButton />

            {/* Network State Badge */}
            <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-zinc-900/80 border border-white/5 backdrop-blur-md">
              <div className="flex items-center space-x-2">
                {isOnline && !isSimulatingOffline ? (
                  <Wifi className="w-4 h-4 text-emerald-400" />
                ) : (
                  <WifiOff className="w-4 h-4 text-amber-400 animate-pulse" />
                )}
                <span className="text-xs font-semibold text-zinc-300">
                  {isOnline && !isSimulatingOffline ? 'Rede Conectada' : 'Modo Offline Ativo'}
                </span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                isOnline && !isSimulatingOffline 
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              }`}>
                {isOnline && !isSimulatingOffline ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/5 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">{totalSaved} de {DEMO_METRO_VIDEOS.length}</div>
            <div className="text-xs text-zinc-400">Vídeos Salvos no Cache</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/5 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">Cache API</div>
            <div className="text-xs text-zinc-400">Armazenamento Navegador</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/5 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-white">CORS Liberado</div>
            <div className="text-xs text-zinc-400">Suporte Mobile</div>
          </div>
        </div>
      </div>

      {/* Video Catalogue Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Vídeos Disponíveis
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={checkAllCache}
            className="text-xs text-zinc-400 hover:text-white"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
            Atualizar Status
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMO_METRO_VIDEOS.map((video, idx) => {
            const isCached = cachedStatus[video.videoUrl] || false;

            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className={`relative rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                  isCached 
                    ? 'bg-zinc-900/80 border-emerald-500/30 shadow-lg shadow-emerald-950/20' 
                    : 'bg-zinc-900/40 border-white/10 hover:border-white/20'
                }`}
              >
                {/* Visual Header / Thumbnail Box */}
                <div className="relative aspect-video bg-zinc-950 flex items-center justify-center overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10" />
                  
                  {/* Video Icon & Graphic */}
                  <div className="w-16 h-16 rounded-2xl bg-zinc-800/80 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Video className="w-8 h-8 text-blue-400" />
                  </div>

                  {/* Play Button Overlay */}
                  <button
                    onClick={() => handlePlayVideo(video)}
                    className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Assistir agora"
                  >
                    <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </button>

                  {/* Cache Status Badge */}
                  <div className="absolute top-3 left-3 z-20">
                    {isCached ? (
                      <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[10px] font-bold backdrop-blur-md">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 fill-emerald-500/20" />
                        <span>Salvo Offline</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-zinc-400 text-[10px] font-medium backdrop-blur-md">
                        <span>{video.size}</span>
                      </span>
                    )}
                  </div>

                  {/* Duration Tag */}
                  <span className="absolute bottom-3 right-3 z-20 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-zinc-300">
                    {video.duration}
                  </span>
                </div>

                {/* Content Box */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-bold text-white text-base group-hover:text-blue-400 transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-xs text-zinc-400 font-medium mt-0.5">
                      {video.artist}
                    </p>
                    <p className="text-xs text-zinc-500 mt-2 line-clamp-2">
                      {video.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center gap-2">
                    <Button
                      onClick={() => handlePlayVideo(video)}
                      variant="outline"
                      size="sm"
                      className="w-full border-white/10 hover:bg-white/10 text-xs px-3"
                      title="Assistir agora"
                    >
                      <Play className="w-3.5 h-3.5 text-blue-400 fill-current" />
                      <span className="ml-2">Assistir</span>
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
