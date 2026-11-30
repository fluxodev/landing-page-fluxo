import Button from "@/components/ui/Button";

export default function NotFound() {
  return <div className="mineral-not-found">
    <p className="mineral-not-found__code">404</p>
    <h1>Página não encontrada.</h1>
    <p>A página pode ter sido movida ou o endereço pode estar incorreto.</p>
    <Button href="/" tone="mineral" variant="arrow">Ir para o início</Button>
  </div>;
}
