// Title: EcoLight: A Simulation Framework for Sustainable Smart Streetlighting

import React, { useState, useEffect, useRef } from "react";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function EcoLightSimulator() {
  const TOTAL_LIGHTS = 24;
  const TICK_MS = 1000; 
  const POWER_KW_PER_LIGHT = 0.06; 
  const CO2_PER_KWH = 0.82; 

  const [lights, setLights] = useState(() =>
    Array.from({ length: TOTAL_LIGHTS }, (_, i) => ({ id: i, on: false }))
  );
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState("no-traffic"); 
  const [tick, setTick] = useState(0);
  const [history, setHistory] = useState([]);
  const [simSpeed, setSimSpeed] = useState(1); 
  const timerRef = useRef(null);

  function resetLights() {
    setLights((prev) => prev.map((l) => ({ ...l, on: false })));
  }

  function simulateStep() {
    setLights((prev) => {
      let newLights = prev.map((l) => ({ ...l, on: false }));
      if (mode === "no-traffic") {
      } else if (mode === "low") {
        const segments = 3;
        for (let s = 0; s < segments; s++) {
          const center = Math.floor(Math.random() * TOTAL_LIGHTS);
          for (let d = -1; d <= 1; d++) {
            const idx = center + d;
            if (idx >= 0 && idx < TOTAL_LIGHTS) newLights[idx].on = true;
          }
        }
      } else if (mode === "high") {
        const center = Math.floor(Math.random() * TOTAL_LIGHTS);
        const range = 4;
        for (let i = center - range; i <= center + range; i++) {
          if (i >= 0 && i < TOTAL_LIGHTS) newLights[i].on = true;
        }
      } else if (mode === "manual") {
        return prev;
      }
      return newLights;
    });

    setTick((t) => t + 1);
  }

  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(simulateStep, TICK_MS / simSpeed);
      return () => clearInterval(timerRef.current);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [running, mode, simSpeed]);

  useEffect(() => {
    const active = lights.filter((l) => l.on).length;
    const timestamp = new Date().toLocaleTimeString();
    setHistory((h) => [...h.slice(-59), { time: timestamp, active }]);
  }, [tick]);

  function computeEnergySavingsPerHour() {
    const normal_kwh = TOTAL_LIGHTS * POWER_KW_PER_LIGHT;
    const avgActive = history.length
      ? Math.max(
          1,
          Math.round(
            history.reduce((s, x) => s + x.active, 0) / history.length
          )
        )
      : lights.filter((l) => l.on).length;
    const smart_kwh = avgActive * POWER_KW_PER_LIGHT;
    const saved_kwh = Math.max(0, normal_kwh - smart_kwh);
    const saved_pct = (saved_kwh / normal_kwh) * 100;
    const co2_saved_kg = saved_kwh * CO2_PER_KWH;
    return {
      normal_kwh: normal_kwh.toFixed(3),
      smart_kwh: smart_kwh.toFixed(3),
      saved_kwh: saved_kwh.toFixed(3),
      saved_pct: saved_pct.toFixed(1),
      co2_saved_kg: co2_saved_kg.toFixed(3),
      avgActive,
    };
  }

  const energy = computeEnergySavingsPerHour();

  function toggleLight(idx) {
    setLights((prev) =>
      prev.map((l) => (l.id === idx ? { ...l, on: !l.on } : l))
    );
  }

  return (
    <div className="p-6 font-sans max-w-6xl mx-auto">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">EcoLight Simulator</h1>
        <p className="text-sm text-gray-600">A software simulation for sustainable smart streetlighting.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="simulation-controls p-4 border rounded-lg shadow-sm">
          {/* Control Panel Content */}
          <h2 className="font-medium mb-3">Simulation Controls</h2>
          <div className="mb-3">
            <label className="block text-sm">Mode</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="mt-1 block w-full border rounded p-2"
            >
              <option value="no-traffic">No Traffic</option>
              <option value="low">Low Traffic</option>
              <option value="high">High Traffic</option>
              <option value="manual">Manual (click lights)</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="block text-sm">Simulation Speed</label>
            <input
              type="range"
              min="0.25"
              max="4"
              step="0.25"
              value={simSpeed}
              onChange={(e) => setSimSpeed(Number(e.target.value))}
            />
            <div className="text-xs text-gray-600">Speed: {simSpeed}x</div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setRunning((r) => !r)}
              className="px-3 py-2 bg-blue-600 text-white rounded"
            >
              {running ? "Pause" : "Start"}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setTick(0);
                setHistory([]);
                resetLights();
              }}
              className="px-3 py-2 bg-gray-200 rounded"
            >
              Reset
            </button>
          </div>

          <div className="mt-4 text-sm">
            <div>Active lights: {lights.filter((l) => l.on).length} / {TOTAL_LIGHTS}</div>
            <div>Estimated energy (per hour):</div>
            <ul className="list-disc ml-5 text-xs text-gray-700 mt-1">
              <li>All-ON: {energy.normal_kwh} kWh</li>
              <li>Smart: {energy.smart_kwh} kWh</li>
              <li>Saved: {energy.saved_kwh} kWh ({energy.saved_pct}% )</li>
              <li>CO₂ saved: {energy.co2_saved_kg} kg / hr</li>
            </ul>
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 chart-card p-4 border rounded-lg shadow-sm">
          {/* Chart Content */}
          <h2 className="font-medium mb-3">Street View</h2>
          <div className="w-full bg-gradient-to-b from-gray-800 to-gray-900 p-4 rounded">
            <div className="flex items-center justify-between text-white mb-3">
              <div>Sim tick: {tick}</div>
              <div className="text-sm">Mode: {mode}</div>
            </div>

            <div className="flex gap-2 flex-wrap">
              {lights.map((l) => (
                <div
                  key={l.id}
                  onClick={() => mode === "manual" && toggleLight(l.id)}
                  className={`street-light w-14 h-24 flex items-end justify-center cursor-pointer
                    ${l.on ? "on" : "off"}`}
                  title={`Light ${l.id} - ${l.on ? "ON" : "OFF"}`}
                >
                  <div className="mb-2 text-xs text-gray-900 font-semibold">{l.on ? "ON" : "OFF"}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <h3 className="font-medium mb-2">Activity Heatmap (Last minutes)</h3>
            <div style={{ height: 140 }}>
              <ResponsiveContainer>
                <LineChart data={history.map((h, i) => ({ name: i, active: h.active }))}>
                  <XAxis dataKey="name" hide />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="active" stroke="#8884d8" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-span-1 md:col-span-3 p-4 border rounded-lg shadow-sm">
          <h2 className="font-medium mb-3">Summary Charts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-2">
              <h4 className="text-sm mb-2">Active vs Inactive</h4>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={[{ name: "Active", value: lights.filter((l) => l.on).length }, { name: "Inactive", value: lights.filter((l) => !l.on).length }]}
                    dataKey="value"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={4}
                  >
                    <Cell />
                    <Cell />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="p-2 col-span-2">
              <h4 className="text-sm mb-2">Energy Saved (real-time estimate)</h4>
              <div className="text-sm mb-2">Saved: {energy.saved_kwh} kWh / hr ({energy.saved_pct}%)</div>
              <div style={{ height: 180 }}>
                <ResponsiveContainer>
                  <LineChart data={history.map((h, i) => ({ name: i, saved: (TOTAL_LIGHTS - h.active) * POWER_KW_PER_LIGHT }))}>
                    <XAxis dataKey="name" hide />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="saved" stroke="#82ca9d" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-6 text-xs text-gray-500">
        NOTE: This is a software simulation. Energy and CO₂ values are estimates for demonstration purposes.
      </footer>
    </div>
  );
}