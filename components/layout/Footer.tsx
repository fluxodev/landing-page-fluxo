import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-top section-shell">
        <Link href="/" className="footer-logo" aria-label="Fluxo, início"><Image src="/Fluxo-logo-site.png" alt="" width={160} height={40} /></Link>
        <p>Software que acompanha o movimento do seu negócio.</p>
      </div>
      <div className="site-footer-bottom section-shell">
        <nav aria-label="Navegação do rodapé">
          <Link href="/">Início</Link><Link href="/#solucoes">Soluções</Link><Link href="/#processo">Processo</Link><Link href="/quote">Contato</Link>
        </nav>
        <div className="footer-contact">
          <a href="mailto:contatoagenciafluxo@sejafluxo.com">contatoagenciafluxo@sejafluxo.com</a>
          <a href="tel:+5519982349298">+55 (19) 98234-9298</a>
        </div>
      </div>
      <div className="site-footer-credit section-shell"><span>© {new Date().getFullYear()} Fluxo</span><span>Feito para seguir em frente.</span></div>
    </footer>
  );
}
