import { useState } from "react";
import "./Counter.css";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(20);

  // Derived states (no extra useState needed)
  const isAtMin = count <= min;
  const isAtMax = count >= max;

  const handleIncrement = () => {
    setCount((prev) => Math.min(max, prev + step));
  };

  const handleDecrement = () => {
    setCount((prev) => Math.max(min, prev - step));
  };

  const handleReset = () => {
    setCount(Math.min(Math.max(0, min), max));
  };

  const handleStepChange = (e) => {
    const value = Number(e.target.value);
    if (!Number.isNaN(value) && value >= 1) {
      setStep(value);
    }
  };

  const handleMinChange = (e) => {
    const value = Number(e.target.value);
    if (!Number.isNaN(value) && value <= max) {
      setMin(value);
      setCount((prev) => Math.max(value, prev));
    }
  };

  const handleMaxChange = (e) => {
    const value = Number(e.target.value);
    if (!Number.isNaN(value) && value >= min) {
      setMax(value);
      setCount((prev) => Math.min(value, prev));
    }
  };

  return (
    <section className="counter-card">
      <h2>01. Bounded Counter</h2>
      <p className="counter-range">
        Range: <strong>{min}</strong> to <strong>{max}</strong>
      </p>

      <div className="counter-display" aria-live="polite">
        {count}
      </div>

      <div className="counter-actions">
        <button onClick={handleDecrement} disabled={isAtMin}>
          -{step}
        </button>
        <button onClick={handleReset} className="btn-reset">
          Reset
        </button>
        <button onClick={handleIncrement} disabled={isAtMax}>
          +{step}
        </button>
      </div>

      <div className="counter-controls">
        <label>
          Step
          <input
            type="number"
            min="1"
            value={step}
            onChange={handleStepChange}
          />
        </label>

        <label>
          Min
          <input type="number" value={min} onChange={handleMinChange} />
        </label>

        <label>
          Max
          <input type="number" value={max} onChange={handleMaxChange} />
        </label>
      </div>

      {(isAtMin || isAtMax) && (
        <p className="counter-status">
          {isAtMin ? "Minimum limit reached." : "Maximum limit reached."}
        </p>
      )}
    </section>
  );
}