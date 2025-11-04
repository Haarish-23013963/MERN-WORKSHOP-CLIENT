import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem('todos_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('todos_v1', JSON.stringify(tasks));
    } catch {}
  }, [tasks]);

  const addTask = () => {
    const trimmed = task.trim();
    if (!trimmed) return;
    setTasks(prev => [...prev, { id: Date.now(), text: trimmed }]);
    setTask('');
  };

  const removeTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask();
  };

  return (
    <div className="App">
      <h1 className="App-title">TODO APP</h1>

      <div className="input-row">
        <input
          type="text"
          placeholder="Enter a Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 && <li className="empty">No tasks yet</li>}
        {tasks.map((t) => (
          <li key={t.id} className="task-item">
            <span>{t.text}</span>
            <button className="del-btn" onClick={() => removeTask(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// mount to DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
