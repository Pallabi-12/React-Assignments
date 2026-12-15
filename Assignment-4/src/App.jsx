
import React, { useState } from "react";
import ShowHide from "./ShowHide";
import StudentForm from "./StudentForm";
import TodoList from "./TodoList";
import Calculator from "./Calculator";
import StudentManagement from "./StudentManagement";
import TodoSpread from "./TodoSpread";
import MarksCalculator from "./MarksCalculator";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Counter App</h1>
<hr />
<ShowHide />
      <hr />
<StudentForm />
      <hr />
<TodoList />
      <hr />
<Calculator />
      <hr />
<StudentManagement />
      <hr />
<TodoSpread />
      <hr />
<MarksCalculator />
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default App;
