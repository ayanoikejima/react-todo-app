const TodoForm = ({ todo, setTodo, handleSubmit }) => {
  return (
    <form onSubmit={handleSubmit}>
      <input value={todo} onChange={(e) => setTodo(e.target.value)} />

      <button type="submit">追加</button>
    </form>
  );
};

export default TodoForm;
