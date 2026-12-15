
import React, { useState } from "react";

function StudentManagement() {
  const [students, setStudents] = useState([
    { id: 1, name: "Pallabi Prasad", course: "BCA" },
    { id: 2, name: "Rahul Sharma", course: "BCA" }
  ]);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  function addStudent() {
    if (name.trim() === "" || course.trim() === "") {
      alert("Please enter student name and course");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      course: course.trim()
    };

    setStudents([...students, newStudent]);
    setName("");
    setCourse("");
  }

  function deleteStudent(id) {
    setStudents(students.filter((student) => student.id !== id));
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Student Management</h1>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>

      <h2>Student List</h2>

      {students.map((student) => (
        <div key={student.id}>
          <p>
            {student.name} - {student.course}
          </p>
          <button onClick={() => deleteStudent(student.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentManagement;
