import TodoItem from './TodoItem';

const TodoList = ({ tasks, onDelete }) => {
  return (
    <ul className="todo-list" style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} onDelete={onDelete} />
      ))}
    </ul>
  );
};
export default TodoList;