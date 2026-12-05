"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./reveal";
import VisitBadge from "./visitBadge";
import { visibleProjects } from "../data/projects";

const typeFilters = ["All", "Mobile Apps", "Web App", "Websites", "WordPress"];
const sectorFilters = ["Sustainability", "Finance", "Agriculture", "Web3"];

export default function Projects() {
  const [activeType, setActiveType] = useState("All");
  const [activeSector, setActiveSector] = useState(null);

  const typeCount = (type) =>
    type === "All"
      ? visibleProjects.length
      : visibleProjects.filter((p) => p.types.includes(type)).length;

  const sectorCount = (sector) =>
    visibleProjects.filter((p) => p.sectors.includes(sector)).length;

  const visible = visibleProjects.filter(
    (p) =>
      (activeType === "All" || p.types.includes(activeType)) &&
      (!activeSector || p.sectors.includes(activeSector))
  );

  const filterKey = `${activeType}-${activeSector ?? "all"}`;

  return (
    <section className="projects" id="projects">
      <Reveal as="h2" className="projects__heading">
        FEaTURED
        <br />
        PRoJECTS
      </Reveal>

      <Reveal className="projects__filters" delay={100}>
        <div className="projects__filter-group" role="group" aria-label="Filter by type">
          {typeFilters.map((type) => (
            <button
              key={type}
              type="button"
              className={`projects__filter${
                activeType === type ? " is-active" : ""
              }`}
              onClick={() => setActiveType(type)}
            >
              {type}
              <sup>{typeCount(type)}</sup>
            </button>
          ))}
        </div>
        <div
          className="projects__filter-group projects__filter-group--sectors"
          role="group"
          aria-label="Filter by sector"
        >
          {sectorFilters.map((sector) => (
            <button
              key={sector}
              type="button"
              className={`projects__filter${
                activeSector === sector ? " is-active" : ""
              }`}
              onClick={() =>
                setActiveSector(activeSector === sector ? null : sector)
              }
            >
              {sector}
              <sup>{sectorCount(sector)}</sup>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="projects__grid">
        {visible.map((project, index) => (
          <Reveal
            as="article"
            className="project-card"
            key={`${filterKey}-${project.name}`}
            delay={index * 80}
          >
            <div className="project-card__media">
              <Image
                src={
                  project.card ??
                  project.hero ??
                  `https://picsum.photos/seed/${project.seed}/1200/750`
                }
                alt={`${project.blurb} — project image`}
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
              />
              <Link
                className="project-card__details"
                href={`/projects/${project.slug}`}
              >
                Details +
              </Link>
            </div>
            <div className="project-card__bar">
              <div className="project-card__info">
                <h3 className="project-card__title">{project.name}</h3>
                <p className="project-card__blurb">{project.blurb}</p>
                <ul className="project-card__tags">
                  {[...project.types, ...project.sectors].map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <VisitBadge url={project.url} />
            </div>
          </Reveal>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="projects__empty">
          Nothing in this combo yet — try another filter.
        </p>
      )}
    </section>
  );
}
