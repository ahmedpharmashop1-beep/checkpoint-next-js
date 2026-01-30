import Link from "next/link";
import Image from "next/image";
import Button from "@/components/Button";

export default function Home() {
  const skills = [
    "React / Next.js",
    "JavaScript / TypeScript",
    "HTML & CSS",
    "Tailwind CSS",
    "Node.js",
    "Git",
  ];

  const featuredProjects = [
    { slug: "projet-1", title: "Application Web", description: "Une application moderne avec React et Next.js.", image: "/project-placeholder.svg" },
    { slug: "projet-2", title: "Site vitrine", description: "Site vitrine responsive avec animations.", image: "/project-placeholder.svg" },
    { slug: "projet-3", title: "Dashboard", description: "Tableau de bord avec visualisation de données.", image: "/project-placeholder.svg" },
  ];

  return (
    <>
      {/* Hero avec dégradé */}
      <section className="hero-gradient">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:py-28">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--primary)]">
              Développeur Web
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
              Bonjour, je suis{" "}
              <span className="bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] bg-clip-text text-transparent">
                "Ahmed"
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--muted-foreground)]">
              Passionné par la création d&apos;expériences numériques modernes
              et performantes. Je conçois des interfaces élégantes et des
              applications robustes.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="/projects">Voir mes projets</Button>
              <Button href="/contact" variant="secondary">
                Me contacter
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Compétences */}
      <section className="border-t border-[var(--card-border)] bg-[var(--card)]/30">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">
            Compétences
          </h2>
          <p className="mt-2 text-[var(--muted-foreground)]">
            Technologies et outils avec lesquels je travaille au quotidien.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-4 py-3 text-[var(--foreground)] shadow-sm transition hover:border-[var(--primary)] hover:shadow-md"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Aperçu des projets */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-2xl font-bold text-[var(--foreground)]">
          Projets récents
        </h2>
        <p className="mt-2 text-[var(--muted-foreground)]">
          Quelques réalisations récentes.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href="/projects"
              className="card-glow group overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-lg transition"
            >
              <div className="relative aspect-video overflow-hidden bg-[var(--primary-light)]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-[var(--foreground)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/projects">Tous les projets</Button>
        </div>
      </section>
    </>
  );
}
