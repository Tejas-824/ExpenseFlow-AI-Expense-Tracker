import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useDispatch, useSelector } from "react-redux";
import { logoutAction } from "../../redux/slice/authSlice";
import ThemeToggle from "./ThemeToggle";
import Brand from "./Brand";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/add-transaction", label: "Add Transaction" },
  { to: "/categories", label: "Categories" },
  { to: "/profile", label: "Profile" },
];

const linkCls = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300"
      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
  }`;

const itemCls =
  "block w-full rounded-lg px-3 py-2 text-left text-sm text-slate-700 data-[focus]:bg-slate-100 dark:text-slate-200 dark:data-[focus]:bg-slate-800";

export default function PrivateNavbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const initial = (user.username || user.email || "U").charAt(0).toUpperCase();

  const logout = () => {
    dispatch(logoutAction());
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Brand to="/dashboard" />
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkCls}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Menu as="div" className="relative hidden md:block">
            <MenuButton className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/30">
              {initial}
            </MenuButton>
            <MenuItems className="absolute right-0 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-1 shadow-lg focus:outline-none dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-800">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{user.username}</p>
                <p className="truncate text-xs text-slate-500">{user.email}</p>
              </div>
              <MenuItem>
                <Link to="/profile" className={itemCls}>Profile</Link>
              </MenuItem>
              <MenuItem>
                <button onClick={logout} className={`${itemCls} !text-red-600 dark:!text-red-400`}>
                  Sign out
                </button>
              </MenuItem>
            </MenuItems>
          </Menu>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="mb-2 px-3 py-2">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{user.username}</p>
            <p className="truncate text-xs text-slate-500">{user.email}</p>
          </div>
          <nav className="space-y-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={(s) => `block ${linkCls(s)}`}>
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={logout}
              className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
            >
              Sign out
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}