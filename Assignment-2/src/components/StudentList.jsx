
import React from "react";
import StudentCard from "./StudentCard";

function StudentList({ students }) {
  return (
    <div style={{
      padding: "30px",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px"
    }}>
      {students.map((student, index) => (
        <StudentCard
          key={index}
          student={student}
        />
      ))}
    </div>
  );
}

export default StudentList;
