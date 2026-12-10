import React, { createContext, useContext, useState } from 'react';

type Tarefa = {
  id: number;
  texto: string;
  concluida: boolean;
};

type TarefasContextData = {
  tarefas: Tarefa[];
  adicionarTarefa: (texto: string) => void;
  concluirTarefa: (id: number) => void;
  excluirTarefa: (id: number) => void;
};

const TarefasContext = createContext<TarefasContextData>({} as TarefasContextData);

export function TarefasProvider({ children }: { children: React.ReactNode }) {
  const [tarefas, setTarefas] = useState<Tarefa[]>([
    { id: 1, texto: 'Revisar matemática', concluida: false },
    { id: 2, texto: 'Resolver questões de português', concluida: false },
    { id: 3, texto: 'Estudar biologia', concluida: false },
    { id: 4, texto: 'Fazer um simulado', concluida: false },
  ]);

  function adicionarTarefa(texto: string) {
    const nova: Tarefa = {
      id: Date.now(),
      texto,
      concluida: false,
    };
    setTarefas((atuais) => [...atuais, nova]);
  }

  function concluirTarefa(id: number) {
    setTarefas((atuais) =>
      atuais.map((item) =>
        item.id === id ? { ...item, concluida: !item.concluida } : item
      )
    );
  }

  function excluirTarefa(id: number) {
    setTarefas((atuais) => atuais.filter((item) => item.id !== id));
  }

  return (
    <TarefasContext.Provider
      value={{ tarefas, adicionarTarefa, concluirTarefa, excluirTarefa }}
    >
      {children}
    </TarefasContext.Provider>
  );
}

export function useTarefas() {
  return useContext(TarefasContext);
}
