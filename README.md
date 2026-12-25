# React Practice Lab

A modular collection of React.js practice tasks built with **Vite**, **React**, and **CSS**, featuring a left-sidebar task switcher and automated deployments via **Vercel**.

- **Live Demo:** https://react-practice-piu66mg3g-surya-135f.vercel.app/

## Tasks

| # | Task | Folder | Key Concepts |
| --- | --- | --- | --- |
| 01 | Bounded Counter | `src/tasks/01-counter/` | State updates, min/max clamping, disabled controls, clean UI |
| 02 | Traffic Light | `src/tasks/02-traffic-light/` | Finite state machine config, `useEffect` timer cleanup, Auto/Manual mode |

## Project Structure

```text
src/
├── App.jsx                         # Left-sidebar navigation & active task switcher
├── App.css                         # Sidebar and workspace layout styles
├── main.jsx                        # Application entry point
└── tasks/
    ├── 01-counter/
    │   |── Counter.jsx
    |   └── Counter.css
    └── 02-traffic-light/
        |── TrafficLight.jsx
        └── TrafficLight.css
