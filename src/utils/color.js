import { useRef, useState } from "react";

// UI
import ControlsPanel from "./components/UI/ControlsPanel";
import Loader from "./components/UI/Loader";
import Navbar from "./components/UI/Navbar";

// Renderer
import Renderer from "./core/render/Renderer";

// Audio Hook
import { useAudio } from "./hooks/useAudio";

// Audio Engine
import AudioEngine from "./core/audio/AudioEngine";

// Styles
import "./styles/animation.css";

function App() {
  const [loading, setLoading] = useState(true);

  const audioRef = useRef(null);
  const sourceRef = useRef(null); // ⚠️ prevent multiple connections

  const { connectSource } = useAudio();

  // 🎵 FILE UPLOAD
  const handleFileUpload = async (file) => {
    if (!file) return;

    // Resume audio context (important for browser policies)
    if (AudioEngine.audioContext.state === "suspended") {
      await AudioEngine.audioContext.resume();
    }

    // Stop previous audio
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(URL.createObjectURL(file));
    audio.crossOrigin = "anonymous";

    audioRef.current = audio;

    // ⚠️ Avoid duplicate source error
    if (sourceRef.current) {
      sourceRef.current.disconnect();
    }

    const source =
      AudioEngine.audioContext.createMediaElementSource(audio);

    sourceRef.current = source;

    connectSource(source);

    audio.play();
  };

  // 🎤 MIC INPUT
  const handleMicStart = async () => {
    try {
      // Resume context
      if (AudioEngine.audioContext.state === "suspended") {
        await AudioEngine.audioContext.resume();
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      if (sourceRef.current) {
        sourceRef.current.disconnect();
      }

      const source =
        AudioEngine.audioContext.createMediaStreamSource(stream);

      sourceRef.current = source;

      connectSource(source);
    } catch (err) {
      console.error("Mic access denied:", err);
    }
  };

  return (
    <>
      {/* 🔥 Loader */}
      {loading && <Loader onFinish={() => setLoading(false)} />}

      {/* 🎯 Main App */}
      {!loading && (
        <div className="app fade-in">
          {/* 🔝 Navbar */}
          <Navbar />

          {/* 🎛 Controls */}
          <ControlsPanel
            onFileUpload={handleFileUpload}
            onMicStart={handleMicStart}
          />

          {/* 🎬 Visualizer */}
          <Renderer />
        </div>
      )}
    </>
  );
}

export default App;