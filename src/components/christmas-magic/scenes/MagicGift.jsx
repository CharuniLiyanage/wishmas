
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
  const orbRef = useRef();
  const ringRef = useRef();
  const secondRingRef = useRef();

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

    // ================= IDLE ANIMATION =================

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

    // ================= OPENING PROGRESS =================

    progress.current = Math.min(
      progress.current + delta / 2.2,
      1
    );

    const p = progress.current;
    const eased = 1 - Math.pow(1 - p, 3);

    // Gift box movement
    giftRef.current.position.y = MathUtils.lerp(
      giftRef.current.position.y,
      0,
      Math.min(delta * 5, 1)
    );

    giftRef.current.rotation.z =
      Math.sin(p * 35) * (1 - p) * 0.12;

    giftRef.current.rotation.y = MathUtils.lerp(
      giftRef.current.rotation.y,
      0,
      Math.min(delta * 4, 1)
    );

    // Lid opening
    lidRef.current.position.y = 1.4 + eased * 2.2;
    lidRef.current.position.x = eased * 1.8;
    lidRef.current.position.z = -eased * 0.8;

    lidRef.current.rotation.z = -eased * 1.1;
    lidRef.current.rotation.x = eased * 0.6;

    // Magical lighting
    if (lightRef.current) {
      lightRef.current.intensity = 5 + eased * 25;
    }

    // Rising magical orb
    if (orbRef.current) {
      orbRef.current.visible = true;

      const rise = Math.max(0, (p - 0.05) / 0.95);

      orbRef.current.position.y =
        0.35 + rise * 2.4;

      const orbScale =
        0.15 + eased * 0.75;

      orbRef.current.scale.setScalar(orbScale);

      orbRef.current.rotation.y += delta * 1.5;
    }

    // Expanding magical rings
    if (ringRef.current) {
      ringRef.current.visible = true;

      const ringScale = 0.5 + eased * 2.5;

      ringRef.current.scale.set(
        ringScale,
        ringScale,
        ringScale
      );

      ringRef.current.rotation.z += delta * 0.8;
    }

    if (secondRingRef.current) {
      secondRingRef.current.visible = true;

      const ringScale = 0.4 + eased * 1.8;

      secondRingRef.current.scale.set(
        ringScale,
        ringScale,
        ringScale
      );

      secondRingRef.current.rotation.z -= delta * 1.1;
    }

    // Reveal wish after animation completes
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

      {/* ================= MAGICAL LIGHT ================= */}

      <pointLight
        ref={lightRef}
        position={[0, 1.5, 0]}
        color="#FFD700"
        intensity={4}
        distance={12}
      />

      {/* ================= GIFT BOX ================= */}

      <group
        ref={giftRef}
        onClick={handleClick}
      >

        {/* Base */}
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

        {/* ================= ANIMATED LID ================= */}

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

          {/* Golden bow */}
          {[-1, 1].map((side) => (
            <mesh
              key={side}
              position={[side * 0.28, 0.4, 0]}
              rotation={[0, 0, side * -0.45]}
              scale={[1.3, 0.8, 1]}
            >
              <torusGeometry args={[0.28, 0.085, 12, 32]} />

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

        {/* ================= MAGICAL ORB ================= */}

        <group
          ref={orbRef}
          position={[0, 0.35, 0]}
          visible={false}
        >
          <mesh>
            <sphereGeometry args={[0.45, 32, 32]} />

            <meshBasicMaterial
              color="#FFF2A8"
              toneMapped={false}
            />
          </mesh>

          <mesh>
            <sphereGeometry args={[0.65, 24, 24]} />

            <meshBasicMaterial
              color="#FFD700"
              transparent
              opacity={0.15}
              toneMapped={false}
            />
          </mesh>

          <pointLight
            color="#FFE9A7"
            intensity={8}
            distance={8}
          />
        </group>

        {/* Magical expanding rings */}
        <group position={[0, 0.3, 0]}>

          <mesh
            ref={ringRef}
            visible={false}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[0.65, 0.025, 12, 64]} />

            <meshBasicMaterial
              color="#FFD700"
              toneMapped={false}
            />
          </mesh>

          <mesh
            ref={secondRingRef}
            visible={false}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[0.9, 0.018, 12, 64]} />

            <meshBasicMaterial
              color="#FFF2A8"
              toneMapped={false}
            />
          </mesh>

        </group>

      </group>

      {/* ================= IDLE SPARKLES ================= */}

      {!opened && (
        <Sparkles
          count={50}
          scale={[3.5, 3.5, 3.5]}
          position={[0, 1.5, 0]}
          size={4}
          speed={0.8}
          color="#FFD700"
        />
      )}

      {/* ================= OPENING SPARKLES ================= */}

      {opened && (
        <>
          <Sparkles
            count={100}
            scale={[5, 5, 5]}
            position={[0, 2, 0]}
            size={5}
            speed={2}
            color="#FFE9A7"
          />

          <MagicParticles
            count={220}
            radius={3.5}
            height={6}
            position={[0, 0.6, 0]}
            color="#FFD700"
            speed={1.5}
          />
        </>
      )}

    </group>
  );
}
