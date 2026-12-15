
import React, { useState } from "react";
import "./style.css";

function App() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Pallabi Prasad", department: "IT" },
    { id: 2, name: "Rahul Sharma", department: "HR" },
    { id: 3, name: "Priya Das", department: "Finance" }
  ]);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase()) &&
    (department === "All" || emp.department === department)
  );

  function addEmployee() {
    const name = prompt("Enter employee name:");
    if (name && name.trim()) {
      setEmployees([
        ...employees,
        {
          id: Date.now(),
          name: name.trim(),
          department: "IT"
        }
      ]);
    }
  }

  function deleteEmployee(id) {
    setEmployees(employees.filter((emp) => emp.id !== id));
  }

  return (
    <div className="container">
      <h1>Employee Directory</h1>

    <h3 className="stats">Total Employees: {employees.length}</h3>

      <button onClick={addEmployee}>Add Employee</button>

      <br /><br />

      <input
        placeholder="Search employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option>All</option>
        <option>IT</option>
        <option>HR</option>
        <option>Finance</option>
      </select>

      {filteredEmployees.map((emp) => (
        <div className="employee" key={emp.id}>
          <h3>{emp.name}</h3>
          <p>Department: {emp.department}</p>
          <button className="delete" onClick={() => deleteEmployee(emp.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
