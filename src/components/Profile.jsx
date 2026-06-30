import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export function Profile() {
  const { user, tasks } = useContext(AppContext);

  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const rate = total ? Math.round((done / total) * 100) : 0;

  const byCategory = tasks.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="profile">

      <div className="card profile-hero">
        <div className="avatar-lg">{user?.slice(0, 2).toUpperCase()}</div>
        <div>
          <h2>{user}</h2>
          <span>Task Tracker Member</span>
        </div>
      </div>

      <div className="stats">
        <div className="stat-card">
          <strong>{total}</strong>
          <span>Total Tasks</span>
        </div>
        <div className="stat-card green">
          <strong>{done}</strong>
          <span>Completed</span>
        </div>
        <div className="stat-card purple">
          <strong>{rate}%</strong>
          <span>Completion Rate</span>
        </div>
      </div>

      {Object.keys(byCategory).length > 0 && (
        <div className="card">
          <div className="card-head"><h3>By Category</h3></div>
          <div className="cat-breakdown">
            {Object.entries(byCategory).map(([cat, count]) => (
              <div key={cat} className="cat-row">
                <span>{cat}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${Math.round((count / total) * 100)}%` }} />
                </div>
                <span>{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
