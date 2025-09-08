import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => setCount(count + 1);
  const handleDecrease = () => setCount(count - 1);

  return (
    <div className="app-container">
      <h1 className="title">Ứng dụng Đếm số</h1>
      <h2 className="counter">Giá trị hiện tại: {count}</h2>

      <div className="button-group">
        <button className="btn decrease" onClick={handleDecrease}>
          -
        </button>
        <button className="btn increase" onClick={handleIncrease}>
          +
        </button>
      </div>
    </div>
  );
}

export default App;
