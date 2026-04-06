import { Pencil } from "lucide-react";
import { formatCurrency, formatDate, getTypeBadgeClasses } from "../../utils/formatters";

const TransactionCardList = ({ transactions, canEdit, onEdit }) => {
  return (
    <div className="grid grid-cols-1 gap-4 lg:hidden">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {transaction.category}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {formatDate(transaction.date)}
              </p>
            </div>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${getTypeBadgeClasses(
                transaction.type
              )}`}
            >
              {transaction.type}
            </span>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300">{transaction.note}</p>

          <div className="mt-4 flex items-center justify-between">
            <p
              className={`text-base font-bold ${
                transaction.type === "income"
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              }`}
            >
              {transaction.type === "income" ? "+" : "-"} {formatCurrency(transaction.amount)}
            </p>

            {canEdit ? (
              <button
                onClick={() => onEdit(transaction)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
            ) : (
              <span className="text-xs text-slate-400">View only</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionCardList;