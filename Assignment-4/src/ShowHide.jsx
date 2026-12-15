
import React, { useState } from "react";

function ShowHide() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Show / Hide Text</h1>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Text" : "Show Text"}
      </button>

      {show && <p>Hello! Welcome to React.</p>}
    </div>
  );
}

export default ShowHide;
