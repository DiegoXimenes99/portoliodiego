/* =====================================================================
   MARQUEE — faixa azul com texto em movimento
   ===================================================================== */
import './Marquee.css'

const palavras = ['Thumbnails', 'Edição de Vídeo', 'Motion Graphics', 'Photoshop', 'After Effects', 'Premiere Pro']

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__faixa">
        <div className="marquee__trilho">
          {[0, 1].map((k) => (
            <span className="marquee__grupo" key={k}>
              {palavras.map((p) => (
                <span key={p}>
                  {p} <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

    </div>
  )
}
