/* =====================================================================
   PLAYER DO YOUTUBE — assistir o vídeo sem sair do portfólio
   ---------------------------------------------------------------------
   - <PlayerYoutube link="..." />   → iframe do YouTube (sem cookies)
   - <ModalVideo />                 → janela por cima do site; abre com
                                       abrirVideo(link) de qualquer lugar
   ===================================================================== */
import { useEffect, useState } from 'react'
import './PlayerVideo.css'

/* pega o ID de qualquer formato de link do YouTube */
export function idDoYoutube(link = '') {
  const m = link.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return m ? m[1] : ''
}

export function PlayerYoutube({ link, titulo = 'Vídeo do YouTube', autoplay = true }) {
  const id = idDoYoutube(link)
  if (!id) return null
  const src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1${autoplay ? '&autoplay=1' : ''}`
  return (
    <iframe
      className="player-yt"
      src={src}
      title={titulo}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  )
}

/* chama de qualquer componente: abrirVideo(perfil.videoDestaque.link) */
export function abrirVideo(link, titulo) {
  window.dispatchEvent(new CustomEvent('abrir-video', { detail: { link, titulo } }))
}

export function ModalVideo() {
  const [video, setVideo] = useState(null)

  useEffect(() => {
    const abrir = (e) => setVideo(e.detail)
    window.addEventListener('abrir-video', abrir)
    return () => window.removeEventListener('abrir-video', abrir)
  }, [])

  useEffect(() => {
    if (!video) return
    const tecla = (e) => e.key === 'Escape' && setVideo(null)
    window.addEventListener('keydown', tecla)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', tecla)
      document.body.style.overflow = ''
    }
  }, [video])

  if (!video) return null

  return (
    <div className="modal-video" role="dialog" aria-modal="true" aria-label={video.titulo} onClick={() => setVideo(null)}>
      <div className="modal-video__caixa" onClick={(e) => e.stopPropagation()}>
        <PlayerYoutube link={video.link} titulo={video.titulo} />
      </div>
      <button className="modal-video__fechar" onClick={() => setVideo(null)} aria-label="Fechar vídeo">
        ✕
      </button>
    </div>
  )
}
