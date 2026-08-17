import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type Transaction = {
  id: string;
  name: string;
  category: string;
  amount: number;
  type: "income" | "expense";
};

type FinanceContextType = {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  balance: number;
  income: number;
  expenses: number;
};

const FinanceContext = createContext<FinanceContextType>(
  {} as FinanceContextType,
);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("finance_transactions", JSON.stringify(transactions));
  }, [transactions]);

  async function loadTransactions() {
    const data = await AsyncStorage.getItem("finance_transactions");

    if (data) {
      setTransactions(JSON.parse(data));
    }
  }

  function addTransaction(transaction: Omit<Transaction, "id">) {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };

    setTransactions((current) => [newTransaction, ...current]);
  }

  function deleteTransaction(id: string) {
    setTransactions((current) =>
      current.filter((transaction) => transaction.id !== id),
    );
  }

  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const expenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = income - expenses;

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        balance,
        income,
        expenses,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  return useContext(FinanceContext);
}
