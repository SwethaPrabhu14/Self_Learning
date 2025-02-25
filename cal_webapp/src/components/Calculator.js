import React, { useState } from "react";
import "./Calculator.css"; 
import { useNavigate } from "react-router-dom";

const Calculator = () => {
  const [display, setDisplay] = useState("");
  const navigate = useNavigate();

  const appendNumber = (number) => {
    setDisplay((prev) => prev + number);
  };

  const appendOperator = (operator) => {
    if (display === "") return;
    const lastChar = display.slice(-1);
    if (["+", "-", "*", "/", "^", "%"].includes(lastChar)) {
      setDisplay(display.slice(0, -1) + operator);
    } else {
      setDisplay(display + operator);
    }
  };

  const appendDot = () => {
    const lastChar = display.slice(-1);
    if (!display.includes(".") || ["+", "-", "*", "/", "^", "%"].includes(lastChar)) {
      setDisplay(display + ".");
    }
  };

  const clearDisplay = () => {
    setDisplay("");
  };

  const deleteLast = () => {
    setDisplay(display.slice(0, -1));
  };

  const squareRoot = () => {
    if (display !== "") {
      setDisplay(Math.sqrt(parseFloat(display)).toFixed(2));
    }
  };

  const square = () => {
    if (display !== "") {
      setDisplay(Math.pow(parseFloat(display), 2));
    }
  };

  const calculate = () => {
    try {
      let result = display.replace("^", "**"); 
      setDisplay(eval(result).toString()); 
    } catch (error) {
      setDisplay("Error");
    }
  };

  // Simple Interest Nav
  const calculateSimpleInterest = () => {
    alert("Calculating Simple Interest!");
    window.location.href = "SI.html";
  };

  // Compound Interest Nav
  const calculateCompoundInterest = () => {
    alert("Calculating Compound Interest!");
    window.location.href = "CI.html";
  };

  return (
    <div className="calculator">
      <input type="text" value={display} readOnly />

      <div className="buttons">
        <button onClick={clearDisplay}>C</button>
        <button onClick={deleteLast}>DEL</button>
        <button onClick={() => appendOperator("%")}>%</button>
        <button onClick={() => appendOperator("/")}>/</button>

        <button onClick={() => appendNumber(7)}>7</button>
        <button onClick={() => appendNumber(8)}>8</button>
        <button onClick={() => appendNumber(9)}>9</button>
        <button onClick={() => appendOperator("*")}>*</button>

        <button onClick={() => appendNumber(4)}>4</button>
        <button onClick={() => appendNumber(5)}>5</button>
        <button onClick={() => appendNumber(6)}>6</button>
        <button onClick={() => appendOperator("-")}>-</button>

        <button onClick={() => appendNumber(1)}>1</button>
        <button onClick={() => appendNumber(2)}>2</button>
        <button onClick={() => appendNumber(3)}>3</button>
        <button onClick={() => appendOperator("+")}>+</button>

        <button onClick={() => appendNumber(0)}>0</button>
        <button onClick={appendDot}>.</button>
        <button onClick={calculate}>=</button>
        <button onClick={() => appendOperator("^")}>^</button>

        <button onClick={squareRoot}>√</button>
        <button onClick={square}>x²</button>

        <button variant="primary" onClick={() => navigate("/simple-interest")}>Simple Interest</button>
        <button onClick={calculateCompoundInterest}>Compound Interest</button>
      </div>
    </div>
  );
};

export default Calculator;