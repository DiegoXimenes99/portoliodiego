/* =====================================================================
   MARKER WORDMARK — nome escrito à mão com pincel/marcador
   Baseado no "MarkerWordmarkFooter" (21st.dev). Daqui foi aproveitado só o
   efeito do letreiro (o rodapé com colunas de links ficou de fora).

   [portfólio] Mudanças em relação ao original:
   - Letras novas desenhadas no mesmo traço: i, g, o, p, v, b, t
     (o original só tinha k, e, d, h, a, r, s, w) + espaço
   - Letras com descendente (g, p) e cor por linha
   - Virou um componente solto (MarkerWordmark) para usar no Hero
   - Cores configuráveis: tinta por linha e cor do "recorte" (= cor do fundo)

   Efeitos (iguais ao original):
   - As letras se desenham traço a traço ao aparecer
   - Cada letra é uma mola: inclina e sobe em direção ao mouse
   - Clique e arraste uma letra: ela segue o mouse e volta balançando
   - Clique perto das letras: elas dão um "pulo"
   ===================================================================== */
import { useEffect, useRef, useState, type CSSProperties } from "react"

// #region letreiro
export interface Glyph {
  d: string
  w: number
  /** tem haste para cima (d, b, t, i...) */
  asc: boolean
  /** tem perna para baixo (g, p) */
  desc?: boolean
}

/** Traço de marcador, linha de base y = 0, altura-x 112, ascendente 196, descendente ~84. */
export const GLYPHS: Record<string, Glyph> = {
  // --- originais ---
  k: { d: "M12 -196 L4 0 M90 -112 L12 -46 M40 -72 L96 0", w: 100, asc: true },
  e: {
    d: "M12 -58 L96 -68 C96 -104 74 -116 52 -116 C26 -116 8 -92 8 -58 C8 -24 28 0 56 0 C78 0 92 -12 100 -28",
    w: 108,
    asc: false,
  },
  d: {
    d: "M96 -60 C96 -98 76 -112 54 -112 C26 -112 8 -90 8 -56 C8 -22 26 0 54 0 C78 0 94 -16 96 -60 M100 -196 L94 0",
    w: 108,
    asc: true,
  },
  h: { d: "M12 -196 L5 0 M10 -66 C20 -104 44 -114 64 -114 C88 -114 98 -94 96 -58 L93 0", w: 104, asc: true },
  a: {
    d: "M96 -60 C96 -98 76 -112 54 -112 C26 -112 8 -90 8 -56 C8 -22 26 0 54 0 C78 0 94 -16 96 -60 M100 -112 L94 0",
    w: 108,
    asc: false,
  },
  r: { d: "M10 -112 L5 0 M10 -62 C18 -98 40 -114 72 -106", w: 78, asc: false },
  s: { d: "M90 -98 C72 -120 26 -122 24 -86 C22 -56 88 -62 86 -28 C84 2 32 6 8 -16", w: 98, asc: false },
  w: { d: "M6 -112 L26 0 L54 -82 L82 0 L102 -112", w: 108, asc: false },
  // --- [portfólio] novas, no mesmo traço ---
  i: { d: "M22 -112 L17 0 M25 -170 L24 -164", w: 42, asc: true },
  o: {
    d: "M54 -114 C24 -114 6 -90 8 -56 C10 -20 30 2 56 0 C84 -2 100 -26 98 -60 C96 -94 78 -114 54 -114",
    w: 108,
    asc: false,
  },
  g: {
    d: "M96 -60 C96 -98 76 -112 54 -112 C26 -112 8 -90 8 -56 C8 -22 26 0 54 0 C78 0 94 -16 96 -60 M100 -112 L96 34 C94 70 70 86 44 84 C26 82 14 74 8 64",
    w: 108,
    asc: false,
    desc: true,
  },
  p: {
    d: "M12 -112 L6 84 M10 -62 C12 -98 32 -114 58 -114 C84 -114 100 -92 100 -58 C100 -22 82 0 56 0 C32 0 14 -18 10 -50",
    w: 108,
    asc: false,
    desc: true,
  },
  v: { d: "M6 -112 L52 0 L100 -112", w: 106, asc: false },
  b: {
    d: "M12 -196 L6 0 M10 -60 C12 -98 32 -114 58 -114 C84 -114 100 -92 100 -58 C100 -22 82 0 56 0 C32 0 14 -18 10 -50",
    w: 108,
    asc: true,
  },
  t: { d: "M42 -178 L36 -20 C36 -2 48 4 66 -4 M8 -112 L84 -116", w: 88, asc: true },
}

