import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTarefas } from './TarefasContext';

export default function HomeScreen() {
  const { tarefas, concluirTarefa, excluirTarefa } = useTarefas();

  // Estados do Perfil
  const [nomePerfil, setNomePerfil] = useState('');
  const [descricaoPerfil, setDescricaoPerfil] = useState(
    ''
  );
  const [editandoPerfil, setEditandoPerfil] = useState(false);
  const [campoNome, setCampoNome] = useState('');
  const [campoDescricao, setCampoDescricao] = useState('');

  function abrirEdicaoPerfil() {
    setCampoNome(nomePerfil);
    setCampoDescricao(descricaoPerfil);
    setEditandoPerfil(true);
  }

  function salvarPerfil() {
    if (campoNome.trim() !== '') {
      setNomePerfil(campoNome.trim());
    }
    if (campoDescricao.trim() !== '') {
      setDescricaoPerfil(campoDescricao.trim());
    }
    setEditandoPerfil(false);
  }

  // Cálculos dos indicadores e mensagem dinâmica
  const totalConcluidas = tarefas.filter((item) => item.concluida).length;
  const totalPendentes = tarefas.length - totalConcluidas;

  let mensagemPainel = 'Vamos avançar um conteúdo de cada vez!';
  if (tarefas.length === 0) {
    mensagemPainel = 'Adicione sua primeira atividade de estudo!';
  } else if (totalPendentes === 0) {
    mensagemPainel = 'Parabéns! Todas as atividades foram concluídas!';
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      {/* 1. PERFIL DO ESTUDANTE */}
      <View style={styles.perfilCard}>
        <View style={styles.perfilInfoRow}>
          <View style={styles.fotoPerfil}>
            <Ionicons name="school" size={42} color="#670000" />
          </View>

          <View style={styles.dadosPerfil}>
            <Text style={styles.pequenoTitulo}>MEU ESPAÇO DE ESTUDOS</Text>
            <Text style={styles.nomePerfil}>{nomePerfil}</Text>
            <Text style={styles.descricaoPerfil}>{descricaoPerfil}</Text>

            <TouchableOpacity style={styles.botaoEditar} onPress={abrirEdicaoPerfil}>
              <Text style={styles.botaoEditarTexto}>Editar perfil</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.perfilDescricaoBox}>
          <View style={styles.etiqueta}>
            <Text style={styles.etiquetaTexto}>FOCO NO VESTIBULAR</Text>
          </View>
          <Text style={styles.subtituloCard}>Seu objetivo merece dedicação.</Text>
          <Text style={styles.textoCardSecundario}>
            Organize seus estudos, acompanhe suas atividades e comemore cada etapa concluída.
          </Text>
        </View>
      </View>

      {/* 2. FORMULÁRIO DE EDIÇÃO DO PERFIL */}
      {editandoPerfil && (
        <View style={styles.editorPerfil}>
          <View style={styles.tituloEditorRow}>
            <View>
              <Text style={styles.pequenoTitulo}>PERSONALIZAÇÃO</Text>
              <Text style={styles.editorTitulo}>Editar perfil</Text>
            </View>

            <TouchableOpacity onPress={() => setEditandoPerfil(false)}>
              <Ionicons name="close" size={26} color="#777174" />
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            value={campoNome}
            onChangeText={setCampoNome}
            placeholder="Como podemos chamar você?"
          />

          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={[styles.input, { height: 75, textAlignVertical: 'top' }]}
            value={campoDescricao}
            onChangeText={setCampoDescricao}
            placeholder="Escreva uma frase para seu painel"
            multiline
          />

          <TouchableOpacity style={styles.botaoConfirmar} onPress={salvarPerfil}>
            <Text style={styles.botaoConfirmarTexto}>Confirmar</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 3. INDICADORES DE PROGRESSO */}
      <View style={styles.resumoBox}>
        <View style={styles.resumoTituloRow}>
          <View>
            <Text style={styles.pequenoTitulo}>ACOMPANHAMENTO</Text>
            <Text style={styles.secaoTitulo}>Seu progresso</Text>
          </View>
          <View style={styles.tagProgresso}>
            <Text style={styles.tagProgressoTexto}>Continue assim!</Text>
          </View>
        </View>

        <View style={styles.indicadoresContainer}>
          <View style={styles.indicadorCard}>
            <Text style={styles.indicadorNumero}>{totalPendentes}</Text>
            <Text style={styles.indicadorLabel}>Atividades pendentes</Text>
          </View>

          <View style={styles.indicadorCard}>
            <Text style={styles.indicadorNumero}>{totalConcluidas}</Text>
            <Text style={styles.indicadorLabel}>Atividades concluídas</Text>
          </View>
        </View>
      </View>

      {/* 4. LISTA DE ESTUDOS */}
      <View style={styles.areaEstudos}>
        <View style={styles.cabecalhoLista}>
          <View>
            <Text style={styles.pequenoTitulo}>ORGANIZE SUA ROTINA</Text>
            <Text style={styles.secaoTitulo}>Estudos - Vestibular</Text>
          </View>
          <Ionicons name="book" size={28} color="#ef7074" />
        </View>

        <Text style={styles.mensagemPainel}>{mensagemPainel}</Text>

        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={() => router.push('/nova-tarefa')}
        >
          <Ionicons
            name="add-circle-outline"
            size={20}
            color="#393436"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.botaoAdicionarTexto}>ADICIONAR ATIVIDADE</Text>
        </TouchableOpacity>

        {tarefas.length === 0 && (
          <View style={styles.vazioContainer}>
            <Text style={styles.vazioTexto}>
              Nenhuma atividade cadastrada. Adicione a primeira!
            </Text>
          </View>
        )}

        {tarefas.map((item) => (
          <View key={item.id} style={styles.itemContainer}>
            <TouchableOpacity
              style={styles.itemTextoContainer}
              onPress={() => concluirTarefa(item.id)}
            >
              <Ionicons
                name={item.concluida ? 'checkbox' : 'square-outline'}
                size={22}
                color="#ef7074"
                style={{ marginRight: 10 }}
              />
              <Text
                style={[
                  styles.itemTexto,
                  item.concluida && styles.itemConcluido,
                ]}
              >
                {item.texto}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoExcluir}
              onPress={() => excluirTarefa(item.id)}
            >
              <Text style={styles.botaoExcluirTexto}>Excluir</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f7f2f0',
  },
  perfilCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e7d9d5',
    borderRadius: 12,
    padding: 18,
    marginBottom: 18,
  },
  perfilInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  fotoPerfil: {
    width: 84,
    height: 84,
    borderRadius: 10,
    backgroundColor: '#f9e5e2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  dadosPerfil: {
    flex: 1,
  },
  pequenoTitulo: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#df5e65',
    letterSpacing: 1,
    marginBottom: 4,
  },
  nomePerfil: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#393436',
    marginBottom: 4,
  },
  descricaoPerfil: {
    fontSize: 13,
    color: '#777174',
    marginBottom: 10,
  },
  botaoEditar: {
    alignSelf: 'flex-start',
    backgroundColor: '#632424',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  botaoEditarTexto: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  perfilDescricaoBox: {
    borderTopWidth: 1,
    borderTopColor: '#e7d9d5',
    paddingTop: 14,
  },
  etiqueta: {
    alignSelf: 'flex-start',
    backgroundColor: '#f9e5e2',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginBottom: 8,
  },
  etiquetaTexto: {
    color: '#df5e65',
    fontSize: 10,
    fontWeight: 'bold',
  },
  subtituloCard: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#393436',
    marginBottom: 4,
  },
  textoCardSecundario: {
    fontSize: 13,
    color: '#777174',
    lineHeight: 18,
  },
  editorPerfil: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e7d9d5',
    borderRadius: 12,
    padding: 18,
    marginBottom: 18,
  },
  tituloEditorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  editorTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#393436',
  },
  label: {
    fontWeight: 'bold',
    color: '#393436',
    marginTop: 8,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e7d9d5',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#ffffff',
    color: '#393436',
  },
  botaoConfirmar: {
    backgroundColor: '#ffc7c6',
    paddingVertical: 12,
    borderRadius: 22,
    alignItems: 'center',
    marginTop: 14,
  },
  botaoConfirmarTexto: {
    color: '#393436',
    fontWeight: 'bold',
  },
  resumoBox: {
    backgroundColor: '#f9e5e2',
    borderRadius: 12,
    padding: 18,
    marginBottom: 18,
  },
  resumoTituloRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  secaoTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#393436',
  },
  tagProgresso: {
    backgroundColor: '#ffffff',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  tagProgressoTexto: {
    color: '#df5e65',
    fontSize: 11,
    fontWeight: 'bold',
  },
  indicadoresContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  indicadorCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
  },
  indicadorNumero: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#df5e65',
  },
  indicadorLabel: {
    fontSize: 12,
    color: '#777174',
    textAlign: 'center',
    marginTop: 2,
  },
  areaEstudos: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e7d9d5',
    borderRadius: 12,
    padding: 18,
  },
  cabecalhoLista: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mensagemPainel: {
    fontSize: 13,
    color: '#777174',
    marginTop: 8,
    marginBottom: 14,
  },
  botaoAdicionar: {
    backgroundColor: '#ffc7c6',
    borderRadius: 22,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  botaoAdicionarTexto: {
    color: '#393436',
    fontWeight: 'bold',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#e7d9d5',
    paddingVertical: 12,
  },
  itemTextoContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  itemTexto: {
    fontSize: 15,
    color: '#393436',
    flexShrink: 1,
  },
  itemConcluido: {
    textDecorationLine: 'line-through',
    color: '#999999',
  },
  botaoExcluir: {
    backgroundColor: '#f9e5e2',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 7,
  },
  botaoExcluirTexto: {
    color: '#1c0001',
    fontWeight: 'bold',
    fontSize: 12,
  },
  vazioContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  vazioTexto: {
    color: '#777174',
    textAlign: 'center',
  },
  rodape: {
    textAlign: 'center',
    color: '#777174',
    fontSize: 13,
    marginTop: 22,
  },
});
