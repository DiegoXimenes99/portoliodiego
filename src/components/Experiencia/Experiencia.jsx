/* =====================================================================
   EXPERIÊNCIA — 05 · Trajetória + formação
   Lista vem de src/config/perfil.js  (campos "experiencia" e "formacao")
   ===================================================================== */
import { perfil } from '../../config/perfil.js'
import './Experiencia.css'

export default function Experiencia() {
  const f = perfil.formacao

  return (
    <section className="secao experiencia" id="experiencia">
      <div className="container">
        <div className="cabecalho-secao revelar">
          <div>
            <span className="etiqueta">
              <b>[05]</b> Experiência
            </span>
            <h2 className="titulo-secao">
              Trajetória<em>.</em>
            </h2>
          </div>
        </div>

        <ol className="exp__lista">
          {perfil.experiencia.map((e) => (
            <li key={e.titulo} className="exp__item revelar">
              <span className="exp__periodo">{e.periodo}</span>
              <div>
                <h3>{e.titulo}</h3>
                <p className="exp__local">{e.local}</p>
              </div>
              <ul className="exp__itens">
                {e.itens.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </li>
          ))}

          <li className="exp__item exp__item--formacao revelar">
            <span className="exp__periodo">{f.periodo}</span>
            <div>
              <h3>{f.curso}</h3>
              <p className="exp__local">{f.instituicao} · Formação</p>
            </div>
            <ul className="exp__itens" />
          </li>
        </ol>
      </div>
    </section>
  )
}
