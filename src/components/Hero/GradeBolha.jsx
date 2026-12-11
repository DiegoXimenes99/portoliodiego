/* =====================================================================
   GRADE COM EFEITO BOLHA — só no topo (Hero)
   A grade é desenhada num <canvas>. Quando o mouse passa por cima,
   as linhas perto do cursor "incham" como uma bolha / lente.
   Ajustes rápidos: TAMANHO_CELULA, RAIO e FORCA abaixo.
   ===================================================================== */
import { useEffect, useRef } from 'react'

const TAMANHO_CELULA = 64 // tamanho de cada quadrado da grade (px)
const RAIO = 190 // tamanho da bolha (px)
const FORCA = 0.55 // quanto a bolha "incha" (0 a 1)
const COR_LINHA = 'rgba(255, 255, 255, 0.45)' // linhas brancas (fundo rosa)

export default function GradeBolha({ alvoRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const alvo = alvoRef.current
    if (!canvas || !alvo) return
    const ctx = canvas.getContext('2d')
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let largura = 0
    let altura = 0
    let raf = 0
    // posição real do mouse e posição suavizada da bolha
    const mouse = { x: -9999, y: -9999, dentro: false }
    const bolha = { x: -9999, y: -9999, forca: 0 }

    const redimensionar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      largura = canvas.clientWidth
      altura = canvas.clientHeight
      canvas.width = largura * dpr
      canvas.height = altura * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      desenhar()
    }

    // empurra o ponto para fora do centro da bolha (efeito lente)
    const deformar = (x, y) => {
      if (bolha.forca < 0.001) return [x, y]
      const dx = x - bolha.x
      const dy = y - bolha.y
      const d = Math.sqrt(dx * dx + dy * dy)
      if (d >= RAIO) return [x, y]
      const t = 1 - (d / RAIO) ** 2
      const f = t * t * FORCA * bolha.forca
      return [x + dx * f, y + dy * f]
    }

    const desenhar = () => {
      ctx.clearRect(0, 0, largura, altura)
      ctx.strokeStyle = COR_LINHA
      ctx.lineWidth = 1
      const passo = 6 // resolução da curva das linhas

      ctx.beginPath()
      // linhas verticais
      for (let x = 0; x <= largura; x += TAMANHO_CELULA) {
        const perto = Math.abs(x - bolha.x) < RAIO && bolha.forca > 0.001
        if (!perto) {
          ctx.moveTo(x + 0.5, 0)
          ctx.lineTo(x + 0.5, altura)
          continue
        }
        for (let y = 0; y <= altura; y += passo) {
          const [px, py] = deformar(x, y)
          y === 0 ? ctx.moveTo(px + 0.5, py) : ctx.lineTo(px + 0.5, py)
        }
      }
      // linhas horizontais
      for (let y = 0; y <= altura; y += TAMANHO_CELULA) {
        const perto = Math.abs(y - bolha.y) < RAIO && bolha.forca > 0.001
        if (!perto) {
          ctx.moveTo(0, y + 0.5)
          ctx.lineTo(largura, y + 0.5)
          continue
        }
        for (let x = 0; x <= largura; x += passo) {
          const [px, py] = deformar(x, y)
          x === 0 ? ctx.moveTo(px, py + 0.5) : ctx.lineTo(px, py + 0.5)
        }
      }
      ctx.stroke()

      // brilho suave da bolha
      if (bolha.forca > 0.01) {
        const g = ctx.createRadialGradient(bolha.x, bolha.y, RAIO * 0.2, bolha.x, bolha.y, RAIO)
        // bolha sem cor: só um leve brilho branco
        g.addColorStop(0, `rgba(255, 255, 255, ${0.12 * bolha.forca})`)
        g.addColorStop(0.7, `rgba(255, 255, 255, ${0.05 * bolha.forca})`)
        g.addColorStop(1, 'rgba(255, 255, 255, 0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(bolha.x, bolha.y, RAIO, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const animar = () => {
      raf = 0
      const alvoForca = mouse.dentro ? 1 : 0
      if (bolha.forca < 0.01 && mouse.dentro) {
        bolha.x = mouse.x
        bolha.y = mouse.y
      }
      bolha.x += (mouse.x - bolha.x) * 0.16
      bolha.y += (mouse.y - bolha.y) * 0.16
      bolha.forca += (alvoForca - bolha.forca) * 0.1
      desenhar()
      const parado =
        Math.abs(mouse.x - bolha.x) < 0.3 &&
        Math.abs(mouse.y - bolha.y) < 0.3 &&
        Math.abs(alvoForca - bolha.forca) < 0.005
      if (!parado) raf = requestAnimationFrame(animar)
    }
    const iniciar = () => {
      if (!raf && !reduzido) raf = requestAnimationFrame(animar)
    }

    const aoMover = (e) => {
      if (e.pointerType === 'touch') return
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.dentro = true
      iniciar()
    }
    const aoSair = () => {
      mouse.dentro = false
      iniciar()
    }

    const ro = new ResizeObserver(redimensionar)
    ro.observe(canvas)
    alvo.addEventListener('pointermove', aoMover)
    alvo.addEventListener('pointerleave', aoSair)

    return () => {
      ro.disconnect()
      alvo.removeEventListener('pointermove', aoMover)
      alvo.removeEventListener('pointerleave', aoSair)
      cancelAnimationFrame(raf)
    }
  }, [alvoRef])

  return <canvas ref={canvasRef} className="hero__grade" aria-hidden />
}
