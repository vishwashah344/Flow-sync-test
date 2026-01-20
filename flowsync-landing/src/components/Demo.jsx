export default function Demo() {
  return (
    <section id="about" className="py-20 bg-slate-900/60">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Dashboard Overview
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Here&apos;s what your <span className="font-semibold">ReviewPulse</span>{" "}
            dashboard would look like.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid gap-6 md:grid-cols-4 mb-10">
          {[
            {
              label: "Total Reviews",
              value: "1,247",
              change: "+12% this month",
            },
            {
              label: "Average Rating",
              value: "4.8",
              change: "+0.3 this month",
            },
            {
              label: "Response Rate",
              value: "94%",
              change: "+8% this month",
            },
            {
              label: "Sentiment Score",
              value: "87%",
              change: "Positive sentiment",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-slate-800/70 border border-slate-700 rounded-2xl p-5 flex flex-col gap-2"
            >
              <span className="text-slate-400 text-sm">{stat.label}</span>
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className="text-emerald-400 text-xs font-medium">
                {stat.change}
              </span>
            </div>
          ))}
        </div>

        {/* Recent reviews */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold">Recent Reviews</h3>
            <button className="text-sm text-indigo-400 hover:text-indigo-300">
              View All
            </button>
          </div>

          <div className="space-y-5">
            {[
              {
                initials: "SM",
                name: "Sarah Mitchell",
                verified: true,
                time: "2 hours ago",
                text: "Absolutely fantastic service! The team went above and beyond to ensure everything was perfect. Highly recommend!",
                sentimentLabel: "Positive",
                sentimentEmoji: "😊",
                sentimentTone: "text-emerald-400 bg-emerald-400/10",
              },
              {
                initials: "JC",
                name: "James Chen",
                verified: true,
                time: "5 hours ago",
                text: "Best experience I've had in years. Professional, efficient, and friendly staff. Will definitely return!",
                sentimentLabel: "Positive",
                sentimentEmoji: "😊",
                sentimentTone: "text-emerald-400 bg-emerald-400/10",
              },
              {
                initials: "ER",
                name: "Emily Rodriguez",
                verified: false,
                time: "1 day ago",
                text: "Great overall experience. Quality products and good customer support. Only minor issue was delivery time.",
                sentimentLabel: "Positive",
                sentimentEmoji: "😊",
                sentimentTone: "text-emerald-400 bg-emerald-400/10",
              },
              {
                initials: "MT",
                name: "Michael Thompson",
                verified: true,
                time: "1 day ago",
                text: "Exceeded all expectations! The attention to detail and customer care was outstanding.",
                sentimentLabel: "Positive",
                sentimentEmoji: "😊",
                sentimentTone: "text-emerald-400 bg-emerald-400/10",
              },
              {
                initials: "LA",
                name: "Lisa Anderson",
                verified: true,
                time: "2 days ago",
                text: "Decent service but room for improvement. Product quality was good but communication could be better.",
                sentimentLabel: "Neutral",
                sentimentEmoji: "😐",
                sentimentTone: "text-amber-300 bg-amber-300/10",
              },
            ].map((review) => (
              <div
                key={review.name + review.time}
                className="flex gap-4 border border-slate-800/70 rounded-xl p-4 bg-slate-900/40"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-semibold">
                  {review.initials}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{review.name}</span>
                      {review.verified && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/40">
                          Verified
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-400">{review.time}</span>
                  </div>
                  <p className="text-sm text-slate-200">{review.text}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full border border-transparent ${review.sentimentTone}`}
                    >
                      <span>{review.sentimentEmoji}</span>
                      <span>{review.sentimentLabel}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


