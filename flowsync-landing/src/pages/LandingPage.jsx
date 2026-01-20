import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Demo from "../components/Demo";
import CTA from "../components/CTA";
import SignupForm from "../components/SignupForm";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Demo />
      <CTA />
      <SignupForm />
      <Footer />
    </div>
  );
}
