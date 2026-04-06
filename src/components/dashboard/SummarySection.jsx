import { ArrowDownCircle, ArrowUpCircle, Landmark } from "lucide-react";
import SummaryCard from "./SummaryCard";
import { formatCurrency } from "../../utils/formatters";
import { calculateSummary } from "../../utils/insights";

const SummarySection = ({ transactions }) => {
  const summary = calculateSummary(transactions);

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <SummaryCard
        title="Total Balance"
        value={formatCurrency(summary.balance)}
        subtitle="Current net balance"
        icon={<Landmark className="h-5 w-5 text-indigo-600 dark:text-indigo-300" />}
        accent="bg-indigo-100 dark:bg-indigo-500/15"
      />
      <SummaryCard
        title="Total Income"
        value={formatCurrency(summary.income)}
        subtitle="All income transactions"
        icon={<ArrowUpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-300" />}
        accent="bg-emerald-100 dark:bg-emerald-500/15"
      />
      <SummaryCard
        title="Total Expenses"
        value={formatCurrency(summary.expenses)}
        subtitle="All expense transactions"
        icon={<ArrowDownCircle className="h-5 w-5 text-rose-600 dark:text-rose-300" />}
        accent="bg-rose-100 dark:bg-rose-500/15"
      />
    </section>
  );
};

export default SummarySection;