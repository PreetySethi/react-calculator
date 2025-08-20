import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => setInput((prev) => prev + value);
  const handleClear = () => setInput("");
  const handleCalculate = () => {
    try {
      // eslint-disable-next-line no-eval
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <div className="display">{input || "0"}</div>
      <div className="keypad">
        {/* Row 1 */}
        <button className="btn clear" onClick={handleClear}>C</button>
        <button className="btn operator" onClick={() => handleClick("/")}>/</button>
        <button className="btn operator" onClick={() => handleClick("*")}>*</button>
        <button className="btn operator" onClick={() => handleClick("-")}>-</button>

        {/* Row 2 */}
        <button className="btn" onClick={() => handleClick("7")}>7</button>
        <button className="btn" onClick={() => handleClick("8")}>8</button>
        <button className="btn" onClick={() => handleClick("9")}>9</button>
        <button className="btn operator" onClick={() => handleClick("+")}>+</button>

        {/* Row 3 */}
        <button className="btn" onClick={() => handleClick("4")}>4</button>
        <button className="btn" onClick={() => handleClick("5")}>5</button>
        <button className="btn" onClick={() => handleClick("6")}>6</button>
        <button className="btn flower" onClick={() => handleClick("🌸")}>🌸</button>

        {/* Row 4 */}
        <button className="btn" onClick={() => handleClick("1")}>1</button>
        <button className="btn" onClick={() => handleClick("2")}>2</button>
        <button className="btn" onClick={() => handleClick("3")}>3</button>
        <button className="btn equal" onClick={handleCalculate}>=</button>

        {/* Row 5 */}
        <button className="btn" onClick={() => handleClick("0")}>0</button>
        <button className="btn" onClick={() => handleClick(".")}>.</button>
        <button className="btn flower" onClick={() => handleClick("🌸")}>🌸</button>
      </div>
    </div>
  );
}

export default App;
