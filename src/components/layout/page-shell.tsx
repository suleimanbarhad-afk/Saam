import type { ReactNode } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

interface PageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: PageShellProps) {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
            {eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            {description}
          </p>
          {children}
        </section>
      </main>
      <Footer />
    </>
  );
}
