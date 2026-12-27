import Image from "next/image";
import { BookOpen, Clock } from "lucide-react";
import { insightArticles } from "./insight-data";

function InsightMetadata({
  category,
  date,
  dateTime,
  readTime,
}: {
  category: string;
  date: string;
  dateTime: string;
  readTime: string;
}) {
  return (
    <div className="insight-metadata">
      <span className="insight-category">{category}</span>
      <time dateTime={dateTime}>{date}</time>
      <span className="insight-read-time">
        <Clock size={13} aria-hidden="true" />
        {readTime}
      </span>
    </div>
  );
}

export default function InsightsSection() {
  const [featured, ...articles] = insightArticles;
  const FeaturedIcon = featured.icon;

  return (
    <section
      className="insights-section"
      id="insights"
      aria-labelledby="insights-title"
    >
      <div className="insights-container">
        <div className="insights-heading">
          <div>
            <p className="insights-eyebrow">
              <span>Knowledge & authority</span>
              <i aria-hidden="true" />
              Analysis for the decisions ahead
            </p>
            <h2 id="insights-title">The Knowledge Behind Better Decisions.</h2>
          </div>
          <p>
            Clear perspectives on sustainability standards, strategy and
            reporting to help leaders make informed decisions.
          </p>
        </div>

        <article className="insight-featured" id={`insight-${featured.id}`}>
          <div className="insight-featured-image">
            <Image
              src={featured.image}
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 46vw"
            />
            <span className="insight-image-shade" />
            <span className="insight-featured-label">
              <FeaturedIcon size={15} aria-hidden="true" />
              Featured insight
            </span>
            <span className="insight-featured-mark" aria-hidden="true">
              <BookOpen size={24} strokeWidth={1.5} />
            </span>
          </div>
          <div className="insight-featured-copy">
            <InsightMetadata
              category={featured.category}
              date={featured.publishedAt}
              dateTime={featured.dateTime}
              readTime={featured.readTime}
            />
            <h3>
              {featured.title}
            </h3>
            <p>{featured.description}</p>
            <div className="insight-author">By {featured.author}</div>
          </div>
        </article>

        <div className="insights-grid">
          {articles.map((article) => (
            <article
              className="insight-card"
              id={`insight-${article.id}`}
              key={article.id}
            >
              <div className="insight-card-image">
                <Image
                  src={article.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
                <span className="insight-image-shade" />
                <span className="insight-image-category">{article.category}</span>
              </div>
              <div className="insight-card-copy">
                <InsightMetadata
                  category={article.category}
                  date={article.publishedAt}
                  dateTime={article.dateTime}
                  readTime={article.readTime}
                />
                <h3>
                  {article.title}
                </h3>
                <p>{article.description}</p>
                <div className="insight-card-footer">
                  <span>By {article.author}</span>
                  <span>{article.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
