"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <main style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      padding: "20px",
      background: "linear-gradient(to bottom, #f0f4ff, #dbeafe)"
    }}>
      <div style={{
        maxWidth: "600px",
        width: "100%",
        backgroundColor: "white",
        borderRadius: "30px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        padding: "40px",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "2.5rem", color: "#1e3a8a", marginBottom: "20px" }}>Event IA 🤖</h1>
        <p style={{ color: "#555", marginBottom: "30px" }}>
          Rejoignez notre liste d’attente pour être le premier à assister à l'évènement !
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <input
              type="email"
              placeholder="Votre email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                padding: "12px",
                borderRadius: "12px",
                border: "1px solid #ccc",
                fontSize: "1rem",
                flex: 1
              }}
            />
            <button
              type="submit"
              style={{
                padding: "12px",
                borderRadius: "12px",
                border: "none",
                backgroundColor: "#1e3a8a",
                color: "white",
                fontWeight: "bold",
                fontSize: "1rem",
                cursor: "pointer"
              }}
            >
              Rejoindre
            </button>
          </form>
        ) : (
          <div style={{ color: "green", fontWeight: "bold", marginTop: "20px" }}>
            ✅ Merci ! Vous êtes inscrit(e) à la liste d’attente.
          </div>
        )}

        <div style={{ marginTop: "40px", color: "#888", fontSize: "0.9rem" }}>
          IA Prod 1 – © 2025
        </div>
      </div>
    </main>
  );
}
