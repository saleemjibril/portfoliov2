import Image from "next/image";
import Reveal from "./reveal";

const todos = [
  { label: "Migrate portfolio to Next.js", done: true },
  { label: "Update my work playlist", done: true },
  { label: "Write project case studies", done: false },
  { label: "Publish a new Medium article", done: false },
];

const stack = [
  "React",
  "TypeScript",
  "Next.js",
  "GraphQL",
  "Redux",
  "Docker",
  "Kubernetes",
  "GCP",
  "Sass",
  "Web Animations",
];

const PLAYLIST_URL =
  "https://open.spotify.com/playlist/3QbhrX30xZcF515lfuIJoR";

// Spotify's public oEmbed endpoint — no API credentials required.
async function getPlaylist() {
  try {
    const res = await fetch(
      `https://open.spotify.com/oembed?url=${encodeURIComponent(PLAYLIST_URL)}`,
      { next: { revalidate: 86400 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return { title: data.title, image: data.thumbnail_url };
  } catch {
    return null;
  }
}

const organizations = [
  { name: "TracTrac", url: "https://tractrac.co/" },
  { name: "LaunchLegends", url: "https://launchlegends.io/" },
  { name: "Netzence", url: "https://netzence.com/" },
  { name: "The Bulb", url: "https://thebulb.africa/" },
  { name: "Finclusion", url: "https://finclusion.ai/" },
  { name: "Autheo", url: "https://autheo.com/" },
];

function CardHeader({ icon, iconClass, service, title }) {
  return (
    <div className="card__header">
      <span className={`card__icon ${iconClass}`}>{icon}</span>
      <div className="card__meta">
        <span className="card__service">{service}</span>
        <span className="card__title">{title}</span>
      </div>
    </div>
  );
}

// Set to true to bring back the bento cards grid under the intro.
const SHOW_CARDS = false;

export default async function Monitor() {
  const playlist = SHOW_CARDS ? await getPlaylist() : null;

  return (
    <div className="monitor">
      <Reveal as="header" className="monitor__intro">
        <p className="monitor__eyebrow">Software Engineer — 4+ years</p>
        <h1 className="monitor__heading">
          Hey, I&apos;m Saleem Jibril. I build scalable software for fintech, agriculture, sustainability, blockchain, and more.
        </h1>
        <p className="monitor__worked">
          <span className="monitor__worked-label">Worked at:</span>{" "}
          {organizations.map((org, index) => (
            <span key={org.name}>
              <a
                href={org.url}
                target="_blank"
                rel="noreferrer"
                className="monitor__worked-link"
              >
                {org.name}
              </a>
              {index < organizations.length - 2
                ? ", "
                : index === organizations.length - 2
                  ? ", and "
                  : ""}
            </span>
          ))}
        </p>
      </Reveal>

      {SHOW_CARDS && (
        <div className="monitor__grid">
          <Reveal as="article" className="card card--watching" delay={0}>
            <CardHeader icon="N" iconClass="card__icon--netflix" service="Currently Watching" title="Suits" />
            <div className="card__media">
              <Image
                src="https://m.media-amazon.com/images/M/MV5BYmE4MmNjZjUtNTEyNy00NTZiLWE4NTktYjM2NjBhYzQ1N2IzXkEyXkFqcGc@._V1_.jpg"
                alt="Currently watching Suits placeholder"
                fill
                sizes="(max-width: 760px) 100vw, 25vw"
              />
            </div>
          </Reveal>

          <Reveal as="article" className="card card--todos" delay={80}>
            <CardHeader icon="✏︎" iconClass="card__icon--todo" service="Saleem" title="Website To-Dos" />
            <ul className="card__todos">
              {todos.map((todo) => (
                <li key={todo.label} className={todo.done ? "is-done" : ""}>
                  <span className="card__todos-check" aria-hidden="true" />
                  {todo.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="article" className="card card--playstation" delay={160}>
            <CardHeader icon="PS" iconClass="card__icon--ps" service="Playstation" title="GTA V" />
            <div className="card__media">
              <Image
                src="https://media.rawg.io/media/games/456/456dea5e1c7e3cd07060c14e96612001.jpg"
                alt="Grand Theft Auto V key art"
                fill
                sizes="(max-width: 760px) 100vw, 25vw"
              />
            </div>
          </Reveal>

          <Reveal as="article" className="card card--playlist" delay={0}>
            <CardHeader
              icon="♪"
              iconClass="card__icon--spotify"
              service="Playlist"
              title={playlist?.title ?? "saleem's work vibes"}
            />
            <a
              className={`card__media${playlist?.image ? "" : " card__media--playlist"}`}
              href={PLAYLIST_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Open playlist on Spotify"
            >
              {playlist?.image ? (
                <Image
                  src={playlist.image}
                  alt={`${playlist.title} — playlist cover`}
                  fill
                  sizes="(max-width: 760px) 100vw, 25vw"
                />
              ) : (
                <>
                  <span>Wo</span>
                  <span>RK</span>
                </>
              )}
            </a>
          </Reveal>

          <Reveal as="article" className="card card--stack" delay={80}>
            <CardHeader icon="{}" iconClass="card__icon--stack" service="Toolbox" title="Technologies I reach for" />
            <ul className="card__chips">
              {stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="article" className="card card--counter" delay={160}>
            <CardHeader icon="▲" iconClass="card__icon--counter" service="Shipped" title="Projects Live" />
            <p className="card__number">12+</p>
          </Reveal>

          <Reveal as="article" className="card card--medium" delay={0}>
            <CardHeader icon="M" iconClass="card__icon--medium" service="Medium" title="Latest Writing" />
            <p className="card__text">
              I love writing about the technologies I learn and my experience
              learning them.
            </p>
            <a
              className="card__link"
              href="https://medium.com/@saleemjibril"
              target="_blank"
              rel="noreferrer"
            >
              Read on Medium ↗
            </a>
          </Reveal>

          <Reveal as="article" className="card card--exploring" delay={80}>
            <CardHeader icon="◎" iconClass="card__icon--explore" service="Currently Exploring" title="Web3 & AI" />
            <p className="card__text">
              I am currently exploring newer web3 and AI technologies. I am
              excited to see where it takes me.
            </p>
            <p className="card__text card__text--muted">
              Also into: frontend animation, and football.
            </p>
          </Reveal>
        </div>
      )}
    </div>
  );
}
