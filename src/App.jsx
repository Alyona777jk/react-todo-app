import { useState } from 'react';
import TodoList from './components/TodoList';

function App() {
  // Використовуємо Hook useState для керування списком задач
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Вивчити React Hooks' },
    { id: 2, title: 'Налаштувати видалення' }
  ]);
  const [inputValue, setInputValue] = useState('');

  // Функція для додавання задачі
  const addTask = () => {
    if (inputValue.trim() !== '') {
      const newTask = {
        id: Date.now(), // тимчасовий унікальний ID
        title: inputValue
      };
      setTasks([...tasks, newTask]);
      setInputValue(''); // очищуємо поле вводу
    }
  };

  // Функція для видалення задачі
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h1>Мій Список Задач</h1>
      
      {/* Форма додавання */}
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Введіть нову задачу..."
        />
        <button onClick={addTask}>Додати</button>
      </div>

      <TodoList tasks={tasks} onDelete={deleteTask} />
    </div>
  );
}

export default App;