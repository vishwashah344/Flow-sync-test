import { ArrowRight, Check, Sparkles } from "lucide-react";
import HeroMockup from "./HeroMockup";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-2 mb-8 animate-pulse">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-indigo-300">
              Now with AI-powered automation
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-300 bg-clip-text text-transparent">
            Workflow Automation
            <br />
            Made Simple
          </h1>

          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
            Transform your business operations with intelligent automation. Save
            time, reduce errors, and scale effortlessly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#get-started"
              className="bg-indigo-600 hover:bg-indigo-700 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/50"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="#about"
              className="border border-slate-600 hover:border-slate-500 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:bg-slate-800 text-center"
            >
              Watch Demo
            </a>
          </div>

          <div className="mt-16 flex justify-center items-center space-x-8 text-sm text-slate-400">
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-green-500" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-green-500" />
              <span>14-day free trial</span>
            </div>
          </div>
        </div>

        <HeroMockup />
      </div>
    </section>
  );
}
