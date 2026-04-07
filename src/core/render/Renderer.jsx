import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import SceneManager from "./SceneManager";

// 🎥 Camera Motion (subtle animation)
function CameraMotion() {
  useFrame(({ camera }) => {
    const t = Date.now() * 0.0005;

    camera.position.x = Math.sin(t) * 2;
    camera.position.z = 12 + Math.cos(t) * 1.5;

    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function Renderer() {
  return (
    <Canvas
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
      }}
      camera={{ position: [0, 2, 12], fov: 60 }}
    >
      {/* 🌌 Background Color */}
      <color attach="background" args={["#050505"]} />

      {/* ✨ Lights */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={2} />
      <pointLight position={[-10, -10, -10]} intensity={1.5} />

      {/* 🌟 Animated Star Background */}
      <Stars
        radius={100}
        depth={60}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      {/* 🎥 Camera Movement */}
      <CameraMotion />

      {/* 🎬 Visualizer Scene */}
      <SceneManager />

      {/* 🎮 Controls (optional for dev) */}
      {/* <OrbitControls /> */}
    </Canvas>
  );
}