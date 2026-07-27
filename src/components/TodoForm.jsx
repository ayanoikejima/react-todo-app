const TodoForm = ({ todo, setTodo, handleSubmit }) => {
  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-input"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button className="add-button" type="submit">
        追加
      </button>
    </form>
  );
};

export default TodoForm;
