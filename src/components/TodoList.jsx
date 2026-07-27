import TodoItem from "./TodoItem";

const TodoList = ({
  displayTodos,
  toggleTodo,
  deleteTodo,
  editingId,
  setEditingId,
  editingText,
  setEditingText,
  saveTodo,
}) => {
  return (
    <ul className="todo-list">
      {displayTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          editingId={editingId}
          setEditingId={setEditingId}
          editingText={editingText}
          setEditingText={setEditingText}
          saveTodo={saveTodo}
        />
      ))}
    </ul>
  );
};

export default TodoList;
