import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { BLOG_ARTICLES } from "../data/blogData";
import { LOCAL_SEO_LIST } from "../data/localSeoData";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(BLOG_ARTICLES.map((a) => a.category)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catMatch = selectedCategory === "All" || article.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.metaDescription.toLowerCase().includes(q) ||
        article.keywords.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#1A1A1A]">
      <Navbar />

      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F04A06]/30 bg-[#FFF4ED] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#F04A06] mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              Robotics &amp; STEM Knowledge Hub
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-[#1A1A1A] leading-tight">
              Robotics &amp; STEM Education Guides for Schools
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              Practical resources for school principals, educators, and parents on setting up school robotics labs, STEM curriculum, AI literacy, electronics, and 3D printing.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#F04A06] text-white"
                      : "bg-[#F7F4EF] text-gray-700 hover:bg-[#FFF4ED] hover:text-[#F04A06]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full rounded-xl border border-gray-200 bg-[#F7F4EF] pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#F04A06]"
              />
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#F04A06]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <Link to={`/blog/${article.slug}`} className="block aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      decoding="async"
                      width="640"
                      height="400"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-gray-500 mb-3">
                      <span className="font-semibold text-[#F04A06] bg-[#FFF4ED] px-2.5 py-0.5 rounded-full">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#F04A06] transition-colors leading-snug">
                      <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className="mt-2.5 text-sm text-gray-600 leading-relaxed line-clamp-3">
                      {article.metaDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-gray-100">
                  <Link
                    to={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F04A06] hover:underline"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Internal Links to Robotics Lab & Regional Pages */}
          <section className="mt-16 bg-white rounded-3xl border border-gray-200 p-8 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A1A]">
                  Explore Robotics Lab Setup Across South India
                </h2>
                <p className="mt-2 text-sm sm:text-base text-gray-600">
                  See our turnkey school robotics lab packages or explore regional program availability.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {LOCAL_SEO_LIST.map((loc) => (
                    <Link
                      key={loc.slug}
                      to={`/locations/${loc.slug}`}
                      className="rounded-full border border-gray-200 bg-[#F7F4EF] hover:border-[#F04A06] hover:text-[#F04A06] px-3.5 py-1.5 text-xs font-semibold transition-colors"
                    >
                      Robotics in {loc.city}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                to="/roboticlab"
                className="inline-flex items-center gap-2 rounded-full bg-[#F04A06] hover:bg-[#C5531A] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors shrink-0 self-start lg:self-auto"
              >
                <span>Explore Robotics Lab Setup</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
