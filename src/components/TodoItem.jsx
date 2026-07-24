const TodoItem = ({
  todo,
  toggleTodo,
  deleteTodo,
  editingId,
  setEditingId,
  editingText,
  setEditingText,
  saveTodo,
}) => {
  return (
    <li className={todo.completed ? "completed" : ""}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      {editingId === todo.id ? (
        <>
          <input
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
          />
          <button onClick={saveTodo}>保存</button>
        </>
      ) : (
        <>
          {todo.text}

          <button onClick={() => deleteTodo(todo.id)}>削除</button>

          <button
            onClick={() => {
              setEditingId(todo.id);
              setEditingText(todo.text);
            }}
          >
            編集
          </button>
        </>
      )}
    </li>
  );
};

export default TodoItem;
