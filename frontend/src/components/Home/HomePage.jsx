import { Link } from "react-router-dom";
import { FaMagic, FaChartPie, FaFilter, FaLayerGroup, FaLightbulb, FaMoon } from "react-icons/fa";

const features = [
  { icon: FaMagic, title: "AI Quick Add", desc: "Type “spent 450 on zomato yesterday” and review a ready-to-save entry." },
  { icon: FaLightbulb, title: "Monthly Insights", desc: "Savings rate, month-over-month change and your top spending category." },
  { icon: FaChartPie, title: "Clear Charts", desc: "See where your money goes by category, for income and expenses." },
  { icon: FaFilter, title: "Powerful Filters", desc: "Filter by date range, type and category in one click." },
  { icon: FaLayerGroup, title: "Auto Categories", desc: "Categories are created for you as you add transactions." },
  { icon: FaMoon, title: "Dark Mode", desc: "Easy on the eyes, and remembered across visits." },
];

const steps = [
  { n: "1", title: "Create your account", desc: "Sign up in seconds. No card needed." },
  { n: "2", title: "Add transactions", desc: "Type it in plain English or use the form." },
  { n: "3", title: "Understand your money", desc: "Charts and insights update instantly." },
];

const stats = [
  { label: "Income", value: "₹25,000", cls: "text-teal-600" },
  { label: "Expense", value: "₹8,450", cls: "text-red-500" },
  { label: "Balance", value: "₹16,550", cls: "text-slate-900 dark:text-white" },
];

const HeroSection = () => (
  <>
    <section className="bg-gradient-to-b from-teal-50 via-white to-white dark:from-teal-950/40 dark:via-slate-950 dark:to-slate-950">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-semibold text-teal-700 dark:border-teal-900 dark:bg-slate-900 dark:text-teal-300">
            <FaMagic /> AI-powered expense tracking
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Track every expense, <span className="text-teal-600">effortlessly.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-400">
            Add transactions in plain English, see where your money goes, and get clear monthly insights.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/register" className="btn-primary px-6 py-3">Get started free</Link>
            <Link to="/login" className="btn-outline px-6 py-3">Log in</Link>
          </div>
        </div>

        <div className="card p-6 shadow-xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Quick add</p>
          <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            spent 450 on zomato yesterday
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-500/15 dark:text-red-300">expense</span>
            <span className="font-semibold text-slate-900 dark:text-white">Food</span>
            <span>₹450</span>
            <span className="text-slate-400">Yesterday</span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                <p className="text-xs text-slate-500">{s.label}</p>
                <p className={`mt-1 text-sm font-bold ${s.cls}`}>{s.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">Sample data</p>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Everything you need, nothing you don&apos;t</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-400">Simple tools that make money tracking a habit.</p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card p-6 transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-300">
              <Icon />
            </div>
            <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{title}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{desc}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="border-y border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-white">How it works</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-600 text-lg font-bold text-white">{s.n}</div>
              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Take control of your money today</h2>
      <p className="mt-3 text-slate-600 dark:text-slate-400">Free to use. Set up in under a minute.</p>
      <Link to="/register" className="btn-primary mt-8 px-8 py-3">Create your account</Link>
    </section>

    <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800">
      © {new Date().getFullYear()} ExpenseFlow. All rights reserved.
    </footer>
  </>
);

export default HeroSection;