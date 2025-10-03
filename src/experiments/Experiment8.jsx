import React, { useState, useEffect } from 'react';
import './experiments.css';

const Experiment8 = () => {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
    department: '',
    salary: '',
    startDate: '',
    status: 'Active'
  });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showForm, setShowForm] = useState(false);

  const departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations'];
  const statuses = ['Active', 'Inactive', 'On Leave'];

  // Load employees from localStorage on component mount
  useEffect(() => {
    const savedEmployees = localStorage.getItem('experiment8-employees');
    if (savedEmployees) {
      setEmployees(JSON.parse(savedEmployees));
    } else {
      // Initialize with sample data
      const sampleEmployees = [
        {
          id: 1,
          name: 'John Doe',
          email: 'john.doe@company.com',
          position: 'Senior Developer',
          department: 'Engineering',
          salary: 75000,
          startDate: '2022-01-15',
          status: 'Active'
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane.smith@company.com',
          position: 'Marketing Manager',
          department: 'Marketing',
          salary: 68000,
          startDate: '2021-08-20',
          status: 'Active'
        },
        {
          id: 3,
          name: 'Mike Johnson',
          email: 'mike.johnson@company.com',
          position: 'Sales Representative',
          department: 'Sales',
          salary: 52000,
          startDate: '2023-03-10',
          status: 'On Leave'
        }
      ];
      setEmployees(sampleEmployees);
    }
  }, []);

  // Save employees to localStorage whenever employees change
  useEffect(() => {
    localStorage.setItem('experiment8-employees', JSON.stringify(employees));
  }, [employees]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      // Update existing employee
      setEmployees(employees.map(emp =>
        emp.id === editingId
          ? { ...formData, id: editingId, salary: parseFloat(formData.salary) }
          : emp
      ));
      setEditingId(null);
    } else {
      // Add new employee
      const newEmployee = {
        ...formData,
        id: Date.now(),
        salary: parseFloat(formData.salary)
      };
      setEmployees([...employees, newEmployee]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      position: '',
      department: '',
      salary: '',
      startDate: '',
      status: 'Active'
    });
    setShowForm(false);
  };

  const handleEdit = (employee) => {
    setFormData({
      ...employee,
      salary: employee.salary.toString()
    });
    setEditingId(employee.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  // Filter and sort employees
  const filteredAndSortedEmployees = employees
    .filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           emp.position.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDepartment = filterDepartment === 'All' || emp.department === filterDepartment;
      const matchesStatus = filterStatus === 'All' || emp.status === filterStatus;
      
      return matchesSearch && matchesDepartment && matchesStatus;
    })
    .sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];
      
      if (sortField === 'salary') {
        aValue = parseFloat(aValue);
        bValue = parseFloat(bValue);
      } else if (sortField === 'startDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

  const getStatistics = () => {
    const totalEmployees = employees.length;
    const activeEmployees = employees.filter(emp => emp.status === 'Active').length;
    const averageSalary = employees.length > 0 
      ? employees.reduce((sum, emp) => sum + emp.salary, 0) / employees.length 
      : 0;
    const departmentCounts = departments.reduce((acc, dept) => {
      acc[dept] = employees.filter(emp => emp.department === dept).length;
      return acc;
    }, {});

    return {
      totalEmployees,
      activeEmployees,
      averageSalary,
      departmentCounts
    };
  };

  const stats = getStatistics();

  return (
    <div className="experiment8">
      <div className="experiment-container">
        <h1 className="experiment-title">Experiment 8: Employee CRUD Application</h1>
        <p className="experiment-description">
          Complete CRUD operations for employee management with filtering, sorting, and statistics
        </p>
      </div>

      <div className="crud-app">
        <div className="app-header">
          <div className="stats-overview">
            <div className="stat-card">
              <h3>{stats.totalEmployees}</h3>
              <p>Total Employees</p>
            </div>
            <div className="stat-card">
              <h3>{stats.activeEmployees}</h3>
              <p>Active Employees</p>
            </div>
            <div className="stat-card">
              <h3>${stats.averageSalary.toLocaleString()}</h3>
              <p>Average Salary</p>
            </div>
          </div>
          
          <button 
            className="btn btn-primary add-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : 'Add Employee'}
          </button>
        </div>

        {showForm && (
          <div className="employee-form-container">
            <h2>{editingId ? 'Edit Employee' : 'Add New Employee'}</h2>
            <form onSubmit={handleSubmit} className="employee-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Position *</label>
                  <input
                    type="text"
                    value={formData.position}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Department *</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Salary *</label>
                  <input
                    type="number"
                    value={formData.salary}
                    onChange={(e) => setFormData({...formData, salary: e.target.value})}
                    min="0"
                    step="1000"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Start Date *</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                  >
                    {statuses.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update Employee' : 'Add Employee'}
                </button>
                <button type="button" onClick={resetForm} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="employees-section">
          <div className="section-header">
            <h2>Employees ({filteredAndSortedEmployees.length})</h2>
            
            <div className="filters">
              <div className="filter-group">
                <input
                  type="text"
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              
              <div className="filter-group">
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                >
                  <option value="All">All Departments</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              
              <div className="filter-group">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
              
              <div className="filter-group">
                <select
                  value={sortField}
                  onChange={(e) => setSortField(e.target.value)}
                >
                  <option value="name">Sort by Name</option>
                  <option value="department">Sort by Department</option>
                  <option value="position">Sort by Position</option>
                  <option value="salary">Sort by Salary</option>
                  <option value="startDate">Sort by Start Date</option>
                </select>
              </div>
              
              <div className="filter-group">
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

          {filteredAndSortedEmployees.length === 0 ? (
            <div className="empty-state">
              <p>No employees found. Add some employees to get started!</p>
            </div>
          ) : (
            <div className="employees-table-container">
              <table className="employees-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Position</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Start Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAndSortedEmployees.map(employee => (
                    <tr key={employee.id}>
                      <td className="employee-name">{employee.name}</td>
                      <td className="employee-email">{employee.email}</td>
                      <td className="employee-position">{employee.position}</td>
                      <td className="employee-department">{employee.department}</td>
                      <td className="employee-salary">${employee.salary.toLocaleString()}</td>
                      <td className="employee-date">
                        {new Date(employee.startDate).toLocaleDateString()}
                      </td>
                      <td className="employee-status">
                        <span className={`status-badge status-${employee.status.toLowerCase().replace(' ', '-')}`}>
                          {employee.status}
                        </span>
                      </td>
                      <td className="employee-actions">
                        <button
                          onClick={() => handleEdit(employee)}
                          className="btn btn-secondary btn-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(employee.id)}
                          className="btn btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="app-sidebar">
          <div className="department-stats">
            <h3>Department Statistics</h3>
            {departments.map(dept => (
              <div key={dept} className="dept-stat">
                <span className="dept-name">{dept}:</span>
                <span className="dept-count">{stats.departmentCounts[dept] || 0}</span>
              </div>
            ))}
          </div>

          <div className="app-features">
            <h3>CRUD Features</h3>
            <ul>
              <li>✓ Create new employees</li>
              <li>✓ Read/view employee data</li>
              <li>✓ Update employee information</li>
              <li>✓ Delete employees</li>
              <li>✓ Search functionality</li>
              <li>✓ Filter by department/status</li>
              <li>✓ Sort by multiple fields</li>
              <li>✓ Real-time statistics</li>
              <li>✓ Data persistence</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experiment8;
