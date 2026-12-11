/* =====================================================================
   HERO — 01 · Apresentação (primeira tela do site)
   Textos vêm de src/config/perfil.js
   ===================================================================== */
import { useRef } from 'react'
import { perfil } from '../../config/perfil.js'
import { TextoMarcado } from '../ui/Marca.jsx'
import GradeBolha from './GradeBolha.jsx'
import { MarkerWordmark } from '@/components/ui/marker-wordmark'
import { Anotacao, Circulo } from '../ui/Anotacoes.jsx'
import { abrirVideo } from '../ui/PlayerVideo.jsx'
import './Hero.css'

export default function Hero() {
  const ano = new Date().getFullYear()
  const secaoRef = useRef(null)

  return (
    <section className="hero" id="topo" ref={secaoRef}>
      {/* grade de fundo com efeito bolha no mouse (só aqui no topo) */}
      <GradeBolha alvoRef={secaoRef} />

      <div className="container hero__conteudo">
        <div className="hero__topo">
          <span className="etiqueta">
            <span className="sel">
              <b>[01]</b> Portfólio — {ano}
            </span>
          </span>
        </div>

        {/* Nome em letreiro de marcador (src/components/ui/marker-wordmark.tsx).
            Passe o mouse: as letras inclinam. Clique e arraste uma letra! */}
        <h1 className="hero__nome">
          <MarkerWordmark
            label={`${perfil.nome} ${perfil.sobrenome}`}
            lines={[
              { text: perfil.nome, indent: 0 },
              { text: perfil.sobrenome, indent: 260 },
            ]}
            narrowLines={[
              ...perfil.nome.split(' ').map((p, i) => ({ text: p, indent: i * 110 })),
              { text: perfil.sobrenome, indent: 30 },
            ]}
            inks={['#FEF1CF']}
            knockout="#FC3B7F"
          />

          {/* anotações à mão (só no desktop) */}
          <Circulo className="hero__circulo" atraso={1800} style={{ left: '13%', top: '47%', width: '72%', height: '60%' }} />
          <Anotacao
            className="hero__anot"
            texto="eu amo fazer isso!"
            w={110}
            h={86}
            de="topo-dir"
            para="baixo-esq"
            curva={-0.3}
            atraso={2200}
            style={{ right: '1%', top: '-4%' }}
          />
        </h1>

        <div className="hero__base">
          <div className="hero__texto">
            {/* seta mostrando a fonte principal do site */}
            <Anotacao
              className="hero__anot"
              texto="essa fonte: Inter Tight"
              w={110}
              h={34}
              de="dir"
              para="esq"
              curva={-0.18}
              atraso={2600}
              style={{ left: 'calc(100% + 12px)', top: 54 }}
            />
            {/* bloco com fundo azul atrás de todo o texto */}
            <div className="hero__bloco">
              <p className="hero__cargo">{perfil.cargo}</p>
              <p className="hero__chamada">
                <TextoMarcado texto={perfil.chamada} cor="azul" />
              </p>
              <p className="hero__intro">
                <TextoMarcado texto={perfil.intro} cor="azul" />
              </p>
            </div>
            <div className="hero__botoes">
              <a href="#trabalhos" className="botao botao--cheio">
                Ver trabalhos <span aria-hidden>↓</span>
              </a>
              <a href="#contato" className="botao">
                Fale comigo <span aria-hidden>↗</span>
              </a>
            </div>
          </div>

          {/* Selo giratório — clica e abre o vídeo destaque no YouTube */}
          <a
            className="hero__selo"
            href={perfil.videoDestaque.link || '#sobre'}
            {...(perfil.videoDestaque.link ? { target: '_blank', rel: 'noreferrer' } : {})}
            onClick={(e) => {
              if (!perfil.videoDestaque.link) return
              e.preventDefault()
              abrirVideo(perfil.videoDestaque.link, perfil.videoDestaque.titulo)
            }}
            aria-label={`Assistir: ${perfil.videoDestaque.titulo}`}
            title="Assistir meu vídeo principal"
          >
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="circulo" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#circulo">
                  Thumbnails ✦ Edição de Vídeo ✦ Motion Graphics ✦
                </textPath>
              </text>
            </svg>
            <span className="hero__selo-centro" aria-hidden>▶</span>
          </a>
        </div>

        <ul className="hero__numeros">
          {perfil.numeros.map((n) => (
            <li key={n.rotulo}>
              <strong>{n.valor}</strong>
              <span>{n.rotulo}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
