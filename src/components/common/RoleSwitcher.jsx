import { ShieldCheck } from "lucide-react";
import { useFinance } from "../../context/FinanceContext";
import { ROLES } from "../../utils/constants";

const RoleSwitcher = () => {
  const { role, setRole } = useFinance();

  return (
    <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-soft dark:border-slate-700 dark:bg-slate-800">
      <ShieldCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
      <label htmlFor="role" className="text-sm font-medium text-slate-600 dark:text-slate-300">
        Role
      </label>
      <select
        id="role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-sm outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white"
      >
        <option value={ROLES.ADMIN}>Admin</option>
        <option value={ROLES.VIEWER}>Viewer</option>
      </select>
    </div>
  );
};

export default RoleSwitcher;