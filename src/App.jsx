
import React, { useState } from "react";
import "./App.css";

function Header() {
  return (
    <header>
      <h1>Employee Directory</h1>
      <p>Farm Employee Management System</p>
    </header>
  );
}

function EmployeeForm({ onSave, editing, form, setForm, onCancel }) {
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section className="form-section">
      <h2>{editing ? "Edit Employee" : "Add Employee"}</h2>

      <form onSubmit={onSave}>
        <input name="name" placeholder="Employee Name"
          value={form.name} onChange={handleChange} required />

        <input name="employeeId" placeholder="Employee ID"
          value={form.employeeId} onChange={handleChange} required />

        <input name="department" placeholder="Department Name"
          value={form.department} onChange={handleChange} required />

        <select name="gender" value={form.gender}
          onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <input name="phone" placeholder="Phone Number"
          value={form.phone} onChange={handleChange} required />

        <textarea name="localAddress" placeholder="Local Address"
          value={form.localAddress} onChange={handleChange} required />

        <textarea name="permanentAddress" placeholder="Permanent Address"
          value={form.permanentAddress} onChange={handleChange} required />

        <button type="submit">
          {editing ? "Update Employee" : "Add Employee"}
        </button>

        {editing && (
          <button type="button" onClick={onCancel} className="cancel">
            Cancel
          </button>
        )}
      </form>
    </section>
  );
}

function EmployeeCard({ employee, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>{employee.name}</h3>
      <p><b>ID:</b> {employee.employeeId}</p>
      <p><b>Department:</b> {employee.department}</p>
      <p><b>Gender:</b> {employee.gender}</p>
      <p><b>Phone:</b> {employee.phone}</p>
      <p><b>Local Address:</b> {employee.localAddress}</p>
      <p><b>Permanent Address:</b> {employee.permanentAddress}</p>

      <button onClick={() => onEdit(employee)}>Edit</button>
      <button className="delete" onClick={() => onDelete(employee.employeeId)}>
        Delete
      </button>
    </div>
  );
}

function EmployeeList({ employees, onEdit, onDelete }) {
  return (
    <div className="employee-list">
      {employees.length > 0 ? (
        employees.map((employee) => (
          <EmployeeCard
            key={employee.employeeId}
            employee={employee}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      ) : (
        <p className="empty">No employees found.</p>
      )}
    </div>
  );
}

function Footer() {
  return <footer>© 2026 Farm Employee Directory</footer>;
}

function App() {
  const [employees, setEmployees] = useState([
    {
      name: "Rahul Sharma",
      employeeId: "EMP101",
      department: "Farming",
      gender: "Male",
      phone: "9876543210",
      localAddress: "Kolkata",
      permanentAddress: "Howrah"
    },
    {
      name: "Priya Das",
      employeeId: "EMP102",
      department: "Management",
      gender: "Female",
      phone: "9876543211",
      localAddress: "Salt Lake",
      permanentAddress: "Hooghly"
    }
  ]);

  const emptyForm = {
    name: "",
    employeeId: "",
    department: "",
    gender: "",
    phone: "",
    localAddress: "",
    permanentAddress: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const handleSave = (e) => {
    e.preventDefault();

    if (editing) {
      setEmployees(employees.map((emp) =>
        emp.employeeId === form.employeeId ? form : emp
      ));
      setEditing(false);
    } else {
      if (employees.some(emp => emp.employeeId === form.employeeId)) {
        alert("Employee ID already exists!");
        return;
      }
      setEmployees([...employees, form]);
    }

    setForm(emptyForm);
  };

  const handleEdit = (employee) => {
    setForm({ ...employee });
    setEditing(true);
    window.scrollTo(0, 0);
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter(emp => emp.employeeId !== id));
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      filter === "All" || emp.department === filter;

    return matchesSearch && matchesDepartment;
  });

  const departments = [...new Set(employees.map(emp => emp.department))];

  return (
    <>
      <Header />

      <main>
        <h2>Total Employees: {employees.length}</h2>

        <EmployeeForm
          onSave={handleSave}
          editing={editing}
          form={form}
          setForm={setForm}
          onCancel={() => {
            setForm(emptyForm);
            setEditing(false);
          }}
        />

        <section className="controls">
          <input
            placeholder="Search by name or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </section>

        <EmployeeList
          employees={filteredEmployees}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;
