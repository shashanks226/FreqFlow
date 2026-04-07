import { useVisualizer } from "../../context/VisualizerContext";

export default function ModeSwitcher() {
  const { mode, setMode } = useVisualizer();

  const modes = ["bars", "circle", "particles", "tunnel"];

  return (
    <div>
      <h4>Mode</h4>

      {modes.map((m) => (
        <button
          key={m}
          onClick={() => setMode(m)}
          style={{
            background: mode === m ? "#00E5FF" : "transparent",
            color: "white",
            margin: "5px",
            padding: "5px 10px",
            borderRadius: "8px",
            border: "1px solid #00E5FF",
          }}
        >
          {m}
        </button>
      ))}
    </div>
  );
}