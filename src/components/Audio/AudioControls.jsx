import "./audio.css";

export default function AudioControls({ onFileUpload, onMicStart }) {
  return (
    <div className="audio-controls">
      <label className="upload-btn">
        Upload Audio
        <input
          type="file"
          accept="audio/*"
          hidden
          onChange={(e) => onFileUpload(e.target.files[0])}
        />
      </label>

      <button className="mic-btn" onClick={onMicStart}>
        🎤 Mic Input
      </button>
    </div>
  );
}

