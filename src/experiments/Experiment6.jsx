import React, { useState, useEffect } from 'react';
import './experiments.css';

const Experiment6 = () => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    category: 'General',
    priority: 'Medium',
    tags: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [editingItem, setEditingItem] = useState({});
  const [filter, setFilter] = useState({
    category: 'All',
    priority: 'All',
    search: ''
  });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const categories = ['General', 'Work', 'Personal', 'Shopping', 'Health', 'Education'];
  const priorities = ['Low', 'Medium', 'High', 'Urgent'];

  // Load items from localStorage on component mount
  useEffect(() => {
    const savedItems = localStorage.getItem('experiment6-items');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, []);

  // Save items to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('experiment6-items', JSON.stringify(items));
  }, [items]);

  const addItem = (e) => {
    e.preventDefault();
    if (newItem.name.trim()) {
      const item = {
        id: Date.now(),
        ...newItem,
        tags: newItem.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setItems([...items, item]);
      setNewItem({
        name: '',
        description: '',
        category: 'General',
        priority: 'Medium',
        tags: ''
      });
    }
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditingItem({
      ...item,
      tags: item.tags.join(', ')
    });
  };

  const saveEdit = () => {
    setItems(items.map(item =>
      item.id === editingId
        ? {
            ...editingItem,
            tags: editingItem.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
            updatedAt: new Date().toISOString()
          }
        : item
    ));
    setEditingId(null);
    setEditingItem({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingItem({});
  };

  // Filter and sort items
  const filteredAndSortedItems = items
    .filter(item => {
      const matchesCategory = filter.category === 'All' || item.category === filter.category;
      const matchesPriority = filter.priority === 'All' || item.priority === filter.priority;
      const matchesSearch = filter.search === '' || 
        item.name.toLowerCase().includes(filter.search.toLowerCase()) ||
        item.description.toLowerCase().includes(filter.search.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(filter.search.toLowerCase()));
      
      return matchesCategory && matchesPriority && matchesSearch;
    })
    .sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'priority') {
        const priorityOrder = { 'Low': 1, 'Medium': 2, 'High': 3, 'Urgent': 4 };
        aValue = priorityOrder[aValue];
        bValue = priorityOrder[bValue];
      }
      
      if (sortBy === 'createdAt' || sortBy === 'updatedAt') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

  const getPriorityColor = (priority) => {
    const colors = {
      'Low': '#28a745',
      'Medium': '#ffc107',
      'High': '#fd7e14',
      'Urgent': '#dc3545'
    };
    return colors[priority] || '#6c757d';
  };

  const getStats = () => {
    return {
      total: items.length,
      byCategory: categories.reduce((acc, cat) => {
        acc[cat] = items.filter(item => item.category === cat).length;
        return acc;
      }, {}),
      byPriority: priorities.reduce((acc, pri) => {
        acc[pri] = items.filter(item => item.priority === pri).length;
        return acc;
      }, {})
    };
  };

  const stats = getStats();

  return (
    <div className="experiment6">
      <div className="experiment-container">
        <h1 className="experiment-title">Experiment 6: Advanced Item List Manager</h1>
        <p className="experiment-description">
          Comprehensive form-based item management with filtering, sorting, editing, tags, and persistence
        </p>
      </div>

      <div className="item-manager">
        <div className="manager-header">
          <div className="stats-overview">
            <div className="stat-card">
              <h3>{stats.total}</h3>
              <p>Total Items</p>
            </div>
            <div className="stat-card">
              <h3>{stats.byPriority.Urgent || 0}</h3>
              <p>Urgent</p>
            </div>
            <div className="stat-card">
              <h3>{stats.byPriority.High || 0}</h3>
              <p>High Priority</p>
            </div>
          </div>
        </div>

        <div className="manager-content">
          <div className="form-section">
            <h2>Add New Item</h2>
            <form onSubmit={addItem} className="item-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Item Name *</label>
                  <input
                    type="text"
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                    placeholder="Enter item name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={newItem.category}
                    onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Priority</label>
                  <select
                    value={newItem.priority}
                    onChange={(e) => setNewItem({...newItem, priority: e.target.value})}
                  >
                    {priorities.map(pri => (
                      <option key={pri} value={pri}>{pri}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={newItem.tags}
                    onChange={(e) => setNewItem({...newItem, tags: e.target.value})}
                    placeholder="tag1, tag2, tag3"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={newItem.description}
                  onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                  placeholder="Enter item description"
                  rows="3"
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Add Item
              </button>
            </form>
          </div>

          <div className="list-section">
            <div className="list-controls">
              <h2>Items ({filteredAndSortedItems.length})</h2>
              
              <div className="filters">
                <div className="filter-group">
                  <label>Search:</label>
                  <input
                    type="text"
                    value={filter.search}
                    onChange={(e) => setFilter({...filter, search: e.target.value})}
                    placeholder="Search items..."
                  />
                </div>
                
                <div className="filter-group">
                  <label>Category:</label>
                  <select
                    value={filter.category}
                    onChange={(e) => setFilter({...filter, category: e.target.value})}
                  >
                    <option value="All">All Categories</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                
                <div className="filter-group">
                  <label>Priority:</label>
                  <select
                    value={filter.priority}
                    onChange={(e) => setFilter({...filter, priority: e.target.value})}
                  >
                    <option value="All">All Priorities</option>
                    {priorities.map(pri => (
                      <option key={pri} value={pri}>{pri}</option>
                    ))}
                  </select>
                </div>
                
                <div className="filter-group">
                  <label>Sort by:</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="name">Name</option>
                    <option value="category">Category</option>
                    <option value="priority">Priority</option>
                    <option value="createdAt">Created Date</option>
                    <option value="updatedAt">Updated Date</option>
                  </select>
                </div>
                
                <div className="filter-group">
                  <label>Order:</label>
                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="items-list">
              {filteredAndSortedItems.length === 0 ? (
                <div className="empty-state">
                  <p>No items found. Add some items to get started!</p>
                </div>
              ) : (
                filteredAndSortedItems.map(item => (
                  <div key={item.id} className="item-card">
                    {editingId === item.id ? (
                      <div className="edit-form">
                        <div className="form-row">
                          <input
                            type="text"
                            value={editingItem.name}
                            onChange={(e) => setEditingItem({...editingItem, name: e.target.value})}
                            className="edit-input"
                          />
                          <select
                            value={editingItem.category}
                            onChange={(e) => setEditingItem({...editingItem, category: e.target.value})}
                            className="edit-select"
                          >
                            {categories.map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>
                        </div>
                        <div className="form-row">
                          <select
                            value={editingItem.priority}
                            onChange={(e) => setEditingItem({...editingItem, priority: e.target.value})}
                            className="edit-select"
                          >
                            {priorities.map(pri => (
                              <option key={pri} value={pri}>{pri}</option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={editingItem.tags}
                            onChange={(e) => setEditingItem({...editingItem, tags: e.target.value})}
                            placeholder="Tags (comma-separated)"
                            className="edit-input"
                          />
                        </div>
                        <textarea
                          value={editingItem.description}
                          onChange={(e) => setEditingItem({...editingItem, description: e.target.value})}
                          className="edit-textarea"
                          rows="2"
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
                      <div className="item-content">
                        <div className="item-header">
                          <h3 className="item-name">{item.name}</h3>
                          <div className="item-meta">
                            <span className="item-category">{item.category}</span>
                            <span 
                              className="item-priority"
                              style={{ backgroundColor: getPriorityColor(item.priority) }}
                            >
                              {item.priority}
                            </span>
                          </div>
                        </div>
                        
                        {item.description && (
                          <p className="item-description">{item.description}</p>
                        )}
                        
                        {item.tags.length > 0 && (
                          <div className="item-tags">
                            {item.tags.map((tag, index) => (
                              <span key={index} className="tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        
                        <div className="item-footer">
                          <div className="item-dates">
                            <small>Created: {new Date(item.createdAt).toLocaleDateString()}</small>
                            {item.updatedAt !== item.createdAt && (
                              <small>Updated: {new Date(item.updatedAt).toLocaleDateString()}</small>
                            )}
                          </div>
                          <div className="item-actions">
                            <button 
                              onClick={() => startEditing(item)}
                              className="btn btn-secondary btn-sm"
                            >
                              Edit
                            </button>
                            <button 
                              onClick={() => deleteItem(item.id)}
                              className="btn btn-danger btn-sm"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="manager-sidebar">
          <div className="stats-detailed">
            <h3>Statistics</h3>
            
            <div className="stat-section">
              <h4>By Category</h4>
              {categories.map(cat => (
                <div key={cat} className="stat-item">
                  <span>{cat}:</span>
                  <span>{stats.byCategory[cat] || 0}</span>
                </div>
              ))}
            </div>
            
            <div className="stat-section">
              <h4>By Priority</h4>
              {priorities.map(pri => (
                <div key={pri} className="stat-item">
                  <span style={{ color: getPriorityColor(pri) }}>{pri}:</span>
                  <span>{stats.byPriority[pri] || 0}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="features-info">
            <h3>Features</h3>
            <ul>
              <li>✓ Add, edit, delete items</li>
              <li>✓ Categories and priorities</li>
              <li>✓ Tag system</li>
              <li>✓ Advanced filtering</li>
              <li>✓ Multiple sort options</li>
              <li>✓ Search functionality</li>
              <li>✓ Local storage persistence</li>
              <li>✓ Real-time statistics</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experiment6;
