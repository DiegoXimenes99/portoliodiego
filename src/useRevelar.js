import { useEffect } from 'react'

// Faz os elementos com a classe "revelar" aparecerem suavemente ao rolar.
export function useRevelar() {
  useEffect(() => {
    const observar = () => {
      const io = new IntersectionObserver(
        (entradas) =>
          entradas.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('visivel')
              io.unobserve(e.target)
            }
          }),
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      )
      document.querySelectorAll('.revelar:not(.visivel)').forEach((el) => io.observe(el))
      return io
    }

    let io = observar()
    // Reobserva quando a galeria muda de filtro (novos elementos)
    const mo = new MutationObserver(() => {
      io.disconnect()
      io = observar()
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
