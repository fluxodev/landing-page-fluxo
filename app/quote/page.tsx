import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactOptions from "@/components/layout/ContactOptions";

export const metadata: Metadata = {
  title: "Contato",
  description: "Converse com a Fluxo sobre um sistema sob medida para sua empresa. Fale diretamente por e-mail ou telefone.",
  alternates: { canonical: "https://sejafluxo.com/quote" },
};

export default function ContactPage() {
  return <><Header /><main><ContactOptions /></main><Footer /></>;
}
