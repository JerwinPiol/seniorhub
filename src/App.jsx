import React, { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <h1>SeniorHub is running ✅</h1>
      <p>This is a minimal test screen (no external UI libraries).</p>
      <button
        onClick={() => setCount(c => c + 1)}
        style={{
          padding: "10px 16px",
          borderRadius: 10,
          border: "1px solid #0ea5e9",
          background: "#38bdf8",
          color: "white",
          cursor: "pointer"
        }}
      >
        Clicks: {count}
      </button>
    </div>
  );
}
