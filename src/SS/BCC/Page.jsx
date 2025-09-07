import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text, Sparkles, Billboard, Environment, BakeShadows } from '@react-three/drei'
import { Physics, usePlane } from '@react-three/cannon'
import {  createXRStore, noEvents, useXRControllerLocomotion, XR, XROrigin, PointerEvents, XRLayer } from '@react-three/xr'
import { useRef, Suspense , useState} from 'react'
import { useNavigate } from 'react-router-dom';

import { Cursor } from '../../helpers/Drag.jsx'
import { Lamp } from '../../components/Furniture.jsx'
import  Floor  from '../../components/Floor.jsx'
import BCC from '../../assets/BCC.jsx'

import './Page.css'



import { LayerMaterial, Depth } from 'lamina'
import * as THREE from 'three'


const store = createXRStore({
  hand: { touchPointer: false },
  secondaryInputSources: true,
  foveation: 0
})

const radius = 10.0
const angleInRadians = (angleInDegrees) => (angleInDegrees * Math.PI) / 180;
const bccPosition = [radius * Math.cos(angleInRadians(10)),2.6,radius * Math.sin(angleInRadians(10))]


const initialBCCPosition = bccPosition;

export default function App1() {
        const [isBCCVisible, setBCCVisible] = useState(false);
        const [bccPositions, setBCCPositions] = useState([initialBCCPosition]); // State to store positions of BCCs
        const addBCC = (axis, direction) => {
          // Calculate the new position along the given axis
          const lastPosition = bccPositions[bccPositions.length - 1];
          const newPosition = [...lastPosition];
        
          if (axis === 'X') newPosition[0] += direction * 2; // Add along X axis
          if (axis === 'Y') newPosition[1] += direction * 2; // Add along Y axis
          if (axis === 'Z') newPosition[2] += direction * 2; // Add along Z axis
        
          setBCCPositions([...bccPositions, newPosition]); // Add the new position to the state
        };
  return (
    <>
      <button
        style={{position: 'absolute',zIndex: 10000,background: 'black',borderRadius: '0.5rem',border: 'none',
          fontWeight: 'bold',color: 'white',padding: '1rem 2rem',cursor: 'pointer',fontSize: '1.5rem',bottom: '1rem',
          left: '40%',boxShadow: '0px 0px 20px rgba(0,0,0,1)',transform: 'translate(-50%, 0)',
        }}
        onClick={() => store.enterVR()}
      >
        Enter VR
      </button>
      
      <button
        style={{position: 'absolute',zIndex: 10000,background: 'black',borderRadius: '0.5rem',border: 'none',
          fontWeight: 'bold',color: 'white',padding: '1rem 2rem',cursor: 'pointer',fontSize: '1.5rem',bottom: '1rem',
          left: '60%',boxShadow: '0px 0px 20px rgba(0,0,0,1)',transform: 'translate(-50%, 0)',
        }}
        onClick={() => store.enterAR()}
      >
        Enter AR
      </button>

      <Canvas
        onPointerMissed={() => console.log('missed')}
        dpr={[1, 2]}
        shadows
        events={noEvents}
        camera={{ position: [-40, 40, 40], fov: 25 }}
      >
        <PointerEvents />
        <OrbitControls />

        <XR store={store}>
          <color attach="background" args={['#171720']} />
          <fog attach="fog" args={['#171720', 60, 90]} />
          
          <Text onPointerDown={() => setBCCVisible((prev) => !prev)} scale={1.0} color="white" position={[0.0, 0.0, 0.0]}>
            BCC
          </Text>
          {isBCCVisible && (
          <>
            {/* Axes for positive directions */}
            <Text onPointerDown={() => addBCC('X', 1)} scale={1.0} color="red" position={[2, 0, 0]}>
              +X
            </Text>
            <Text onPointerDown={() => addBCC('Y', 1)} scale={1.0} color="green" position={[0, 2, 0]}>
              +Y
            </Text>
            <Text onPointerDown={() => addBCC('Z', 1)} scale={1.0} color="blue" position={[0, 0, 2]}>
              +Z
            </Text>

            {/* Axes for negative directions */}
            <Text onPointerDown={() => addBCC('X', -1)} scale={1.0} color="red" position={[-2, 0, 0]}>
              -X
            </Text>
            <Text onPointerDown={() => addBCC('Y', -1)} scale={1.0} color="green" position={[0, -2, 0]}>
              -Y
            </Text>
            <Text onPointerDown={() => addBCC('Z', -1)} scale={1.0} color="blue" position={[0, 0, -2]}>
              -Z
            </Text>
          
          </>
        )}

          <ambientLight intensity={1.2} />
          <pointLight position={[-20, -5, -20]} color="red" />
          <Suspense>
            <Physics allowSleep={false} iterations={25} gravity={[0, -10, 0]}>
              <Cursor/>
              <Floor position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]} />
               {/* <Table position={[8, 0, 0]} /> */}
              <Lamp position={[0, 15, 0]} />
              {bccPositions.map((pos, index) => (
              <BCC key={index} animate={false} position={pos} scale={1} />
            ))}

            </Physics>
          </Suspense>
          <group position={[10,-10,14]} >
            <ControlledXROrigin />
          </group>
        </XR>
      </Canvas>
    </>
  )
}

function ControlledXROrigin() {
  const ref = useRef(null)
  useXRControllerLocomotion(ref, { speed: 10 })
  return <XROrigin ref={ref} scale={10} />
}

