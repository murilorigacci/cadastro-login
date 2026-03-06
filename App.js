import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

  return (
    <View style={styles.container}>
      <Text>Cadastro</Text>
      <StatusBar style="auto" />

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        placeholderTextColor={"#000000"}
        secureTextEntry={false}
        keyboardType='password'
        value={email}
        onChangeText={setEmail}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    height: 40,
    width: 200,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 20,
    backgroundColor: '#b8b3b3',
    padding: 10,
  },
});
