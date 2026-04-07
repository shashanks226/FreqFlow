import { useEffect, useState } from "react";
import "./loader.css";

export default function Loader({ onFinish }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onFinish) onFinish();
    }, 2500); // duration of loader

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="loader-container">
      <h1 className="loader-title">FreqFlow</h1>

      <div className="loader-ring"></div>

      <p className="loader-text">Initializing Audio Engine...</p>
    </div>
  );
}