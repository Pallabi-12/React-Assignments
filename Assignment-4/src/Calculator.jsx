
import React, { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  function calculate(operator) {
    const a = Number(num1);
    const b = Number(num2);

    if (num1 === "" || num2 === "") {
      alert("Please enter both numbers");
      return;
    }

    switch (operator) {
      case "+":
        setResult(a + b);
        break;
      case "-":
        setResult(a - b);
        break;
      case "*":
        setResult(a * b);
        break;
      case "/":
        if (b === 0) {
          alert("Cannot divide by zero");
          return;
        }
        setResult(a / b);
        break;
      default:
        break;
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Calculator App</h1>

      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <br /><br />

      <button onClick={() => calculate("+")}>+</button>
      <button onClick={() => calculate("-")}>-</button>
      <button onClick={() => calculate("*")}>×</button>
      <button onClick={() => calculate("/")}>÷</button>

      {result !== null && (
        <h2>Result: {result}</h2>
      )}
    </div>
  );
}

export default Calculator;
