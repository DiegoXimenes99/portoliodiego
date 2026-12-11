/* =====================================================================
   FOOTER — rodapé com a navegação do site
   (o menu que ficava fixo no topo agora mora aqui embaixo)
   ===================================================================== */
import { perfil } from '../../config/perfil.js'
import './Footer.css'

// Links do menu — mude a ordem ou os nomes aqui
const links = [
  { href: '#trabalhos', texto: 'Trabalhos' },
  { href: '#sobre', texto: 'Sobre' },
  { href: '#ferramentas', texto: 'Ferramentas' },
  { href: '#experiencia', texto: 'Experiência' },
  { href: '#canal', texto: 'Canal' },
  { href: '#contato', texto: 'Contato' },
]

export default function Footer() {
  const iniciais = `${perfil.nome[0]}${perfil.sobrenome[0]}`

  return (
    <footer className="footer">
      <div className="container footer__nav">
        <a href="#topo" className="footer__logo">
          <span className="footer__marca">{iniciais}</span>
          {perfil.nome} {perfil.sobrenome}
        </a>

        <nav className="footer__links" aria-label="Navegação">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.texto}
            </a>
          ))}
        </nav>
      </div>

      <div className="container footer__barra">
        <span>
          © {new Date().getFullYear()} {perfil.nome} {perfil.sobrenome}
        </span>
        <span className="footer__meio">{perfil.cidade}</span>
        <a href="#topo">Voltar ao topo ↑</a>
      </div>
    </footer>
  )
}
