const TodoItem = ({ task, onDelete }) => {
  return (
    <li className="todo-item" style={{ marginBottom: '10px' }}>
      {task.title} 
      <button 
        onClick={() => onDelete(task.id)} 
        style={{ marginLeft: '10px', color: 'red' }}
      >
        Видалити
      </button>
    </li>
  );
};
export default TodoItem;