/* =====================================================================
   CONTATO — 07 · Chamada final + links
   Links vêm de src/config/perfil.js  (campo "contato")
   ===================================================================== */
import { perfil } from '../../config/perfil.js'
import './Contato.css'

export default function Contato() {
  const c = perfil.contato

  // Só mostra os links que estiverem preenchidos no perfil.js
  const redes = [
    { nome: 'YouTube', url: c.youtube },
    { nome: 'Behance', url: c.behance },
    { nome: 'LinkedIn', url: c.linkedin },
    { nome: 'Instagram', url: c.instagram },
    { nome: 'WhatsApp', url: c.whatsapp ? `https://wa.me/${c.whatsapp}` : '' },
  ].filter((r) => r.url)

  return (
    <section className="contato" id="contato">
      <div className="container">
        <span className="etiqueta contato__etiqueta">
          <b>[07]</b> Contato
        </span>

        <h2 className="contato__titulo revelar">
          Vamos criar algo
          <br />
          que <em>chame atenção?</em>
        </h2>

        <a className="contato__email revelar" href={`mailto:${c.email}`}>
          {c.email}
          <span aria-hidden>↗</span>
        </a>

        <ul className="contato__redes revelar">
          {redes.map((r) => (
            <li key={r.nome}>
              <a href={r.url} target="_blank" rel="noreferrer">
                <span>{r.nome}</span>
                <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
