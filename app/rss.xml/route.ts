import { articles } from "@/lib/content";
import { renderRssFeed, type RssEntry } from "@/lib/rss";
import { CATEGORY_MAP, SITE_URL } from "@/lib/site";

/**
 * A public, opt-in-free RSS 2.0 feed sourced from approved production content.
 * It lists the calendar publication date rather than treating routine edits
 * as brand-new articles.
 */
export function GET() {
  const articleEntries: RssEntry[] = articles.map((article) => ({
    title: article.title,
    description: article.description,
    url: `${SITE_URL}/articles/${article.slug}`,
    publishedDate: article.publishedDate,
    category: CATEGORY_MAP[article.category].name,
  }));

  return new Response(renderRssFeed(articleEntries, SITE_URL), {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=900",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
