/* =====================================================================
   ANOTAÇÕES À MÃO — setas, círculos e moldura com notas
   Tudo se "desenha sozinho" quando aparece na tela.

   <Anotacao texto="Inter Tight" w={150} h={70} de="topo-dir" para="baixo-esq" />
      Seta curva desenhada à mão + texto escrito à mão (fonte Caveat).
      de / para: 'topo-esq' 'topo' 'topo-dir' 'esq' 'dir' 'baixo-esq' 'baixo' 'baixo-dir'
      (o texto fica no ponto "de", a ponta da seta no ponto "para")

   <Circulo style={{ left, top, width, height }} />
      Elipse desenhada à mão com uma estrelinha brilhando.

   <MolduraAnotada foto="foto.jpg" notas={[...6 textos]} />
      Foto com moldura de traços à mão + 6 notas com setas em volta.
   ===================================================================== */
import { useEffect, useRef, useState } from 'react'
import './Anotacoes.css'

const PONTOS = {
  'topo-esq': [0, 0],
  topo: [0.5, 0],
  'topo-dir': [1, 0],
  esq: [0, 0.5],
  dir: [1, 0.5],
  'baixo-esq': [0, 1],
  baixo: [0.5, 1],
  'baixo-dir': [1, 1],
}

/* aparece na tela => true (uma vez só) */
function useVisivel(limite = 0.4) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true)
          io.disconnect()
        }
      },
      { threshold: limite }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [limite])
  return [ref, visivel]
}

/* ---------------------------------------------------------------------
   SETA + TEXTO
   --------------------------------------------------------------------- */