const Glow = ({ color, scale = 0.5, near = -2, far = 1.4 }) => (
  <Billboard>
    <mesh>
      <circleGeometry args={[2 * scale, 16]} />
      <LayerMaterial
        transparent
        depthWrite={false}
        blending={THREE.CustomBlending}
        blendEquation={THREE.AddEquation}
        blendSrc={THREE.SrcAlphaFactor}
        blendDst={THREE.DstAlphaFactor}>
        <Depth colorA={color} colorB="black" alpha={1} mode="normal" near={near * scale} far={far * scale} origin={[0, 0, 0]} />
        <Depth colorA={color} colorB="black" alpha={0.5} mode="add" near={-40 * scale} far={far * 1.2 * scale} origin={[0, 0, 0]} />
        <Depth colorA={color} colorB="black" alpha={1} mode="add" near={-15 * scale} far={far * 0.7 * scale} origin={[0, 0, 0]} />
        <Depth colorA={color} colorB="black" alpha={1} mode="add" near={-10 * scale} far={far * 0.68 * scale} origin={[0, 0, 0]} />
      </LayerMaterial>
    </mesh>
  </Billboard>
)

// import * as THREE from 'three'
// import { Canvas } from '@react-three/fiber'
// import { Sparkles, Shadow, ContactShadows, Billboard, Environment, BakeShadows, OrbitControls } from '@react-three/drei'
// import { LayerMaterial, Depth } from 'lamina'
// import { createXRStore, noEvents, useXRControllerLocomotion, XR, XROrigin, PointerEvents, XRLayer } from '@react-three/xr'
// import { useRef, Suspense } from 'react'
// import { Cursor, useDragConstraint } from '../../helpers/Drag.jsx'
// import { Physics } from '@react-three/cannon'
// import  Floor  from '../../components/Floor.jsx'
// import { useCompoundBody } from "@react-three/cannon";

// const store = createXRStore({
//   hand: { touchPointer: false },
//   secondaryInputSources: true,
//   foveation: 0
// })

// export default function App1() {
//   return (
// <>
// <button
//         style={{position: 'absolute',zIndex: 10000,background: 'black',borderRadius: '0.5rem',border: 'none',
//           fontWeight: 'bold',color: 'white',padding: '1rem 2rem',cursor: 'pointer',fontSize: '1.5rem',bottom: '1rem',
//           left: '40%',boxShadow: '0px 0px 20px rgba(0,0,0,1)',transform: 'translate(-50%, 0)',
//         }}
//         onClick={() => store.enterVR()}
//       >
//         Enter VR
//       </button>
// <Canvas camera={{ position: [0, 0, 12], fov: 30 }}>
//   <PointerEvents />
//   <OrbitControls autoRotateSpeed={0.85} zoomSpeed={0.75} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 2.55} />
//   <XR store={store}>
//     <hemisphereLight intensity={0.5} color="white" groundColor="black" />
//     <color attach="background" args={['#171720']} />
//     <fog attach="fog" args={['#171720', 60, 90]} />
//     <Suspense>
//        <Physics allowSleep={false} iterations={25} gravity={[0, -10, 0]}>
//            <Cursor/>
//            <Sphere color="white" amount={50} emissive="green" glow="lightgreen" position={[2, 2, -1]} />
//            <Sphere color="white" amount={30} emissive="purple" glow="#ff90f0" size={0.5} position={[-1.5, 0.5, -2]} />
//            <Sphere color="lightpink" amount={20} emissive="orange" glow="#ff9f50" size={0.25} position={[-1, 0.25, 1]} />
//           <Floor position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]} />
//        </Physics>
//     </Suspense>
//   </XR>

//   </Canvas>
//   </>
//   )
// }

// export function Sphere ({ size = 1, amount = 50, color = 'white', emissive, glow, ...props }){
// const [sphere] = useCompoundBody(() => ({
//     mass: 1, 
//     shapes: [
//       { type: "Sphere", position: [0, 0, 0], args: [1] },
//     ],
//     ...props,
//   }));
//   const bind = useDragConstraint(sphere);

//   return (
//   <mesh ref={sphere} {...bind} dispose={null}>
//     <sphereGeometry args={[size, 64, 64]} />
//     <meshPhysicalMaterial roughness={2} color={color} emissive={emissive || color} envMapIntensity={0.2} />
//     <Glow scale={size * 1.2} near={-25} color={glow || emissive || color} />
//     <Sparkles count={amount} scale={size * 2} size={6} speed={0.4} />
//     {/* <Shadow rotation={[-Math.PI / 2, 0, 0]} scale={size * 1.5} position={[0, -size, 0]} color="black" opacity={1} /> */}
//   </mesh>
//   )
// }

// const Glow = ({ color, scale = 0.5, near = -2, far = 1.4 }) => (
//   <Billboard>
//     <mesh>
//       <circleGeometry args={[2 * scale, 16]} />
//       <LayerMaterial
//         transparent
//         depthWrite={false}
//         blending={THREE.CustomBlending}
//         blendEquation={THREE.AddEquation}
//         blendSrc={THREE.SrcAlphaFactor}
//         blendDst={THREE.DstAlphaFactor}>
//         <Depth colorA={color} colorB="black" alpha={1} mode="normal" near={near * scale} far={far * scale} origin={[0, 0, 0]} />
//         <Depth colorA={color} colorB="black" alpha={0.5} mode="add" near={-40 * scale} far={far * 1.2 * scale} origin={[0, 0, 0]} />
//         <Depth colorA={color} colorB="black" alpha={1} mode="add" near={-15 * scale} far={far * 0.7 * scale} origin={[0, 0, 0]} />
//         <Depth colorA={color} colorB="black" alpha={1} mode="add" near={-10 * scale} far={far * 0.68 * scale} origin={[0, 0, 0]} />
//       </LayerMaterial>
//     </mesh>
//   </Billboard>
// )