/** "Mão" de cada letra: rotação (graus), deslocamento vertical e avanço extra, em ciclo. */
export const HAND: { r: number; dy: number; adv: number }[] = [
  { r: -10, dy: 8, adv: -8 },
  { r: 7, dy: -10, adv: -12 },
  { r: -6, dy: 12, adv: -6 },
  { r: 9, dy: -6, adv: -14 },
  { r: -8, dy: 10, adv: -8 },
  { r: 12, dy: -12, adv: -10 },
  { r: -7, dy: 6, adv: -8 },
  { r: 8, dy: -8, adv: -14 },
  { r: -11, dy: 11, adv: -6 },
  { r: 6, dy: -6, adv: -10 },
  { r: -9, dy: 8, adv: -8 },
]

export const SX = 1.5
export const STROKE = 30
/** Contorno da cor do fundo em volta de cada letra, para as sobreposições ficarem "recortadas". */
export const KNOCKOUT = 16
const SPACE = 150

export interface Placed {
  ch: string
  strokes: string[]
  x: number
  y: number
  w: number
  r: number
  cx: number
  cy: number
  i: number
  /** linha do texto (para a cor) */
  li: number
}

export interface Lettering {
  letters: Placed[]
  vb: { x: number; y: number; w: number; h: number }
}

export interface Line {
  text: string
  indent: number
}

/** Monta as linhas de letras. Cada linha tem um recuo; linhas com ascendente ganham mais espaço. */
export function layoutLines(lines: Line[]): Lettering {
  const letters: Placed[] = []
  let base = 0
  let n = 0
  let minX = Infinity
  let maxX = -Infinity
  let top = Infinity
  let bottom = -Infinity
  let prevDesc = false
  lines.forEach((line, li) => {
    const chars = [...line.text.toLowerCase()]
    const asc = chars.some((c) => GLYPHS[c] && GLYPHS[c].asc)
    if (li > 0) base += (asc ? 208 : 128) + (prevDesc ? 46 : 0)
    prevDesc = chars.some((c) => GLYPHS[c] && GLYPHS[c].desc)
    let x = line.indent
    for (const ch of chars) {
      if (ch === " ") {
        x += SPACE
        continue
      }
      const g = GLYPHS[ch]
      if (!g) continue
      const h = HAND[n % HAND.length]
      const w = g.w * SX
      const y = base + h.dy
      letters.push({ ch, strokes: g.d.split(/(?=M)/).map((t) => t.trim()), x, y, w, r: h.r, cx: x + w / 2, cy: y - 60, i: n, li })
      minX = Math.min(minX, x)
      maxX = Math.max(maxX, x + w)
      top = Math.min(top, y - (g.asc ? 196 : 116))
      bottom = Math.max(bottom, y + (g.desc ? 84 : 0))
      x += w + h.adv
      n++
    }
  })
  const pad = 26
  return {
    letters,
    vb: { x: minX - pad, y: top - pad, w: maxX - minX + pad * 2, h: bottom + 20 - top + pad * 2 },
  }
}

/** Mola amortecida. Baseada em tempo: igual em 60 e 144 Hz. */
export function springStep(s: { p: number; v: number }, target: number, k: number, c: number, dt: number): void {
  const a = k * (target - s.p) - c * s.v
  s.v += a * dt
  s.p += s.v * dt
}
// #endregion

const SPRING_K = 70
const SPRING_C = 2 * Math.sqrt(SPRING_K) * 0.62

const CSS =
  ".mwm-root{position:relative;width:100%;touch-action:pan-y;-webkit-tap-highlight-color:transparent}" +
  ".mwm-svg{display:block;width:100%;height:auto;max-width:none;overflow:visible}" +
  ".mwm-in,.mwm-in>g{transform-box:fill-box;transform-origin:center}" +
  ".mwm-in{opacity:0;transform:translateY(34px);transition:opacity .35s ease,transform 1.2s cubic-bezier(.2,.7,.1,1);transition-delay:calc(var(--i) * 85ms + 80ms)}" +
  ".mwm-on .mwm-in{opacity:1;transform:none}" +
  ".mwm-dr{stroke-dasharray:1 2;stroke-dashoffset:1.05;transition:stroke-dashoffset .8s cubic-bezier(.6,0,.3,1);transition-delay:calc(var(--i) * 85ms + var(--j) * 160ms + 120ms)}" +
  ".mwm-on .mwm-dr{stroke-dashoffset:0}" +
  ".mwm-l{cursor:grab;touch-action:none}" +
  ".mwm-root[data-drag],.mwm-root[data-drag] .mwm-l{cursor:grabbing}" +
  "@media (prefers-reduced-motion: reduce){.mwm-in{opacity:1;transform:none;transition:none}.mwm-dr{stroke-dashoffset:0;transition:none}.mwm-l{cursor:default}}"