export function Anotacao({
  texto,
  w = 140,
  h = 70,
  de = 'topo-esq',
  para = 'baixo-dir',
  curva = 0.35, // quanto a seta curva (negativo = curva para o outro lado)
  cor = 'var(--azul)',
  atraso = 0, // ms
  className = '',
  style,
}) {
  const [ref, visivel] = useVisivel(0.3)
  const m = 6
  const [ax, ay] = PONTOS[de]
  const [bx, by] = PONTOS[para]
  const x1 = m + ax * (w - 2 * m)
  const y1 = m + ay * (h - 2 * m)
  const x2 = m + bx * (w - 2 * m)
  const y2 = m + by * (h - 2 * m)
  const dx = x2 - x1
  const dy = y2 - y1
  const cx = (x1 + x2) / 2 - dy * curva
  const cy = (y1 + y2) / 2 + dx * curva
  const ang = Math.atan2(y2 - cy, x2 - cx)
  const ponta = (a) => [x2 - 11 * Math.cos(ang + a), y2 - 11 * Math.sin(ang + a)]
  const [p1x, p1y] = ponta(0.5)
  const [p2x, p2y] = ponta(-0.5)

  // onde o texto encosta no começo da seta
  // (com um respiro, para a seta nunca passar por cima das letras)
  let ancora = 'translate(-50%, calc(-100% - 8px))'
  if (ay === 1) ancora = 'translate(-50%, 8px)'
  if (ay === 0.5) ancora = ax === 0 ? 'translate(calc(-100% - 10px), -50%)' : 'translate(10px, -50%)'

  return (
    <span
      ref={ref}
      className={`anot ${visivel ? 'anot--on' : ''} ${className}`}
      style={{ width: w, height: h, color: cor, '--atraso': `${atraso}ms`, ...style }}
      aria-hidden
    >
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="anot__svg">
        <path pathLength="1" d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`} />
        <path pathLength="1" className="anot__ponta" d={`M${p1x} ${p1y} L${x2} ${y2} L${p2x} ${p2y}`} />
      </svg>
      <span className="anot__texto" style={{ left: x1, top: y1, transform: ancora }}>
        {texto}
      </span>
    </span>
  )
}

/* ---------------------------------------------------------------------
   CÍRCULO À MÃO + ESTRELINHA
   --------------------------------------------------------------------- */
// laço aberto que passa do ponto inicial, como feito à mão (em caixa 200 x 100)
const LACO = [
  ['M', 34, 84],
  ['C', 2, 70, 4, 22, 70, 10],
  ['C', 128, 0, 196, 14, 197, 46],
  ['C', 198, 80, 132, 96, 76, 92],
  ['C', 38, 89, 10, 74, 14, 52],
  ['C', 17, 36, 40, 24, 64, 20],
]

export function Circulo({ cor = 'var(--azul)', estrela = true, atraso = 0, className = '', style }) {
  const [ref, visivel] = useVisivel(0.3)
  const [tam, setTam] = useState({ w: 200, h: 100 })

  // redesenha o laço no tamanho real (assim o traço não fica deformado)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setTam({ w: el.clientWidth || 200, h: el.clientHeight || 100 }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])

  const sx = tam.w / 200
  const sy = tam.h / 100
  const d = LACO.map(([cmd, ...n]) => cmd + n.map((v, i) => (i % 2 ? v * sy : v * sx).toFixed(1)).join(' ')).join(' ')

  return (
    <span
      ref={ref}
      className={`circulo ${visivel ? 'anot--on' : ''} ${className}`}
      style={{ color: cor, '--atraso': `${atraso}ms`, ...style }}
      aria-hidden
    >
      <svg viewBox={`0 0 ${tam.w} ${tam.h}`} className="circulo__svg">
        <path pathLength="1" d={d} />
      </svg>
      {estrela && (
        <svg viewBox="-12 -12 24 24" className="circulo__estrela">
          <path d="M0 -11 Q1.6 -1.6 11 0 Q1.6 1.6 0 11 Q-1.6 1.6 -11 0 Q-1.6 -1.6 0 -11Z" />
        </svg>
      )}
    </span>
  )
}

/* ---------------------------------------------------------------------
   MOLDURA COM NOTAS (foto)
   --------------------------------------------------------------------- */
// posição de cada uma das 6 notas em volta da foto
const SLOTS = [
  { de: 'topo-esq', para: 'baixo-dir', w: 84, h: 62, curva: -0.35, style: { left: -76, top: -60 } },
  { de: 'topo-dir', para: 'baixo-esq', w: 84, h: 62, curva: 0.35, style: { right: -76, top: -60 } },
  { de: 'topo-esq', para: 'baixo-dir', w: 92, h: 44, curva: 0.3, style: { left: -94, top: '34%' } },
  { de: 'baixo-dir', para: 'topo-esq', w: 92, h: 44, curva: 0.3, style: { right: -94, top: '56%' } },
  { de: 'baixo-esq', para: 'topo-dir', w: 84, h: 62, curva: 0.35, style: { left: -76, bottom: -60 } },
  { de: 'baixo-dir', para: 'topo-esq', w: 84, h: 62, curva: -0.35, style: { right: -76, bottom: -60 } },
]

export function MolduraAnotada({ foto, alt = '', notas = [], cor = 'var(--azul)' }) {
  const [ref, visivel] = useVisivel(0.3)
  const [erro, setErro] = useState(!foto)

  return (
    <div className="moldura" style={{ color: cor }}>
      <div ref={ref} className={`moldura__foto ${visivel ? 'anot--on' : ''}`}>
        <div className="moldura__img">
          {!erro ? (
            <img src={foto} alt={alt} loading="lazy" onError={() => setErro(true)} />
          ) : (
            <div className="moldura__vazia">
              <span>sua foto aqui</span>
              <code>public/foto.jpg</code>
            </div>
          )}
        </div>

        {/* traços da moldura (dois por lado, passando dos cantos) */}
        <span className="moldura__traco moldura__traco--topo" />
        <span className="moldura__traco moldura__traco--topo2" />
        <span className="moldura__traco moldura__traco--dir" />
        <span className="moldura__traco moldura__traco--dir2" />
        <span className="moldura__traco moldura__traco--base" />
        <span className="moldura__traco moldura__traco--base2" />
        <span className="moldura__traco moldura__traco--esq" />
        <span className="moldura__traco moldura__traco--esq2" />

        {notas.slice(0, 6).map((n, i) => (
          <Anotacao
            key={n}
            texto={n}
            cor={cor}
            atraso={900 + i * 180}
            className={`moldura__nota moldura__nota--${i}`}
            {...SLOTS[i]}
          />
        ))}
      </div>
    </div>
  )
}
