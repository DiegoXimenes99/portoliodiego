/* =====================================================================
   MARCA — efeito "marca-texto" (highlighter) que pinta o fundo da
   palavra quando ela aparece na tela.

   Uso direto:   <Marca>texto</Marca>
                 <Marca cor="azul">texto</Marca>
                 <Marca tipo="sublinhado">texto</Marca>

   Uso nos textos do perfil.js:  escreva ==palavra== que ela é destacada.
   ===================================================================== */
import { Fragment, useEffect, useRef, useState } from 'react'
import './Marca.css'

export function Marca({ children, cor = 'rosa', tipo = 'fundo', atraso = 0 }) {
  const ref = useRef(null)
  const [ativo, setAtivo] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setAtivo(true), atraso)
          io.disconnect()
        }
      },
      { threshold: 0.8 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [atraso])

  return (
    <span ref={ref} className={`marca marca--${cor} marca--${tipo} ${ativo ? 'marca--on' : ''}`}>
      {children}
    </span>
  )
}

/* Converte "texto com ==destaque==" em texto + <Marca> */
export function TextoMarcado({ texto, cor, tipo }) {
  const partes = texto.split(/==(.+?)==/g)
  return partes.map((p, i) =>
    i % 2 ? (
      <Marca key={i} cor={cor} tipo={tipo} atraso={i * 120}>
        {p}
      </Marca>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    )
  )
}
