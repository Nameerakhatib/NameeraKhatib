import { useState } from "react";

function TodoItem({ todo, deleteTodo, updateTodo }) {
  const [isEdit, setIsEdit] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleSave = () => {
    if (text.trim() === "") return;
    updateTodo(todo.id, text);
    setIsEdit(false);
  };

  return (
    <li className="todo-item">
      {isEdit ? (
        <>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className="task-input"
          />
          <div>
            <button onClick={handleSave}>Save</button>
            <button onClick={() => setIsEdit(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <span className="task-text">{todo.text}</span>
          <div>
            <button onClick={() => setIsEdit(true)}>Edit</button>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
