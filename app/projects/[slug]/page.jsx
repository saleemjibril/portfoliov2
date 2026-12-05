import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../components/nav";
import Footer from "../../components/footer";
import Reveal from "../../components/reveal";
import VisitBadge from "../../components/visitBadge";
import GallerySlider from "../../components/gallerySlider";
import { visibleProjects } from "../../data/projects";

export function generateStaticParams() {
  return visibleProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = visibleProjects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.plainName} — Saleem Jibril`,
    description: project.overview,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const index = visibleProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = visibleProjects[index];
  const next = visibleProjects[(index + 1) % visibleProjects.length];

  return (
    <>
      <div className="project-page">
        <Nav onInk />
        <div className="project-page__inner">
          <Link href="/#projects" className="project-page__back">
            ← All projects
          </Link>

          <Reveal as="h1" className="project-page__title">
            {project.name}
          </Reveal>

          <Reveal className="project-page__meta" delay={80}>
            <dl className="project-page__facts">
              {project.period && (
                <div>
                  <dt>Timeline</dt>
                  <dd>{project.period}</dd>
                </div>
              )}
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{project.types.join(", ")}</dd>
              </div>
              {project.sectors.length > 0 && (
                <div>
                  <dt>Sector</dt>
                  <dd>{project.sectors.join(", ")}</dd>
                </div>
              )}
            </dl>
            {project.url ? <VisitBadge url={project.url} /> : null}
          </Reveal>

          <Reveal className="project-page__hero" delay={140}>
            <Image
              src={
                project.hero ??
                `https://picsum.photos/seed/${project.seed}/1920/1080`
              }
              alt={`${project.plainName} — project hero`}
              fill
              sizes="(max-width: 900px) 100vw, 1200px"
              priority
            />
          </Reveal>

          <Reveal as="section" className="project-page__section">
            <h2>oVERVIEW</h2>
            <p className="project-page__overview">{project.overview}</p>
          </Reveal>

          <Reveal as="section" className="project-page__section">
            <h2>WHaT I DID</h2>
            <ul className="project-page__highlights">
              {project.highlights.map((highlight, i) => (
                <li key={highlight}>
                  <span className="project-page__highlight-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p>{highlight}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" className="project-page__section">
            <h2>STaCK</h2>
            <ul className="project-page__stack">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="section" className="project-page__section">
            <h2>GaLLERY</h2>
            <GallerySlider
              images={
                project.images ??
                [2, 3, 4, 5].map(
                  (n) =>
                    `https://picsum.photos/seed/${project.seed}-${n}/1200/900`
                )
              }
              alt={project.plainName}
            />
          </Reveal>

          <Link href={`/projects/${next.slug}`} className="project-page__next">
            <span className="project-page__next-label">Next project</span>
            <span className="project-page__next-name">
              {next.name} <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
