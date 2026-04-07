import { createContext, useContext, useState } from "react";

const VisualizerContext = createContext();

export function VisualizerProvider({ children }) {
  const [mode, setMode] = useState("bars");

  return (
    <VisualizerContext.Provider value={{ mode, setMode }}>
      {children}
    </VisualizerContext.Provider>
  );
}

// custom hook
export function useVisualizer() {
  return useContext(VisualizerContext);
}