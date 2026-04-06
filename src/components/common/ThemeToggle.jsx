import { Moon, Sun } from "lucide-react";
import { useFinance } from "../../context/FinanceContext";

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useFinance();

  return (
    <button
      onClick={toggleTheme}
      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-soft transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
      aria-label="Toggle theme"
    >
      {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {darkMode ? "Light" : "Dark"}
    </button>
  );
};

export default ThemeToggle;