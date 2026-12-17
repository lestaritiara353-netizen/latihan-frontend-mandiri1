
import { useState } from "react";
import type { FormEvent } from "react";
import "./App.css";

import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

export type Todo = {
  id: number;
  text: string;
  done: boolean;
};

type Filter = "all" | "active" | "completed";

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = localStorage.getItem("latihan-3-todos");
      return saved ? (JSON.parse(saved) as Todo[]) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState<Filter>("all");

  function saveTodos(updatedTodos: Todo[]) {
    setTodos(updatedTodos);
    localStorage.setItem("latihan-3-todos", JSON.stringify(updatedTodos));
  }

  function addTodo(text: string) {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      done: false,
    };

    saveTodos([newTodo, ...todos]);
  }

  function toggleTodo(id: number) {
    saveTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  function deleteTodo(id: number) {
    saveTodos(todos.filter((todo) => todo.id !== id));
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done;
    return true;
  });

  const completedCount = todos.filter((todo) => todo.done).length;
  const activeCount = todos.length - completedCount;

  return (
    <main className="app">
      <section className="todo-card">
        <header className="header">
          <div className="brand-icon">✦</div>
          <p className="eyebrow">MY DAILY PLANNER</p>
          <h1>My Todo List</h1>
          <p className="subtitle">
            Atur kegiatanmu, satu langkah setiap hari.
          </p>
        </header>

        <div className="stats">
          <div className="stat-box">
            <span className="stat-number">{todos.length}</span>
            <span className="stat-label">Total tugas</span>
          </div>

          <div className="stat-box">
            <span className="stat-number">{activeCount}</span>
            <span className="stat-label">Belum selesai</span>
          </div>

          <div className="stat-box">
            <span className="stat-number">{completedCount}</span>
            <span className="stat-label">Selesai</span>
          </div>
        </div>

        <AddTodo onAdd={addTodo} />

        <div className="list-heading">
          <h2>Daftar Kegiatan</h2>
          <span>{activeCount} tugas tersisa</span>
        </div>

        <div className="filters">
          <button
            className={filter === "all" ? "filter active" : "filter"}
            onClick={() => setFilter("all")}
          >
            Semua
          </button>

          <button
            className={filter === "active" ? "filter active" : "filter"}
            onClick={() => setFilter("active")}
          >
            Aktif
          </button>

          <button
            className={filter === "completed" ? "filter active" : "filter"}
            onClick={() => setFilter("completed")}
          >
            Selesai
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        <footer className="footer">
          <span>Made for your little progress ✿</span>
        </footer>
      </section>
    </main>
  );
}

export default App;
