import { useState } from 'react';

const TodoForm = ({ addTarefa }) => {
  const [tarefaText, setTarefaText] = useState('');  // 1. Estado para armazenar o valor do input

  const handleSubmit = (e) => {
    e.preventDefault(); // Impede o recarregamento da página
    
    if (tarefaText.trim()) { // Verifica se o texto não está vazio
      addTarefa(tarefaText.trim()); // Chama a função do componente pai para adicionar a tarefa
      setTarefaText(''); // Limpa o input após adicionar
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Digite uma nova tarefa..."
        value={tarefaText}
        onChange={(e) => setTarefaText(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  );
};

export default TodoForm;