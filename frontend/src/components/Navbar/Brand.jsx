import { Link } from "react-router-dom";

const Brand = ({ to = "/" }) => (
  <Link to={to} className="flex items-center gap-2.5">
    <img src="/logo.png" alt="ExpenseFlow" className="h-8 w-8 object-contain" />
    <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
      Expense<span className="text-teal-600">Flow</span>
    </span>
  </Link>
);

export default Brand;