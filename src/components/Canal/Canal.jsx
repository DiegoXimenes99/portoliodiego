/* =====================================================================
   CANAL — 06 · Referência ao canal do YouTube
   Pasta de vidro escura com os destaques do canal.
   Textos vêm de src/config/perfil.js  (campo "canal")
   ===================================================================== */
import GlassFolder from '@/components/ui/glass-folder-cards'
import { perfil } from '../../config/perfil.js'
import { artes, buscarArte } from '../../data/artes.js'
import { artePastaCanal } from '../../config/pastas.js'
import { TextoMarcado } from '../ui/Marca.jsx'
import { useLargura } from '../../useLargura.js'
import './Canal.css'

export default function Canal() {
  const largura = useLargura(440, 32)
  const c = perfil.canal
  const v = perfil.videoDestaque
  const link = perfil.contato.youtube

  // Usa thumbnails reais se existirem; senão, arte gerada com a paleta
  const thumbs = artes.filter((a) => a.pasta === 'thumbnails-youtube')
  const img = (i) => thumbs[i]?.url
  const capa = (v.imagem && (/^https?:/.test(v.imagem) ? v.imagem : buscarArte(v.imagem))) || img(0)
  const comImagem = (url) => (url ? { image: url } : { art: artePastaCanal })

  // o último da lista fica na frente da pilha
  const arquivos = [
    { name: '300+ thumbnails', meta: 'Photoshop', ...comImagem(img(2)) },
    { name: '300+ vídeos', meta: 'Pr · Ae', ...comImagem(img(1)) },
    { name: 'Vídeo destaque', meta: `${v.views} views`, ...comImagem(capa), href: v.link || undefined },
  ]

  return (
    <section className="secao canal" id="canal">
      <div className="container canal__grade">
        <div className="canal__texto revelar">
          <span className="etiqueta">
            <b>[06]</b> Canal no YouTube
          </span>
          <h2 className="titulo-secao">
            <TextoMarcado texto={c.titulo} />
          </h2>
          <p className="canal__desc">{c.texto}</p>

          <ul className="canal__numeros">
            {c.numeros.map((n) => (
              <li key={n.rotulo}>
                <strong>{n.valor}</strong>
                <span>{n.rotulo}</span>
              </li>
            ))}
          </ul>

          {link && (
            <a className="botao botao--cheio canal__botao" href={link} target="_blank" rel="noreferrer">
              Visitar o canal <span aria-hidden>↗</span>
            </a>
          )}
        </div>

        <div className="canal__pasta revelar">
          <GlassFolder
            className="pasta-vidro pasta-vidro--canal"
            label="Canal no YouTube"
            meta="18K inscritos · 3 anos"
            tone="dark"
            art={artePastaCanal}
            seed={11}
            files={arquivos}
            action={link ? 'more' : 'none'}
            menu={link ? [{ label: 'Abrir canal no YouTube ↗', onSelect: () => window.open(link, '_blank') }] : []}
            labelPlacement="top-right"
            width={largura}
          />
          <p className="canal__dica">Passe o mouse · Clique para abrir</p>
        </div>
      </div>
    </section>
  )
}
