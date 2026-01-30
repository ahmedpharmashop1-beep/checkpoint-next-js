import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--card-border)] bg-[var(--card)]/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-[var(--primary)] transition hover:text-[var(--primary-hover)]"
        >
          Portfolio
        </Link>
        <ul className="flex gap-6">
          <li>
            <Link
              href="/"
              className="text-[var(--muted-foreground)] transition hover:text-[var(--primary)]"
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="text-[var(--muted-foreground)] transition hover:text-[var(--primary)]"
            >
              À propos
            </Link>
          </li>
          <li>
            <Link
              href="/projects"
              className="text-[var(--muted-foreground)] transition hover:text-[var(--primary)]"
            >
              Projets
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
