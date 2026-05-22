import { useEffect, useState } from "react";

function TaskManager() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    console.log("Tasks Updated");
  }, [tasks]);

  const addTask = () => {

    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {

    const updatedTasks = tasks.filter((_, i) => i !== index);

    setTasks(updatedTasks);
  };

  return (
    <section className="task-section">

      <h2>Fashion Wishlist Manager</h2>

      <div className="task-box">

        <input
          type="text"
          placeholder="Add wishlist item..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>
          Add Item
        </button>

      </div>

      <div className="task-list">

        {tasks.map((item, index) => (

          <div className="task-item" key={index}>

            <span>{item}</span>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TaskManager;