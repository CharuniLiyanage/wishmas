
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

import {
  Stars,
  Sparkles,
  ContactShadows,
  Html,
} from "@react-three/drei";

import AnimatedModel from "../characters/AnimatedModel";
import Snowfall3D from "../effects/Snowfall3D";
import MagicParticles from "../effects/MagicParticles";

import assetPath from "../../../utils/assetPath";

const BASE_PATH = assetPath("models/christmas-magic");

// ================= CAMERA ANIMATION =================

function CameraAnimation({ celebrated }) {
  const elapsed = useRef(0);
  const celebrationProgress = useRef(0);

  useFrame(({ camera }, delta) => {
    elapsed.current += delta;

    celebrationProgress.current +=
      ((celebrated ? 1 : 0) - celebrationProgress.current) *
      (1 - Math.exp(-delta * 1.8));

    const time = elapsed.current;
    const progress = celebrationProgress.current;

    const targetX =
      Math.sin(time * 0.18) * 0.65 +
      Math.sin(time * 2.5) * 0.08 * progress;

    const targetY = 4.2 + progress * 0.6;
    const targetZ = 14.5 - progress * 2.2;

    const smoothing = 1 - Math.exp(-delta * 2);

    camera.position.x +=
      (targetX - camera.position.x) * smoothing;

    camera.position.y +=
      (targetY - camera.position.y) * smoothing;

    camera.position.z +=
      (targetZ - camera.position.z) * smoothing;

    camera.lookAt(0, 2.2, 0);
  });

  return null;
}

// ================= CELEBRATION ATMOSPHERE =================

function CelebrationAtmosphere({ celebrated }) {
  const groupRef = useRef();
  const goldLightRef = useRef();
  const blueLightRef = useRef();
  const progress = useRef(0);

  useFrame(({ clock }, delta) => {
    progress.current +=
      ((celebrated ? 1 : 0) - progress.current) *
      (1 - Math.exp(-delta * 2));

    const amount = progress.current;
    const time = clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.visible = amount > 0.01;

      groupRef.current.scale.setScalar(
        0.7 + amount * 0.65
      );

      groupRef.current.rotation.y =
        time * 0.22 * amount;
    }

    if (goldLightRef.current) {
      goldLightRef.current.intensity =
        12 + amount * (25 + Math.sin(time * 3) * 5);
    }

    if (blueLightRef.current) {
      blueLightRef.current.intensity =
        8 + amount * (18 + Math.sin(time * 2) * 4);
    }
  });

  return (
    <>
      <pointLight
        ref={goldLightRef}
        position={[0, 3, 2]}
        color="#FFD76A"
        intensity={12}
        distance={22}
        decay={2}
      />

      <pointLight
        ref={blueLightRef}
        position={[0, 5, -3]}
        color="#64BFFF"
        intensity={8}
        distance={30}
        decay={2}
      />

      <group ref={groupRef} visible={false} position={[0, 0.3, 0]}>
        {/* Golden horizontal magic ring */}

        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.2, 0.035, 12, 100]} />
          <meshBasicMaterial
            color="#FFD76A"
            transparent
            opacity={0.9}
            toneMapped={false}
          />
        </mesh>

        {/* Blue outer ring */}

        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[4.1, 0.025, 12, 100]} />
          <meshBasicMaterial
            color="#7BD7FF"
            transparent
            opacity={0.8}
            toneMapped={false}
          />
        </mesh>

        {/* Vertical magical ring */}

        <mesh position={[0, 2.5, -0.5]}>
          <torusGeometry args={[3.1, 0.035, 12, 100]} />
          <meshBasicMaterial
            color="#FFE8A3"
            transparent
            opacity={0.75}
            toneMapped={false}
          />
        </mesh>

        {/* Second vertical ring */}

        <mesh
          position={[0, 2.5, -0.5]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <torusGeometry args={[3.1, 0.025, 12, 100]} />
          <meshBasicMaterial
            color="#77CFFF"
            transparent
            opacity={0.65}
            toneMapped={false}
          />
        </mesh>
      </group>
    </>
  );
}

