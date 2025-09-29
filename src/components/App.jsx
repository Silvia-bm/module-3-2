import { useState } from "react";
import reactLogo from "../images/react.svg";
import viteLogo from "/vite.svg";
import "../styles/app.css";

function App() {
  const [count, setCount] = useState(0);

  const [mode, setMode] = useState("dark");
  const handleClick = () => {
    if (mode === "dark") {
      return setMode("light");
    } else {
      return setMode("dark");
    }
  };

  return (
    <div className={mode}>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <p>El contador es {count}</p>
        <button onClick={() => setCount((count) => count + 1)}>+</button>
        <button onClick={() => setCount((count) => count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <button onClick={handleClick}>Activar el light mode</button>
      <p>Tienes activado el dark mode</p>
      <p>Lorem ipsum dolor sit ame</p>
    </div>
  );
}

export default App;
