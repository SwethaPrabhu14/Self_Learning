import React, { useState, useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import "./SimpleInterest.css";

const SimpleInterestCalculator = () => {
  const [name, setName] = useState("");
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(6);
  const [time, setTime] = useState(5);
  const [entries, setEntries] = useState([]);
  const [deletedEntries, setDeletedEntries] = useState([]);
  const chartRef = useRef(null); 
  const canvasRef = useRef(null); 

  useEffect(() => {
    updateChart();
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [entries]);

  const calculateInterest = () => {
    return (principal * rate * time) / 100;
  };

  const addEntry = () => {
    if (!name || isNaN(principal) || isNaN(rate) || isNaN(time)) {
      alert("Please fill all fields correctly.");
      return;
    }
    const newEntry = { name, principal, rate, time, interest: calculateInterest() };
    setEntries([...entries, newEntry]);
  };

  const deleteEntry = (index) => {
    setEntries(entries.filter((_, i) => i !== index));
  };

  const editEntries = () => {
    const option = prompt("Choose an option: 1. Update 2. Delete All 3. Show Deleted Entries");

    if (option === "1") {
      const index = prompt("Enter the Row Number:") - 1;
      if (index >= 0 && index < entries.length) {
        const updatedField = prompt("Which Field to Update (name/principal/rate/time):").toLowerCase();
        let newValue = prompt(`Enter New ${updatedField}:`);
        if (["principal", "rate", "time"].includes(updatedField)) {
          newValue = parseFloat(newValue);
          if (isNaN(newValue)) {
            alert("Invalid input");
            return;
          }
        }
        const updatedEntries = [...entries];
        updatedEntries[index] = { ...updatedEntries[index], [updatedField]: newValue };
        updatedEntries[index].interest = (updatedEntries[index].principal * updatedEntries[index].rate * updatedEntries[index].time) / 100;
        setEntries(updatedEntries);
      } else {
        alert("Invalid index");
      }
    } else if (option === "2") {
      setDeletedEntries([...entries]);
      setEntries([]);
      alert("All Entries Deleted!");
    } else if (option === "3") {
      alert(JSON.stringify(deletedEntries, null, 2));
    } else {
      alert("Invalid option");
    }
  };

  const updateChart = () => {
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    if (!canvasRef.current) return;

    const ctx = canvasRef.current.getContext("2d");
    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: entries.map((entry) => entry.name),
        datasets: [
          {
            label: "Interest in ₹",
            data: entries.map((entry) => entry.interest),
            backgroundColor: "#4682B4",
          },
        ],
      },
      options: {
        responsive: true,
      },
    });
  };

  return (
    <div style={{ display: "flex", gap: "20px", justifyContent: "center", padding: "20px" }}>
      <div style={{ flex: "1", backgroundColor: "#f9f9f9", padding: "20px", borderRadius: "8px", border: "1px solid #ddd" }}>
        <h2 style={{ textAlign: "center" }}>Simple Interest Calculator</h2>

        <div>
          <label>Name: </label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div>
          <label>Principal (₹): </label>
          <input type="number" value={principal} onChange={(e) => setPrincipal(parseFloat(e.target.value))} />
        </div>

        <div>
          <label>Rate (%): </label>
          <input type="number" value={rate} min="1" max="20" onChange={(e) => setRate(parseFloat(e.target.value))} />
        </div>

        <div>
          <label>Time (Yr): </label>
          <input type="number" value={time} min="1" max="30" onChange={(e) => setTime(parseFloat(e.target.value))} />
        </div>

        <button onClick={addEntry}>Add</button>
        <button onClick={editEntries}>Edit</button>

        <table border="1" style={{ width: "100%", marginTop: "20px" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Principal (₹)</th>
              <th>Rate (%)</th>
              <th>Time (Yr)</th>
              <th>Interest (₹)</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={index}>
                <td>{entry.name}</td>
                <td>₹{entry.principal}</td>
                <td>{entry.rate}%</td>
                <td>{entry.time} Yr</td>
                <td>₹{entry.interest.toFixed(2)}</td>
                <td>
                  <button onClick={() => deleteEntry(index)}>❌</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ flex: "1", backgroundColor: "#f9f9f9", padding: "20px", borderRadius: "8px", border: "1px solid #ddd", textAlign: "center" }}>
        <h2>Total Interest: ₹{calculateInterest().toFixed(2)}</h2>
        <canvas ref={canvasRef} id="bar-chart" width="400" height="300"></canvas>
      </div>
    </div>
  );
};

export default SimpleInterestCalculator;