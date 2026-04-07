import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useAudio } from "../../hooks/useAudio";
import BeatDetector from "../../core/audio/BeatDetector";

export default function ParticleVisualizer() {
  const pointsRef = useRef();
  const { getFrequencyData } = useAudio();

  const particleCount = 2000;

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      positions[i3] = (Math.random() - 0.5) * 10;
      positions[i3 + 1] = (Math.random() - 0.5) * 10;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;

      velocities[i3] = (Math.random() - 0.5) * 0.02;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    return { positions, velocities };
  }, []);

  useFrame(() => {
    const data = getFrequencyData();

    const avg =
      data.reduce((sum, val) => sum + val, 0) / data.length;

    const isBeat = BeatDetector.detect(data);

    const pos =
      pointsRef.current.geometry.attributes.position.array;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;

      // 🎵 movement
      const speed = avg / 80;

      pos[i3] += velocities[i3] * speed;
      pos[i3 + 1] += velocities[i3 + 1] * speed;
      pos[i3 + 2] += velocities[i3 + 2] * speed;

      // 💥 beat explosion
      if (isBeat) {
        pos[i3] *= 1.03;
        pos[i3 + 1] *= 1.03;
        pos[i3 + 2] *= 1.03;
      }

      // 🔄 reset bounds
      if (Math.abs(pos[i3]) > 20) pos[i3] = (Math.random() - 0.5) * 10;
      if (Math.abs(pos[i3 + 1]) > 20) pos[i3 + 1] = (Math.random() - 0.5) * 10;
      if (Math.abs(pos[i3 + 2]) > 20) pos[i3 + 2] = (Math.random() - 0.5) * 10;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // 🌈 dynamic color
    const hue = (avg / 255) * 0.8;
    const color = `hsl(${hue * 360}, 100%, 60%)`;

    pointsRef.current.material.color.set(color);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        size={0.06}
        color="#00E5FF"
        transparent
        opacity={0.9}
      />
    </points>
  );
}