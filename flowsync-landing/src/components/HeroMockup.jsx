export default function HeroMockup() {
  return (
    <div className="mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <Stat value="98%" label="Customer Satisfaction" gradient="from-green-400 to-emerald-500" />
          <Stat value="10M+" label="Reviews Managed" gradient="from-indigo-400 to-purple-500" />
          <Stat value="5,000+" label="Active Businesses" gradient="from-blue-400 to-cyan-500" />
          <Stat value="127%" label="Avg. Review Increase" gradient="from-pink-400 to-rose-500" />
        </div>
      </div>
    </div>
  );
}

function Stat({ value, label, gradient }) {
  return (
    <div className="text-center">
      <div
        className={`text-3xl md:text-5xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-2`}
      >
        {value}
      </div>
      <p className="text-slate-400 text-sm md:text-base">{label}</p>
    </div>
  );
}
