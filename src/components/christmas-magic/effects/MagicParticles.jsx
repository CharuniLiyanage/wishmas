
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending } from "three";

// Deterministic pseudo-random number generator
function seededRandom(seed) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;

  return value - Math.floor(value);
}

export default function MagicParticles({
  count = 180,
  radius = 3,
  height = 5,
  color = "#FFD700",
  position = [0, 0, 0],
  active = true,
  speed = 1,
}) {
  const pointsRef = useRef();

  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);

    const seeds = Array.from(
      { length: count },
      (_, index) => ({
        angle:
          seededRandom(index * 4 + 1) * Math.PI * 2,

        distance:
          seededRandom(index * 4 + 2) * radius,

        offset:
          seededRandom(index * 4 + 3),

        speed:
          0.5 + seededRandom(index * 4 + 4),
      })
    );

    return { positions, seeds };
  }, [count, radius]);

  useFrame(({ clock }) => {
    if (!pointsRef.current || !active) return;

    const time = clock.elapsedTime * speed;

    const attribute =
      pointsRef.current.geometry.attributes.position;

    const array = attribute.array;

    for (let i = 0; i < count; i++) {
      const seed = seeds[i];

      const angle =
        seed.angle + time * seed.speed * 0.4;

      const progress =
        (seed.offset + time * 0.15 * seed.speed) % 1;

      const distance =
        seed.distance *
        (0.5 + progress * 0.5);

      array[i * 3] =
        Math.cos(angle) * distance;

      array[i * 3 + 1] =
        progress * height;

      array[i * 3 + 2] =
        Math.sin(angle) * distance;
    }

    attribute.needsUpdate = true;

    pointsRef.current.material.opacity =
      0.65 + Math.sin(time * 2) * 0.25;
  });

  if (!active) return null;

  return (
    <points
      ref={pointsRef}
      position={position}
      frustumCulled={false}
    >
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color={color}
        size={0.09}
        transparent
        opacity={0.9}
        blending={AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
