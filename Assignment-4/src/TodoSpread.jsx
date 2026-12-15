
import React, { useState } from "react";

function TodoSpread() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    setTasks([...tasks, task.trim()]);
    setTask("");
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>To-Do App using Spread and Filter</h1>

      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      {tasks.map((item, index) => (
        <div key={index}>
          <p>{item}</p>
          <button onClick={() => deleteTask(index)}>
            Delete Task
          </button>
        </div>
      ))}
    </div>
  );
}

export default TodoSpread;

