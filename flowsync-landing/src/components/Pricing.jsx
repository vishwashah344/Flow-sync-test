import { Check } from "lucide-react";
import { pricingPlans } from "../data/pricing";

export default function Pricing() {
  return (
    <section id="pricing" className="py-20">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {pricingPlans.map((plan, i) => (
          <div
            key={i}
            className={`p-8 rounded-2xl ${
              plan.popular ? "bg-indigo-600 scale-105" : "bg-slate-800"
            }`}
          >
            <h3 className="text-2xl font-bold">{plan.name}</h3>
            <p className="text-slate-300 mb-4">{plan.description}</p>
            <p className="text-4xl font-bold mb-6">${plan.price}</p>

            <ul className="space-y-3 mb-8">
              {plan.features.map((f, idx) => (
                <li key={idx} className="flex gap-2">
                  <Check size={16} className="text-green-400" />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#get-started"
              className={`block text-center w-full px-4 py-3 rounded-lg font-semibold transition ${
                plan.popular
                  ? "bg-white text-indigo-700 hover:bg-slate-100"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              Start free trial
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
