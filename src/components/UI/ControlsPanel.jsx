import AudioControls from "../Audio/AudioControls";
import ModeSwitcher from "./ModeSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";
import "./controls.css";

export default function ControlsPanel({ onFileUpload, onMicStart }) {
  return (
    <div className="controls-panel glass">
      <h2 className="neon">🎧 FreqFlow</h2>

      <AudioControls
        onFileUpload={onFileUpload}
        onMicStart={onMicStart}
      />

      <ModeSwitcher />
      <ThemeSwitcher />
    </div>
  );
}