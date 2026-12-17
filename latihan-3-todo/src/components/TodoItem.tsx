
import type { Todo } from "../App";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="todo-item">
      <label className="todo-content">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />

        <span className={todo.done ? "todo-text done" : "todo-text"}>
          {todo.text}
        </span>
      </label>

      <button
        className="delete-button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Hapus ${todo.text}`}
        title="Hapus tugas"
      >
        ×
      </button>
    </div>
  );
}

export default TodoItem;
