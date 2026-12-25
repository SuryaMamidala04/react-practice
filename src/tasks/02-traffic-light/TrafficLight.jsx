import { useEffect, useState } from "react";
import "./TrafficLight.css";

const LIGHTS = {
  red: {
    label: "Red",
    action: "STOP",
    durationMs: 4000,
    next: "green",
  },
  green: {
    label: "Green",
    action: "GO",
    durationMs: 3000,
    next: "yellow",
  },
  yellow: {
    label: "Yellow",
    action: "WAIT",
    durationMs: 1500,
    next: "red",
  },
};

const ORDER = ["red", "green", "yellow"];

export default function TrafficLight() {
  const [activeColor, setActiveColor] = useState("red");
  const [isAuto, setIsAuto] = useState(true);

  const current = LIGHTS[activeColor];

  useEffect(() => {
    if (!isAuto) return;

    const timer = setTimeout(() => {
      setActiveColor((prev) => LIGHTS[prev].next);
    }, current.durationMs);

    return () => clearTimeout(timer);
  }, [activeColor, isAuto, current.durationMs]);

  function handleStepNext() {
    setIsAuto(false);
    setActiveColor((prev) => LIGHTS[prev].next);
  }

  function handleSelectColor(color) {
    setIsAuto(false);
    setActiveColor(color);
  }

  return (
    <section className="tl-card" aria-label="Traffic Light Simulator">
      <div className="tl-housing" role="group" aria-label="Signal lights">
        {ORDER.map((color) => {
          const isActive = activeColor === color;
          return (
            <button
              key={color}
              type="button"
              aria-label={`${LIGHTS[color].label} light`}
              aria-pressed={isActive}
              onClick={() => handleSelectColor(color)}
              className={`tl-bulb tl-bulb--${color} ${isActive ? "is-active" : ""}`}
            />
          );
        })}
      </div>

      <div className="tl-status">
        <div className="tl-status__action">{current.action}</div>
        <div className="tl-status__meta">
          Signal: <strong>{current.label}</strong> · Mode:{" "}
          <strong>{isAuto ? "Auto" : "Manual"}</strong>
        </div>
      </div>

      <div className="tl-controls">
        <button
          type="button"
          className="tl-btn"
          onClick={() => setIsAuto((prev) => !prev)}
        >
          {isAuto ? "Switch to Manual" : "Resume Auto"}
        </button>
        <button type="button" className="tl-btn" onClick={handleStepNext}>
          Next Light
        </button>
      </div>
    </section>
  );
}