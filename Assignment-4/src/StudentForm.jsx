
import React, { useState, useEffect } from "react";

function StudentForm() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [savedStudent, setSavedStudent] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("student");
    if (data) {
      setSavedStudent(JSON.parse(data));
    }
  }, []);

  function handleChange(e) {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    localStorage.setItem("student", JSON.stringify(student));
    setSavedStudent(student);

    alert("Student data saved successfully!");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Student Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={student.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={student.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={student.age}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Save Details</button>
      </form>

      {savedStudent && (
        <div>
          <h2>Saved Student Details</h2>
          <p>Name: {savedStudent.name}</p>
          <p>Email: {savedStudent.email}</p>
          <p>Age: {savedStudent.age}</p>
        </div>
      )}
    </div>
  );
}

export default StudentForm;
