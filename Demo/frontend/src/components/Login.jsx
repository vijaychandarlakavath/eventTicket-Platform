import { useState } from "react";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const url = isRegister
      ? "http://localhost:5000/api/auth/register"
      : "http://localhost:5000/api/auth/login";

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) { setError(data.error); return; }
        if (isRegister) {
          alert("Registered! Please login.");
          setIsRegister(false);
        } else {
          onLogin(data.user);
        }
      });
  };

  return (
    <div style={{
      minHeight: "100vh", background: "var(--bg)",
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{
        background: "var(--card)", border: "1px solid var(--border)",
        borderRadius: "24px", padding: "2.5rem", width: "100%", maxWidth: "420px"
      }}>
        <div style={{
          fontFamily: "Syne, sans-serif", fontSize: "1.8rem",
          fontWeight: "800", textAlign: "center", marginBottom: "0.5rem",
          background: "linear-gradient(90deg, #ff6b35, #7c3aed)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>
          🎫 TicketVerse
        </div>
        <p style={{ color: "var(--muted)", textAlign: "center", marginBottom: "2rem" }}>
          {isRegister ? "Create your account" : "Welcome back!"}
        </p>

        {error && (
          <p style={{ color: "#ff6b35", marginBottom: "1rem", textAlign: "center" }}>{error}</p>
        )}

        {isRegister && (
          <input
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={inputStyle}
          />
        )}
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={inputStyle}
        />
        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={inputStyle}
        />

        <button onClick={handleSubmit} style={btnStyle}>
          {isRegister ? "Register →" : "Login →"}
        </button>

        <p style={{ color: "var(--muted)", textAlign: "center", marginTop: "1rem", fontSize: "0.9rem" }}>
          {isRegister ? "Already have an account? " : "Don't have an account? "}
          <span
            onClick={() => { setIsRegister(!isRegister); setError(""); }}
            style={{ color: "#7c3aed", cursor: "pointer", fontWeight: "600" }} 
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>

        <p style={{ color: "var(--muted)", textAlign: "center", marginTop: "1rem", fontSize: "0.8rem" }}>
          
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "0.85rem 1rem", marginBottom: "1rem",
  background: "var(--surface)", border: "1px solid var(--border)",
  borderRadius: "12px", color: "var(--text)", fontSize: "0.95rem",
  outline: "none", fontFamily: "DM Sans, sans-serif", display: "block"
};

const btnStyle = {
  width: "100%", padding: "0.9rem", border: "none", borderRadius: "12px",
  background: "linear-gradient(135deg, #ff6b35, #7c3aed)", color: "white",
  fontSize: "1rem", fontWeight: "600", cursor: "pointer",
  fontFamily: "DM Sans, sans-serif", marginTop: "0.5rem"
};

export default Login;