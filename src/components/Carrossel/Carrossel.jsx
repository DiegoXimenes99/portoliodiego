/* =====================================================================
   CARROSSEL WARP — vitrine 3D das thumbnails
   Usa o componente src/components/ui/warp-carousel.tsx (Louis Studios),
   adaptado para mostrar imagens e com as cores da paleta.

   - Com thumbnails em artes-principais/thumbnails-youtube: mostra elas
   - Sem thumbnails ainda: mostra cartas com seus números (18K, 300+...)
   - Arraste, use ← →, ou clique nas laterais para girar
   - Clique na carta da frente (ou Enter) => abre ampliada no Lightbox
   ===================================================================== */
import { useState } from 'react'
import { WarpCarousel } from '@/components/ui/warp-carousel'
import { artes } from '../../data/artes.js'
import './Carrossel.css'

const INTERVALO = 4.5 // segundos entre cada giro automático

/* Fundos "mesh" das cartas, só com as cores da paleta */
const MESH = {
  azul: ['#001a5c', '#0032A8', '#001233', '#0032A8', '#1b4fd6', '#000c2e', '#0032A8', '#3a6cf0', '#FC3B7F', '#001a5c', '#0032A8', '#FEF1CF'],
  rosa: ['#3a0018', '#FC3B7F', '#7a0a35', '#FC3B7F', '#ff8fb6', '#0032A8', '#5c0a2c', '#FC3B7F', '#FEF1CF', '#2a0012', '#FC3B7F', '#0032A8'],
  misto: ['#0032A8', '#FC3B7F', '#001a5c', '#FEF1CF', '#FC3B7F', '#0032A8', '#001233', '#0032A8', '#FC3B7F', '#FEF1CF', '#0032A8', '#001a5c'],
}
const ROTACAO = [
  { mesh: MESH.azul, glow: '#3a6cf0' },
  { mesh: MESH.rosa, glow: '#FC3B7F' },
  { mesh: MESH.misto, glow: '#FC3B7F' },
]

/* Cartas de números (aparecem enquanto não houver thumbnails) */
const CARTAS_NUMEROS = [
  { title: 'Inscritos\nno canal', value: '18', unit: 'K', footer: 'YouTube · 3 anos', detail: 'ring', numeral: ['#FEF1CF', '#FC3B7F'], accent: '#FEF1CF', glow: '#3a6cf0', mesh: MESH.azul },
  { title: 'Thumbnails\ncriadas', value: '300', unit: '+', footer: 'Feitas no Photoshop', detail: 'wave', numeral: ['#ffffff', '#FEF1CF'], accent: '#FEF1CF', glow: '#FC3B7F', mesh: MESH.rosa },
  { title: 'Vídeos\neditados', value: '300', unit: '+', footer: 'Premiere · After Effects', detail: 'cross', labels: ['Timeline', 'in', 'out'], numeral: ['#FEF1CF', '#ffffff'], accent: '#FEF1CF', glow: '#3a6cf0', mesh: MESH.misto },
  { title: 'Anos de\nPhotoshop', value: '15', unit: 'anos', footer: 'Sem curso, só prática', detail: 'slider', labels: ['Hobby', 'Ofício'], numeral: ['#FC3B7F', '#FEF1CF'], accent: '#FC3B7F', glow: '#FC3B7F', mesh: MESH.azul },
  { title: 'Views no\nvídeo top', value: '80', unit: 'K', footer: '20+ min no After Effects', detail: 'ring', numeral: ['#ffffff', '#FC3B7F'], accent: '#FC3B7F', glow: '#FC3B7F', mesh: MESH.rosa },
]

// quebra o título em até 2 linhas para caber na carta
function duasLinhas(texto, max = 20) {
  if (texto.length <= max) return texto
  const corte = texto.lastIndexOf(' ', max)
  if (corte <= 0) return texto.slice(0, max)
  const resto = texto.slice(corte + 1)
  return texto.slice(0, corte) + '\n' + (resto.length > max ? resto.slice(0, max - 1) + '…' : resto)
}

// Montado uma vez só (fora do componente): se a lista fosse recriada a cada
// giro, o carrossel reiniciaria a cena 3D inteira.
const thumbs = artes.filter((a) => a.pasta === 'thumbnails-youtube')
const lista = thumbs.length ? thumbs : artes
const temArtes = lista.length > 0
const cartas = temArtes
  ? lista.map((a, i) => ({
      title: duasLinhas(a.titulo || 'Thumbnail'),
      value: String(i + 1).padStart(2, '0'),
      footer: a.categoria,
      image: a.url,
      ...ROTACAO[i % ROTACAO.length],
    }))
  : CARTAS_NUMEROS

export default function Carrossel({ onAbrir }) {
  const [atual, setAtual] = useState(0)
  const arteAtual = temArtes ? lista[atual % lista.length] : null

  return (
    <div className="warp3d">
      <div className="warp3d__palco">
        <WarpCarousel
          cards={cartas}
          cardHeight={144}
          onIndexChange={setAtual}
          onCardClick={(i) => temArtes && onAbrir(lista, i)}
          autoplay
          interval={INTERVALO}
          step={1}
          background="#FEF1CF"
          warp={1}
          font="'Inter Tight', system-ui, sans-serif"
          ariaLabel="Thumbnails em destaque"
          style={{ width: '100%', height: 'clamp(300px, 46vw, 700px)' }}
        />
      </div>

      {/* barra de informações da carta da frente */}
      <div className="warp3d__info">
        {arteAtual ? (
          <>
            <span className="warp3d__num">
              <b>{String((atual % lista.length) + 1).padStart(2, '0')}</b> / {String(lista.length).padStart(2, '0')}
            </span>
            <button className="botao botao--cheio warp3d__ampliar" onClick={() => onAbrir(lista, atual % lista.length)}>
              Ampliar <span aria-hidden>↗</span>
            </button>
          </>
        ) : (
          <span className="warp3d__dica">
            Coloque suas thumbnails em <code>artes-principais/thumbnails-youtube/</code> e elas aparecem aqui
          </span>
        )}
      </div>
      <p className="warp3d__ajuda">Arraste · ← → no teclado · clique na carta da frente para ampliar</p>
    </div>
  )
}
