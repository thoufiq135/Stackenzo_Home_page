import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle, MapPin, Phone, School } from "lucide-react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { LOCAL_SEO_LIST, LOCAL_SEO_REGIONS } from "../data/localSeoData";
import { SeoHead } from "../seo/SeoManager";
import { buildBreadcrumbSchema, buildLocalBusinessSchema, buildServiceSchema } from "../seo/schemas";
import NotFound from "./NotFound";

export default function LocalRoboticsPage() {
  const { city } = useParams();
  const data = LOCAL_SEO_REGIONS[city?.toLowerCase()];

  const extraSchemas = useMemo(() => {
    if (!data) return [];
    return [
      buildLocalBusinessSchema({
        city: data.city,
        region: data.region,
        urlPath: `/locations/${data.slug}`,
      }),
      buildServiceSchema({
        name: data.headline,
        description: data.metaDescription,
        urlPath: `/locations/${data.slug}`,
        serviceType: `Robotics Lab Setup and STEM Education in ${data.city}`,
      }),
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Robotics Lab Setup", path: "/roboticlab" },
        { name: data.city, path: `/locations/${data.slug}` },
      ]),
    ];
  }, [data]);

  if (!data) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#1A1A1A]">
      <SeoHead
        title={data.seoTitle}
        description={data.metaDescription}
        keywords={data.keywords}
        canonicalPath={`/locations/${data.slug}`}
        extraSchemas={extraSchemas}
      />

      <Navbar />

      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Hero */}
          <section className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 shadow-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F04A06]/30 bg-[#FFF4ED] px-4 py-1.5 text-xs font-semibold text-[#F04A06] mb-5">
              <MapPin className="w-3.5 h-3.5" />
              {data.city}, {data.region}
            </span>

            <h1 className="text-3xl sm:text-5xl font-black text-[#1A1A1A] leading-tight">
              {data.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
              {data.subheadline}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/LabContact"
                className="inline-flex items-center gap-2 rounded-full bg-[#F04A06] hover:bg-[#C5531A] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors"
              >
                <span>Schedule a School Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/roboticlab"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white hover:border-[#F04A06] px-6 py-3 text-sm font-bold text-[#1A1A1A] transition-colors"
              >
                <span>Compare Lab Plans</span>
              </Link>
            </div>
          </section>

          {/* Local Highlights & Programs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="bg-white rounded-3xl border border-gray-200 p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F04A06] mb-3">
                <School className="w-4 h-4" />
                Why Schools in {data.city} Partner With Stackenzo
              </div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-5">
                Regional Support &amp; Execution
              </h2>
              <ul className="space-y-3">
                {data.localHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700">
                    <CheckCircle className="w-4 h-4 text-[#F04A06] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white rounded-3xl border border-gray-200 p-7 sm:p-9">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C5531A] mb-3">
                <Phone className="w-4 h-4" />
                Available Solutions
              </div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-5">
                STEM &amp; Robotics Programs in {data.city}
              </h2>
              <ul className="space-y-3">
                {data.programs.map((prog) => (
                  <li key={prog} className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700">
                    <CheckCircle className="w-4 h-4 text-[#C5531A] mt-1 shrink-0" />
                    <span>{prog}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Other Regions */}
          <section className="bg-white rounded-3xl border border-gray-200 p-7 sm:p-9">
            <h2 className="text-xl font-bold text-[#1A1A1A] mb-4">
              Other Service Regions in South India
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {LOCAL_SEO_LIST.filter((loc) => loc.slug !== data.slug).map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className="rounded-full border border-gray-200 bg-[#F7F4EF] hover:border-[#F04A06] hover:text-[#F04A06] px-4 py-2 text-xs sm:text-sm font-semibold transition-colors"
                >
                  Robotics &amp; STEM in {loc.city}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
