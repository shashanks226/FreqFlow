import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useAudio } from "../../hooks/useAudio";
import BeatDetector from "../../core/audio/BeatDetector";

export default function BarsVisualizer() {
  const barsRef = useRef([]);
  const groupRef = useRef();

  const { getFrequencyData } = useAudio();

  const barsCount = 64;
  const spacing = 0.3;

  useFrame(() => {
    const data = getFrequencyData();

    // 🎵 average for color + beat
    const avg =
      data.reduce((sum, val) => sum + val, 0) / data.length;

    const isBeat = BeatDetector.detect(data);

    barsRef.current.forEach((bar, i) => {
      if (bar) {
        const value = data[i] / 255;
        const targetScale = value * 8;

        // 🎯 smooth animation
        bar.scale.y += (targetScale - bar.scale.y) * 0.15;

        if (bar.scale.y < 0.2) bar.scale.y = 0.2;

        // 🌈 dynamic color (blue → purple)
        const hue = (avg / 255) * 0.8; // range control
        const color = `hsl(${hue * 360}, 100%, 60%)`;

        bar.material.color.set(color);
        bar.material.emissive.set(color);

        // 💥 beat pulse (scale boost)
        if (isBeat) {
          bar.scale.y *= 1.2;
          bar.material.emissiveIntensity = 4;
        } else {
          bar.material.emissiveIntensity = 2;
        }
      }
    });

    // 🌀 rotation (slightly dynamic)
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002 + avg / 50000;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: barsCount }).map((_, i) => {
        const x = (i - barsCount / 2) * spacing;

        return (
          <mesh
            key={i}
            ref={(el) => (barsRef.current[i] = el)}
            position={[x, 0, 0]}
          >
            <boxGeometry args={[0.2, 1, 0.2]} />

            <meshStandardMaterial
              color="#00E5FF"
              emissive="#00E5FF"
              emissiveIntensity={2}
            />
          </mesh>
        );
      })}
    </group>
  );
}