import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HomeExperience from "@/components/home/HomeExperience";

export const metadata: Metadata = {
  title: { absolute: "Sistemas sob medida para empresas | Fluxo" },
  description: "A Fluxo desenvolve sistemas sob medida para simplificar processos, conectar informações e apoiar a evolução da sua empresa.",
  alternates: { canonical: "https://sejafluxo.com/" },
  openGraph: {
    title: "Sistemas sob medida para empresas | Fluxo",
    description: "Software que acompanha o movimento do seu negócio.",
    url: "https://sejafluxo.com/",
  },
};

export default function Home() {
  return <div className="mineral-home"><a className="mineral-skip" href="#conteudo">Pular para o conteúdo</a><Header placement="overlay" /><main id="conteudo" tabIndex={-1}><HomeExperience /></main><Footer variant="home" /></div>;
}
