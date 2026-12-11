/* =====================================================================
   FERRAMENTAS — 04 · Programas que você domina
   Lista vem de src/config/perfil.js  (campo "ferramentas")
   ===================================================================== */
import { perfil } from '../../config/perfil.js'
import { Anotacao } from '../ui/Anotacoes.jsx'
import './Ferramentas.css'

const niveis = ['', 'Básico', 'Básico', 'Intermediário', 'Avançado', 'Avançado']

export default function Ferramentas() {
  return (
    <section className="secao ferramentas" id="ferramentas">
      <div className="container">
        <div className="cabecalho-secao revelar">
          <div>
            <span className="etiqueta">
              <b>[04]</b> Ferramentas
            </span>
            <h2 className="titulo-secao">
              Meu <em>arsenal</em>
            </h2>
          </div>
          <p className="ferramentas__nota">
            <i /> Ponto forte
          </p>
        </div>

        <div className="ferramentas__area">
          {/* nota à mão apontando para o ponto forte */}
          <Anotacao
            className="ferramentas__anot"
            texto="meu forte! (After, Premiere e Ps)"
            cor="var(--rosa)"
            w={120}
            h={92}
            de="topo-dir"
            para="baixo-esq"
            curva={0.3}
            style={{ left: 'calc(50% - 120px)', top: -96 }}
          />
        <ul className="ferramentas__grade">
          {perfil.ferramentas.map((f) => (
            <li key={f.nome} className={`ferramenta revelar ${f.forte ? 'ferramenta--forte' : ''}`}>
              <span className="ferramenta__sigla">{f.sigla}</span>
              <div className="ferramenta__info">
                <h3>{f.nome}</h3>
                <p>{f.uso}</p>
              </div>
              <div className="ferramenta__nivel" aria-label={`Nível: ${niveis[f.nivel]}`}>
                <div className="ferramenta__barras">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={n <= f.nivel ? 'on' : ''} />
                  ))}
                </div>
                <small>{niveis[f.nivel]}</small>
              </div>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  )
}
