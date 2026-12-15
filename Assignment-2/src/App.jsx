
import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentList from "./components/StudentList";

function App() {
  const students = [
    {
      name: "Pallabi Prasad",
      roll: "231001102459",
      department: "BCA",
      semester: 7,
      cgpa: 8.12,
      photo: "https://i.pravatar.cc/150?img=12"
    },
    {
      name: "Rahul Sharma",
      roll: "231001102460",
      department: "BCA",
      semester: 7,
      cgpa: 8.45,
      
photo: "https://i.pravatar.cc/150?img=13"

    },
    {
      name: "Priya Das",
      roll: "231001102461",
      department: "BCA",
      semester: 7,
      cgpa: 8.76,
      photo: "https://i.pravatar.cc/150?img=47"
      
    },
    {
      name: "Amit Roy",
      roll: "231001102462",
      department: "BCA",
      semester: 7,
      cgpa: 7.95,
      photo: "https://i.pravatar.cc/150?img=14"
    },
    {
      name: "Sneha Gupta",
      roll: "231001102463",
      department: "BCA",
      semester: 7,
      cgpa: 9.01,
      photo: "https://i.pravatar.cc/150?img=44"
    }
  ];

  return (
    <div>
      <Header />
      <StudentList students={students} />
      <Footer />
    </div>
  );
}

export default App;

