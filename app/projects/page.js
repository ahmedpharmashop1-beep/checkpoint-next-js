import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Projets | Portfolio",
  description: "Découvrez mes projets et réalisations.",
};

const projects = [
  {
    id: "1",
    title: "Application Web",
    description: "Une application moderne construite avec React et Next.js, avec rendu côté serveur et routage par fichier.",
    image: "/project-placeholder.svg",
    tags: ["Next.js", "React", "Tailwind"],
    link: "#",
  },
  {
    id: "2",
    title: "Site vitrine",
    description: "Site vitrine responsive avec animations fluides et bonnes pratiques SEO.",
    image: "/project-placeholder.svg",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "#",
  },
  {
    id: "3",
    title: "Dashboard analytique",
    description: "Tableau de bord avec visualisation de données et graphiques interactifs.",
    image: "/project-placeholder.svg",
    tags: ["React", "Chart.js", "API"],
    link: "#",
  },
  {
    id: "4",
    title: "Portfolio personnel",
    description: "Ce site portfolio réalisé avec Next.js, modules CSS et déploiement sur Vercel.",
    image: "/project-placeholder.svg",
    tags: ["Next.js", "SSR", "Vercel"],
    link: "/",
  },
];

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-[var(--primary)]">
        Réalisations
      </p>
      <h1 className="mt-2 text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
        Projets
      </h1>
      <p className="mt-2 text-[var(--muted-foreground)]">
        Une sélection de mes réalisations récentes.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="card-glow overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] shadow-lg transition"
          >
            <Link href={project.link} className="block">
              <div className="relative aspect-video overflow-hidden bg-[var(--primary-light)]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-300 hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <div className="p-5">
                <h2 className="text-xl font-semibold text-[var(--foreground)]">
                  {project.title}
                </h2>
                <p className="mt-2 text-[var(--muted-foreground)]">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[var(--primary-light)] px-3 py-1 text-xs font-medium text-[var(--primary-hover)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
