import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useAudio } from "../../hooks/useAudio";
import BeatDetector from "../../core/audio/BeatDetector";

export default function CircleVisualizer() {
  const barsRef = useRef([]);
  const groupRef = useRef();

  const { getFrequencyData } = useAudio();

  const radius = 5;
  const barsCount = 128;

  useFrame(() => {
    const data = getFrequencyData();

    // 🎵 average for color + beat
    const avg =
      data.reduce((sum, val) => sum + val, 0) / data.length;

    const isBeat = BeatDetector.detect(data);

    barsRef.current.forEach((bar, i) => {
      if (bar) {
        const value = data[i] / 255;

        const targetScale = value * 6;

        // 🎯 smooth animation (fixed)
        bar.scale.y += (targetScale - bar.scale.y) * 0.15;

        if (bar.scale.y < 0.2) bar.scale.y = 0.2;

        // 🌈 dynamic color (cyan → purple)
        const hue = (avg / 255) * 0.8;
        const color = `hsl(${hue * 360}, 100%, 60%)`;

        bar.material.color.set(color);
        bar.material.emissive.set(color);

        // 💥 beat pulse
        if (isBeat) {
          bar.scale.y *= 1.2;
          bar.material.emissiveIntensity = 4;
        } else {
          bar.material.emissiveIntensity = 2.5;
        }
      }
    });

    // 🌀 reactive rotation
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002 + avg / 60000;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: barsCount }).map((_, i) => {
        const angle = (i / barsCount) * Math.PI * 2;

        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        return (
          <mesh
            key={i}
            ref={(el) => (barsRef.current[i] = el)}
            position={[x, 0, z]}
            rotation={[0, -angle, 0]}
          >
            {/* Geometry */}
            <boxGeometry args={[0.15, 1, 0.15]} />

            {/* 🔥 Neon Material */}
            <meshStandardMaterial
              color="#00E5FF"
              emissive="#00E5FF"
              emissiveIntensity={2.5}
            />
          </mesh>
        );
      })}
    </group>
  );
}