import { useEffect, useState } from 'react'

// Largura das pastas de vidro: tamanho máximo no desktop, encolhe no celular.
export function useLargura(maximo = 340, margem = 40) {
  const calcular = () =>
    Math.min(maximo, (typeof window === 'undefined' ? 1200 : window.innerWidth) - margem)
  const [largura, setLargura] = useState(calcular)

  useEffect(() => {
    let t
    const aoMudar = () => {
      clearTimeout(t)
      t = setTimeout(() => setLargura(calcular()), 150)
    }
    window.addEventListener('resize', aoMudar)
    return () => window.removeEventListener('resize', aoMudar)
  }, [maximo, margem])

  return largura
}
