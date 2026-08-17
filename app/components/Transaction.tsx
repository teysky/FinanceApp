import { StyleSheet, Text, View } from "react-native";

type TransactionProps = {
  name: string;
  category: string;
  amount: string;
  type: "income" | "expense";
};

export default function Transaction({
  name,
  category,
  amount,
  type,
}: TransactionProps) {
  return (
    <View style={styles.transaction}>
      <View>
        <Text style={styles.transactionName}>{name}</Text>

        <Text style={styles.transactionCategory}>{category}</Text>
      </View>

      <Text style={type === "income" ? styles.income : styles.expense}>
        {amount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  transaction: {
    marginTop: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#f2f2f2",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  transactionName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
  },

  transactionCategory: {
    marginTop: 4,
    fontSize: 14,
    color: "#777777",
  },

  income: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#16803c",
  },

  expense: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#c62828",
  },
});
