import Image from "next/image";

export const metadata = {
  title: "À propos | Portfolio",
  description: "En savoir plus sur mon parcours et mes compétences.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-[var(--primary)]">
        Qui je suis
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
        À propos
      </h1>
      <p className="mt-2 text-[var(--muted-foreground)]">
        Mon parcours et ma vision.
      </p>

      <div className="mt-12 flex flex-col gap-12 lg:flex-row lg:items-start">
        <div className="relative h-64 w-64 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--card-border)] bg-[var(--card)] shadow-xl sm:h-80 sm:w-80">
          <Image
            src="/profile.svg"
            alt="Photo de profil"
            fill
            className="object-cover"
            sizes="320px"
            priority
          />
        </div>
        <div className="flex-1 space-y-4 text-[var(--foreground)]">
          <p className="text-lg leading-relaxed">
            Je suis un développeur web passionné par la création d&apos;applications
            modernes et accessibles. Mon parcours m&apos;a conduit à me spécialiser
            dans les technologies JavaScript et l&apos;écosystème React / Next.js.
          </p>
          <p className="leading-relaxed">
            J&apos;aime résoudre des problèmes complexes, concevoir des interfaces
            utilisateur soignées et contribuer à des projets qui ont un impact.
            En dehors du code, je suis curieux des nouvelles tendances tech et
            j&apos;aime partager mes connaissances.
          </p>
          <h2 className="pt-4 text-xl font-semibold text-[var(--primary)]">
            Parcours
          </h2>
          <ul className="list-inside list-disc space-y-2 text-[var(--muted-foreground)]">
            <li>Formation en développement web (GoMyCode, etc.)</li>
            <li>Projets personnels et contributions open source</li>
            <li>Expérience en création de sites vitrines et applications web</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
