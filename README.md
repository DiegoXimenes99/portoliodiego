# Portfólio — Diego Paiva Batista

Designer Gráfico & Motion Designer · Thumbnails · Edição de Vídeo · Motion Graphics

Site feito em **React + Vite**, publicado no **GitHub Pages**.

---

## 🗺️ Onde fica cada coisa

```
portfolio-designer/
│
├── artes-principais/          SUAS ARTES (galeria automática) — leia o LEIA-ME.md dentro
│   ├── thumbnails-youtube/
│   ├── motion-graphics/
│   └── design-grafico/
│
├── src/
│   ├── config/                ✏️ TUDO QUE VOCÊ EDITA FICA AQUI
│   │   ├── perfil.js          → nome, bio, números, ferramentas, experiência, contatos
│   │   ├── categorias.js      → nome e ordem das categorias da galeria
│   │   ├── artes-info.js      → (opcional) título/descrição/link de cada arte
│   │   └── pastas.js          → cores da arte gerada nas pastas de vidro
│   │
│   ├── components/            🧩 SEÇÕES DO SITE (cada uma com seu .jsx + .css)
│   │   ├── Hero/              → [01] apresentação
│   │   ├── Marquee/           → faixa animada com thumbnails
│   │   ├── Galeria/           → [02] trabalhos: carrossel 3D + pastas de vidro
│   │   ├── Carrossel/         → carrossel 3D Warp (WebGL) das thumbnails
│   │   ├── Lightbox/          → arte ampliada (abre ao clicar)
│   │   ├── Sobre/             → [03] sobre + vídeo destaque (80K)
│   │   ├── Ferramentas/       → [04] Adobe & cia
│   │   ├── Experiencia/       → [05] trajetória
│   │   ├── Canal/             → [06] canal do YouTube (pasta de vidro escura)
│   │   ├── Contato/           → [07] contato
│   │   ├── Footer/            → rodapé + menu de navegação
│   │   └── ui/                → peças reutilizáveis
│   │       ├── glass-folder-cards.tsx → pasta de vidro (galeria e canal)
│   │       ├── warp-carousel.tsx      → carrossel Warp (Louis Studios), adaptado p/ imagens
│   │       ├── marker-wordmark.tsx    → seu nome em letreiro de marcador (Hero)
│   │       └── Marca.jsx      → efeito marca-texto (use ==palavra== nos textos)
│   │
│   ├── styles/global.css      cores da paleta, fontes e estilos base
│   ├── data/artes.js          ⚙️ lê as imagens automaticamente (não precisa mexer)
│   └── App.jsx                📐 ordem das seções
│
├── public/                    favicon
├── .github/workflows/         🚀 deploy automático no GitHub Pages
└── index.html                 título da aba e SEO
```

**Paleta:** Rosa `#FC3B7F` · Creme `#FEF1CF` · Azul `#0032A8`

---

## 💻 Rodar no seu computador

Precisa do [Node.js](https://nodejs.org) instalado.

```bash
cd portfolio-designer
npm install        # só na primeira vez
npm run dev        # abre em http://localhost:5173
npm run videos     # comprime vídeos novos de artes-principais (motion graphics)
```

As mudanças aparecem na hora enquanto o `npm run dev` está rodando.

---

## 🚀 Publicar no GitHub Pages

1. Crie um repositório novo no GitHub (ex: `portfolio`).
2. Dentro da pasta `portfolio-designer`, rode:
   ```bash
   git init
   git add .
   git commit -m "primeira versão do portfólio"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/portfolio.git
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Source: "GitHub Actions"**.
4. Pronto! Em ~1 minuto o site fica em `https://SEU-USUARIO.github.io/portfolio/`.

Toda vez que você der `git push`, o site atualiza sozinho.

> 💡 Se o repositório se chamar `SEU-USUARIO.github.io`, o site fica direto em `https://SEU-USUARIO.github.io`.
