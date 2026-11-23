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
  return <><Header /><main id="conteudo"><HomeExperience /></main><Footer /></>;
}
