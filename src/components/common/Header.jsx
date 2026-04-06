import { Wallet } from "lucide-react";
import RoleSwitcher from "./RoleSwitcher";
import ThemeToggle from "./ThemeToggle";

const Header = ({ onOpenAddModal }) => {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-500 text-white shadow-soft">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Finance Dashboard
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Track balance, spending patterns, and transaction activity.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenAddModal}
            className="rounded-2xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            + Add Transaction
          </button>
          <RoleSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;