/* =====================================================================
   PASTAS DA GALERIA — uma pasta de vidro por categoria.
   Passe o mouse: a pasta inclina. Clique: as thumbnails saem em leque.
   Clique numa thumbnail: abre ampliada no Lightbox.
   ===================================================================== */
import GlassFolder from '@/components/ui/glass-folder-cards'
import { artes, categoriasComArtes } from '../../data/artes.js'
import { categorias } from '../../config/categorias.js'
import { artePastaGaleria } from '../../config/pastas.js'
import { useLargura } from '../../useLargura.js'

const MAX_NA_PASTA = 4
const duracao = (s = 0) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
const MAX_PASTAS = 3 // quantas pastas aparecem

// "4 vídeos", "7 artes" ou "3 artes · 2 vídeos"
const contar = (lista) => {
  const v = lista.filter((a) => a.tipo === 'video').length
  const i = lista.length - v
  const p = []
  if (i) p.push(`${i} ${i === 1 ? 'arte' : 'artes'}`)
  if (v) p.push(`${v} ${v === 1 ? 'vídeo' : 'vídeos'}`)
  return p.join(' · ')
}

export default function PastasGaleria({ onAbrir }) {
  const largura = useLargura(320)

  // Com artes: só categorias que têm imagens. Sem artes: mostra as pastas vazias.
  const pastas = (categoriasComArtes.length
    ? categoriasComArtes
    : categorias.map((c) => ({ ...c, total: 0 }))
  ).slice(0, MAX_PASTAS)

  return (
    <div className="pastas">
      {pastas.map((p, i) => {
        const lista = artes.filter((a) => a.pasta === p.pasta)
        // a 1ª arte fica na frente da pilha (a última do array é a da frente)
        const arquivos = lista.length
          ? lista
              .slice(0, MAX_NA_PASTA)
              .map((a) => ({ name: a.titulo, meta: a.tipo === 'video' ? `▶ ${duracao(a.duracao)}` : a.views || '', image: a.url }))
              .reverse()
          : [{ name: 'Em breve', meta: '' }]

        return (
          <div className="pastas__item" key={p.pasta + lista.length}>
            <GlassFolder
              className="pasta-vidro"
              label={p.nome}
              meta={lista.length ? contar(lista) : 'vazia'}
              art={artePastaGaleria}
              seed={3 + i * 7}
              files={arquivos}
              action="none"
              width={largura}
              appearDelay={i * 140}
              onFileSelect={(_, idx) => {
                if (!lista.length) return
                onAbrir(lista, arquivos.length - 1 - idx)
              }}
            />
          </div>
        )
      })}
    </div>
  )
}
