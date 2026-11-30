
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import { Box3, Vector3 } from "three";
import { clone } from "three/addons/utils/SkeletonUtils.js";

export default function AnimatedModel({
  path,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  size = 2,
  movement = "idle",
  animation = "",
  playAnimation = true,
  speed = 1,
}) {
  const motionGroup = useRef();
  const modelGroup = useRef();

  const { scene, animations } = useGLTF(path);

  const model = useMemo(() => clone(scene), [scene]);

  const dimensions = useMemo(() => {
    model.updateMatrixWorld(true);

    const box = new Box3().setFromObject(model);

    const modelSize = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());

    const maxDimension = Math.max(
      modelSize.x,
      modelSize.y,
      modelSize.z
    );

    return {
      scale: size / (maxDimension || 1),
      offset: [
        -center.x,
        -box.min.y,
        -center.z,
      ],
    };
  }, [model, size]);

  const { actions, names } = useAnimations(
    animations,
    modelGroup
  );

  useEffect(() => {
    if (!playAnimation || names.length === 0) {
      return;
    }

    const animationName =
      animation && names.includes(animation)
        ? animation
        : names.find((name) =>
            /idle/i.test(name)
          ) || names[0];

    const action = actions[animationName];

    if (!action) return;

    action
      .reset()
      .setEffectiveTimeScale(speed)
      .fadeIn(0.3)
      .play();

    return () => {
      action.stop();
    };
  }, [
    actions,
    names,
    animation,
    playAnimation,
    speed,
  ]);

  useFrame(({ clock }) => {
    if (!motionGroup.current) return;

    const time = clock.elapsedTime * speed;
    const group = motionGroup.current;

    group.position.set(0, 0, 0);
    group.rotation.set(0, 0, 0);
    group.scale.setScalar(1);

    switch (movement) {
      case "idle":
        group.rotation.z =
          Math.sin(time * 1.5) * 0.025;
        break;

      case "bounce":
        group.position.y =
          Math.abs(Math.sin(time * 2.5)) * 0.35;
        break;

      case "dance":
        group.position.y =
          Math.abs(Math.sin(time * 3)) * 0.18;

        group.rotation.z =
          Math.sin(time * 3) * 0.12;

        group.rotation.y =
          Math.sin(time * 1.5) * 0.2;
        break;

      case "float":
        group.position.y =
          0.25 + Math.sin(time * 1.5) * 0.2;

        group.rotation.y =
          Math.sin(time * 0.8) * 0.15;
        break;

      case "rotate":
        group.rotation.y = time * 0.5;
        break;

      case "celebrate":
        group.position.y =
          Math.abs(Math.sin(time * 4)) * 0.4;

        group.rotation.z =
          Math.sin(time * 4) * 0.1;
        break;

      case "none":
      default:
        break;
    }
  });

  return (
    <group position={position} rotation={rotation}>
      <group ref={motionGroup}>
        <group scale={dimensions.scale}>
          <group position={dimensions.offset}>
            <group ref={modelGroup}>
              <primitive object={model} />
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
