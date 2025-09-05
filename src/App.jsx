import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [roll, setRoll] = useState(1);
  const [highScore, setHighScore] = useState(0);

  const lanzar = () => {
    const nuevo = Math.floor(Math.random() * 6) + 1;
    setRoll(nuevo);
    if (nuevo > highScore) {
      setHighScore(nuevo);
    }
  };

  return (
    <div className="app-container">
      {/* Logo */}
      <img src="/src/assets/mindado-logo.png" alt="Logo" className="app-logo" />

      {/* 🎲 Dado */}
      <div className="app-dice">
        <span className="app-dice-number">{roll}</span>
      </div>

      {/* Botón */}
      <button className="app-button" onClick={lanzar}>
        Lanzar dado
      </button>

      {/* Puntajes */}
      <div className="app-score">
        Último: <span className="app-bold">{roll}</span> | Mejor tirada:{" "}
        <span className="app-bold">{highScore}</span>
      </div>
    </div>
  );
}