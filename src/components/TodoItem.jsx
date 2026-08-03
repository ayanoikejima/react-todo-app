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
  const buttonBase = "px-3 py-1 rounded-md cursor-pointer transition-colors";

  return (
    <li
      className={`
        flex
        items-center
        gap-3
        p-4
        mb-3
        bg-gray-100
        rounded-lg
    ${todo.completed ? "opacity-50 line-through" : ""}
    `}
    >
      <input
        className="
          flex-1
          px-3
          py-2
          border
          rounded-lg
          focus:outline-none
          focus:border-gray-800
        "
        type="checkbox"
        className="w-5 h-5"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      {editingId === todo.id ? (
        <>
          <input
            className="
              flex-1
              px-3
              py-2
              border
              rounded-lg
              focus:outline-none
              focus:border-gray-800
            "
            value={editingText}
            onChange={(e) => setEditingText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                saveTodo(todo.id);
              }
            }}
          />
          <button
            className={`${buttonBase} whitespace-nowrap bg-gray-600 text-white hover:bg-gray-500`}
            onClick={saveTodo}
          >
            保存
          </button>
        </>
      ) : (
        <>
          <span className="flex-1 break-word;"> {todo.text}</span>

          <div className="flex gap-2">
            <button
              className={`${buttonBase} text-gray-600 bg-gray-200 hover:bg-gray-300`}
              onClick={() => deleteTodo(todo.id)}
            >
              削除
            </button>

            <button
              className={`${buttonBase} bg-gray-800 text-white hover:bg-gray-700`}
              onClick={() => {
                setEditingId(todo.id);
                setEditingText(todo.text);
              }}
            >
              編集
            </button>
          </div>
        </>
      )}
    </li>
  );
};

export default TodoItem;
