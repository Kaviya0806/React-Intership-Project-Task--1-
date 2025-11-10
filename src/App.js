import './App.css';
import React, { useState } from "react";

function One() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div id="Main">
      <h1>React Counter App</h1>
      <h2>{count}</h2>
      <div>
        <button id="btn-1" onClick={increment}>Increment</button>
        <button id="btn-2" onClick={decrement}>Decrement</button>
        <button id="btn-3" onClick={reset}>Reset</button>
      </div>
    </div>

  );
}

export default One;