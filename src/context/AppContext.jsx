import { createContext, useState, useReducer, useEffect } from 'react';

export const AppContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return action.payload;
    case 'ADD':
      return [...state, {
        id: Date.now(),
        text: action.payload.text,
        category: action.payload.category,
        priority: action.payload.priority,
        completed: false
      }];
    case 'TOGGLE':
      return state.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t);
    case 'DELETE':
      return state.filter(t => t.id !== action.payload);
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('login');
  const [tasks, dispatch] = useReducer(reducer, []);

  useEffect(() => {
    const saved = localStorage.getItem('taskboard_tasks');
    if (saved) {
      dispatch({ type: 'INIT', payload: JSON.parse(saved) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('taskboard_tasks', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <AppContext.Provider value={{ user, setUser, page, setPage, tasks, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}
