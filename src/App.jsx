import { useState } from "react";
import Counter from "./tasks/01-counter/Counter";

// Uncomment and import as you build each task:
// import TrafficLight from "./tasks/02-traffic-light/TrafficLight";

const TASKS = [
  { id: "01-counter", label: "01. Bounded Counter", component: Counter },
  // { id: "02-traffic-light", label: "02. Traffic Light", component: TrafficLight },
];

export default function App() {
  const [activeTaskId, setActiveTaskId] = useState(TASKS[0].id);

  const currentTask =
    TASKS.find((task) => task.id === activeTaskId) ?? TASKS[0];
  const ActiveComponent = currentTask.component;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            React Practice Lab
          </h1>
          <p className="text-xs text-slate-400">
            Active: <code>{currentTask.id}</code>
          </p>
        </div>

        <nav className="flex flex-wrap gap-2" aria-label="Practice tasks">
          {TASKS.map((task) => {
            const isActive = task.id === currentTask.id;
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => setActiveTaskId(task.id)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-500 text-white"
                    : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-700"
                }`}
              >
                {task.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 p-6 flex items-start justify-center">
        <div className="w-full max-w-3xl">
          <ActiveComponent />
        </div>
      </main>
    </div>
  );
}