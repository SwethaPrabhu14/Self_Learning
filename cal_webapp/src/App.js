// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Calculator from "./components/Calculator";
import SimpleInterest from "./pages/SimpleInterest";
import CompoundInterest from "./pages/CompoundInterest";

function App() {
  return (
    <Router>
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1>Calculator</h1>
      </div>
      <Routes>
        <Route path="/" element={<Calculator />} />
        <Route path="/simple-interest" element={<SimpleInterest />} />
        <Route path="/compound-interest" element={<CompoundInterest />} />
      </Routes>
    </Router>
  );
}

export default App;