
import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";

import {
  useGLTF,
  useAnimations,
  OrbitControls,
  Center,
  Bounds,
  Grid,
  Html,
} from "@react-three/drei";

function Model({ path, animation, onAnimationsLoaded }) {
  const group = useRef();

  const { scene, animations } = useGLTF(path);

  const { actions, names } = useAnimations(
    animations,
    group
  );

  useEffect(() => {
    onAnimationsLoaded(names);
  }, [names, onAnimationsLoaded]);

  useEffect(() => {
    if (!animation || !actions[animation]) return;

    const action = actions[animation];

    action.reset().fadeIn(0.3).play();

    return () => {
      action.stop();
    };
  }, [animation, actions]);

  return (
    <Center>
      <group ref={group}>
        <primitive object={scene} />
      </group>
    </Center>
  );
}

function LoadingModel() {
  return (
    <Html center>
      <div className="whitespace-nowrap rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#165B33] shadow-lg">
        Loading 3D model...
      </div>
    </Html>
  );
}

export default function ModelViewer({
  path,
  animation,
  onAnimationsLoaded,
}) {
  return (
    <Canvas
      camera={{
        position: [4, 3, 6],
        fov: 45,
      }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#102D25"]} />

      <ambientLight intensity={2} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={3}
      />

      <directionalLight
        position={[-5, 3, -5]}
        intensity={1.5}
        color="#B8DFFF"
      />

      <Suspense fallback={<LoadingModel />}>
        <Bounds key={path} fit clip observe margin={1.4}>
          <Model
            key={path}
            path={path}
            animation={animation}
            onAnimationsLoaded={onAnimationsLoaded}
          />
        </Bounds>
      </Suspense>

      <Grid
        position={[0, -2, 0]}
        args={[20, 20]}
        cellSize={0.5}
        cellColor="#315C4A"
        sectionSize={2}
        sectionColor="#D4AF37"
        fadeDistance={25}
        infiniteGrid
      />

      <OrbitControls
        makeDefault
        enableZoom
        enablePan
        enableRotate
        autoRotate={!animation}
        autoRotateSpeed={1.5}
      />
    </Canvas>
  );
}
