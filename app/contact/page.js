import Button from "@/components/Button";

export const metadata = {
  title: "Contact | Portfolio",
  description: "Contactez-moi pour vos projets ou collaborations.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-[var(--primary)]">
        Échange
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
        Contact
      </h1>
      <p className="mt-2 text-[var(--muted-foreground)]">
        Une question ou un projet ? N&apos;hésitez pas à me contacter.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-[var(--foreground)]">
            Informations de contact
          </h2>
          <ul className="mt-4 space-y-3 text-[var(--muted-foreground)]">
            <li>
              <strong className="text-[var(--foreground)]">Email :</strong>{" "}
              <a
                href="mailto:contact@exemple.com"
                className="text-[var(--primary)] underline transition hover:text-[var(--primary-hover)]"
              >
                contact@exemple.com
              </a>
            </li>
            <li>
              <strong className="text-[var(--foreground)]">Téléphone :</strong>{" "}
              +33 6 00 00 00 00
            </li>
            <li>
              <strong className="text-[var(--foreground)]">LinkedIn :</strong>{" "}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--primary)] underline transition hover:text-[var(--primary-hover)]"
              >
                linkedin.com/in/votre-profil
              </a>
            </li>
            <li>
              <strong className="text-[var(--foreground)]">GitHub :</strong>{" "}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--primary)] underline transition hover:text-[var(--primary-hover)]"
              >
                github.com/votre-username
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-lg">
          <h2 className="text-xl font-semibold text-[var(--foreground)]">
            Envoyer un message
          </h2>
          <form action="#" method="post" className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="mt-1 w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)] transition focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="mt-1 w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)] transition focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-[var(--foreground)]"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="mt-1 w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)] transition focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20"
              />
            </div>
            <Button type="button" variant="primary">
              Envoyer
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
