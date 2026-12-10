import Link from "next/link";
import BannerDaPagina from "@/components/BannerDaPagina";

export default function Termos() {
  return (
    <section className="grid gap-6 sm:gap-8">
      <BannerDaPagina
        titulo="Termos de uso"
        descricao="Orientações para usar o mural de vagas e sua conta no Leque de Vagas."
      />
      <div className="grid gap-3">
        <section className="rounded-xl border border-borda bg-superficie p-4 sm:p-5">
          <h2 className="m-0">Consulta e candidatura</h2>
          <p className="mb-0 text-suave">
            Qualquer pessoa pode consultar as vagas abertas. Para se candidatar e acompanhar suas candidaturas, entre com uma conta de candidata.
          </p>
        </section>
        <section className="rounded-xl border border-borda bg-superficie p-4 sm:p-5">
          <h2 className="m-0">Publicação de vagas</h2>
          <p className="mb-0 text-suave">
            Contas de empresa podem publicar vagas e gerenciar as próprias publicações em Minha área.
          </p>
        </section>
      </div>
      <p className="m-0 border-t border-borda pt-4 text-sm text-suave">
        Consulte também a página de <Link href="/privacidade" className="font-semibold text-foco">Privacidade</Link>.
      </p>
    </section>
  );
}
