import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity, // Faltava essa importação!
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";

export default function App() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarCep() {
    // Limpa caracteres não numéricos
    const cleaned = cep.replace(/\D/g, "");

    if (cleaned.length !== 8) {
      Alert.alert("CEP inválido", "O CEP deve conter exatamente 8 dígitos.");
      return;
    }

    setEndereco(null);
    setLoading(true);

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cleaned}/json/`);
      const dados = await resposta.json();

      if (dados.erro) {
        Alert.alert(
          "CEP não encontrado",
          "Verifique o número e tente novamente.",
        );
      } else {
        setEndereco(dados);
      }
    } catch (error) {
      Alert.alert("Erro", "Ocorreu um erro ao buscar o CEP.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View
      style={{
        flex: 1,
        padding: 40,
        backgroundColor: "#f5f5f5",
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        Buscar Endereço por CEP
      </Text>

      <TextInput
        style={{
          backgroundColor: "#fff",
          padding: 15,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: "#ccc",
          marginBottom: 15,
        }}
        placeholder="Digite o CEP (ex: 01001000)"
        value={cep}
        onChangeText={setCep}
        keyboardType="numeric"
        maxLength={8}
      />

      <TouchableOpacity
        style={{
          backgroundColor: "#007bff",
          padding: 15,
          borderRadius: 8,
          alignItems: "center",
        }}
        onPress={buscarCep}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>BUSCAR</Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#007bff"
          style={{ marginTop: 20 }}
        />
      )}

      {endereco && !loading && (
        <View
          style={{
            marginTop: 20,
            padding: 15,
            backgroundColor: "#fff",
            borderRadius: 8,
          }}
        >
          <Text>CEP: {endereco.cep}</Text>
          <Text>Rua: {endereco.logradouro}</Text>
          <Text>Bairro: {endereco.bairro}</Text>
          <Text>
            Cidade: {endereco.localidade} - {endereco.uf}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: "#E3F2FD",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0D47A1",
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#90CAF9",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#1565C0",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  resultado: {
    marginTop: 24,
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 8,

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,

    elevation: 3,
  },
  item: {
    fontSize: 16,
    color: "#0B3D91",
    marginBottom: 6,
  },
});
