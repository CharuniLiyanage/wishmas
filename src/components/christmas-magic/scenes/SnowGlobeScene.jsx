import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars, Sparkles, Html } from "@react-three/drei";

import AnimatedModel from "../characters/AnimatedModel";
import Snowfall3D from "../effects/Snowfall3D";
import MagicParticles from "../effects/MagicParticles";

import assetPath from "../../../utils/assetPath";

export default function SnowGlobeScene() {
  return (
    <Canvas
      camera={{
        position: [0, 2.7, 7],
        fov: 45,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
      }}
    >
      <ambientLight intensity={2} />

      <directionalLight
        position={[4, 6, 5]}
        intensity={3}
        color="#FFF4D0"
      />

      <directionalLight
        position={[-4, 3, -4]}
        intensity={2}
        color="#9CCBFF"
      />

      <pointLight
        position={[0, 3, 2]}
        intensity={12}
        color="#FFD700"
        distance={10}
      />

      <Stars
        radius={30}
        depth={20}
        count={700}
        factor={3}
        fade
        speed={0.5}
      />

      <Suspense
        fallback={
          <Html center>
            <div className="whitespace-nowrap rounded-xl bg-[#07172F]/90 px-5 py-3 text-sm text-[#FFE9A7]">
              Loading Christmas Magic...
            </div>
          </Html>
        }
      >
        <AnimatedModel
          path={assetPath(
            "models/christmas-magic/objects/snow-globe.glb"
          )}
          position={[0, -1.3, 0]}
          size={3.5}
          movement="rotate"
          speed={0.7}
        />
      </Suspense>

      <Snowfall3D
        count={200}
        area={15}
        height={8}
        speed={0.8}
      />

      <MagicParticles
        count={100}
        radius={2.5}
        height={4}
        position={[0, -1, 0]}
        color="#FFD700"
      />

      <Sparkles
        count={65}
        scale={[7, 6, 5]}
        size={4}
        speed={0.5}
        color="#FFE9A7"
      />
    </Canvas>
  );
}