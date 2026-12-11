# artes-principais — coloque suas artes aqui

Tudo o que estiver nesta pasta aparece **automaticamente** na galeria do site.

## Como funciona

Cada **subpasta** é uma **categoria** (vira uma pasta de vidro no site — máximo de 3):

```
artes-principais/
├── thumbnails-youtube/    → "Thumbnails"
├── motion-graphics/       → "Motion Graphics"
└── design-grafico/        → "Design Gráfico"
```

Pastas vazias não aparecem no site. Pode criar pastas novas à vontade.

## Nome dos arquivos

| Nome do arquivo                        | Resultado no site                     |
| -------------------------------------- | ------------------------------------- |
| `01-sobrevivi-100-dias.jpg`            | 1ª da categoria, título "Sobrevivi 100 dias" |
| `02-react-ao-vivo.png`                 | 2ª da categoria                       |
| `03-meu-melhor-video_destaque.jpg`     | aparece **GRANDE** (largura total)    |

- **Números no início** (`01-`, `02-`...) definem a ordem. Eles somem do título.
- **`_destaque`** em qualquer lugar do nome deixa a arte em tamanho grande.
- Formatos aceitos: `.jpg` `.jpeg` `.png` `.webp` `.gif` `.avif`

## Vídeos (motion graphics)

Coloque o vídeo (`.mp4`, `.mov`, `.webm`...) na pasta da categoria e rode:

```
npm run videos
```

Isso gera uma versão leve para web + uma capa em `public/videos/<categoria>/`
e o vídeo passa a tocar no site (clique na pasta → clique no vídeo).
Os arquivos originais pesados **não** vão para o GitHub (estão no `.gitignore`).

Título, descrição, ordem e o segundo usado como capa ficam em
`src/config/artes-info.js` (campos `titulo`, `descricao`, `ordem`, `capa`).

## Dicas

- Thumbnails em **1280×720** (16:9) ficam perfeitas.
- Para o site carregar rápido, exporte em **JPG qualidade ~80** ou **WEBP** (ideal: menos de 400 KB cada).
- Quer título/descrição/link do vídeo diferentes do nome do arquivo?
  Edite `src/config/artes-info.js`.
