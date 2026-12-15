
import React from "react";
import StudentCard from "./StudentCard";

const students = [
  {
    name: "Pallabi Prasad",
    roll: "231001102459",
    department: "BCA",
    semester: 7,
    cgpa: 8.12,
    photo: "/student1.jpg"
  },
  {
    name: "Aditi Sharma",
    roll: "231001102460",
    department: "BCA",
    semester: 7,
    cgpa: 8.65,
    photo: "/student2.jpg"
  },
  {
    name: "Rahul Das",
    roll: "231001102461",
    department: "BCA",
    semester: 7,
    cgpa: 7.92,
    photo: "/student3.jpg"
  },
  {
    name: "Sneha Roy",
    roll: "231001102462",
    department: "BCA",
    semester: 7,
    cgpa: 9.10,
    photo: "/student4.jpg"
  },
  {
    name: "Arjun Singh",
    roll: "231001102463",
    department: "BCA",
    semester: 7,
    cgpa: 8.35,
    photo: "/student5.jpg"
  },
  {
    name: "Priya Gupta",
    roll: "231001102464",
    department: "BCA",
    semester: 7,
    cgpa: 8.78,
    photo: "/student6.jpg"
  }
];

function StudentList() {
  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.roll}
          student={student}
        />
      ))}
    </div>
  );
}

export default StudentList;
