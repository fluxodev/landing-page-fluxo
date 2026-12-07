/** Presentation-only messages. API response codes and delivery contract remain unchanged. */
export interface ContactFormMessages {
  success: string;
  generic: string;
  validation: string;
  rateLimit: string;
  fields: {nameMin: string; nameMax: string; emailRequired: string; emailInvalid: string; companyMax: string; phoneInvalid: string; serviceMax: string; messageMin: string; messageMax: string; messageRequired: string};
}
export const ptContactMessages: ContactFormMessages = {
  success: "Recebemos sua mensagem! Em breve, entraremos em contato para conversar sobre seu projeto.",
  generic: "Não conseguimos enviar sua mensagem agora. Tente novamente ou fale conosco pelo WhatsApp.",
  validation: "Verifique os campos destacados e tente novamente.",
  rateLimit: "Muitas tentativas em pouco tempo. Tente novamente mais tarde.",
  fields: {nameMin: "Informe seu nome (mínimo de {min} caracteres).", nameMax: "O nome deve ter no máximo {max} caracteres.", emailRequired: "Informe seu e-mail.", emailInvalid: "Informe um endereço de e-mail válido.", companyMax: "O nome da empresa deve ter no máximo {max} caracteres.", phoneInvalid: "Informe um WhatsApp ou telefone válido com DDD.", serviceMax: "O serviço deve ter no máximo {max} caracteres.", messageMin: "A mensagem deve ter pelo menos {min} caracteres.", messageMax: "A mensagem deve ter no máximo {max} caracteres.", messageRequired: "Conte brevemente sobre o seu projeto ou necessidade."},
};
