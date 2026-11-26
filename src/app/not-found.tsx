import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="mx-auto flex min-h-[65vh] max-w-6xl items-center px-5 sm:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
            404 / Not found
          </p>
          <h1 className="mt-5 text-5xl font-semibold tracking-tight">Page unavailable.</h1>
          <p className="mt-5 max-w-lg leading-7 text-zinc-400">
            The requested page does not exist or may not have been published yet.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex h-12 items-center rounded-md bg-violet-500 px-5 text-sm font-medium text-white hover:bg-violet-400"
          >
            Return home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
