import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import Brand from "./Brand";

export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Brand to="/" />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/login" className="btn-outline">Log in</Link>
          <Link to="/register" className="btn-primary">Get started</Link>
        </div>
      </div>
    </header>
  );
}