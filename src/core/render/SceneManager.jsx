import { useVisualizer } from "../../context/VisualizerContext";

import Bars from "../../visualizers/Bars/BarsVisualizer";
import Circle from "../../visualizers/Circle/CircleVisualizer";
import Particles from "../../visualizers/Particles/ParticleVisualizer";
import Tunnel from "../../visualizers/Tunnel/TunnelVisualizer";

export default function SceneManager() {
  const { mode } = useVisualizer();

  switch (mode) {
    case "circle":
      return <Circle />;
    case "particles":
      return <Particles />;
    case "tunnel":
      return <Tunnel />;
    default:
      return <Bars />;
  }
}