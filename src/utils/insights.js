import { formatCurrency } from "./formatters";

export const calculateSummary = (transactions) => {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return {
    income,
    expenses,
    balance: income - expenses,
  };
};

export const getMonthlyTrend = (transactions) => {
  const grouped = {};

  transactions
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .forEach((transaction) => {
      const month = new Date(transaction.date).toLocaleString("en-IN", {
        month: "short",
      });

      if (!grouped[month]) {
        grouped[month] = { month, income: 0, expenses: 0, balance: 0 };
      }

      if (transaction.type === "income") {
        grouped[month].income += transaction.amount;
      } else {
        grouped[month].expenses += transaction.amount;
      }

      grouped[month].balance = grouped[month].income - grouped[month].expenses;
    });

  return Object.values(grouped);
};

export const getSpendingByCategory = (transactions) => {
  const expenseTransactions = transactions.filter((t) => t.type === "expense");
  const grouped = {};

  expenseTransactions.forEach((transaction) => {
    grouped[transaction.category] =
      (grouped[transaction.category] || 0) + transaction.amount;
  });

  return Object.entries(grouped).map(([name, value]) => ({ name, value }));
};

export const getInsights = (transactions) => {
  const spending = getSpendingByCategory(transactions);
  const trend = getMonthlyTrend(transactions);

  const highestSpending = spending.length
    ? spending.reduce((max, item) => (item.value > max.value ? item : max), spending[0])
    : null;

  let monthlyComparison = "No enough monthly data available.";
  if (trend.length >= 2) {
    const current = trend[trend.length - 1];
    const previous = trend[trend.length - 2];
    const diff = current.expenses - previous.expenses;

    if (diff > 0) {
      monthlyComparison = `Expenses increased by ${formatCurrency(
        diff
      )} compared to last month.`;
    } else if (diff < 0) {
      monthlyComparison = `Expenses decreased by ${formatCurrency(
        Math.abs(diff)
      )} compared to last month.`;
    } else {
      monthlyComparison = "Expenses remained the same compared to last month.";
    }
  }

  const summary = calculateSummary(transactions);
  const savingsRate =
    summary.income > 0
      ? Math.round((summary.balance / summary.income) * 100)
      : 0;

  return {
    highestSpending,
    monthlyComparison,
    savingsRate,
  };
};