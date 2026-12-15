
import React, { useState } from "react";
import "./style.css";

function App() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "Ananya Sharma",
      department: "IT",
      position: "Software Developer"
    },
    {
      id: 2,
      name: "Priya Singh",
      department: "HR",
      position: "HR Manager"
    },
    {
      id: 3,
      name: "Sneha Patel",
      department: "Finance",
      position: "Accountant"
    }
  ]);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("IT");
  const [position, setPosition] = useState("");
  const [search, setSearch] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("All");

  function addEmployee() {
    if (name.trim() === "" || position.trim() === "") {
      alert("Please enter employee name and position");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name: name.trim(),
      department: department,
      position: position.trim()
    };

    setEmployees([...employees, newEmployee]);
    setName("");
    setDepartment("IT");
    setPosition("");
  }

  function deleteEmployee(id) {
    setEmployees(employees.filter((emp) => emp.id !== id));
  }

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDepartment =
      filterDepartment === "All" ||
      emp.department === filterDepartment;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="container">
      <h1>Employee Directory</h1>
      <p>Manage and search your employees easily</p>

      <div className="stats">
        Total Employees: {employees.length}
      </div>

      <h2>Add Employee</h2>

      <div className="controls">
        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>

        <input
          type="text"
          placeholder="Employee Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <button onClick={addEmployee}>
          Add Employee
        </button>
      </div>

      <h2>Search Employees</h2>

      <div className="controls">
        <input
          type="text"
          placeholder="Search employee by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterDepartment}
          onChange={(e) => setFilterDepartment(e.target.value)}
        >
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      <h2>Employee List</h2>

      {filteredEmployees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        filteredEmployees.map((emp) => (
          <div className="employee" key={emp.id}>
            <h3>{emp.name}</h3>
            <p>Position: {emp.position}</p>
            <p>Department: {emp.department}</p>

            <button
              className="delete"
              onClick={() => deleteEmployee(emp.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;

