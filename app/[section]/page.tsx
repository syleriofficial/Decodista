import type { Metadata } from "next";
import { ReviewsPage, getReviewArchive, type ReviewQuery } from "@/components/reviews-page";
import { ResponsiveImage } from "@/components/responsive-image";
import Link from "@/components/app-link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/article-card";
import { articles, getArticlesByCategory, getArticlesByContentType } from "@/lib/content";
import { parsePageNumber } from "@/lib/pagination";
import { CATEGORY_DEFINITIONS, CATEGORY_MAP, CONTENT_TYPE_MAP, SITE_NAME, SITE_URL, type CategorySlug } from "@/lib/site";

const PAGE_SIZE = 6;
const isCategory = (value: string): value is CategorySlug => value in CATEGORY_MAP;

export function generateStaticParams() {
  return CATEGORY_DEFINITIONS.map(({ slug }) => ({ section: slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<ReviewQuery>;
}): Promise<Metadata> {
  const { section } = await params;
  const query = await searchParams;
  const { page: pageParam } = query;
  if (!isCategory(section)) return {};
  const category = CATEGORY_MAP[section];
  if (section === "reviews") {
    const archive = getReviewArchive(query);
    if (!archive) return { robots: { index: false, follow: true }, alternates: { canonical: null } };
    if (archive.category || archive.format) return { title: "Reviews", description: category.description, robots: { index: false, follow: true }, alternates: { canonical: "/reviews" } };
  }
  const hasStories = getArticlesByCategory(section).length > 0;
  const page = parsePageNumber(pageParam);
  const pages = Math.max(1, Math.ceil(Math.max(0, getArticlesByCategory(section).length - 1) / PAGE_SIZE));
  if (page === null || page > pages) {
    return { robots: { index: false, follow: true }, alternates: { canonical: null } };
  }
  const title = `${category.name}${page > 1 ? ` — Page ${page}` : ""}`;
  const canonical = page > 1 ? `/${section}?page=${page}` : `/${section}`;
  return {
    title,
    description: category.description,
    alternates: { canonical },
    openGraph: { type: "website", title: `${title} | ${SITE_NAME}`, description: category.description, url: canonical },
    twitter: { card: "summary", title: `${title} | ${SITE_NAME}`, description: category.description },
    robots: {
      index: hasStories,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

export default async function CategoryPage({ params, searchParams }: { params: Promise<{ section: string }>; searchParams: Promise<ReviewQuery> }) {
  const { section } = await params;
  const query = await searchParams;
  const { page: pageParam } = query;
  if (!isCategory(section)) notFound();
  const category = CATEGORY_MAP[section];
  if (section === "reviews") {
    const archive = getReviewArchive(query);
    if (!archive) notFound();
    return <ReviewsPage archive={archive} />;
  }
  const isAppsSoftware = section === "apps-software";
  const isEditorialEmptyCategory = section === "science" || isAppsSoftware;
  const isVerticalCategory = section === "digital-life" || section === "security" || isEditorialEmptyCategory;
  const all = getArticlesByCategory(section);
  const page = parsePageNumber(pageParam);
  if (page === null) notFound();
  const featured = all[0];
  const listing = all.slice(1);
  const pages = Math.max(1, Math.ceil(listing.length / PAGE_SIZE));
  const visible = listing.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  if (page > pages) notFound();
  const discoverySections = [
    { href: "/ai", label: "AI", count: getArticlesByCategory("ai").length },
    { href: "/how-to", label: "How-To", count: getArticlesByContentType("how-to").length },
    { href: "/security", label: "Security", count: getArticlesByCategory("security").length },
  ].filter((item) => item.count > 0 && item.href !== `/${section}`);

  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }, { "@type": "ListItem", position: 2, name: category.name, item: `${SITE_URL}/${section}` }] };

  return (
    <main id="main-content" className={isVerticalCategory ? `category-page ${section}-page editorial-vertical-page` : "category-page"}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <header className="category-header wrap">
        <div><span className="eyebrow">Section / {category.mark}</span><h1>{category.name}</h1>{(!isAppsSoftware || all.length > 0) && <span className="category-count">{all.length > 0 ? `${all.length} published ${all.length === 1 ? "story" : "stories"}` : "Coverage coming when reporting is ready"}</span>}</div>
        <p>{category.description}</p>
      </header>
      {isAppsSoftware && page === 1 && (
        <section className="apps-software-scope wrap" aria-labelledby="apps-software-scope-title">
          <div className="section-heading"><div><span className="eyebrow">Editorial scope</span><h2 id="apps-software-scope-title">Find software that fits your work</h2></div></div>
          <div className="apps-software-scope-grid">
            <div><h3>Productivity & office</h3><p>Documents, spreadsheets, notes and everyday work.</p></div>
            <div><h3>Creative software</h3><p>Photo, video, audio and design workflows.</p></div>
            <div><h3>Files & utilities</h3><p>PDFs, backup, file management and desktop utilities.</p></div>
            <div><h3>Apps & alternatives</h3><p>Platform compatibility, free options and software choices.</p></div>
          </div>
        </section>
      )}
      {featured && page === 1 ? <section className="category-lead wrap" aria-labelledby="category-lead-title">
        <Link className="category-lead-image" href={`/articles/${featured.slug}`}><ResponsiveImage src={featured.featuredImage} alt={featured.featuredImageAlt} fill priority sizes="(max-width: 800px) 100vw, 58vw" /></Link>
        <div><span className="content-type-label">{CONTENT_TYPE_MAP[featured.contentType].name}</span><h2 id="category-lead-title"><Link href={`/articles/${featured.slug}`}>{featured.title}</Link></h2><p>{featured.standfirst}</p><Link className="read-link category-read-link" href={`/articles/${featured.slug}`}>Read the story <ArrowRight aria-hidden="true" /></Link></div>
      </section> : !featured ? (
        <section className={isEditorialEmptyCategory ? `section-principle wrap ${section}-empty-state editorial-empty-state` : "section-principle wrap"} aria-labelledby="section-coverage-title">
          {!isAppsSoftware && <span className="eyebrow">Editorial scope</span>}
          <h2 id="section-coverage-title">Coverage in development</h2>
          <p>{isAppsSoftware ? "Software guides and comparisons will appear here after editorial review." : `Our ${category.name.toLowerCase()} section will publish original, verified stories as they are ready. We do not fill sections with placeholder articles.`}</p>
          {!isEditorialEmptyCategory && (
            <>
              <div className="section-explore" aria-label="Explore published DECODISTA sections">
                <span className="eyebrow">Explore published guides</span>
                <div className="section-explore-links">
                  {discoverySections.map((item) => (
                    <Link href={item.href} key={item.href}>{item.label}<ArrowRight aria-hidden="true" /></Link>
                  ))}
                </div>
              </div>
              <p><Link className="read-link" href="/latest">Explore all published stories <ArrowRight aria-hidden="true" /></Link></p>
            </>
          )}
        </section>
      ) : null}
      {!featured && !isAppsSoftware && articles.length > 0 && (
        <section className={isEditorialEmptyCategory ? `section-block wrap editorial-vertical-section ${section}-elsewhere editorial-elsewhere` : "section-block wrap"} aria-labelledby="cross-section-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Elsewhere in DECODISTA</span>
              <h2 id="cross-section-title">Latest published across DECODISTA</h2>
            </div>
            <Link href="/latest">View all published stories <ArrowRight aria-hidden="true" /></Link>
          </div>
          <p className="cross-section-note">These articles are from other published sections, not {category.name.toLowerCase()} coverage.</p>
          <div className={isEditorialEmptyCategory ? "editorial-vertical-list" : "article-grid"}>
            {articles.slice(0, 3).map((article) => <ArticleCard key={article.slug} article={article} variant={isEditorialEmptyCategory ? "horizontal" : "standard"} imageSizes={isEditorialEmptyCategory ? "(max-width: 600px) 38vw, (max-width: 1000px) 32vw, 260px" : undefined} />)}
          </div>
        </section>
      )}
      {isAppsSoftware && page === 1 && <section className="apps-software-related wrap" aria-labelledby="apps-software-related-title">
        <h2 id="apps-software-related-title">Explore related sections</h2>
        <div className="section-explore-links">
          <Link href="/ai-tools">AI Tools<ArrowRight aria-hidden="true" /></Link>
          <Link href="/how-to">How-To<ArrowRight aria-hidden="true" /></Link>
          <Link href="/reviews">Reviews<ArrowRight aria-hidden="true" /></Link>
          <Link href="/security">Security<ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>}
      {listing.length > 0 && <section className={isVerticalCategory ? "section-block wrap editorial-vertical-section" : "section-block wrap"} aria-labelledby="category-latest-title">
        <div className="section-heading"><div><span className="eyebrow">Page {page} of {pages}</span><h2 id="category-latest-title">More in {category.shortName}</h2></div></div>
        <div className={isVerticalCategory ? "editorial-vertical-list" : "article-grid"}>{visible.map((article) => <ArticleCard key={article.slug} article={article} variant={isVerticalCategory ? "horizontal" : "standard"} imageSizes={isVerticalCategory ? "(max-width: 600px) 38vw, (max-width: 1000px) 32vw, 260px" : undefined} />)}</div>
        {pages > 1 && <nav className="pagination" aria-label="Category pagination">{page > 1 && <Link href={`/${section}?page=${page - 1}`}>Previous</Link>}<span>Page {page} of {pages}</span>{page < pages && <Link href={`/${section}?page=${page + 1}`}>Next</Link>}</nav>}
      </section>}
    </main>
  );
}
