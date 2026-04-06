import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { mockTransactions } from "../data/mockTransactions";
import { ROLES } from "../utils/constants";

const FinanceContext = createContext();

const STORAGE_KEYS = {
  transactions: "finance_dashboard_transactions",
  role: "finance_dashboard_role",
  darkMode: "finance_dashboard_dark_mode",
};

const initialState = {
  transactions: [],
  role: ROLES.ADMIN,
  darkMode: false,
  filters: {
    search: "",
    type: "all",
    category: "all",
    sortBy: "date_desc",
  },
};

const reducer = (state, action) => {
  switch (action.type) {
    case "INIT":
      return {
        ...state,
        transactions: action.payload.transactions,
        role: action.payload.role,
        darkMode: action.payload.darkMode,
      };

    case "SET_ROLE":
      return { ...state, role: action.payload };

    case "TOGGLE_THEME":
      return { ...state, darkMode: !state.darkMode };

    case "SET_FILTERS":
      return {
        ...state,
        filters: {
          ...state.filters,
          ...action.payload,
        },
      };

    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    default:
      return state;
  }
};

export const FinanceProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const storedTransactions = localStorage.getItem(STORAGE_KEYS.transactions);
    const storedRole = localStorage.getItem(STORAGE_KEYS.role);
    const storedDarkMode = localStorage.getItem(STORAGE_KEYS.darkMode);

    dispatch({
      type: "INIT",
      payload: {
        transactions: storedTransactions
          ? JSON.parse(storedTransactions)
          : mockTransactions,
        role: storedRole || ROLES.ADMIN,
        darkMode: storedDarkMode ? JSON.parse(storedDarkMode) : false,
      },
    });
  }, []);

  useEffect(() => {
    if (state.transactions.length) {
      localStorage.setItem(
        STORAGE_KEYS.transactions,
        JSON.stringify(state.transactions)
      );
    }
  }, [state.transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.role, state.role);
  }, [state.role]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.darkMode, JSON.stringify(state.darkMode));
    document.documentElement.classList.toggle("dark", state.darkMode);
  }, [state.darkMode]);

  const filteredTransactions = useMemo(() => {
    let data = [...state.transactions];
    const { search, type, category, sortBy } = state.filters;

    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (t) =>
          t.category.toLowerCase().includes(q) ||
          t.note.toLowerCase().includes(q) ||
          t.type.toLowerCase().includes(q)
      );
    }

    if (type !== "all") {
      data = data.filter((t) => t.type === type);
    }

    if (category !== "all") {
      data = data.filter((t) => t.category === category);
    }

    switch (sortBy) {
      case "date_asc":
        data.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case "amount_desc":
        data.sort((a, b) => b.amount - a.amount);
        break;
      case "amount_asc":
        data.sort((a, b) => a.amount - b.amount);
        break;
      case "date_desc":
      default:
        data.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
    }

    return data;
  }, [state.transactions, state.filters]);

  const value = {
    ...state,
    filteredTransactions,
    setRole: (role) => dispatch({ type: "SET_ROLE", payload: role }),
    toggleTheme: () => dispatch({ type: "TOGGLE_THEME" }),
    setFilters: (filters) => dispatch({ type: "SET_FILTERS", payload: filters }),
    addTransaction: (transaction) =>
      dispatch({ type: "ADD_TRANSACTION", payload: transaction }),
    updateTransaction: (transaction) =>
      dispatch({ type: "UPDATE_TRANSACTION", payload: transaction }),
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);