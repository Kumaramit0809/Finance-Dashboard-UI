import { Lightbulb, TrendingUp, Wallet } from "lucide-react";
import { getInsights } from "../../utils/insights";
import { formatCurrency } from "../../utils/formatters";

const InsightCard = ({ icon, title, value, subtitle }) => (
  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
      {icon}
    </div>
    <h4 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h4>
    <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{value}</p>
    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
  </div>
);

const InsightsSection = ({ transactions }) => {
  const insights = getInsights(transactions);

  return (
    <section>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Smart Insights</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Quick observations from your current financial activity
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <InsightCard
          icon={<Lightbulb className="h-5 w-5 text-amber-500" />}
          title="Highest Spending Category"
          value={
            insights.highestSpending
              ? `${insights.highestSpending.name} (${formatCurrency(insights.highestSpending.value)})`
              : "No expense data"
          }
          subtitle="Category with the highest cumulative spend"
        />

        <InsightCard
          icon={<TrendingUp className="h-5 w-5 text-indigo-500" />}
          title="Monthly Comparison"
          value={insights.monthlyComparison}
          subtitle="Month-over-month expense trend"
        />

        <InsightCard
          icon={<Wallet className="h-5 w-5 text-emerald-500" />}
          title="Savings Rate"
          value={`${insights.savingsRate}%`}
          subtitle="Net balance as a percentage of total income"
        />
      </div>
    </section>
  );
};

export default InsightsSection;