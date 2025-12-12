import React, { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [tarefas, setTarefas] = useState([]); // 1. Estado principal para armazenar todas as tarefas

  const addTarefa = (tarefaText) => { // 2. Função para adicionar uma nova tarefa
    setTarefas([...tarefas, tarefaText]); // Usando spread operator para manter as tarefas.
  };

  const removeTarefas = (indexToRemove) => {  // 3. Função para remover uma tarefa
    // Cria um novo array de tarefas que exclui o item no 'indexToRemove'
    const newTarefas = tarefas.filter((_, index) => index !== indexToRemove);
    setTarefas(newTarefas);
  };

  return (
    <div className="App" style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h1>Minha Lista de Tarefas</h1>
      <TodoForm addTask={addTarefa} /> {/* Passa a função 'addTask' para o formulário */}
      
      <hr />  {/* Passa o estado 'tasks' e a função 'removeTask' para a lista */}
      <TodoList tarefas={tarefas} removeTarefas={removeTarefas} /> 
    </div>
  );
}

export default App;