/* =====================================================================
   SOBRE — 03 · Quem é você + card do vídeo em destaque (80K views)
   Textos vêm de src/config/perfil.js  (campos "sobre" e "videoDestaque")
   ===================================================================== */
import { perfil } from '../../config/perfil.js'
import { TextoMarcado } from '../ui/Marca.jsx'
import { MolduraAnotada } from '../ui/Anotacoes.jsx'
import VideosDestaque from './VideosDestaque.jsx'
import './Sobre.css'

export default function Sobre() {
  return (
    <section className="secao sobre" id="sobre">
      <div className="container sobre__grade">
        {/* ---------- FOTO COM NOTAS À MÃO ---------- */}
        <div className="sobre__foto">
          <MolduraAnotada foto={perfil.foto} alt={`${perfil.nome} ${perfil.sobrenome}`} notas={perfil.fotoNotas} />
        </div>

        <div className="sobre__coluna">
        <div className="sobre__texto revelar">
          <span className="etiqueta">
            <b>[03]</b> Sobre mim
          </span>
          <h2 className="titulo-secao sobre__titulo">
            <TextoMarcado texto={perfil.sobreTitulo} />
          </h2>
          <div className="sobre__paragrafos">
            {perfil.sobre.map((p, i) => (
              <p key={i}>
                <TextoMarcado texto={p} cor="azul" />
              </p>
            ))}
          </div>
          <ul className="sobre__tags">
            {perfil.habilidades.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        </div>
      </div>

      {/* ---------- VÍDEOS: carrossel Warp (o mesmo das thumbnails) ---------- */}
      <div className="container">
        <VideosDestaque />
      </div>
    </section>
  )
}
