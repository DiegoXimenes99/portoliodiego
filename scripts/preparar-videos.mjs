/* =====================================================================
   PREPARAR VÍDEOS  —  npm run videos
   ---------------------------------------------------------------------
   Vídeos direto do After/Premiere são pesados demais para um site
   (~80 MB cada). Este script pega todo vídeo que você colocar em
   artes-principais/<categoria>/ e gera, em public/videos/<categoria>/:

     - <nome>.mp4  → versão leve para web (H.264, até 1080p, começa
                     a tocar antes de baixar tudo)
     - <nome>.jpg  → capa (um frame do vídeo) usada nas pastas/galeria

   E escreve src/data/videos.json, que o site lê automaticamente.
   Só reprocessa o que mudou. Os originais NÃO vão para o GitHub
   (estão no .gitignore) — só as versões leves.
   ===================================================================== */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import ffmpeg from 'ffmpeg-static'
import ffprobe from 'ffprobe-static'
import { artesInfo } from '../src/config/artes-info.js'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const origem = join(raiz, 'artes-principais')
const destino = join(raiz, 'public', 'videos')
const manifesto = join(raiz, 'src', 'data', 'videos.json')

// Capa em DUOTONE da paleta (preto → azul #0032A8, branco → creme #FEF1CF),
// para as capas combinarem com o site. O vídeo em si continua original.
// Quer a capa com as cores reais? troque para false e rode de novo.
const CAPA_DUOTONE = true
const DUOTONE = "format=gray,format=rgb24,lutrgb=r='val*254/255':g='50+val*191/255':b='168+val*39/255'"

const EXTENSOES = new Set(['.mp4', '.mov', '.webm', '.m4v', '.mkv'])

function listar(pasta) {
  return readdirSync(pasta, { withFileTypes: true }).flatMap((e) => {
    const caminho = join(pasta, e.name)
    if (e.isDirectory()) return listar(caminho)
    return EXTENSOES.has(extname(e.name).toLowerCase()) ? [caminho] : []
  })
}

function sondar(arquivo) {
  const saida = execFileSync(ffprobe.path, [
    '-v', 'error',
    '-show_entries', 'format=duration:stream=codec_type,width,height',
    '-of', 'json',
    arquivo,
  ]).toString()
  const dados = JSON.parse(saida)
  const video = dados.streams.find((s) => s.codec_type === 'video') ?? {}
  return {
    duracao: Number(dados.format.duration) || 0,
    largura: video.width ?? 1920,
    altura: video.height ?? 1080,
    temAudio: dados.streams.some((s) => s.codec_type === 'audio'),
  }
}

const novo = (saida, fonte) => existsSync(saida) && statSync(saida).mtimeMs >= statSync(fonte).mtimeMs

const videos = existsSync(origem) ? listar(origem) : []
// lista da última vez (para saber se a capa escolhida mudou)
const anterior = existsSync(manifesto)
  ? Object.fromEntries(JSON.parse(readFileSync(manifesto, 'utf8')).map((v) => [v.id, v]))
  : {}
const lista = []

for (const arquivo of videos) {
  const rel = relative(origem, arquivo).split('\\').join('/') // ex: motion-graphics/final.mp4
  const pasta = rel.includes('/') ? rel.split('/')[0] : 'outros'
  const nome = basename(arquivo, extname(arquivo))
  const pastaSaida = join(destino, pasta)
  mkdirSync(pastaSaida, { recursive: true })

  const mp4 = join(pastaSaida, `${nome}.mp4`)
  const jpg = join(pastaSaida, `${nome}.jpg`)
  const info = sondar(arquivo)

  if (!novo(mp4, arquivo)) {
    console.log(`▸ comprimindo ${rel} ...`)
    execFileSync(ffmpeg, [
      '-y', '-v', 'error', '-stats',
      '-i', arquivo,
      '-vf', "scale='min(1920,iw)':-2",
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '24',
      '-maxrate', '4M', '-bufsize', '8M',
      '-pix_fmt', 'yuv420p',
      ...(info.temAudio ? ['-c:a', 'aac', '-b:a', '128k'] : ['-an']),
      '-movflags', '+faststart',
      mp4,
    ], { stdio: 'inherit' })
  }

  // capa: segundo escolhido em artes-info.js (campo "capa") ou 30% do vídeo
  const segundo = artesInfo[rel]?.capa ?? info.duracao * 0.3
  const capaMudou = anterior[rel]?.capaSegundo !== segundo || anterior[rel]?.capaDuotone !== CAPA_DUOTONE
  if (!novo(jpg, arquivo) || capaMudou) {
    execFileSync(ffmpeg, [
      '-y', '-v', 'error',
      '-ss', String(Math.max(0, segundo).toFixed(2)),
      '-i', arquivo,
      '-frames:v', '1',
      '-vf', "scale='min(1280,iw)':-2" + (CAPA_DUOTONE ? ',' + DUOTONE : ''),
      '-q:v', '3',
      jpg,
    ])
  }

  const mb = (statSync(mp4).size / 1024 / 1024).toFixed(1)
  console.log(`✓ ${rel}  →  public/videos/${pasta}/${nome}.mp4 (${mb} MB)`)

  lista.push({
    id: rel,
    pasta,
    nome,
    video: `videos/${pasta}/${nome}.mp4`,
    capa: `videos/${pasta}/${nome}.jpg`,
    capaSegundo: segundo,
    capaDuotone: CAPA_DUOTONE,
    duracao: Math.round(info.duracao),
    largura: info.largura,
    altura: info.altura,
  })
}

writeFileSync(manifesto, JSON.stringify(lista, null, 2) + '\n')
console.log(`\n${lista.length} vídeo(s) prontos. Lista salva em src/data/videos.json`)
