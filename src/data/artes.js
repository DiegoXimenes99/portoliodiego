/* =====================================================================
   CARREGADOR AUTOMÁTICO DAS ARTES  (não precisa editar)
   ---------------------------------------------------------------------
   Lê todas as imagens de /artes-principais/<categoria>/ na hora do build.

   Regras dos nomes de arquivo:
   - "01-", "02-"...  no início  => define a ORDEM (e some do título)
   - "_destaque"      no nome    => a arte aparece GRANDE na galeria
   - hífens/underlines viram espaços no título
   ===================================================================== */

import { categorias } from '../config/categorias.js'
import { artesInfo } from '../config/artes-info.js'
// vídeos já comprimidos por "npm run videos" (scripts/preparar-videos.mjs)
import listaVideos from './videos.json'

const arquivos = import.meta.glob(
  '../../artes-principais/**/*.{png,jpg,jpeg,webp,gif,avif,PNG,JPG,JPEG,WEBP,GIF,AVIF}',
  { eager: true, query: '?url', import: 'default' }
)

const formatar = (texto) =>
  texto
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^./, (c) => c.toUpperCase())

// arquivo sem nome (ex: "169.png") => usa o nome da categoria no singular
const semTitulo = (pasta) => nomeCategoria(pasta).replace(/^Thumbnails$/, 'Thumbnail')

export const nomeCategoria = (pasta) =>
  categorias.find((c) => c.pasta === pasta)?.nome ?? formatar(pasta)

export const artes = Object.entries(arquivos)
  .map(([caminho, url]) => {
    const relativo = caminho.split('artes-principais/')[1] // ex: thumbnails-youtube/01-x.jpg
    const partes = relativo.split('/')
    const pasta = partes.length > 1 ? partes[0] : 'outros'
    const arquivo = partes[partes.length - 1]
    const base = arquivo.replace(/\.[^.]+$/, '')
    const destaque = /destaque/i.test(base)
    const ordem = parseInt(base.match(/^(\d+)/)?.[1] ?? '9999', 10)
    const tituloAuto = formatar(base.replace(/^\d+[-_ ]*/, '').replace(/[-_ ]*destaque[-_ ]*/i, ' '))
    const info = artesInfo[relativo] ?? {}

    return {
      id: relativo,
      tipo: 'imagem',
      url,
      pasta,
      categoria: nomeCategoria(pasta),
      titulo: info.titulo ?? (tituloAuto || semTitulo(pasta)),
      descricao: info.descricao ?? '',
      link: info.link ?? '',
      views: info.views ?? '',
      destaque,
      ordem,
    }
  })
  .concat(
    listaVideos.map((v) => {
      const info = artesInfo[v.id] ?? {}
      const base = import.meta.env.BASE_URL
      return {
        id: v.id,
        tipo: 'video',
        url: base + v.capa, // capa (imagem) — usada nas pastas, carrossel etc.
        video: base + v.video,
        duracao: v.duracao,
        pasta: v.pasta,
        categoria: nomeCategoria(v.pasta),
        titulo: info.titulo ?? (formatar(v.nome.replace(/^\d+[-_ ]*/, '')) || semTitulo(v.pasta)),
        descricao: info.descricao ?? '',
        link: info.link ?? '',
        views: info.views ?? '',
        destaque: /destaque/i.test(v.nome),
        ordem: info.ordem ?? parseInt(v.nome.match(/^(\d+)/)?.[1] ?? '9999', 10),
      }
    })
  )
  .sort((a, b) => {
    const ia = categorias.findIndex((c) => c.pasta === a.pasta)
    const ib = categorias.findIndex((c) => c.pasta === b.pasta)
    const ca = ia === -1 ? 999 : ia
    const cb = ib === -1 ? 999 : ib
    return ca - cb || a.ordem - b.ordem || a.titulo.localeCompare(b.titulo)
  })

// Só lista categorias que têm pelo menos 1 arte
export const categoriasComArtes = [...new Set(artes.map((a) => a.pasta))].map((pasta) => ({
  pasta,
  nome: nomeCategoria(pasta),
  total: artes.filter((a) => a.pasta === pasta).length,
}))

export const buscarArte = (caminhoRelativo) =>
  artes.find((a) => a.id === caminhoRelativo)?.url ?? ''
