import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { getMonthlyTrend } from "../../utils/insights";
import { formatCurrency } from "../../utils/formatters";

const BalanceTrendChart = ({ transactions }) => {
  const data = getMonthlyTrend(transactions);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Balance Trend</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Monthly income vs expenses vs net balance
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} />
            <Line type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={3} />
            <Line type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BalanceTrendChart;