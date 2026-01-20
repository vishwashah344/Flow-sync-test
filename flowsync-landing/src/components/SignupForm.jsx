export default function SignupForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    if (fullName) {
      localStorage.setItem("rp_fullName", fullName);
    }
    if (email) {
      localStorage.setItem("rp_email", email);
    }

    const url = `${window.location.origin}/#dashboard`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="get-started" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-3xl mx-auto bg-slate-900/70 border border-slate-800 rounded-2xl p-8 md:p-10 shadow-xl shadow-indigo-500/10">
        <div className="mb-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Create your account
          </h2>
          <p className="text-slate-400">
            Start your <span className="font-semibold">14-day free trial</span> today.
          </p>
        </div>

        <div className="mb-8 flex items-start justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400 mb-1">
              Current plan
            </p>
            <p className="font-semibold">Professional Plan</p>
          </div>
          <button className="text-sm text-indigo-400 hover:text-indigo-300">
            Change
          </button>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="name">
              Full name
            </label>
            <input
              id="name"
              name="fullName"
              type="text"
              placeholder="John Doe"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="email">
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="At least 8 characters"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <p className="text-xs text-slate-400">
              Must be at least 8 characters long.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Start free trial
          </button>

          <p className="text-xs text-slate-400 text-center">
            By signing up, you agree to our{" "}
            <button type="button" className="text-indigo-400 hover:text-indigo-300">
              Terms
            </button>{" "}
            and{" "}
            <button type="button" className="text-indigo-400 hover:text-indigo-300">
              Privacy Policy
            </button>
            .
          </p>

          <p className="text-sm text-slate-300 text-center">
            Already have an account?{" "}
            <button type="button" className="text-indigo-400 hover:text-indigo-300 font-medium">
              Sign in
            </button>
          </p>
        </form>
      </div>
    </section>
  );
}



