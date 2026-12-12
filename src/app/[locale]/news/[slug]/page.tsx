import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, localePath, locales } from "@/lib/i18n";
import type { Locale } from "@/types/content";
import { articles, getArticle } from "@/content/articles";
import { getPlatform } from "@/content/platforms";
import { linkifyParagraph } from "@/lib/linkify";
import { PlatformCard } from "@/components/platforms/platform-card";
import { Reveal } from "@/components/motion/reveal";
import { GoldButtonLink } from "@/components/ui/buttons";
import { ViewCounter } from "@/components/analytics/view-counter";
import { site } from "@/lib/site";
import { jsonLdHtml, metaDescription } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const article = getArticle(slug);
  if (!article) return {};
  return {
    // Absolute: long editorial titles must not overflow with the brand suffix.
    title: { absolute: article.title[locale] },
    description: metaDescription(article.excerpt[locale]),
    keywords: article.keywords,
    alternates: {
      canonical: `/${locale}/news/${article.slug}`,
      languages: {
        en: `/en/news/${article.slug}`,
        fr: `/fr/news/${article.slug}`,
        "x-default": `/en/news/${article.slug}`,
      },
    },
    openGraph: {
      type: "article",
      title: article.title[locale],
      description: metaDescription(article.excerpt[locale]),
      publishedTime: article.date,
      url: `/${locale}/news/${article.slug}`,
      // Defining openGraph here replaces the inherited block, which would
      // silently drop the locale OG image — re-attach it explicitly.
      images: [`/${locale}/opengraph-image`],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  const article = getArticle(slug);
  if (!article) notFound();

  const related = article.relatedPlatformSlugs
    .map((s) => getPlatform(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3);
  const otherArticles = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const author = article.author === "founder" ? dict.news.byFounder : dict.news.byGroup;

  // One shared set so each platform is linked exactly once across the body.
  const linked = new Set<string>();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[locale],
    description: article.excerpt[locale],
    datePublished: article.date,
    inLanguage: locale,
    author:
      article.author === "founder"
        ? { "@type": "Person", name: site.founder.shortName, jobTitle: "Founder and Group Chief Executive" }
        : { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/${locale}/news/${article.slug}`,
    keywords: article.keywords.join(", "),
  };

  // Answer-engine structured data: FAQPage lets search and AI engines extract
  // and cite concise answers directly. Only emitted when the article ships FAQs.
  const faqJsonLd = article.faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: article.faq.map((item) => ({
          "@type": "Question",
          name: item.q[locale],
          acceptedAnswer: { "@type": "Answer", text: item.a[locale] },
        })),
      }
    : null;

  return (
    <>
      <section className="surface-midnight px-4 pb-14 pt-36 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <nav aria-label="Breadcrumb" className="text-sm t-soft">
              <Link href={localePath(locale, "/news")} className="hover:text-gold-bright">
                ← {dict.news.backToNews}
              </Link>
            </nav>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-gold/30 px-3 py-1 font-mono-label text-[0.62rem] text-gold">
                {article.category[locale]}
              </span>
              <time dateTime={article.date} className="font-mono-label text-[0.62rem] t-soft">
                {new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", { dateStyle: "long" }).format(
                  new Date(article.date),
                )}
              </time>
              <ViewCounter path={`/${locale}/news/${article.slug}`} label={dict.news.viewsLabel} />
            </div>
            <h1 className="font-display mt-5 text-3xl font-bold leading-tight tracking-tight t-fg sm:text-4xl lg:text-5xl">
              {article.title[locale]}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-gold/90">{article.excerpt[locale]}</p>
            <p className="mt-4 text-sm t-soft">{author}</p>
          </Reveal>
        </div>
      </section>

      <article className="py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="space-y-6 text-base leading-relaxed t-fg sm:text-lg">
              {article.body[locale].map((paragraph, i) => (
                <p key={i}>{linkifyParagraph(paragraph, locale, linked)}</p>
              ))}
            </div>
          </Reveal>

          {article.communitySummaries ? (
            <Reveal delay={0.05}>
              <aside className="card-glass mt-12 rounded-2xl border-l-2 border-l-gold p-6">
                <h2 className="font-mono-label text-[0.62rem] text-gold">{dict.news.communityLabel}</h2>
                {article.communitySummaries.ln ? (
                  <p lang="ln" className="mt-4 text-sm leading-relaxed t-fg">
                    <span className="font-semibold text-gold">Na Lingala · </span>
                    {article.communitySummaries.ln}
                  </p>
                ) : null}
                {article.communitySummaries.sw ? (
                  <p lang="sw" className="mt-4 text-sm leading-relaxed t-fg">
                    <span className="font-semibold text-gold">Kwa Kiswahili · </span>
                    {article.communitySummaries.sw}
                  </p>
                ) : null}
              </aside>
            </Reveal>
          ) : null}

          {article.faq && article.faq.length > 0 ? (
            <Reveal delay={0.05}>
              <section className="mt-14" aria-labelledby="faq-heading">
                <h2 id="faq-heading" className="font-display text-2xl font-bold tracking-tight t-fg sm:text-3xl">
                  {dict.news.faqTitle}
                </h2>
                <dl className="mt-8 space-y-8">
                  {article.faq.map((item, i) => (
                    <div key={i}>
                      <dt className="font-display text-lg font-semibold leading-snug t-fg">{item.q[locale]}</dt>
                      <dd className="mt-3 text-base leading-relaxed t-soft sm:text-lg">
                        {linkifyParagraph(item.a[locale], locale, linked)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </Reveal>
          ) : null}

          <Reveal delay={0.1}>
            <div className="gold-line mt-14" aria-hidden />
            <div className="mt-10">
              <GoldButtonLink href={localePath(locale, "/contact")}>{dict.common.startConversation}</GoldButtonLink>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
          {related.length > 0 ? (
            <Reveal>
              <h2 className="font-mono-label text-xs text-gold">{dict.news.platformsInStory}</h2>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {related.map((p) => (
                  <li key={p.id}>
                    <PlatformCard platform={p} locale={locale} dict={dict} />
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}

          <Reveal delay={0.1}>
            <h2 className="font-mono-label mt-16 text-xs text-gold">{dict.news.furtherReading}</h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {otherArticles.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={localePath(locale, `/news/${a.slug}`)}
                    className="card-glass card-glass-hover block h-full rounded-2xl p-6"
                  >
                    <span className="font-mono-label text-[0.6rem] text-gold">{a.category[locale]}</span>
                    <span className="font-display mt-2 block text-lg font-semibold leading-snug t-fg">
                      {a.title[locale]}
                    </span>
                    <span className="mt-3 block text-sm t-soft line-clamp-2">{a.excerpt[locale]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      {faqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(faqJsonLd) }} />
      ) : null}
    </>
  );
}
