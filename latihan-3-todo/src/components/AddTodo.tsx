
import { useState } from "react";

type AddTodoProps = {
  onAdd: (text: string) => void;
};

function AddTodo({ onAdd }: AddTodoProps) {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!text.trim()) return;

    onAdd(text.trim());
    setText("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Tulis tugas yang ingin kamu kerjakan..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button type="submit" className="add-button">
        + Tambah
      </button>
    </form>
  );
}

export default AddTodo;
