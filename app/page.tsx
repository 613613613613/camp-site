"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [daysLeft, setDaysLeft] = useState(0);

  useEffect(() => {
    const campStart = new Date("2026-07-01");
    const today = new Date();
    setDaysLeft(
      Math.ceil((campStart.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    );
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", background: "#0b0f0c", color: "white" }}>

      <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <h1 style={{ fontSize: 60, letterSpacing: 6 }}>CAMP ORLANDO</h1>
        <p style={{ opacity: 0.7 }}>Summer in nature</p>
      </div>

      <div style={{ padding: 80, textAlign: "center" }}>
        <h2>About</h2>
        <p style={{ opacity: 0.7, maxWidth: 600, margin: "0 auto" }}>
          A calm, modern summer camp experience in nature focused on growth, friendship, and fun.
        </p>
      </div>

      <div style={{ textAlign: "center", padding: 80 }}>
        <h2>Camp Starts In</h2>
        <div style={{ fontSize: 70 }}>{daysLeft}</div>
        <p>days</p>
      </div>

      <div style={{ background: "white", color: "black", padding: 80 }}>
        <h2 style={{ textAlign: "center" }}>Apply</h2>

        <form
          style={{ maxWidth: 500, margin: "0 auto", display: "grid", gap: 10 }}
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = "mailto:youremail@example.com";
          }}
        >
          <input placeholder="Name" style={{ padding: 12 }} />
          <input placeholder="Email" style={{ padding: 12 }} />
          <textarea placeholder="Message" style={{ padding: 12 }} />
          <button style={{ padding: 15, background: "black", color: "white" }}>
            Submit
          </button>
        </form>
      </div>

    </div>
  );
}
