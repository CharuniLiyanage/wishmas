
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

// Deterministic pseudo-random number generator
function seededRandom(seed) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;

  return value - Math.floor(value);
}

export default function Snowfall3D({
  count = 700,
  area = 30,
  height = 15,
  speed = 0.8,
}) {
  const pointsRef = useRef();

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] =
        (seededRandom(i * 4 + 1) - 0.5) * area;

      positions[i * 3 + 1] =
        seededRandom(i * 4 + 2) * height;

      positions[i * 3 + 2] =
        (seededRandom(i * 4 + 3) - 0.5) * area;

      velocities[i] =
        0.4 + seededRandom(i * 4 + 4) * 0.8;
    }

    return { positions, velocities };
  }, [count, area, height]);

  useFrame(({ clock }, delta) => {
    if (!pointsRef.current) return;

    const attribute =
      pointsRef.current.geometry.attributes.position;

    const array = attribute.array;
    const time = clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const index = i * 3;

      array[index + 1] -=
        velocities[i] * speed * delta;

      array[index] +=
        Math.sin(time + i) * delta * 0.15;

      array[index + 2] +=
        Math.cos(time + i) * delta * 0.1;

      if (array[index + 1] < 0) {
        array[index + 1] = height;

        array[index] =
          (Math.random() - 0.5) * area;

        array[index + 2] =
          (Math.random() - 0.5) * area;
      }
    }

    attribute.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#FFFFFF"
        size={0.075}
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
