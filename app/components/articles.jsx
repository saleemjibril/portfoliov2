import Image from "next/image";
import Parser from "rss-parser";
import Reveal from "./reveal";

const FEED_URL = "https://medium.com/feed/@saleemjibril";
const MEDIUM_PROFILE = "https://medium.com/@saleemjibril";

function firstImage(html) {
  const match = html?.match(/<img[^>]+src="([^"]+)"/);
  return match?.[1] ?? null;
}

function snippet(html, length = 150) {
  const text = html
    ?.replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return null;
  return text.length > length ? `${text.slice(0, length).trimEnd()}…` : text;
}

async function getArticles() {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    const parser = new Parser({
      customFields: { item: [["content:encoded", "content"]] },
    });
    const feed = await parser.parseString(xml);

    return (feed.items ?? []).slice(0, 6).map((item) => ({
      title: item.title,
      link: item.link?.split("?")[0] ?? item.link,
      date: item.pubDate
        ? new Date(item.pubDate).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : null,
      category: item.categories?.[0] ?? null,
      image: firstImage(item.content),
      snippet: snippet(item.content),
    }));
  } catch {
    // Feed being unreachable shouldn't break the page — just skip the section.
    return [];
  }
}

export default async function Articles() {
  const articles = await getArticles();
  if (articles.length === 0) return null;

  return (
    <section className="articles" id="writing">
      <div className="articles__inner">
        <Reveal className="articles__header">
          <h2 className="articles__heading">WRiTING</h2>
          <a
            className="articles__all"
            href={MEDIUM_PROFILE}
            target="_blank"
            rel="noreferrer"
          >
            All articles on Medium <span aria-hidden="true">↗</span>
          </a>
        </Reveal>

        <div className="articles__grid">
          {articles.map((article, index) => (
            <Reveal
              as="article"
              className="article-card"
              key={article.link}
              delay={index * 80}
            >
              <a
                className="article-card__link"
                href={article.link}
                target="_blank"
                rel="noreferrer"
              >
                {article.image && (
                  <div className="article-card__media">
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                    />
                  </div>
                )}
                <p className="article-card__meta">
                  {article.date}
                  {article.category && <span> · {article.category}</span>}
                </p>
                <h3 className="article-card__title">{article.title}</h3>
                {article.snippet && (
                  <p className="article-card__snippet">{article.snippet}</p>
                )}
                <span className="article-card__cta">
                  Read on Medium <span aria-hidden="true">↗</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
