import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAudio } from "../../hooks/useAudio";
import BeatDetector from "../../core/audio/BeatDetector";

export default function TunnelVisualizer() {
  const meshRef = useRef();
  const { getFrequencyData } = useAudio();

  const segments = 100;
  const radius = 3;

  const geometry = useMemo(() => {
    return new THREE.CylinderGeometry(
      radius,
      radius,
      50,
      64,
      segments,
      true
    );
  }, []);

  useFrame(() => {
    const data = getFrequencyData();

    const avg =
      data.reduce((sum, val) => sum + val, 0) / data.length;

    const isBeat = BeatDetector.detect(data);

    const pos = meshRef.current.geometry.attributes.position;

    const time = performance.now() * 0.002;

    // 🌊 wave distortion
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);

      const wave =
        Math.sin(z * 0.5 + time) * (avg / 80);

      pos.setX(i, x + wave * 0.2);
      pos.setY(i, y + wave * 0.2);
    }

    pos.needsUpdate = true;

    // 🚀 forward motion
    meshRef.current.position.z += avg / 250;

    if (meshRef.current.position.z > 10) {
      meshRef.current.position.z = 0;
    }

    // 💥 beat pulse (scale)
    if (isBeat) {
      meshRef.current.scale.set(1.1, 1.1, 1.1);
    } else {
      meshRef.current.scale.set(1, 1, 1);
    }

    // 🌈 dynamic color
    const hue = (avg / 255) * 0.8;
    const color = new THREE.Color(`hsl(${hue * 360}, 100%, 60%)`);

    meshRef.current.material.color = color;
  });

  return (
    <mesh ref={meshRef} rotation={[Math.PI / 2, 0, 0]}>
      <primitive object={geometry} attach="geometry" />

      <meshBasicMaterial
        color="#7C4DFF"
        wireframe
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}