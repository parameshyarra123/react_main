import { useState, useContext, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';

const priority = {
  high:   { color: '#ef4444', bg: '#fef2f2' },
  medium: { color: '#f59e0b', bg: '#fffbeb' },
  low:    { color: '#10b981', bg: '#f0fdf4' },
};

const categories = ['All', 'Work', 'Personal', 'Health'];

export function Dashboard() {
  const { tasks, dispatch } = useContext(AppContext);
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Work');
  const [pri, setPri] = useState('medium');
  const [filter, setFilter] = useState('All');
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  const visible = filter === 'All' ? tasks : tasks.filter(t => t.category === filter);

  function addTask(e) {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch({ type: 'ADD', payload: { text: text.trim(), category, priority: pri } });
    setText('');
  }

  return (
    <div className="dashboard">

      <div className="stats">
        <div className="stat-card">
          <strong>{total}</strong>
          <span>Total</span>
        </div>
        <div className="stat-card green">
          <strong>{done}</strong>
          <span>Done</span>
        </div>
        <div className="stat-card orange">
          <strong>{total - done}</strong>
          <span>Pending</span>
        </div>
        <div className="stat-card ring-card">
          <svg viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#6264a7" strokeWidth="3"
              strokeDasharray={`${percent} ${100 - percent}`}
              strokeDashoffset="25" strokeLinecap="round" />
          </svg>
          <span>{percent}%</span>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h3>Add Task</h3>
        </div>
        <form className="add-form" onSubmit={addTask}>
          <input
            ref={inputRef}
            type="text"
            placeholder="What needs to be done?"
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {categories.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={pri} onChange={e => setPri(e.target.value)}>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button type="submit">Add</button>
        </form>
      </div>

      <div className="card">
        <div className="card-head">
          <h3>My Tasks</h3>
          <div className="filters">
            {categories.map(c => (
              <button key={c} className={filter === c ? 'active' : ''} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="empty">
            <span>📋</span>
            <p>No tasks yet</p>
          </div>
        ) : (
          <ul className="task-list">
            {visible.map(task => {
              const p = priority[task.priority] || priority.medium;
              return (
                <li key={task.id} className={task.completed ? 'done' : ''}>
                  <button
                    className={`check ${task.completed ? 'checked' : ''}`}
                    onClick={() => dispatch({ type: 'TOGGLE', payload: task.id })}
                  >
                    {task.completed && '✓'}
                  </button>
                  <div className="task-info">
                    <span className="task-name">{task.text}</span>
                    <div className="tags">
                      <span className="tag cat">{task.category}</span>
                      <span className="tag" style={{ background: p.bg, color: p.color }}>
                        <i style={{ background: p.color }} />
                        {task.priority}
                      </span>
                    </div>
                  </div>
                  <button className="del" onClick={() => dispatch({ type: 'DELETE', payload: task.id })}>✕</button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

    </div>
  );
}
