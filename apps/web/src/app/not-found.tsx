import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <p className="font-display text-sm font-semibold tracking-[0.3em] text-primary">
        404
      </p>
      <h1 className="mt-4 text-balance font-display text-3xl text-foreground sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-4 max-w-md font-editorial text-xl leading-8 text-muted-foreground">
        O endereço não existe ou mudou de lugar.
      </p>
      <Link
        className="valhalla-cut-corners mt-8 inline-flex min-h-12 items-center justify-center bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary-hover"
        href="/"
      >
        Voltar ao início
      </Link>
    </main>
  );
}
