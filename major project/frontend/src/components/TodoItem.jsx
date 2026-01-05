import { useState } from "react";
import "./TodoItem.css";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [edit, setEdit] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);

  const save = () => {
    onEdit(todo._id, { title, description });
    setEdit(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? "done" : ""}`}>
      {edit ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button onClick={save}>Save</button>
        </>
      ) : (
        <>
          <h3>{todo.title}</h3>
          <p>{todo.description}</p>

          <div className="actions">
            <button onClick={() => onToggle(todo)}>
              {todo.completed ? "Undo" : "Complete"}
            </button>
            <button onClick={() => setEdit(true)}>Edit</button>
            <button onClick={() => onDelete(todo._id)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}
