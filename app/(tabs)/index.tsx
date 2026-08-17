import { StyleSheet, Text, View } from "react-native";

import { useFinance } from "@/context/FinanceContext";
import TransactionItem from "../components/Transaction";

export default function Index() {
  const { transactions, balance, income, expenses } = useFinance();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FinanceApp</Text>

      <Text style={styles.greeting}>Olá</Text>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Saldo</Text>

        <Text style={[styles.balance, balance < 0 && styles.negativeBalance]}>
          R$ {balance.toFixed(2).replace(".", ",")}
        </Text>
      </View>

      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Receitas</Text>

          <Text style={styles.income}>
            + R$ {income.toFixed(2).replace(".", ",")}
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Despesas</Text>

          <Text style={styles.expense}>
            - R$ {expenses.toFixed(2).replace(".", ",")}
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Transações recentes</Text>

      {transactions.length === 0 ? (
        <Text style={styles.empty}>Nenhuma transação ainda.</Text>
      ) : (
        transactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            name={transaction.name}
            category={transaction.category}
            amount={`${transaction.type === "income" ? "+" : "-"} R$ ${transaction.amount
              .toFixed(2)
              .replace(".", ",")}`}
            type={transaction.type}
          />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000000",
  },

  greeting: {
    marginTop: 30,
    fontSize: 20,
    color: "#000000",
  },

  balanceCard: {
    marginTop: 30,
    padding: 24,
    borderRadius: 10,
    backgroundColor: "#eeeeee",
  },

  balanceLabel: {
    fontSize: 16,
    color: "#555555",
  },

  balance: {
    marginTop: 10,
    fontSize: 32,
    fontWeight: "bold",
    color: "#16803c",
  },

  negativeBalance: {
    color: "#c62828",
  },

  summaryContainer: {
    flexDirection: "row",
    marginTop: 16,
    gap: 12,
  },

  summaryCard: {
    flex: 1,
    padding: 20,
    borderRadius: 10,
    backgroundColor: "#eeeeee",
  },

  summaryLabel: {
    fontSize: 15,
    color: "#555555",
  },

  income: {
    marginTop: 8,
    fontSize: 20,
    fontWeight: "bold",
    color: "#16803c",
  },

  expense: {
    marginTop: 8,
    fontSize: 20,
    fontWeight: "bold",
    color: "#c62828",
  },

  sectionTitle: {
    marginTop: 30,
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
  },

  empty: {
    marginTop: 20,
    fontSize: 16,
    color: "#777777",
  },
});
