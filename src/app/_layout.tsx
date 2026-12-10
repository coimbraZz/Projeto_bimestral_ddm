import { Stack } from 'expo-router';
import { TarefasProvider } from './TarefasContext';

export default function Layout() {
  return (
    <TarefasProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#670000' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'ESTUDOS - Meu Painel de Vestibular',
          }}
        />

        <Stack.Screen
          name="nova-tarefa"
          options={{
            title: 'Adicionar Atividade',
          }}
        />
      </Stack>
    </TarefasProvider>
  );
}
