
import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const changeCount = (value) => {
    setCount((prevCount) => {
      const nextCount = prevCount + value;
      return Math.max(0, Math.min(15, nextCount));
    });
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h1 className="counter-title">Счетчик: {count}</h1>
      
      {count === 15 && <p className="counter-alert">Достигнут максимум (15)!</p>}
      {count === 0 && <p className="counter-alert">Достигнут минимум (0)!</p>}

      <div className="button-group">
        <button className="counter-button" onClick={() => changeCount(1)}>+1</button>
        <button className="counter-button" onClick={() => changeCount(-1)}>-1</button>
        <button className="counter-button" onClick={() => changeCount(5)}>+5</button>
        <button className="counter-button" onClick={() => changeCount(-5)}>-5</button>
        <button className="counter-button reset-button" onClick={resetCount}>Сброс</button>
      </div>
    </div>
  );
}

export default App;
