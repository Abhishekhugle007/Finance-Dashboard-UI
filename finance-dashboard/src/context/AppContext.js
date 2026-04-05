import { createContext, useContext, useReducer, useState, useEffect } from "react";
import { INIT_TRANSACTIONS } from "../data/mockData";
import { fetchTransactions, saveTransactions } from "../api/mockApi";

// ─── Transaction Reducer ───────────────────────────────────────────
let _nextId = 300;

function transactionReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [{ ...action.payload, id: ++_nextId }, ...state];
    case "EDIT":
      return state.map((t) => (t.id === action.id ? { ...t, ...action.payload } : t));
    case "DELETE":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [transactions, dispatch] = useReducer(transactionReducer, [], () => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : INIT_TRANSACTIONS;
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem("role") || "viewer";
  });

  const [activeView, setActiveView] = useState("dashboard");

  // Fetch transactions from mock API on mount
  useEffect(() => {
    const loadTransactions = async () => {
      const response = await fetchTransactions();
      dispatch({ type: "SET", payload: response.data });
    };
    loadTransactions();
  }, []);

  // Save transactions to mock API on change
  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  // Persist role to local storage
  useEffect(() => {
    localStorage.setItem("role", role);
  }, [role]);

  return (
    <AppContext.Provider
      value={{ transactions, dispatch, role, setRole, activeView, setActiveView }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
