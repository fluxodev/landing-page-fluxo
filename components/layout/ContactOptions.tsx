import { Mail, Phone } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ContactOptions() {
  return <section className="contact-fallback" aria-labelledby="contact-heading"><div className="contact-fallback-inner">
    <p className="eyebrow"><span>CONTATO</span>Comece uma conversa</p>
    <h1 id="contact-heading">Conte o desafio.<br /><span>Vamos pensar juntos.</span></h1>
    <p>Use o formulário na página inicial ou fale diretamente com a Fluxo por e-mail ou telefone.</p>
    <div className="contact-fallback-actions">
      <Button href="/#contato" variant="arrow">Abrir formulário</Button>
      <Button href="mailto:contatoagenciafluxo@sejafluxo.com?subject=Projeto%20sob%20medida" variant="arrow"><Mail size={18} aria-hidden="true" /> Enviar e-mail</Button>
      <Button href="tel:+5519982349298" variant="secondary"><Phone size={18} aria-hidden="true" /> Ligar para a Fluxo</Button>
    </div>
    <div className="contact-fallback-note">contatoagenciafluxo@sejafluxo.com · +55 (19) 98234-9298</div>
  </div></section>;
}
