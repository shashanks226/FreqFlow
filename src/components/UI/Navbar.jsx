import { useVisualizer } from "../../context/VisualizerContext";
import "./navbar.css";

export default function Navbar() {
  const { mode } = useVisualizer();

  return (
    <div className="navbar glass">
      {/* 🎧 Logo */}
      <h2 className="logo neon">FreqFlow</h2>

      {/* 🎛 Current Mode */}
      <div className="mode-display">
        Mode: <span>{mode}</span>
      </div>

      {/* 🌐 Right Side */}
      <div className="nav-right">
        <button className="nav-btn">Theme</button>
        <button className="nav-btn">About</button>
      </div>
    </div>
  );
}