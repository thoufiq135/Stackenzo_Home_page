import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle, Clock, Share2 } from "lucide-react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { BLOG_ARTICLES, getBlogArticleBySlug } from "../data/blogData";
import { SeoHead } from "../seo/SeoManager";
import { buildArticleSchema, buildBreadcrumbSchema } from "../seo/schemas";
import NotFound from "./NotFound";

export default function BlogArticle() {
  const { slug } = useParams();
  const article = getBlogArticleBySlug(slug);

  const extraSchemas = useMemo(() => {
    if (!article) return [];
    return [
      buildArticleSchema({
        title: article.seoTitle,
        description: article.metaDescription,
        slug: article.slug,
        datePublished: article.datePublished,
        image: article.image,
      }),
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: article.title, path: `/blog/${article.slug}` },
      ]),
    ];
  }, [article]);

  if (!article) {
    return <NotFound />;
  }

  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const shareUrl = `https://www.stackenzo.com/blog/${article.slug}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#1A1A1A]">
      <SeoHead
        title={article.seoTitle}
        description={article.metaDescription}
        keywords={article.keywords}
        canonicalPath={`/blog/${article.slug}`}
        ogType="article"
        ogImage={article.image}
        extraSchemas={extraSchemas}
      />

      <Navbar />

      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6">
        <article className="max-w-4xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F04A06] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>

          <header className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-xs">
            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-4">
              <span className="font-semibold text-[#F04A06] bg-[#FFF4ED] px-3 py-1 rounded-full">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {article.datePublished}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#1A1A1A] leading-tight">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              {article.intro}
            </p>

            <div className="mt-6 rounded-2xl overflow-hidden aspect-[16/9] bg-gray-100">
              <img
                src={article.image}
                alt={article.title}
                width="960"
                height="540"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </header>

          {/* Article Body */}
          <div className="mt-8 bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 space-y-8 shadow-xs">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A1A]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700">
                        <CheckCircle className="w-4 h-4 text-[#F04A06] mt-1 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Social Sharing */}
            <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                <Share2 className="w-4 h-4 text-[#F04A06]" />
                <span>Share this guide:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gray-200 px-3.5 py-1.5 text-xs font-semibold hover:border-[#F04A06] hover:text-[#F04A06]"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gray-200 px-3.5 py-1.5 text-xs font-semibold hover:border-[#F04A06] hover:text-[#F04A06]"
                >
                  X / Twitter
                </a>
              </div>
            </div>
          </div>

          {/* Service Page CTA */}
          <div className="mt-8 rounded-3xl bg-gradient-to-r from-[#F04A06] to-[#C5531A] text-white p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-lg">
            <div className="max-w-xl">
              <h2 className="text-xl sm:text-2xl font-black">{article.cta.title}</h2>
              <p className="mt-1.5 text-sm sm:text-base text-white/90">{article.cta.description}</p>
            </div>
            <Link
              to={article.cta.to}
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#F04A06] px-6 py-3 text-sm font-bold hover:bg-[#FFF4ED] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>{article.cta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Related Guides */}
          <section className="mt-12">
            <h2 className="text-xl font-bold text-[#1A1A1A] mb-5">Related STEM &amp; Robotics Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="bg-white rounded-2xl border border-gray-200 p-5 hover:border-[#F04A06] transition-colors"
                >
                  <span className="text-[11px] font-semibold text-[#F04A06]">{rel.category}</span>
                  <h3 className="mt-1 text-base font-bold text-[#1A1A1A] leading-snug">{rel.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
