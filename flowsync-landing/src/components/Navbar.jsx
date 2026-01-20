import { useEffect, useState } from "react";
import { Menu, X, Zap } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold">FlowSync</span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="hover:text-indigo-400">
            Features
          </a>
          <a href="#pricing" className="hover:text-indigo-400">
            Pricing
          </a>
          <a href="#about" className="hover:text-indigo-400">
            Demo
          </a>
          <a
            href="#get-started"
            className="bg-indigo-600 px-6 py-2 rounded-lg hover:bg-indigo-700"
          >
            Get Started
          </a>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 space-y-3">
          <a href="#features" className="block">
            Features
          </a>
          <a href="#pricing" className="block">
            Pricing
          </a>
          <a href="#about" className="block">
            Demo
          </a>
          <a href="#get-started" className="w-full inline-block bg-indigo-600 py-2 rounded-lg text-center">
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}
