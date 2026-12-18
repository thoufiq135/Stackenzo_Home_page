import { Link } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { SeoHead } from "../seo/SeoManager";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#1A1A1A]">
      <SeoHead
        title="Page Not Found (404) | Stackenzo"
        description="The page you requested could not be found. Explore Stackenzo Robotics Lab Setup, EdTech programs, R&D, and IT Services."
        robots="noindex, follow"
      />

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-28">
        <div className="max-w-xl w-full bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 text-center shadow-xs">
          <div className="text-5xl sm:text-6xl font-black text-[#F04A06]">404</div>
          <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-[#1A1A1A]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            The URL you visited does not exist or may have moved. Explore our Robotics Lab Setup, STEM programs, or contact our team.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#F04A06] hover:bg-[#C5531A] px-6 py-3 text-sm font-bold text-white transition-colors"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              to="/roboticlab"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 text-sm font-bold text-[#1A1A1A] hover:border-[#F04A06] transition-colors"
            >
              <span>Robotics Lab Setup</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
