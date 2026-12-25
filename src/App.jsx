import { useState } from "react";
import Counter from "./tasks/01-counter/Counter";
import TrafficLight from "./tasks/02-traffic-light/TrafficLight";
import "./App.css";

const TASKS = [
  { id: "01-counter", label: "01. Bounded Counter", component: Counter },
  { id: "02-traffic-light", label: "02. Traffic Light", component: TrafficLight },
];

export default function App() {
  const [activeTaskId, setActiveTaskId] = useState(TASKS[0].id);

  const currentTask =
    TASKS.find((task) => task.id === activeTaskId) ?? TASKS[0];
  const ActiveComponent = currentTask.component;

  return (
    <div className="app-shell">
      <aside className="app-sidebar" aria-label="Practice tasks sidebar">
        <div className="app-brand">
          <h1 className="app-title">React Practice Lab</h1>
          <p className="app-subtitle">
            Active: <code>{currentTask.id}</code>
          </p>
        </div>

        <nav className="app-nav" aria-label="Practice tasks">
          {TASKS.map((task) => {
            const isActive = task.id === currentTask.id;
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => setActiveTaskId(task.id)}
                aria-pressed={isActive}
                className={`app-nav-btn ${isActive ? "is-active" : ""}`}
              >
                {task.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="app-main">
        <div className="app-container">
          <ActiveComponent />
        </div>
      </main>
    </div>
  );
}