import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useFinance } from "@/context/FinanceContext";

export default function AddTransaction() {
  const { addTransaction } = useFinance();

  const [type, setType] = useState<"income" | "expense">("expense");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  function handleAddTransaction() {
    if (!name || !category || !amount) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    const numericAmount = Number(amount.replace(",", "."));

    if (!numericAmount || numericAmount <= 0) {
      Alert.alert("Atenção", "Digite um valor válido.");
      return;
    }

    addTransaction({
      name,
      category,
      amount: numericAmount,
      type,
    });

    setName("");
    setCategory("");
    setAmount("");

    Alert.alert("Sucesso", "Transação adicionada!");
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Adicionar transação</Text>

      <Text style={styles.label}>Tipo</Text>

      <View style={styles.typeContainer}>
        <Pressable
          style={[
            styles.typeButton,
            type === "expense" && styles.activeExpense,
          ]}
          onPress={() => setType("expense")}
        >
          <Text style={styles.typeText}>Despesa</Text>
        </Pressable>

        <Pressable
          style={[styles.typeButton, type === "income" && styles.activeIncome]}
          onPress={() => setType("income")}
        >
          <Text style={styles.typeText}>Receita</Text>
        </Pressable>
      </View>

      <Text style={styles.label}>Nome</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: Mercado"
        placeholderTextColor="#777"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Categoria</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: Alimentação"
        placeholderTextColor="#777"
        value={category}
        onChangeText={setCategory}
      />

      <Text style={styles.label}>Valor</Text>

      <TextInput
        style={styles.input}
        placeholder="Ex: 50,00"
        placeholderTextColor="#777"
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={setAmount}
      />

      <Pressable style={styles.addButton} onPress={handleAddTransaction}>
        <Text style={styles.addButtonText}>Adicionar transação</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 24,
  },

  title: {
    marginTop: 20,
    fontSize: 28,
    fontWeight: "bold",
    color: "#000000",
  },

  label: {
    marginTop: 24,
    marginBottom: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
  },

  typeContainer: {
    flexDirection: "row",
    gap: 12,
  },

  typeButton: {
    flex: 1,
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#eeeeee",
    alignItems: "center",
  },

  activeExpense: {
    backgroundColor: "#ffdede",
  },

  activeIncome: {
    backgroundColor: "#dff5e7",
  },

  typeText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
  },

  input: {
    borderWidth: 1,
    borderColor: "#dddddd",
    borderRadius: 10,
    padding: 16,
    fontSize: 16,
    color: "#000000",
  },

  addButton: {
    marginTop: 32,
    padding: 18,
    borderRadius: 10,
    backgroundColor: "#000000",
    alignItems: "center",
  },

  addButtonText: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
  },
});
