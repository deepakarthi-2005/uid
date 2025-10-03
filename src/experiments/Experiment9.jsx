import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './experiments.css';

const Experiment9 = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [sortBy, setSortBy] = useState('created');

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('experiment9-todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('experiment9-todos', JSON.stringify(todos));
  }, [todos]);

  // Add new todo using useCallback for performance
  const addTodo = useCallback((e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      const todo = {
        id: Date.now(),
        text: newTodo.trim(),
        completed: false,
        priority: 'medium',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setTodos(prevTodos => [...prevTodos, todo]);
      setNewTodo('');
    }
  }, [newTodo]);

  // Toggle todo completion
  const toggleTodo = useCallback((id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() }
          : todo
      )
    );
  }, []);

  // Delete todo
  const deleteTodo = useCallback((id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, []);

  // Start editing todo
  const startEditing = useCallback((id, text) => {
    setEditingId(id);
    setEditingText(text);
  }, []);

  // Save edited todo
  const saveEdit = useCallback(() => {
    if (editingText.trim()) {
      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo.id === editingId
            ? { ...todo, text: editingText.trim(), updatedAt: new Date().toISOString() }
            : todo
        )
      );
    }
    setEditingId(null);
    setEditingText('');
  }, [editingId, editingText]);

  // Cancel editing
  const cancelEdit = useCallback(() => {
    setEditingId(null);
    setEditingText('');
  }, []);

  // Update todo priority
  const updatePriority = useCallback((id, priority) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id
          ? { ...todo, priority, updatedAt: new Date().toISOString() }
          : todo
      )
    );
  }, []);

  // Clear completed todos
  const clearCompleted = useCallback(() => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
  }, []);

  // Mark all as completed
  const markAllCompleted = useCallback(() => {
    setTodos(prevTodos =>
      prevTodos.map(todo => ({ ...todo, completed: true, updatedAt: new Date().toISOString() }))
    );
  }, []);

  // Filtered and sorted todos using useMemo for performance
  const filteredAndSortedTodos = useMemo(() => {
    let filtered = todos;

    // Apply filter
    switch (filter) {
      case 'active':
        filtered = todos.filter(todo => !todo.completed);
        break;
      case 'completed':
        filtered = todos.filter(todo => todo.completed);
        break;
      case 'high':
        filtered = todos.filter(todo => todo.priority === 'high');
        break;
      case 'medium':
        filtered = todos.filter(todo => todo.priority === 'medium');
        break;
      case 'low':
        filtered = todos.filter(todo => todo.priority === 'low');
        break;
      default:
        filtered = todos;
    }

    // Apply sorting
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'alphabetical':
          return a.text.localeCompare(b.text);
        case 'completed':
          return a.completed - b.completed;
        case 'updated':
          return new Date(b.updatedAt) - new Date(a.updatedAt);
        default: // created
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });
  }, [todos, filter, sortBy]);

  // Statistics using useMemo
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;
    const byPriority = {
      high: todos.filter(todo => todo.priority === 'high').length,
      medium: todos.filter(todo => todo.priority === 'medium').length,
      low: todos.filter(todo => todo.priority === 'low').length
    };

    return { total, completed, active, byPriority };
  }, [todos]);

  const getPriorityColor = (priority) => {
    const colors = {
      high: '#dc3545',
      medium: '#ffc107',
      low: '#28a745'
    };
    return colors[priority];
  };

  const getPriorityIcon = (priority) => {
    const icons = {
      high: '🔴',
      medium: '🟡',
      low: '🟢'
    };
    return icons[priority];
  };

  return (
    <div className="experiment9">
      <div className="experiment-container">
        <h1 className="experiment-title">Experiment 9: Advanced Todo List with Hooks</h1>
        <p className="experiment-description">
          Modern todo list application using React hooks (useState, useEffect, useCallback, useMemo) with advanced features
        </p>
      </div>

      <div className="todo-app">
        <div className="todo-header">
          <div className="stats-overview">
            <div className="stat-item">
              <span className="stat-number">{stats.total}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.active}</span>
              <span className="stat-label">Active</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{stats.completed}</span>
              <span className="stat-label">Completed</span>
            </div>
          </div>

          <form onSubmit={addTodo} className="add-todo-form">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a new todo..."
              className="todo-input"
            />
            <button type="submit" className="add-btn">
              Add Todo
            </button>
          </form>
        </div>

        <div className="todo-controls">
          <div className="filter-controls">
            <h3>Filter:</h3>
            <div className="filter-buttons">
              {[
                { key: 'all', label: 'All' },
                { key: 'active', label: 'Active' },
                { key: 'completed', label: 'Completed' },
                { key: 'high', label: 'High Priority' },
                { key: 'medium', label: 'Medium Priority' },
                { key: 'low', label: 'Low Priority' }
              ].map(filterOption => (
                <button
                  key={filterOption.key}
                  onClick={() => setFilter(filterOption.key)}
                  className={`filter-btn ${filter === filterOption.key ? 'active' : ''}`}
                >
                  {filterOption.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sort-controls">
            <h3>Sort by:</h3>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
              <option value="created">Created Date</option>
              <option value="updated">Updated Date</option>
              <option value="priority">Priority</option>
              <option value="alphabetical">Alphabetical</option>
              <option value="completed">Completion Status</option>
            </select>
          </div>

          <div className="bulk-actions">
            <button onClick={markAllCompleted} className="btn btn-secondary">
              Mark All Complete
            </button>
            <button onClick={clearCompleted} className="btn btn-danger">
              Clear Completed
            </button>
          </div>
        </div>

        <div className="todo-list">
          {filteredAndSortedTodos.length === 0 ? (
            <div className="empty-state">
              <p>No todos found. Add some todos to get started!</p>
            </div>
          ) : (
            filteredAndSortedTodos.map(todo => (
              <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <div className="todo-content">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="todo-checkbox"
                  />
                  
                  {editingId === todo.id ? (
                    <div className="edit-form">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                        className="edit-input"
                        autoFocus
                      />
                      <div className="edit-actions">
                        <button onClick={saveEdit} className="btn btn-primary btn-sm">
                          Save
                        </button>
                        <button onClick={cancelEdit} className="btn btn-secondary btn-sm">
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="todo-text-container">
                      <span className="todo-text">{todo.text}</span>
                      <div className="todo-meta">
                        <span className="todo-priority">
                          {getPriorityIcon(todo.priority)} {todo.priority}
                        </span>
                        <span className="todo-date">
                          Created: {new Date(todo.createdAt).toLocaleDateString()}
                        </span>
                        {todo.updatedAt !== todo.createdAt && (
                          <span className="todo-date">
                            Updated: {new Date(todo.updatedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="todo-actions">
                  <select
                    value={todo.priority}
                    onChange={(e) => updatePriority(todo.id, e.target.value)}
                    className="priority-select"
                    style={{ borderColor: getPriorityColor(todo.priority) }}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                  
                  <button
                    onClick={() => startEditing(todo.id, todo.text)}
                    className="btn btn-secondary btn-sm"
                    disabled={editingId !== null}
                  >
                    Edit
                  </button>
                  
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="todo-sidebar">
          <div className="priority-stats">
            <h3>Priority Breakdown</h3>
            <div className="priority-list">
              {Object.entries(stats.byPriority).map(([priority, count]) => (
                <div key={priority} className="priority-stat">
                  <span className="priority-icon">{getPriorityIcon(priority)}</span>
                  <span className="priority-name">{priority}</span>
                  <span className="priority-count">{count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hooks-info">
            <h3>React Hooks Used</h3>
            <ul>
              <li><strong>useState:</strong> Managing component state</li>
              <li><strong>useEffect:</strong> Side effects & localStorage</li>
              <li><strong>useCallback:</strong> Memoizing functions</li>
              <li><strong>useMemo:</strong> Memoizing computed values</li>
            </ul>
          </div>

          <div className="features-info">
            <h3>Features</h3>
            <ul>
              <li>✓ Add, edit, delete todos</li>
              <li>✓ Mark as complete/incomplete</li>
              <li>✓ Priority levels (High, Medium, Low)</li>
              <li>✓ Filter by status and priority</li>
              <li>✓ Sort by multiple criteria</li>
              <li>✓ Bulk actions</li>
              <li>✓ Local storage persistence</li>
              <li>✓ Real-time statistics</li>
              <li>✓ Performance optimized with hooks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experiment9;
