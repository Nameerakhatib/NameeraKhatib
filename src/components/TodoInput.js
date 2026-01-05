import { useState } from "react";

function TodoInput({ addTodo }) {
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (task.trim() === "") return;
    addTodo(task);
    setTask("");
  };

  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={styles.input}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
      />
      <button style={styles.button} onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "10px",
    width: "100%",
    padding: "10px",
  },
  input: {
    flex: 1,
    height: "45px",
    padding: "10px",
    fontSize: "16px",
    whiteSpace: "nowrap",
    overflowX: "auto",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default TodoInput;
