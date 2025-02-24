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
import Calculator from "./components/Calculator";
function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Calculator</h1>
      <Calculator />
    </div>
  );
}

export default App;

// import React from "react";
// import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
// import Calculator from "./components/Calculator";
// import SimpleInterest from "./pages/SimpleInterest";

// function App() {
//   return (
//     <Router>
//       <div>
//         <nav>
//           <Link to="/">Calculator</Link> | <Link to="/simple-interest">Simple Interest</Link>
//         </nav>

//         <Routes>
//           <Route path="/" element={<Calculator />} />
//           <Route path="/simple-interest" element={<SimpleInterest />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;