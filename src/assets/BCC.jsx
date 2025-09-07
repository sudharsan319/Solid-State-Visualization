import React, { useEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useCompoundBody } from "@react-three/cannon";
import { useDragConstraint } from "../helpers/Drag";

export default function BCC({ animate, ...props }) {
  const group = useRef();
  const { nodes, materials, animations } = useGLTF("/BCC.gltf");
  const { actions } = useAnimations(animations, group);

  const [bcc] = useCompoundBody(() => ({
    mass: 1, 
    type: 'Kinematic',
    shapes: [
      { type: "Sphere", position: [0, 0, 0], args: [0.552] },
      { type: "Sphere", position: [-0.695, 0.695, -0.695], args: [0.556] },
      { type: "Sphere", position: [0.695, 0.695, -0.695], args: [0.556] },
      { type: "Sphere", position: [-0.695, 0.695, 0.695], args: [0.556] },
      { type: "Sphere", position: [0.695, 0.695, 0.695], args: [0.556] },
      { type: "Sphere", position: [-0.695, -0.695, -0.695], args: [0.556] },
      { type: "Sphere", position: [0.695, -0.695, -0.695], args: [0.556] },
      { type: "Sphere", position: [-0.695, -0.695, 0.695], args: [0.556] },
      { type: "Sphere", position: [0.695, -0.695, 0.695], args: [0.556] },
    ],
    ...props,
  }));

  // Add drag constraint
  const bind = useDragConstraint(bcc);

  return (
    <group ref={bcc} {...bind} dispose={null}>
      <group name="Scene">
        <group name="BCC" scale={1.439}>
          <mesh
            name="Sphere"
            castShadow
            receiveShadow
            geometry={nodes.Sphere.geometry}
            material={materials["Material.002"]}
            scale={0.552}
          />
          <mesh
            name="Sphere001"
            castShadow
            receiveShadow
            geometry={nodes.Sphere001.geometry}
            material={materials["Material.003"]}
            position={[-0.695, 0.695, -0.695]}
            scale={0.556}
          />
          <mesh
            name="Sphere002"
            castShadow
            receiveShadow
            geometry={nodes.Sphere002.geometry}
            material={materials["Material.003"]}
            position={[0.695, 0.695, -0.695]}
            scale={0.556}
          />
          <mesh
            name="Sphere003"
            castShadow
            receiveShadow
            geometry={nodes.Sphere003.geometry}
            material={materials["Material.003"]}
            position={[-0.695, 0.695, 0.695]}
            scale={0.556}
          />
          <mesh
            name="Sphere004"
            castShadow
            receiveShadow
            geometry={nodes.Sphere004.geometry}
            material={materials["Material.003"]}
            position={[0.695, 0.695, 0.695]}
            scale={0.556}
          />
          <mesh
            name="Sphere005"
            castShadow
            receiveShadow
            geometry={nodes.Sphere005.geometry}
            material={materials["Material.003"]}
            position={[-0.695, -0.695, -0.695]}
            scale={0.556}
          />
          <mesh
            name="Sphere006"
            castShadow
            receiveShadow
            geometry={nodes.Sphere006.geometry}
            material={materials["Material.003"]}
            position={[0.695, -0.695, -0.695]}
            scale={0.556}
          />
          <mesh
            name="Sphere007"
            castShadow
            receiveShadow
            geometry={nodes.Sphere007.geometry}
            material={materials["Material.003"]}
            position={[-0.695, -0.695, 0.695]}
            scale={0.556}
          />
          <mesh
            name="Sphere008"
            castShadow
            receiveShadow
            geometry={nodes.Sphere008.geometry}
            material={materials["Material.003"]}
            position={[0.695, -0.695, 0.695]}
            scale={0.556}
          />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/BCC.gltf");
