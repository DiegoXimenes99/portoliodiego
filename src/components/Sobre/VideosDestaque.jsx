/* =====================================================================
   VÍDEOS EM DESTAQUE — mesmo carrossel Warp das thumbnails
   (src/components/ui/warp-carousel.tsx), agora com os vídeos.

   - 1º card: o vídeo mais visto (perfil.videoDestaque)
   - depois:  perfil.videosReferencia
   - arraste / ← → / gira sozinho; clique na carta da frente = assiste
   - embaixo: texto, números e botões do vídeo que está na frente
   ===================================================================== */
import { useState } from 'react'
import { WarpCarousel } from '@/components/ui/warp-carousel'
import { perfil } from '../../config/perfil.js'
import { buscarArte } from '../../data/artes.js'
import { abrirVideo, idDoYoutube } from '../ui/PlayerVideo.jsx'
import './VideosDestaque.css'

const INTERVALO = 6 // segundos entre cada giro automático

const capaDoYoutube = (link) => `https://i.ytimg.com/vi/${idDoYoutube(link)}/maxresdefault.jpg`
const capaDe = (img, link) => (img ? (/^https?:/.test(img) ? img : buscarArte(img)) : capaDoYoutube(link))

// mesh (aparece só enquanto a thumbnail carrega) + cor do brilho, alternando
const MESH_AZUL = ['#001a5c', '#0032A8', '#001233', '#0032A8', '#1b4fd6', '#000c2e', '#0032A8', '#3a6cf0', '#FC3B7F', '#001a5c', '#0032A8', '#FEF1CF']
const MESH_ROSA = ['#3a0018', '#FC3B7F', '#7a0a35', '#FC3B7F', '#ff8fb6', '#0032A8', '#5c0a2c', '#FC3B7F', '#FEF1CF', '#2a0012', '#FC3B7F', '#0032A8']

// Montado uma vez só (fora do componente) para o carrossel não reiniciar a cena 3D
const v = perfil.videoDestaque
const lista = [
  { ...v, principal: true, selo: 'Vídeo mais visto', capa: capaDe(v.imagem, v.link) },
  ...(perfil.videosReferencia ?? []).map((x) => ({ ...x, capa: capaDe(x.imagem, x.link) })),
].filter((x) => idDoYoutube(x.link))

// card completo (em pé): etiqueta, thumbnail com play, número, título e rodapé
const cartas = lista.map((x, i) => ({
  label: x.selo || 'Edição',
  title: x.titulo,
  value: x.principal ? x.views : '',
  unit: x.principal ? 'views' : '',
  footer: x.principal ? `${x.duracao} · ${x.ferramenta} · edição 100% minha` : x.rodape || 'Edição 100% minha',
  image: x.capa,
  accent: i % 2 ? '#0032A8' : '#FC3B7F',
  numeral: ['#FC3B7F', '#FEF1CF'],
  mesh: i % 2 ? MESH_ROSA : MESH_AZUL,
  glow: i % 2 ? '#FC3B7F' : '#3a6cf0',
}))

const indice = (n) => ((n % lista.length) + lista.length) % lista.length

export default function VideosDestaque() {
  const [atual, setAtual] = useState(0)
  if (!lista.length) return null

  const i = indice(atual)
  const x = lista[i]

  return (
    <div className="videos revelar">
      <div className="videos__cabecalho">
        <span className="etiqueta">
          <b>▶</b> Vídeos que eu editei
        </span>
        <span className="videos__contador">
          <b>{String(i + 1).padStart(2, '0')}</b> / {String(lista.length).padStart(2, '0')}
        </span>
      </div>

      <div className="videos__palco">
        <WarpCarousel
          cards={cartas}
          onIndexChange={setAtual}
          onCardClick={(n) => abrirVideo(lista[indice(n)].link, lista[indice(n)].titulo)}
          autoplay
          interval={INTERVALO}
          step={1}
          background="#FEF1CF"
          warp={1}
          font="'Inter Tight', system-ui, sans-serif"
          ariaLabel="Vídeos editados por mim"
          style={{ width: '100%', height: 'clamp(400px, 46vw, 660px)' }}
        />
      </div>

      {/* ---------- TEXTO + BOTÕES DO VÍDEO DA FRENTE ---------- */}
      <div className="videos__info" key={i}>
        {x.descricao && <p>{x.descricao}</p>}
        <div className="videos__botoes">
          <button className="botao botao--cheio" onClick={() => abrirVideo(x.link, x.titulo)}>
            Assistir aqui <span aria-hidden>▶</span>
          </button>
          <a className="botao" href={x.link} target="_blank" rel="noreferrer">
            Abrir no YouTube <span aria-hidden>↗</span>
          </a>
        </div>
      </div>

      <p className="videos__ajuda">Arraste · ← → no teclado · clique no vídeo da frente para assistir</p>
    </div>
  )
}
