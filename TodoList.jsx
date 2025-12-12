import React from 'react';
// Um componente auxiliar simples para renderizar um item da lista
const TodoItem = ({ tarefa, index, removeTarefa }) => (
  <li>
    {tarefa}
    {/* Chama removeTask com o índice do item a ser removido */}
    <button onClick={() => removeTarefa(index)}>Remover</button>
  </li>
);

const TodoList = ({ tarefas, removeTarefa }) => {
  return (
    <ul>
      {tarefas.map((tarefa, index) => (
        <TodoItem 
          key={index} // Usar o índice como chave é aceitável neste caso simples
          task={tarefa} 
          index={index} 
          removeTask={removeTarefa} 
        />
      ))}
    </ul>
  );
};

export default TodoList;