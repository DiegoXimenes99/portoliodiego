/* =====================================================================
   INFORMAÇÕES EXTRAS DAS ARTES (OPCIONAL)
   ---------------------------------------------------------------------
   Por padrão o título de cada arte vem do NOME DO ARQUIVO:
     "01-minecraft-hardcore.jpg"  ->  "Minecraft Hardcore"

   Se quiser um título diferente, uma descrição ou um link para o vídeo,
   adicione aqui usando o caminho do arquivo dentro de artes-principais.

   VÍDEOS: depois de colocar um vídeo novo, rode  npm run videos
   Campos extras:  ordem: 1     → posição na pasta
                   capa: 12     → (vídeo) usa o segundo 12 como capa
   ===================================================================== */

export const artesInfo = {
  // Exemplo (apague o // para ativar):
  // 'thumbnails-youtube/01-meu-video.jpg': {
  //   titulo: 'Sobrevivi 100 dias',
  //   descricao: 'Thumbnail com 12% de CTR. Feita no Photoshop.',
  //   link: 'https://youtu.be/xxxx',
  //   views: '80K',
  // },

  // ---------- Motion graphics (vídeos) ----------
  'motion-graphics/live_comeco.mp4': {
    titulo: 'Tela de início de live',
    descricao: 'Animação de abertura para as lives do canal, com frases que se escrevem sozinhas.',
    ordem: 1,
    capa: 9,
  },
  'motion-graphics/live_chat.mp4': {
    titulo: 'Overlay de chat da live',
    descricao: 'Moldura animada para a câmera/chat, com o nome do canal correndo ao fundo.',
    ordem: 2,
    capa: 8,
  },
  'motion-graphics/trocade.mp4': {
    titulo: 'Transição de cena',
    descricao: 'Transição em tipografia cinética para trocar de cena durante a live.',
    ordem: 3,
    capa: 6,
  },
  'motion-graphics/final.mp4': {
    titulo: 'Tela final de live',
    descricao: 'Encerramento animado das lives, no mesmo estilo de grade dos outros overlays.',
    ordem: 4,
    capa: 20,
  },
}
