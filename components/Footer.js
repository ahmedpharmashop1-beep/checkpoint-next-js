export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--card-border)] bg-[var(--card)]/50">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <p className="text-center text-sm text-[var(--muted-foreground)]">
          © {currentYear} Portfolio. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
