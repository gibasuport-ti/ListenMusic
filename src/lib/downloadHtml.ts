import { toast } from 'sonner';
import standaloneHtml from '../assets/listenmusic-apk.html?raw';

export function downloadStandaloneHtml() {
  try {
    if (!standaloneHtml || standaloneHtml.indexOf('<!DOCTYPE html>') === -1) {
      throw new Error('Conteúdo HTML inválido');
    }
    let html = standaloneHtml;
    try {
      const proto = window.location.protocol;
      const host = window.location.hostname || '';
      const isIapPreview = host.includes('ais-dev') || host.endsWith('.scf.usercontent.goog');
      if ((proto === 'http:' || proto === 'https:') && !isIapPreview) {
        const bridgeUrl = new URL('./yt-embed.html', window.location.href).href;
        html = html.replace(
          "var APP_YT_BRIDGE_URL = '';",
          `var APP_YT_BRIDGE_URL = ${JSON.stringify(bridgeUrl)};`
        );
      }
    } catch {
      // Ignore URL construction errors
    }
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ListenMusic-APK.html';
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    toast.success('Arquivo ListenMusic-APK.html baixado com sucesso!');
  } catch (error) {
    console.error('Erro ao gerar ListenMusic-APK.html:', error);
    toast.error('Não foi possível baixar o arquivo HTML.');
  }
}
