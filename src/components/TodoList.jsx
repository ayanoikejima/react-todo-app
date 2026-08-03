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
    <ul className="list-none p-0 m-0 mt-3">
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