// ================= SNOW GROUND =================

function SnowGround() {
  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.08, 0]}
        receiveShadow
      >
        <circleGeometry args={[65, 80]} />

        <meshStandardMaterial
          color="#E5F0FF"
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>

      {Array.from({ length: 16 }, (_, index) => (
        <mesh
          key={index}
          position={[
            Math.sin(index * 2.4) * 15,
            -0.25,
            -5 - (index % 4) * 4,
          ]}
          scale={[
            2.5 + (index % 3),
            0.65,
            2.5,
          ]}
        >
          <sphereGeometry args={[1, 24, 16]} />

          <meshStandardMaterial
            color="#F1F7FF"
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}

// ================= MOON =================

function Moon() {
  return (
    <group position={[10, 12, -25]}>
      <mesh>
        <sphereGeometry args={[2.2, 32, 32]} />

        <meshBasicMaterial color="#FFF4D0" />
      </mesh>

      <pointLight
        color="#B8DFFF"
        intensity={20}
        distance={45}
      />
    </group>
  );
}

// ================= SNOWY PINE TREES =================

function PineTree({
  position,
  scale = 1,
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry
          args={[0.15, 0.22, 0.9, 8]}
        />

        <meshStandardMaterial color="#67452C" />
      </mesh>

      {[0, 1, 2].map((layer) => {
        const radius = 1.05 - layer * 0.24;
        const y = 1.25 + layer * 0.8;

        return (
          <group key={layer}>
            <mesh position={[0, y, 0]}>
              <coneGeometry
                args={[radius, 1.7, 10]}
              />

              <meshStandardMaterial
                color="#124B37"
                roughness={0.85}
              />
            </mesh>

            <mesh position={[0, y + 0.24, 0]}>
              <coneGeometry
                args={[radius * 0.76, 1.25, 10]}
              />

              <meshStandardMaterial
                color="#F0F6FF"
                roughness={0.9}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function ChristmasForest() {
  return (
    <group>
      {Array.from({ length: 18 }, (_, index) => (
        <PineTree
          key={index}
          position={[
            (index - 8.5) * 2.5,
            0,
            -9 - (index % 3) * 3,
          ]}
          scale={0.8 + (index % 4) * 0.25}
        />
      ))}

      <PineTree position={[-8, 0, -3]} scale={1.3} />
      <PineTree position={[8, 0, -3]} scale={1.3} />
      <PineTree position={[-10, 0, 1]} scale={1.5} />
      <PineTree position={[10, 0, 1]} scale={1.5} />
    </group>
  );
}

// ================= CHRISTMAS MOUNTAINS =================

function Mountains() {
  return (
    <group>
      {Array.from({ length: 9 }, (_, index) => {
        const height = 7 + (index % 4) * 2;

        return (
          <group
            key={index}
            position={[
              (index - 4) * 7,
              0,
              -27 - (index % 2) * 4,
            ]}
          >
            <mesh position={[0, height / 2, 0]}>
              <coneGeometry
                args={[6, height, 6]}
              />

              <meshStandardMaterial
                color="#536F91"
                flatShading
              />
            </mesh>

            <mesh
              position={[0, height * 0.8, 0]}
            >
              <coneGeometry
                args={[2.5, height * 0.4, 6]}
              />

              <meshStandardMaterial
                color="#F1F7FF"
                flatShading
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// ================= DECORATIVE PRESENT =================

function Present({
  position,
  color = "#C41E3A",
  ribbon = "#D4AF37",
  size = 0.7,
  rotation = 0,
}) {
  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
      scale={size}
    >
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />

        <meshStandardMaterial
          color={color}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      <mesh position={[0, 1.03, 0]}>
        <boxGeometry args={[1.08, 0.16, 1.08]} />

        <meshStandardMaterial color={color} />
      </mesh>

      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[0.17, 1.12, 1.025]} />

        <meshStandardMaterial
          color={ribbon}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>

      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[1.025, 1.12, 0.17]} />

        <meshStandardMaterial
          color={ribbon}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>

      <mesh
        position={[-0.18, 1.22, 0]}
        rotation={[0, 0, -0.5]}
      >
        <torusGeometry args={[0.18, 0.055, 8, 20]} />

        <meshStandardMaterial
          color={ribbon}
          metalness={0.5}
        />
      </mesh>

      <mesh
        position={[0.18, 1.22, 0]}
        rotation={[0, 0, 0.5]}
      >
        <torusGeometry args={[0.18, 0.055, 8, 20]} />

        <meshStandardMaterial
          color={ribbon}
          metalness={0.5}
        />
      </mesh>
    </group>
  );
}

function DecorativeGifts() {
  return (
    <group>
      <Present
        position={[-1.5, 0, 0.8]}
        color="#C41E3A"
        size={0.65}
        rotation={0.25}
      />

      <Present
        position={[1.4, 0, 0.6]}
        color="#165B33"
        size={0.8}
        rotation={-0.3}
      />

      <Present
        position={[-0.7, 0, 1.1]}
        color="#D4AF37"
        ribbon="#C41E3A"
        size={0.5}
        rotation={0.5}
      />

      <Present
        position={[2, 0, -0.2]}
        color="#2563EB"
        size={0.55}
      />

      <Present
        position={[-2, 0, -0.3]}
        color="#9333EA"
        size={0.45}
      />
    </group>
  );
}

// ================= GLOWING LIGHTS =================

function FestiveLights({ celebrated }) {
  const groupRef = useRef();
  const progress = useRef(0);

  const colors = [
    "#FFD700",
    "#FF3355",
    "#39FF88",
    "#66AAFF",
    "#FFFFFF",
  ];

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;

    progress.current +=
      ((celebrated ? 1 : 0) - progress.current) *
      (1 - Math.exp(-delta * 2));

    const amount = progress.current;

    groupRef.current.children.forEach(
      (child, index) => {
        if (child.material) {
          const normalPulse =
            Math.sin(clock.elapsedTime * 2 + index) * 0.8;

          const celebrationPulse =
            Math.sin(clock.elapsedTime * 5 + index) * 1.8;

          child.material.emissiveIntensity =
            1.5 +
            normalPulse +
            celebrationPulse * amount;
        }
      }
    );
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 35 }, (_, index) => {
        const angle = index * 0.8;
        const height = 0.8 + index * 0.11;

        const radius = Math.max(
          0.2,
          1.5 - index * 0.035
        );

        const color = colors[index % colors.length];

        return (
          <mesh
            key={index}
            position={[
              Math.cos(angle) * radius,
              height,
              Math.sin(angle) * radius - 1,
            ]}
          >
            <sphereGeometry args={[0.055, 10, 10]} />

            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// ================= MAIN CHRISTMAS SCENE =================

function World({
  celebrated = false,
  children,
}) {
  return (
    <>
      <color
        attach="background"
        args={["#07172F"]}
      />

      <fog
        attach="fog"
        args={["#142B49", 20, 65]}
      />

      <ambientLight intensity={1.5} />

      <hemisphereLight
        args={["#B8DFFF", "#536F91", 1.8]}
      />

      <directionalLight
        position={[5, 10, 8]}
        intensity={2.5}
        color="#FFF4D0"
      />

      <directionalLight
        position={[-6, 5, -8]}
        intensity={1.5}
        color="#8BBFFF"
      />

      <pointLight
        position={[0, 4, 3]}
        color="#FFD700"
        intensity={12}
        distance={12}
      />

      <CameraAnimation celebrated={celebrated} />

      <CelebrationAtmosphere celebrated={celebrated} />

      <Stars
        radius={70}
        depth={40}
        count={celebrated ? 1800 : 1200}
        factor={celebrated ? 4 : 3}
        saturation={0}
        fade
        speed={celebrated ? 1.5 : 0.5}
      />

      <Moon />

      <SnowGround />

      <Mountains />

      <ChristmasForest />

      {/* Main Christmas Tree - Original Model */}

      <AnimatedModel
        path={`${BASE_PATH}/environment/christmas-tree.glb`}
        position={[0, 0, -1]}
        size={5}
        movement="none"
      />

      <FestiveLights celebrated={celebrated} />

      {/* Santa Claus - Original Model */}

      <AnimatedModel
        path={`${BASE_PATH}/characters/santa.glb`}
        position={[-3.1, 0, 0.5]}
        rotation={[0, 0.15, 0]}
        size={2.8}
        movement={
          celebrated ? "celebrate" : "idle"
        }
        speed={0.9}
      />

      {/* Reindeer - Original Model */}

      <AnimatedModel
        path={`${BASE_PATH}/characters/reindeer.glb`}
        position={[-4.6, 0, 1.8]}
        rotation={[0, 0.35, 0]}
        size={2.1}
        movement={
          celebrated ? "celebrate" : "bounce"
        }
        speed={0.8}
      />

      {/* Snowman - Original Model */}

      <AnimatedModel
        path={`${BASE_PATH}/characters/snowman.glb`}
        position={[3.3, 0, 0.7]}
        rotation={[0, -0.2, 0]}
        size={2.5}
        movement={
          celebrated ? "celebrate" : "dance"
        }
        speed={0.7}
      />

      <DecorativeGifts />

      {/* Snowfall */}

      <Snowfall3D
        count={celebrated ? 850 : 500}
        area={35}
        height={18}
        speed={celebrated ? 2 : 1.2}
      />

      {/* Normal Magical Sparkles */}

      <Sparkles
        count={80}
        scale={[12, 7, 8]}
        position={[0, 3, 0]}
        size={3}
        speed={0.4}
        color="#FFE6A3"
        opacity={0.75}
      />

      {/* Celebration Sparkle Explosion */}

      {celebrated && (
        <>
          <Sparkles
            count={250}
            scale={[16, 11, 12]}
            position={[0, 3, 0]}
            size={5}
            speed={1.8}
            color="#FFD76A"
            opacity={1}
          />

          <Sparkles
            count={160}
            scale={[13, 9, 10]}
            position={[0, 4, -2]}
            size={4}
            speed={1.2}
            color="#8BD8FF"
            opacity={0.9}
          />

          <MagicParticles
            count={250}
            radius={5}
            height={7}
            color="#FFD700"
            position={[0, 0, 1]}
          />

          <MagicParticles
            count={120}
            radius={7}
            height={9}
            color="#8BD8FF"
            position={[0, 1, -1]}
          />
        </>
      )}

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.4}
        scale={16}
        blur={2.5}
        far={8}
        resolution={256}
        frames={1}
      />

      {children}
    </>
  );
}

// ================= LOADING SCREEN =================

function LoadingScreen() {
  return (
    <Html center>
      <div className="w-64 rounded-2xl border border-[#D4AF37]/50 bg-[#07172F]/90 p-6 text-center text-white shadow-2xl">
        <div className="mb-4 animate-bounce text-5xl">
          🎄
        </div>

        <h3 className="font-heading text-xl font-bold text-[#FFE9A7]">
          Creating Christmas Magic
        </h3>

        <p className="mt-3 text-xs text-white/70">
          Preparing your magical world...
        </p>

        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-[#D4AF37]" />
        </div>
      </div>
    </Html>
  );
}

// ================= EXPORTED COMPONENT =================

export default function ChristmasWorld({
  celebrated = false,
  children,
}) {
  return (
    <Canvas
      camera={{
        position: [0, 4.2, 14.5],
        fov: 48,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}
    >
      <Suspense fallback={<LoadingScreen />}>
        <World celebrated={celebrated}>
          {children}
        </World>
      </Suspense>
    </Canvas>
  );
}
