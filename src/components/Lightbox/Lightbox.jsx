/* =====================================================================
   LIGHTBOX — visualização da arte em tamanho ampliado
   Teclado: ← → navegam | Esc fecha | No celular: arraste para os lados
   ===================================================================== */
import { useEffect, useRef } from 'react'
import './Lightbox.css'

export default function Lightbox({ lista, indice, onMudar, onFechar }) {
  const arte = lista[indice]
  const total = lista.length
  const toqueX = useRef(null)

  const anterior = () => onMudar((indice - 1 + total) % total)
  const proxima = () => onMudar((indice + 1) % total)

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') onFechar()
      if (e.key === 'ArrowLeft') anterior()
      if (e.key === 'ArrowRight') proxima()
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  })

  // Pré-carrega a próxima imagem
  useEffect(() => {
    const prox = lista[(indice + 1) % total]
    if (prox) new Image().src = prox.url
  }, [indice, lista, total])

  const inicioToque = (e) => (toqueX.current = e.touches[0].clientX)
  const fimToque = (e) => {
    if (toqueX.current === null) return
    const dx = e.changedTouches[0].clientX - toqueX.current
    if (Math.abs(dx) > 50) (dx > 0 ? anterior : proxima)()
    toqueX.current = null
  }

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={arte.titulo}
      onClick={(e) => e.target === e.currentTarget && onFechar()}
      onTouchStart={inicioToque}
      onTouchEnd={fimToque}
    >
      <div className="lightbox__topo">
        <span className="lightbox__contador">
          <b>{String(indice + 1).padStart(2, '0')}</b> / {String(total).padStart(2, '0')}
        </span>
        <span className="lightbox__cat">{arte.categoria}</span>
        <button className="lightbox__fechar" onClick={onFechar} aria-label="Fechar">
          ✕
        </button>
      </div>

      <div className="lightbox__palco" onClick={(e) => e.target === e.currentTarget && onFechar()}>
        {total > 1 && (
          <button className="lightbox__seta lightbox__seta--esq" onClick={anterior} aria-label="Anterior">
            ←
          </button>
        )}

        {arte.tipo === 'video' ? (
          // motion graphics: toca o vídeo aqui mesmo
          <video
            key={arte.id}
            className="lightbox__img lightbox__video"
            src={arte.video}
            poster={arte.url}
            controls
            autoPlay
            loop
            playsInline
            preload="auto"
          />
        ) : (
          <img key={arte.id} className="lightbox__img" src={arte.url} alt={arte.titulo} />
        )}

        {total > 1 && (
          <button className="lightbox__seta lightbox__seta--dir" onClick={proxima} aria-label="Próxima">
            →
          </button>
        )}
      </div>

      <div className="lightbox__info">
        <div>
          <h3>{arte.titulo}</h3>
          {arte.descricao && <p>{arte.descricao}</p>}
        </div>
        <div className="lightbox__acoes">
          {arte.views && <span className="lightbox__views">{arte.views} views</span>}
          {arte.link && (
            <a href={arte.link} target="_blank" rel="noreferrer" className="lightbox__link">
              Assistir vídeo ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