export interface MarkerWordmarkProps {
  /** Linhas no desktop. */
  lines: Line[]
  /** Linhas quando o espaço é estreito (celular). */
  narrowLines?: Line[]
  /** Largura (px) abaixo da qual usa narrowLines. */
  narrowAt?: number
  /** Cor da tinta de cada linha (a última se repete). */
  inks?: string[]
  /** Cores por linha no layout estreito (se não passar, usa inks). */
  narrowInks?: string[]
  /** Cor do recorte em volta das letras: use a cor do fundo. */
  knockout?: string
  /** Nome lido por leitores de tela. */
  label: string
  className?: string
  style?: CSSProperties
}

function useNarrow(ref: { current: HTMLElement | null }, at: number): boolean {
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const read = () => setNarrow(el.clientWidth < at)
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, at])
  return narrow
}

export function MarkerWordmark({
  lines,
  narrowLines,
  narrowAt = 640,
  inks = ["#efe9dd"],
  narrowInks,
  knockout = "#0b0b0a",
  label,
  className,
  style,
}: MarkerWordmarkProps) {
  const rootRef = useRef(null as HTMLDivElement | null)
  const svgRef = useRef(null as SVGSVGElement | null)
  const gRefs = useRef([] as (SVGGElement | null)[])
  const springs = useRef([] as { x: { p: number; v: number }; y: { p: number; v: number }; r: { p: number; v: number } }[])
  const pointer = useRef({ x: 0, y: 0, active: false })
  const raf = useRef(0)
  const last = useRef(0)
  const kick = useRef({ x: 0, y: 0, power: 0, at: 0 })
  const drag = useRef({ i: -1, gx: 0, gy: 0 })
  const [on, setOn] = useState(false)
  const narrow = useNarrow(rootRef, narrowAt) && !!narrowLines

  const lay = layoutLines(narrow && narrowLines ? narrowLines : lines)

  // desenha as letras quando aparecem na tela
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") {
      setOn(true)
      return
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setOn(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // letras: molas amortecidas em direção ao mouse
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    springs.current = lay.letters.map(() => ({ x: { p: 0, v: 0 }, y: { p: 0, v: 0 }, r: { p: 0, v: 0 } }))
    gRefs.current.forEach((g) => g && (g.style.transform = ""))
    const frame = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - last.current) / 1000))
      last.current = now
      let busy = false
      const kk = kick.current
      const kickAge = (now - kk.at) / 1000
      lay.letters.forEach((l, i) => {
        const s = springs.current[i]
        const g = gRefs.current[i]
        if (!s || !g) return
        let tx = 0
        let ty = 0
        let tr = 0
        let k = SPRING_K
        let c = SPRING_C
        const dr = drag.current
        if (dr.i === i) {
          tx = Math.max(-320, Math.min(320, pointer.current.x - dr.gx))
          ty = Math.max(-260, Math.min(220, pointer.current.y - dr.gy))
          tr = Math.max(-22, Math.min(22, s.x.v * 0.03))
          k = 210
          c = 2 * Math.sqrt(k) * 0.9
        } else if (pointer.current.active && dr.i < 0) {
          const dx = pointer.current.x - l.cx
          const dy = pointer.current.y - l.cy
          const f = Math.exp(-(dx * dx + dy * dy) / (2 * 230 * 230))
          tr = Math.max(-1, Math.min(1, dx / 260)) * f * 9
          tx = Math.max(-1, Math.min(1, dx / 260)) * f * 14
          ty = -f * 20
        }
        if (kk.power > 0 && kickAge < 0.05) {
          const dx = l.cx - kk.x
          const dy = l.cy - kk.y
          const f = Math.exp(-(dx * dx + dy * dy) / (2 * 200 * 200))
          s.y.v += 520 * f * kk.power
          s.r.v += (dx >= 0 ? 1 : -1) * 260 * f * kk.power
        }
        springStep(s.x, tx, k, c, dt)
        springStep(s.y, ty, k, c, dt)
        springStep(s.r, tr, k * 0.8, c * 0.9, dt)
        g.style.transform = "translate(" + s.x.p.toFixed(2) + "px," + s.y.p.toFixed(2) + "px) rotate(" + s.r.p.toFixed(2) + "deg)"
        if (Math.abs(s.x.p) + Math.abs(s.y.p) + Math.abs(s.r.p) + Math.abs(s.x.v) + Math.abs(s.y.v) + Math.abs(s.r.v) > 0.02) busy = true
      })
      kk.power = 0
      raf.current = busy || pointer.current.active || drag.current.i >= 0 ? requestAnimationFrame(frame) : 0
    }
    const wake = () => {
      if (reduce.matches || raf.current) return
      last.current = performance.now()
      raf.current = requestAnimationFrame(frame)
    }
    const toSvg = (cx: number, cy: number) => {
      const svg = svgRef.current
      const m = svg && svg.getScreenCTM()
      if (!svg || !m) return null
      const p = svg.createSVGPoint()
      p.x = cx
      p.y = cy
      return p.matrixTransform(m.inverse())
    }
    const root = rootRef.current
    if (!root) return
    // [portfólio] o mouse é seguido na seção inteira (o Hero), não só em cima das letras
    const area: HTMLElement = (root.closest("section") as HTMLElement | null) ?? root
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch" && drag.current.i < 0) return
      const p = toSvg(e.clientX, e.clientY)
      if (!p) return
      pointer.current.x = p.x
      pointer.current.y = p.y
      pointer.current.active = true
      wake()
    }
    const leave = () => {
      pointer.current.active = false
      wake()
    }
    const down = (e: PointerEvent) => {
      const p = toSvg(e.clientX, e.clientY)
      if (!p || reduce.matches || e.button > 0) return
      const t = e.target as Element | null
      const hit = t && t.closest ? (t.closest("[data-i]") as SVGGElement | null) : null
      pointer.current.x = p.x
      pointer.current.y = p.y
      pointer.current.active = true
      if (hit) {
        const i = Number(hit.getAttribute("data-i"))
        const s = springs.current[i]
        if (!s) return
        drag.current = { i, gx: p.x - s.x.p, gy: p.y - s.y.p }
        root.setAttribute("data-drag", "")
        try {
          root.setPointerCapture(e.pointerId)
        } catch (err) {
          /* opcional */
        }
        e.preventDefault()
      } else {
        kick.current = { x: p.x, y: p.y, power: 1, at: performance.now() }
      }
      wake()
    }
    const up = () => {
      if (drag.current.i < 0) return
      drag.current = { i: -1, gx: 0, gy: 0 }
      root.removeAttribute("data-drag")
      wake()
    }
    area.addEventListener("pointermove", move)
    area.addEventListener("pointerleave", leave)
    root.addEventListener("pointermove", move)
    root.addEventListener("pointerdown", down)
    root.addEventListener("pointerup", up)
    root.addEventListener("pointercancel", up)
    return () => {
      area.removeEventListener("pointermove", move)
      area.removeEventListener("pointerleave", leave)
      root.removeEventListener("pointermove", move)
      root.removeEventListener("pointerdown", down)
      root.removeEventListener("pointerup", up)
      root.removeEventListener("pointercancel", up)
      if (raf.current) cancelAnimationFrame(raf.current)
      raf.current = 0
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [narrow])

  const vb = lay.vb
  const cores = narrow && narrowInks ? narrowInks : inks
  const inkOf = (li: number) => cores[Math.min(li, cores.length - 1)]

  return (
    <div ref={rootRef} className={"mwm-root" + (on ? " mwm-on" : "") + (className ? " " + className : "")} style={style}>
      <style>{CSS}</style>
      <svg
        ref={svgRef}
        className="mwm-svg"
        viewBox={vb.x + " " + vb.y + " " + vb.w + " " + vb.h}
        preserveAspectRatio="xMinYMid meet"
        role="img"
        aria-label={label}
        fill="none"
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {lay.letters.map((l, i) => (
          <g key={String(narrow) + "-" + i} transform={"translate(" + l.x.toFixed(1) + " " + l.y.toFixed(1) + ") rotate(" + l.r + " " + (l.w / 2).toFixed(1) + " -60)"}>
            <g className="mwm-in" style={{ "--i": i } as CSSProperties}>
              <g className="mwm-l" data-i={i} ref={(el) => { gRefs.current[i] = el }}>
                <g transform={"scale(" + SX + " 1)"}>
                  {l.strokes.map((d, j) => (
                    <path key={"k" + j} className="mwm-dr" d={d} pathLength={1} stroke={knockout} strokeWidth={STROKE + KNOCKOUT} style={{ "--j": j } as CSSProperties} />
                  ))}
                  {l.strokes.map((d, j) => (
                    <path key={"i" + j} className="mwm-dr" d={d} pathLength={1} stroke={inkOf(l.li)} style={{ "--j": j } as CSSProperties} />
                  ))}
                </g>
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}

export default MarkerWordmark
