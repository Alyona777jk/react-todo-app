import TodoList from './components/TodoList';

const TASKS = [
  { id: 1, title: 'Вивчити React Props' },
  { id: 2, title: 'Використати масив через map' },
  { id: 3, title: 'Скласти два компоненти' }
];

function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h1>Мій Список Задач</h1>
      <TodoList tasks={TASKS} />
    </div>
  );
}
export default App;
