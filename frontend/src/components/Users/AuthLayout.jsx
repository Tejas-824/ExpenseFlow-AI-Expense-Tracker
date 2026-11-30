import { FaCheckCircle } from "react-icons/fa";

const points = [
  "Add transactions in plain English with AI",
  "Monthly insights, no spreadsheets",
  "Filter, chart and edit anything",
];

const AuthLayout = ({ title, subtitle, children, footer }) => (
  <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
    <div className="hidden bg-gradient-to-br from-teal-600 via-teal-700 to-slate-900 p-12 text-white lg:flex lg:flex-col lg:justify-center">
      <h2 className="max-w-md text-4xl font-extrabold leading-tight">Know exactly where your money goes.</h2>
      <p className="mt-4 max-w-md text-teal-50/90">
        ExpenseFlow turns your daily spending into clear, useful insights.
      </p>
      <ul className="mt-8 space-y-3 text-sm">
        {points.map((p) => (
          <li key={p} className="flex items-center gap-3">
            <FaCheckCircle className="text-teal-200" /> {p}
          </li>
        ))}
      </ul>
    </div>

    <div className="flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        <div className="mt-8">{children}</div>
        <p className="mt-6 text-center text-sm text-slate-500">{footer}</p>
      </div>
    </div>
  </div>
);

export default AuthLayout;