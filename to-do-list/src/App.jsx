import "./App.css";
import Exercise from "./components/Exercise/Exercise";
import Todolist from "./components/Todolist/Todolist";
import { useState } from "react";

function App() {
  const [task, setTask] = useState('');
  const [todoList, setTodoList] = useState([]);

  const addTask = () => {
    if (task.trim() === '') return;
    setTodoList([...todoList, task]);
    setTask('');
  };

  const deleteTask = (index) => {
    const newList = todoList.filter((_, i) => i !== index);
    setTodoList(newList);
  };

  return (
    <div className="app">
      <h2>📝 To-Do Siyahısı</h2>

      <input
        type="text"
        value={task}
        placeholder="Tapşırıq daxil et"
        onChange={(e) => setTask(e.target.value)}
      />
      <button className="my-button" onClick={addTask}>Əlavə et</button>

      <ul>
        {todoList.map((item, index) => (
          <li key={index}>
            {item}
            <button className="delete-button" onClick={() => deleteTask(index)}>Sil</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;