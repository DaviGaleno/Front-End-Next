export default function BannerDaPagina({ titulo, descricao }: { titulo: string; descricao: string }) {
  return (
    <header className="rounded-[1.25rem] bg-[#f1e9ff] bg-[radial-gradient(ellipse_at_top_right,#fff0bc,transparent_70%)] p-6 text-[#30174c] sm:p-9">
      <h1 className="m-0 text-[clamp(1.875rem,5vw,2.75rem)] leading-tight tracking-tight [overflow-wrap:anywhere]">
        {titulo}
      </h1>
      <p className="mb-0 mt-3 max-w-[52ch]">{descricao}</p>
    </header>
  );
}
