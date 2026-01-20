import { useEffect, useState } from "react";

export default function Dashboard() {
  const [fullName, setFullName] = useState("Demo User");
  const [email, setEmail] = useState("john@company.com");
  const [activeTab, setActiveTab] = useState("Overview");
  const [company, setCompany] = useState("Demo Company Inc.");

  useEffect(() => {
    const storedName = localStorage.getItem("rp_fullName");
    const storedEmail = localStorage.getItem("rp_email");
    const storedCompany = localStorage.getItem("rp_company");
    if (storedName && storedName.trim()) setFullName(storedName.trim());
    if (storedEmail && storedEmail.trim()) setEmail(storedEmail.trim());
    if (storedCompany && storedCompany.trim()) setCompany(storedCompany.trim());
  }, []);

  const navItems = ["Overview", "Reviews", "Analytics", "AI Insights", "Widgets", "Settings"];

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.assign("/");
  };

  const handleSignOut = () => {
    localStorage.removeItem("rp_fullName");
    localStorage.removeItem("rp_email");
    localStorage.removeItem("rp_company");
    window.location.assign("/");
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    if (fullName && fullName.trim()) localStorage.setItem("rp_fullName", fullName.trim());
    if (company && company.trim()) localStorage.setItem("rp_company", company.trim());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      <div className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">
          {/* Sidebar */}
          <aside className="lg:w-64 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-8 shadow-xl shadow-slate-950/40">
            <nav className="space-y-2">
              {navItems.map((item, idx) => (
                <button
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition ${
                    activeTab === item
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
                      : "text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            <div className="border-t border-slate-800 pt-6 space-y-3">
              <div>
                <p className="font-semibold">{fullName}</p>
                <p className="text-sm text-slate-400">{email}</p>
              </div>
              <button
                onClick={handleSignOut}
                className="w-full text-left px-3 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-sm"
              >
                Sign out
              </button>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 space-y-10">
            {activeTab === "Analytics" ? (
              <>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-3">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs text-indigo-200">Live workspace</span>
                    </div>
                    <p className="text-sm text-slate-400">Analytics</p>
                    <h2 className="text-3xl md:text-4xl font-bold">Track your review performance metrics</h2>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-sm bg-slate-900/60">
                      Last 30 Days
                    </button>
                    <button className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-sm font-semibold shadow-lg shadow-indigo-500/30">
                      Export Report
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: "Orders Captured", value: "17", change: "+12.5% from last period" },
                    { label: "Requests Sent", value: "20", change: "+8.3% from last period" },
                    { label: "Reviews Completed", value: "17", change: "+15.7% from last period" },
                    { label: "Conversion Rate", value: "83.3%", change: "+5.2% from last period" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 shadow-lg shadow-slate-950/40"
                    >
                      <p className="text-xs uppercase tracking-wide text-slate-400">{stat.label}</p>
                      <p className="text-3xl font-bold mt-1">{stat.value}</p>
                      <p className="text-emerald-400 text-xs mt-1">{stat.change}</p>
                    </div>
                  ))}
                </div>

                <Card title="Performance Over Time">
                  <div className="text-slate-300 text-sm space-y-2">
                    <p>Review requests and completions (30d)</p>
                    <div className="border border-slate-800 rounded-lg p-4 bg-slate-900/60 space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Dec 23</span>
                        <span>Requests Sent : 2</span>
                        <span>Reviews Completed : 2</span>
                      </div>
                      <p className="text-xs text-slate-500">Requests Sent &nbsp;&nbsp; Reviews Completed</p>
                      <div className="grid grid-cols-3 gap-2 text-xs text-slate-500">
                        <span>Jan 19</span>
                        <span>Jan 14</span>
                        <span>Jan 10</span>
                        <span>Jan 8</span>
                        <span>Jan 4</span>
                        <span>Jan 3</span>
                        <span>Jan 2</span>
                        <span>Jan 1</span>
                        <span>Dec 29</span>
                        <span>Dec 27</span>
                        <span>Dec 23</span>
                        <span>Dec 22</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </>
            ) : activeTab === "Settings" ? (
              <>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-3">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs text-indigo-200">Live workspace</span>
                    </div>
                    <p className="text-sm text-slate-400">Settings</p>
                    <h2 className="text-3xl md:text-4xl font-bold">
                      Manage your account and integrations
                    </h2>
                  </div>
                </div>

                <Card title="Account Settings">
                  <p className="text-slate-300 text-sm mb-6">
                    Manage your personal account information
                  </p>

                  <form className="space-y-5" onSubmit={handleSaveSettings}>
                    <div>
                      <label className="block text-sm font-medium mb-2" htmlFor="settings-email">
                        Email
                      </label>
                      <input
                        id="settings-email"
                        type="email"
                        value="demo@reviewpulse.com"
                        disabled
                        className="w-full rounded-lg bg-slate-900/60 border border-slate-800 px-3 py-2 text-sm text-slate-300"
                      />
                      <p className="text-xs text-slate-400 mt-2">
                        This is a demo account. Email cannot be changed.
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium mb-2" htmlFor="settings-name">
                          Name
                        </label>
                        <input
                          id="settings-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full rounded-lg bg-slate-900/60 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2" htmlFor="settings-company">
                          Company
                        </label>
                        <input
                          id="settings-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full rounded-lg bg-slate-900/60 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 font-semibold shadow-lg shadow-indigo-500/30"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                </Card>
              </>
            ) : (
              <>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-indigo-200">Live workspace</span>
                </div>
                <p className="text-sm text-slate-400">Dashboard</p>
                <h2 className="text-3xl md:text-4xl font-bold">
                  Welcome back, {fullName}
                </h2>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleBack}
                  className="px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-sm bg-slate-900/60"
                >
                  Back
                </button>
                <button className="px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-sm bg-slate-900/60">
                  View All Reviews
                </button>
                <button className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-sm font-semibold shadow-lg shadow-indigo-500/30">
                  Install Widget
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Total Reviews", value: "50", change: "+17 this month" },
                { label: "Average Rating", value: "1.6", change: "+0.3 this month" },
                { label: "Response Rate", value: "50%", change: "+8% this month" },
                { label: "Sentiment Score", value: "0%", change: "+5% this month" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 shadow-lg shadow-slate-950/40"
                >
                  <p className="text-xs uppercase tracking-wide text-slate-400">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                  <p className="text-emerald-400 text-xs mt-1">{stat.change}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card title="Recent Activity" action="View All">
                <p className="text-slate-400 text-sm">No recent activity</p>
              </Card>

              <Card title="Latest Reviews" action="View All">
                <div className="space-y-4">
                  {[
                    {
                      initials: "DM",
                      name: "David Martinez",
                      source: "Trustpilot",
                      text: "Not what I expected. The description didn't match what I received.",
                      time: "1 days ago",
                    },
                    {
                      initials: "DK",
                      name: "Daniel Kim",
                      source: "Trustpilot",
                      text: "Disappointed with the service. Expected much better based on the reviews.",
                      time: "1 days ago",
                    },
                    {
                      initials: "JW",
                      name: "James Wilson",
                      source: "Facebook",
                      text: "Not what I expected. The description didn't match what I received.",
                      time: "6 days ago",
                    },
                  ].map((review) => (
                    <div
                      key={review.name}
                      className="flex gap-3 border border-slate-800 rounded-lg p-3 bg-slate-900/60"
                    >
                      <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-semibold">
                        {review.initials}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <div className="font-semibold">{review.name}</div>
                          <span className="text-xs text-slate-400">{review.time}</span>
                        </div>
                        <div className="text-xs text-slate-400 mb-1">{review.source}</div>
                        <p className="text-sm text-slate-200">{review.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card title="Reviews (Demo Data)" action="View All">
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Total Reviews", value: "1,247", change: "+12% this month" },
                    { label: "Average Rating", value: "4.8", change: "+0.3 this month" },
                    { label: "Response Rate", value: "94%", change: "+8% this month" },
                    { label: "Sentiment Score", value: "87%", change: "Positive sentiment" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-slate-900/60 border border-slate-800 rounded-lg p-4 shadow shadow-slate-950/20"
                    >
                      <p className="text-xs uppercase tracking-wide text-slate-400">{stat.label}</p>
                      <p className="text-2xl font-semibold mt-1">{stat.value}</p>
                      <p className="text-emerald-400 text-xs mt-1">{stat.change}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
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
                      className="flex gap-3 border border-slate-800 rounded-lg p-3 bg-slate-900/60"
                    >
                      <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-semibold">
                        {review.initials}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{review.name}</span>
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
            </Card>

            <Card title="Quick Actions">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "Pending Responses", desc: "25 reviews" },
                  { title: "View Analytics", desc: "Detailed insights" },
                  { title: "Install Widget", desc: "Add to your site" },
                  { title: "Settings", desc: "Configure account" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border border-slate-800 rounded-lg p-4 bg-slate-900/60 shadow-md shadow-slate-950/30"
                  >
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, action, children }) {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl shadow-slate-950/40">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        {action && (
          <button className="text-sm text-indigo-400 hover:text-indigo-300">
            {action}
          </button>
        )}
      </div>
      {children}
    </div>
  );
}


