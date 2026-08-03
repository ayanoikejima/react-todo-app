import { useEffect, useState } from "react";
// import "./App.css";
import Header from "./components/Header";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";

const App = () => {
  const [todo, setTodo] = useState(""); //入力中のTodoを管理するState
  const [todos, setTodos] = useState([]); //Todo一覧を管理するState
  const [editingId, setEditingId] = useState(null); //編集中のTodoを管理するState
  const [editingText, setEditingText] = useState(""); //編集する内容を管理するState
  const [filter, setFilter] = useState("all"); //未完了・完了のフィルター管理するState

  //Todo追加
  const addTodo = () => {
    if (todo === "") {
      //入力が空なら何もしない
      return;
    }

    // Todo一覧に追加する
    setTodos([
      ...todos,
      {
        id: Date.now(), //Todoを区別する番号
        text: todo, //Todoの内容
        completed: false, //完了しているかしていないか
      },
    ]);
    setTodo(""); //入力欄を空に戻す
    console.log("todo after:", todo);
  };

  //入力したらEnterキーでTodo追加
  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo();
  };

  //Todo削除
  const deleteTodo = (id) => {
    const newTodos = todos.filter((todo) => todo.id !== id);

    setTodos(newTodos);
  };

  //チェック切り替え
  const toggleTodo = (id) => {
    const newTodos = todos.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
        };
      }

      return todo;
    });

    setTodos(newTodos);
  };

  //未完了〇件
  const activeTodos = todos.filter((todo) => {
    return todo.completed === false;
  });

  //完了〇件を表示
  const completedTodos = todos.filter((todo) => {
    return todo.completed === true;
  });

  //すべて・未完了・完了　を表示するフィルター
  const displayTodos = todos.filter((todo) => {
    if (filter === "active") {
      return todo.completed === false;
    }
    if (filter === "completed") {
      return todo.completed === true;
    }

    return true;
  });

  // LocalStorageからTodoを読み込む
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      const parsedTodos = JSON.parse(savedTodos);
      setTodos(parsedTodos);
    }
  }, []);

  // Todoが変更されたらLocalStorageへ保存する
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // 保存処理
  const saveTodo = () => {
    const newTodos = todos.map((todo) => {
      if (todo.id === editingId) {
        return {
          ...todo,
          text: editingText,
        };
      }

      return todo;
    });

    setTodos(newTodos);
    setEditingId(null);
    setEditingText("");
  };

  //フィルターボタン
  const filterButtonBase =
    "px-4 py-2 rounded-full cursor-pointer transition-colors";

  return (
    <div
      className="
    w-full
    max-w-md
    my-16
    mx-auto
    p-8
    bg-white
    rounded-2xl
    "
    >
      <Header />

      <p
        className="
      my-5 text-gray-600
      "
      >
        未完了：{activeTodos.length}件
      </p>

      <TodoForm todo={todo} setTodo={setTodo} handleSubmit={handleSubmit} />

      <div className="flex gap-3 mt-5">
        <button
          className={`
            ${filterButtonBase}
            ${
              filter === "all"
                ? "bg-gray-800 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }
          `}
          onClick={() => setFilter("all")}
        >
          すべて
        </button>

        <button
          className={`
            ${filterButtonBase}
            ${
              filter === "active"
                ? "bg-gray-800 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }
          `}
          onClick={() => setFilter("active")}
        >
          未完了
        </button>

        <button
          className={`
            ${filterButtonBase}
            ${
              filter === "completed"
                ? "bg-gray-800 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }
          `}
          onClick={() => setFilter("completed")}
        >
          完了済み
        </button>
      </div>

      <TodoList
        displayTodos={displayTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
        editingId={editingId}
        setEditingId={setEditingId}
        editingText={editingText}
        setEditingText={setEditingText}
        saveTodo={saveTodo}
      />
    </div>
  );
};

export default App;
