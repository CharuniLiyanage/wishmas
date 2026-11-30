
import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import { Sparkles } from "@react-three/drei";

import MagicParticles from "../effects/MagicParticles";

export default function MagicGift({
  position = [0, 0, 3],
  opened = false,
  onOpen,
  onReveal,
}) {
  const giftRef = useRef();
  const lidRef = useRef();
  const lightRef = useRef();
  const progress = useRef(0);
  const revealed = useRef(false);

  useEffect(() => {
    if (!opened) {
      progress.current = 0;
      revealed.current = false;
    }
  }, [opened]);

  useFrame(({ clock }, delta) => {
    if (!giftRef.current || !lidRef.current) return;

    const time = clock.elapsedTime;

    if (!opened) {
      giftRef.current.position.y =
        0.12 + Math.sin(time * 2.5) * 0.12;

      giftRef.current.rotation.y =
        Math.sin(time * 1.5) * 0.12;

      giftRef.current.rotation.z =
        Math.sin(time * 2) * 0.035;

      lidRef.current.position.set(0, 1.4, 0);
      lidRef.current.rotation.set(0, 0, 0);

      if (lightRef.current) {
        lightRef.current.intensity =
          3 + Math.sin(time * 3) * 2;
      }

      return;
    }

    progress.current = Math.min(
      progress.current + delta / 2.2,
      1
    );

    const p = progress.current;

    giftRef.current.position.y =
      MathUtils.lerp(
        giftRef.current.position.y,
        0,
        Math.min(delta * 5, 1)
      );

    giftRef.current.rotation.z =
      Math.sin(p * 35) * (1 - p) * 0.12;

    giftRef.current.rotation.y =
      MathUtils.lerp(
        giftRef.current.rotation.y,
        0,
        Math.min(delta * 4, 1)
      );

    const eased = 1 - Math.pow(1 - p, 3);

    lidRef.current.position.y = 1.4 + eased * 2.2;
    lidRef.current.position.x = eased * 1.8;
    lidRef.current.position.z = -eased * 0.8;

    lidRef.current.rotation.z = -eased * 1.1;
    lidRef.current.rotation.x = eased * 0.6;

    if (lightRef.current) {
      lightRef.current.intensity = 5 + eased * 20;
    }

    if (p >= 1 && !revealed.current) {
      revealed.current = true;
      onReveal?.();
    }
  });

  const handleClick = (event) => {
    event.stopPropagation();

    if (!opened) {
      onOpen?.();
    }
  };

  return (
    <group position={position}>

      <pointLight
        ref={lightRef}
        position={[0, 1.5, 0]}
        color="#FFD700"
        intensity={4}
        distance={8}
      />

      <group
        ref={giftRef}
        onClick={handleClick}
      >

        {/* Gift box base */}

        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[1.8, 0.16, 1.8]} />
          <meshStandardMaterial
            color="#A5152E"
            roughness={0.35}
          />
        </mesh>

        {/* Front and back walls */}

        {[-0.84, 0.84].map((z) => (
          <mesh key={z} position={[0, 0.7, z]}>
            <boxGeometry args={[1.8, 1.4, 0.12]} />
            <meshStandardMaterial
              color="#C41E3A"
              roughness={0.35}
              metalness={0.15}
            />
          </mesh>
        ))}

        {/* Left and right walls */}

        {[-0.84, 0.84].map((x) => (
          <mesh key={x} position={[x, 0.7, 0]}>
            <boxGeometry args={[0.12, 1.4, 1.56]} />
            <meshStandardMaterial
              color="#C41E3A"
              roughness={0.35}
              metalness={0.15}
            />
          </mesh>
        ))}

        {/* Golden ribbons */}

        {[-0.91, 0.91].map((z) => (
          <mesh key={z} position={[0, 0.7, z]}>
            <boxGeometry args={[0.25, 1.4, 0.035]} />
            <meshStandardMaterial
              color="#FFD700"
              metalness={0.65}
              roughness={0.25}
            />
          </mesh>
        ))}

        {[-0.91, 0.91].map((x) => (
          <mesh key={x} position={[x, 0.7, 0]}>
            <boxGeometry args={[0.035, 1.4, 0.25]} />
            <meshStandardMaterial
              color="#FFD700"
              metalness={0.65}
              roughness={0.25}
            />
          </mesh>
        ))}

        {/* Animated lid */}

        <group ref={lidRef} position={[0, 1.4, 0]}>

          <mesh>
            <boxGeometry args={[1.95, 0.24, 1.95]} />
            <meshStandardMaterial
              color="#E63950"
              roughness={0.3}
              metalness={0.15}
            />
          </mesh>

          <mesh position={[0, 0.135, 0]}>
            <boxGeometry args={[0.28, 0.035, 1.96]} />
            <meshStandardMaterial
              color="#FFD700"
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>

          <mesh position={[0, 0.135, 0]}>
            <boxGeometry args={[1.96, 0.035, 0.28]} />
            <meshStandardMaterial
              color="#FFD700"
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>

          {/* Ribbon bow */}

          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.28, 0.4, 0]}
              rotation={[0, 0, side * -0.45]}
              scale={[1.3, 0.8, 1]}
            >
              <torusGeometry
                args={[0.28, 0.085, 12, 32]}
              />

              <meshStandardMaterial
                color="#FFD700"
                metalness={0.65}
                roughness={0.25}
              />
            </mesh>
          ))}

          <mesh position={[0, 0.3, 0]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial
              color="#FFD700"
              metalness={0.65}
              roughness={0.25}
            />
          </mesh>

        </group>

        {/* Magical light inside the gift */}

        {opened && (
          <mesh position={[0, 0.25, 0]}>
            <sphereGeometry args={[0.45, 24, 24]} />
            <meshBasicMaterial
              color="#FFF2A8"
              toneMapped={false}
            />
          </mesh>
        )}

      </group>

      {/* Sparkles around the unopened gift */}

      {!opened && (
        <Sparkles
          count={40}
          scale={[3, 3, 3]}
          position={[0, 1.5, 0]}
          size={4}
          speed={0.7}
          color="#FFD700"
        />
      )}

      {/* Magical particles after opening */}

      {opened && (
        <MagicParticles
          count={220}
          radius={3.5}
          height={6}
          position={[0, 0.6, 0]}
          color="#FFD700"
          speed={1.5}
        />
      )}

    </group>
  );
}
