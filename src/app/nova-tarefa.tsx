import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTarefas } from './TarefasContext';

export default function NovaTarefa() {
  const [tarefa, setTarefa] = useState('');
  const { adicionarTarefa } = useTarefas();

  function salvarTarefa() {
    if (!tarefa.trim()) {
      return;
    }

    adicionarTarefa(tarefa.trim());
    router.back();
  }

  return (
    <View style={styles.container}>
      <View style={styles.iconeContainer}>
        <Ionicons name="book-outline" size={50} color="#ef7074" />
      </View>
      
      <Text style={styles.title}>Adicionar Atividade</Text>
     
      <Text style={styles.descricao}>
        Digite abaixo a atividade de estudo para o vestibular que deseja adicionar.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Ex.: Revisar funções matemáticas"
        maxLength={90}
        value={tarefa}
        onChangeText={setTarefa}
      />

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarTarefa}>
        <Ionicons
          name="add-circle-outline"
          size={20}
          color="#393436"
          style={{ marginRight: 6 }}
        />
        <Text style={styles.botaoTexto}>ADICIONAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f7f2f0',
  },
  iconeContainer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#393436',
    textAlign: 'center',
    marginBottom: 8,
  },
  descricao: {
    fontSize: 15,
    color: '#777174',
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e7d9d5',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: '#393436',
    marginBottom: 15,
  },
  botaoSalvar: {
    backgroundColor: '#ffc7c6',
    borderRadius: 22,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoTexto: {
    color: '#393436',
    fontWeight: 'bold',
  },
});
