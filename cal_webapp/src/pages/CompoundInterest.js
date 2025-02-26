import React, { useState, useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const CompoundInterestCalculator = () => {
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
    const n = 1; 
    const amount = principal * Math.pow(1 + rate / (100 * n), n * time);
    return amount - principal;
  };

  const addEntry = () => {
    if (!name || isNaN(principal) || isNaN(rate) || isNaN(time)) {
      alert("Please fill all fields correctly.");
      return;
    }
    const newEntry = { name, principal, rate, time, interest: calculateInterest() };
    setEntries([...entries, newEntry]);
  };

  const deleteEntry = (index) => setEntries(entries.filter((_, i) => i !== index));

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
    if (chartRef.current) chartRef.current.destroy();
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
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", padding: "10px", backgroundColor: "#eef2f3", minHeight: "70vh", gap: "20px" }}>
      <div style={{ flex: "1", maxWidth: "400px", backgroundColor: "#f9f9f9", padding: "20px", borderRadius: "10px", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
        <h2 style={{ textAlign: "center", color: "#333" , fontSize: "20px" }}>Compound Interest Calculator</h2>

        <div style={{ marginBottom: "10px" }}>
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: "2px", border: "2px solid black", borderRadius: "5px", fontSize: "16px" }} />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Principal (₹):</label>
          <input type="number" value={principal} onChange={(e) => setPrincipal(parseFloat(e.target.value))}
            style={{ width: "100%", padding: "2px", border: "2px solid black", borderRadius: "5px", fontSize: "16px" }} />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Rate (%):</label>
          <input type="number" value={rate} min="1" max="20" onChange={(e) => setRate(parseFloat(e.target.value))}
            style={{ width: "100%", padding: "2px", border: "2px solid black", borderRadius: "5px", fontSize: "16px" }} />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Time (Yr):</label>
          <input type="number" value={time} min="1" max="30" onChange={(e) => setTime(parseFloat(e.target.value))}
            style={{ width: "100%", padding: "2px", border: "2px solid black", borderRadius: "5px", fontSize: "16px" }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
          <button onClick={addEntry} style={{ background: "purple", color: "white", padding: "10px", borderRadius: "5px", border: "none", cursor: "pointer" }}>Add</button>
          <button onClick={editEntries} style={{ background: "red", color: "white", padding: "10px", borderRadius: "5px", border: "none", cursor: "pointer" }}>Edit</button>
        </div>
      </div>

      <div style={{ flex: "2", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ backgroundColor: "#f9f9f9", padding: "20px", borderRadius: "10px", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", textAlign: "center" }}>
          <h2>Total Interest: ₹{calculateInterest().toFixed(2)}</h2>
          <canvas ref={canvasRef} width="400" height="200"></canvas>
        </div>

        <div style={{ backgroundColor: "#f9f9f9", padding: "20px", borderRadius: "10px", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
            <thead>
              <tr style={{ background: "grey", color: "white" }}>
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
                <tr key={index} style={{ background: index % 2 === 0 ? "#f2f2f2" : "white" }}>
                  <td>{entry.name}</td>
                  <td>₹{entry.principal}</td>
                  <td>{entry.rate}%</td>
                  <td>{entry.time} Yr</td>
                  <td>₹{entry.interest.toFixed(2)}</td>
                  <td><button onClick={() => deleteEntry(index)}>❌</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompoundInterestCalculator;