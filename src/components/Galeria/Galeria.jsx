/* =====================================================================
   GALERIA — 02 · Trabalhos
   1) Carrossel Warp 3D com as thumbnails
   2) Pastas de vidro (uma por categoria)
   Clique numa arte => abre o Lightbox (tamanho ampliado).
   ===================================================================== */
import { artes } from '../../data/artes.js'
import { Marca } from '../ui/Marca.jsx'
import PastasGaleria from './PastasGaleria.jsx'
import Carrossel from '../Carrossel/Carrossel.jsx'
import './Galeria.css'

export default function Galeria({ onAbrir }) {
  return (
    <section className="secao galeria" id="trabalhos">
      <div className="container">
        <div className="cabecalho-secao revelar">
          <div>
            <span className="etiqueta">
              <b>[02]</b> Trabalhos selecionados
            </span>
            <h2 className="titulo-secao">
              Artes que <Marca>param o scroll</Marca>
            </h2>
          </div>
          <p className="galeria__total">
            <strong>{String(artes.length).padStart(2, '0')}</strong>
            <span>artes no total</span>
          </p>
        </div>

        {/* ---------- CARROSSEL WARP (vitrine 3D das thumbnails) ---------- */}
        <Carrossel onAbrir={onAbrir} />

        {/* ---------- PASTAS DE VIDRO (uma por categoria) ---------- */}
        <p className="galeria__dica">
          <span>↓</span> Passe o mouse e clique numa pasta para ver as artes
        </p>
        <PastasGaleria onAbrir={onAbrir} />
      </div>
    </section>
  )
}
