
import React, { useState } from "react";

function MarksCalculator() {
  const [marks, setMarks] = useState(["", "", "", "", ""]);
  const [result, setResult] = useState(null);

  function handleChange(index, value) {
    const updatedMarks = [...marks];
    updatedMarks[index] = value;
    setMarks(updatedMarks);
  }

  function calculateMarks(...values) {
    const total = values.reduce((sum, mark) => sum + Number(mark), 0);
    const average = total / values.length;

    setResult({ total, average });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (marks.some((mark) => mark === "")) {
      alert("Please enter all five marks");
      return;
    }

    calculateMarks(...marks);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Marks Calculator</h1>

      <form onSubmit={handleSubmit}>
        {marks.map((mark, index) => (
          <div key={index}>
            <input
              type="number"
              placeholder={`Subject ${index + 1} Marks`}
              value={mark}
              min="0"
              max="100"
              onChange={(e) => handleChange(index, e.target.value)}
              required
            />
          </div>
        ))}

        <button type="submit">Calculate</button>
      </form>

      {result && (
        <div>
          <h2>Total Marks: {result.total}</h2>
          <h2>Average Marks: {result.average.toFixed(2)}</h2>
        </div>
      )}
    </div>
  );
}

export default MarksCalculator;
