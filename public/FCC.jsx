import React, { useEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useCompoundBody } from "@react-three/cannon";
import { useDragConstraint } from "../src/helpers/Drag"; // Ensure this hook is available or replace with your implementation


export default function FCC({ animate, ...props }) {
  const group = useRef();
  const { nodes, materials, animations } = useGLTF("/FCC.gltf");

  // Add physics body
  const [fcc] = useCompoundBody(() => ({
    mass: 1, // Adjust the mass as needed
    shapes: [
      { type: "Sphere", position: [-0.005, 0, 0], args: [0.468] }, // Middle Sphere
      { type: "Sphere", position: [-0.738, 0, 0], args: [0.439] },
      { type: "Sphere", position: [-0.738, 0.733, -0.733], args: [0.587] },
      { type: "Sphere", position: [0.729, 0.733, -0.733], args: [0.587] },
      { type: "Sphere", position: [-0.738, 0.733, 0.733], args: [0.587] },
      { type: "Sphere", position: [0.729, 0.733, 0.733], args: [0.587] },
      { type: "Sphere", position: [-0.738, -0.733, -0.733], args: [0.587] },
      { type: "Sphere", position: [0.729, -0.733, -0.733], args: [0.587] },
      { type: "Sphere", position: [-0.738, -0.733, 0.733], args: [0.587] },
      { type: "Sphere", position: [0.729, -0.733, 0.733], args: [0.587] },
      { type: "Sphere", position: [-0.005, 0.733, 0], args: [0.424] },
      { type: "Sphere", position: [-0.005, -0.733, 0], args: [0.438] },
      { type: "Sphere", position: [0.729, 0, 0], args: [0.413] },
      { type: "Sphere", position: [-0.005, 0, 0.733], args: [0.453] },
      { type: "Sphere", position: [-0.005, 0, -0.733], args: [0.44] },
    ],
    ...props,
  }));

  // Add drag constraint
  const bind = useDragConstraint(fcc);

  return (
    <group ref={fcc} {...bind} dispose={null}>
      <group name="Scene">
        <group name="Empty" position={[0.006, 0, 0]} scale={1.364}>
          <mesh
            name="Middle_Sphere"
            castShadow
            receiveShadow
            geometry={nodes.Middle_Sphere.geometry}
            material={materials["Material.002"]}
            position={[-0.005, 0, 0]}
            scale={0.468}
          />
          <mesh
            name="Sphere009"
            castShadow
            receiveShadow
            geometry={nodes.Sphere009.geometry}
            material={materials.Pink}
            position={[-0.738, 0, 0]}
            scale={0.439}
          />
          <mesh
            name="Sphere010"
            castShadow
            receiveShadow
            geometry={nodes.Sphere010.geometry}
            material={materials["Material.003"]}
            position={[-0.738, 0.733, -0.733]}
            scale={0.587}
          />
          <mesh
            name="Sphere011"
            castShadow
            receiveShadow
            geometry={nodes.Sphere011.geometry}
            material={materials["Material.003"]}
            position={[0.729, 0.733, -0.733]}
            scale={0.587}
          />
          <mesh
            name="Sphere012"
            castShadow
            receiveShadow
            geometry={nodes.Sphere012.geometry}
            material={materials["Material.003"]}
            position={[-0.738, 0.733, 0.733]}
            scale={0.587}
          />
          <mesh
            name="Sphere013"
            castShadow
            receiveShadow
            geometry={nodes.Sphere013.geometry}
            material={materials["Material.003"]}
            position={[0.729, 0.733, 0.733]}
            scale={0.587}
          />
          <mesh
            name="Sphere014"
            castShadow
            receiveShadow
            geometry={nodes.Sphere014.geometry}
            material={materials["Material.003"]}
            position={[-0.738, -0.733, -0.733]}
            scale={0.587}
          />
          <mesh
            name="Sphere015"
            castShadow
            receiveShadow
            geometry={nodes.Sphere015.geometry}
            material={materials["Material.003"]}
            position={[0.729, -0.733, -0.733]}
            scale={0.587}
          />
          <mesh
            name="Sphere016"
            castShadow
            receiveShadow
            geometry={nodes.Sphere016.geometry}
            material={materials["Material.003"]}
            position={[-0.738, -0.733, 0.733]}
            scale={0.587}
          />
          <mesh
            name="Sphere017"
            castShadow
            receiveShadow
            geometry={nodes.Sphere017.geometry}
            material={materials["Material.003"]}
            position={[0.729, -0.733, 0.733]}
            scale={0.587}
          />
          <mesh
            name="Sphere018"
            castShadow
            receiveShadow
            geometry={nodes.Sphere018.geometry}
            material={materials.Pink}
            position={[-0.005, 0.733, 0]}
            scale={0.424}
          />
          <mesh
            name="Sphere019"
            castShadow
            receiveShadow
            geometry={nodes.Sphere019.geometry}
            material={materials.Pink}
            position={[-0.005, -0.733, 0]}
            scale={0.438}
          />
          <mesh
            name="Sphere022"
            castShadow
            receiveShadow
            geometry={nodes.Sphere022.geometry}
            material={materials.Pink}
            position={[0.729, 0, 0]}
            scale={0.413}
          />
          <mesh
            name="Sphere023"
            castShadow
            receiveShadow
            geometry={nodes.Sphere023.geometry}
            material={materials.Pink}
            position={[-0.005, 0, 0.733]}
            scale={0.453}
          />
          <mesh
            name="Sphere024"
            castShadow
            receiveShadow
            geometry={nodes.Sphere024.geometry}
            material={materials.Pink}
            position={[-0.005, 0, -0.733]}
            scale={0.44}
          />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/FCC.gltf");
