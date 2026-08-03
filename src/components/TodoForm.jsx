const TodoForm = ({ todo, setTodo, handleSubmit }) => {
  return (
    <form className="flex flex-col sm:flex-row gap-3" onSubmit={handleSubmit}>
      <input
        className="
          flex-1
          px-3  
          py-3
          border
          border-gray-300
          focus:outline-none
          focus:border-gray-800
          rounded-lg
          text-base
        "
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button
        className="
        w-full
        sm:w-auto
        px-5
        py-3
        rounded-lg
        bg-gray-800
        text-white
        transition-colors
        hover:bg-gray-700
       "
        type="submit"
      >
        追加
      </button>
    </form>
  );
};

export default TodoForm;
