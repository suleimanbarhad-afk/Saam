import Link from "next/link";

const links = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Skills", href: "/skills" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/6">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <Link href="/" className="font-mono text-sm font-semibold">
              <span className="text-violet-400">~/</span>suleiman
            </Link>
            <p className="mt-3 text-sm text-zinc-600">
              Email: placeholder@example.com
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Footer navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-500 transition-colors hover:text-zinc-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/6 pt-6 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Suleiman Osman Dahir</p>
          <p>GitHub and LinkedIn profiles: placeholder</p>
        </div>
      </div>
    </footer>
  );
}
