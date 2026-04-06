import { useMemo, useState } from "react";
import Header from "./components/common/Header";
import EmptyState from "./components/common/EmptyState";
import SummarySection from "./components/dashboard/SummarySection";
import BalanceTrendChart from "./components/dashboard/BalanceTrendChart";
import SpendingPieChart from "./components/dashboard/SpendingPieChart";
import InsightsSection from "./components/dashboard/InsightsSection";
import TransactionFilters from "./components/transactions/TransactionFilters";
import TransactionTable from "./components/transactions/TransactionTable";
import TransactionCardList from "./components/transactions/TransactionCardList";
import TransactionModal from "./components/transactions/TransactionModal";
import { useFinance } from "./context/FinanceContext";
import { ROLES } from "./utils/constants";

function App() {
  const {
    transactions,
    filteredTransactions,
    role,
    addTransaction,
    updateTransaction,
  } = useFinance();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const canEdit = useMemo(() => role === ROLES.ADMIN, [role]);

  const handleOpenAddModal = () => {
    if (!canEdit) return;
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEdit = (transaction) => {
    if (!canEdit) return;
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleSave = (transaction) => {
    const existing = transactions.find((t) => t.id === transaction.id);

    if (existing) {
      updateTransaction(transaction);
    } else {
      addTransaction(transaction);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <Header onOpenAddModal={handleOpenAddModal} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <SummarySection transactions={transactions} />

          <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <BalanceTrendChart transactions={transactions} />
            <SpendingPieChart transactions={transactions} />
          </section>

          <InsightsSection transactions={transactions} />

          <section className="space-y-4">
            <TransactionFilters />

            {filteredTransactions.length === 0 ? (
              <EmptyState
                title="No transactions found"
                description="Try changing your search or filters. If you're an admin, add a new transaction to continue."
              />
            ) : (
              <>
                <TransactionTable
                  transactions={filteredTransactions}
                  canEdit={canEdit}
                  onEdit={handleEdit}
                />
                <TransactionCardList
                  transactions={filteredTransactions}
                  canEdit={canEdit}
                  onEdit={handleEdit}
                />
              </>
            )}
          </section>
        </div>
      </main>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editingTransaction={editingTransaction}
      />
    </div>
  );
}

export default App;