/* =====================================================================
   APP — ORDEM DAS SEÇÕES DO SITE
   ---------------------------------------------------------------------
   Quer trocar a ordem ou remover uma seção? Mexa só na lista abaixo.
   Cada seção tem sua pasta em src/components/<NomeDaSecao>/
   ===================================================================== */

import { useEffect, useState } from 'react'
import Hero from './components/Hero/Hero.jsx'
import Marquee from './components/Marquee/Marquee.jsx'
import Galeria from './components/Galeria/Galeria.jsx'
import Lightbox from './components/Lightbox/Lightbox.jsx'
import Sobre from './components/Sobre/Sobre.jsx'
import Ferramentas from './components/Ferramentas/Ferramentas.jsx'
import Experiencia from './components/Experiencia/Experiencia.jsx'
import Canal from './components/Canal/Canal.jsx'
import Contato from './components/Contato/Contato.jsx'
import Footer from './components/Footer/Footer.jsx'
import { ModalVideo } from './components/ui/PlayerVideo.jsx'
import { useRevelar } from './useRevelar.js'

export default function App() {
  // Lista de artes abertas no visualizador + posição atual
  const [visualizador, setVisualizador] = useState(null) // { lista, indice }

  useRevelar()

  useEffect(() => {
    document.body.style.overflow = visualizador ? 'hidden' : ''
  }, [visualizador])

  const abrirArte = (lista, indice) => setVisualizador({ lista, indice })

  return (
    <>
      <main>
        <Hero />                               {/* 01 — Apresentação */}
        <Marquee />                            {/* Faixa animada de thumbnails */}
        <Galeria onAbrir={abrirArte} />        {/* 02 — Trabalhos */}
        <Sobre />                              {/* 03 — Sobre + vídeo destaque */}
        <Ferramentas />                        {/* 04 — Ferramentas */}
        <Experiencia />                        {/* 05 — Experiência */}
        <Canal />                              {/* 06 — Canal no YouTube (pasta de vidro) */}
        <Contato />                            {/* 07 — Contato */}
      </main>
      <Footer />

      {/* player do vídeo destaque (abre pelo selo do começo) */}
      <ModalVideo />

      {visualizador && (
        <Lightbox
          lista={visualizador.lista}
          indice={visualizador.indice}
          onMudar={(i) => setVisualizador((v) => ({ ...v, indice: i }))}
          onFechar={() => setVisualizador(null)}
        />
      )}
    </>
  )
}
