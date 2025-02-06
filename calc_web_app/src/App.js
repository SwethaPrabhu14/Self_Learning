import logo from './logo.svg';
import './App.css';
 // Simple Interest Calculation
    
 function calculateSimpleInterest() {
  alert("Calculating Simple Interest!")
  window.location.href = "SI.html";
}

// Compound Interest Calculation

function calculateCompoundInterest() {
  alert("Calculating Compound Interest!")
  window.location.href = "CI.html";
}
function App() {
  return (
    <div class="calculator">
    <input type="text" id="display" disabled />
    <div class="buttons">
      <button onclick="clearDisplay()">C</button>
      <button onclick="deleteLast()">DEL</button>
      <button onclick="appendOperator('%')">%</button>
      <button onclick="appendOperator('/')">/</button>

      <button onclick="appendNumber(7)">7</button>
      <button onclick="appendNumber(8)">8</button>
      <button onclick="appendNumber(9)">9</button>
      <button onclick="appendOperator('*')">*</button>

      <button onclick="appendNumber(4)">4</button>
      <button onclick="appendNumber(5)">5</button>
      <button onclick="appendNumber(6)">6</button>
      <button onclick="appendOperator('-')">-</button>

      <button onclick="appendNumber(1)">1</button>
      <button onclick="appendNumber(2)">2</button>
      <button onclick="appendNumber(3)">3</button>
      <button onclick="appendOperator('+')">+</button>

      <button onclick="appendNumber(0)">0</button>
      <button onclick="appendDot()">.</button>
      <button onclick="calculate()">=</button>
      <button onclick="appendOperator('^')">^</button>

      <button onclick="squareRoot()">√</button>
      <button onclick="square()">x²</button>

      <button onclick="calculateSimpleInterest()">Simple Interest</button>
      <button onclick="calculateCompoundInterest()">Compound Interest</button>
    </div>
  </div>
  );
}

export default App;
let display = document.getElementById('display');

    function appendNumber(number) {
      display.value += number;
    }

    function appendOperator(operator) {
      if (display.value === '') return;
      const lastChar = display.value.slice(-1);
      if (['+', '-', '*', '/', '^', '%'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator;
      } else {
        display.value += operator;
      }
    }

    function appendDot() {
      const lastChar = display.value.slice(-1);
      if (!display.value.includes('.') || ['+', '-', '*', '/', '^', '%'].includes(lastChar)) {
        display.value += '.';
      }
    }

    function clearDisplay() {
      display.value = '';
    }

    function deleteLast() {
      display.value = display.value.slice(0, -1);
    }

    function squareRoot() {
      if (display.value !== '') {
        display.value = Math.sqrt(parseFloat(display.value)).toFixed(2);
      }
    }

    function square() {
      if (display.value !== '') {
        display.value = Math.pow(parseFloat(display.value), 2);
      }
    }

    function calculate() {
      try {
        let result = display.value.replace('^', '**');
        display.value = eval(result);
      } catch (error) {
        display.value = 'Error';
      }
    }