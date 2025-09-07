import { Canvas } from '@react-three/fiber'
import { OrbitControls, Text, Sparkles, Shadow, ContactShadows, Billboard, Environment, BakeShadows } from '@react-three/drei'
import { Physics } from '@react-three/cannon'
import { createXRStore, noEvents, useXRControllerLocomotion, XR, XROrigin, PointerEvents, XRLayer } from '@react-three/xr'
import { useRef, Suspense , useState} from 'react'
import { useNavigate } from 'react-router-dom';

import { Cursor } from '../helpers/Drag.jsx'
import { Mug, Chair, Table, Lamp } from '../components/Furniture.jsx'
import  Floor  from '../components/Floor.jsx'
import BCC from '../assets/BCC.jsx'
import FCC from '../assets/FCC.jsx'
import HCP from '../assets/HCP.jsx'
import './Page.css'



import { useCompoundBody } from "@react-three/cannon";
import { LayerMaterial, Depth } from 'lamina'
import * as THREE from 'three'

const store = createXRStore({
  hand: { touchPointer: false },
  secondaryInputSources: true,
  foveation: 0
})

const radius = 6.0
const angleInRadians = (angleInDegrees) => (angleInDegrees * Math.PI) / 180;
const bccPosition = [radius * Math.cos(angleInRadians(0)),1.6,radius * Math.sin(angleInRadians(0))]
const fccPosition = [radius * Math.cos(angleInRadians(120)),1.6,radius * Math.sin(angleInRadians(120))]
const hcpPosition = [radius * Math.cos(angleInRadians(240)) -1.0,1.6,radius * Math.sin(angleInRadians(240)) + 2.5]
const initialBCCPosition = bccPosition;
export default function App() {
  const navigate = useNavigate();

  return (
    <>

      <button
        style={{position: 'absolute',zIndex: 10000,background: 'black',borderRadius: '0.5rem',border: 'none',
          fontWeight: 'bold',color: 'white',padding: '1rem 2rem',cursor: 'pointer',fontSize: '1.5rem',top: '1rem',
          left: '40%',boxShadow: '0px 0px 20px rgba(0,0,0,1)',transform: 'translate(-50%, 0)',
        }}
        onClick={() => store.enterVR()}
      >
        Enter VR
      </button>

      <button
        style={{position: 'absolute',zIndex: 10000,background: 'black',borderRadius: '0.5rem',border: 'none',
          fontWeight: 'bold',color: 'white',padding: '1rem 2rem',cursor: 'pointer',fontSize: '1.5rem',top: '1rem',
          left: '60%',boxShadow: '0px 0px 20px rgba(0,0,0,1)',transform: 'translate(-50%, 0)',
        }}
        onClick={() => store.enterAR()}
      >
        Enter AR
      </button>

      <button
        style={{position: 'absolute',zIndex: 10000,background: 'black',borderRadius: '0.5rem',border: 'none',
          fontWeight: 'bold',color: 'white',padding: '1rem 2rem',cursor: 'pointer',fontSize: '1.5rem',bottom: '1rem',
          left: '50%',boxShadow: '0px 0px 20px rgba(0,0,0,1)',transform: 'translate(-50%, 0)',
        }}
        onClick={() => navigate('/target-page')}
      >
        BCC
      </button>

      <button
        style={{position: 'absolute',zIndex: 10000,background: 'black',borderRadius: '0.5rem',border: 'none',
          fontWeight: 'bold',color: 'white',padding: '1rem 2rem',cursor: 'pointer',fontSize: '1.5rem',bottom: '1rem',
          left: '30%',boxShadow: '0px 0px 20px rgba(0,0,0,1)',transform: 'translate(-50%, 0)',
        }}
        onClick={() => navigate('/target-page')}
      >
        FCC
      </button>

      <button
        style={{position: 'absolute',zIndex: 10000,background: 'black',borderRadius: '0.5rem',border: 'none',
          fontWeight: 'bold',color: 'white',padding: '1rem 2rem',cursor: 'pointer',fontSize: '1.5rem',bottom: '1rem',
          left: '70%',boxShadow: '0px 0px 20px rgba(0,0,0,1)',transform: 'translate(-50%, 0)',
        }}
        onClick={() => navigate('/target-page')}
      >
        HCP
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
          <Sparkles color= {'lightblue'} count={10000} scale={1000 * 2} size={7} speed={1.0} />
          {/* <XRLayer onPointerDown={() => navigate('/target-page')} color = 'blue' shape = 'quad' position={[0,0,0]} /> */}
          <ambientLight intensity={1.2} />
          <pointLight position={[-20, -5, -20]} color="red" />
          <Suspense>
            <Physics allowSleep={false} iterations={25} gravity={[0, 0, 0]}>
              <Cursor/>
              {/* <Guy rotation={[-Math.PI / 3, 0, 0]} /> */}
              <Floor position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]} />
              {/* <Chair position={[0, 0, -2.52]} /> 
               <Table position={[8, 0, 0]} />
              <Mug position={[8, 3, 0]} /> */}
              <Lamp position={[0, 15, 0]} />
              <BCC animate={false} position = {bccPosition} scale={1}/>
              <FCC animate={false} position = {fccPosition} scale={1}/>
              <HCP animate={false} position = {hcpPosition} scale={1}/>
            </Physics>
          </Suspense>
          <group position={[0, -5, 0]}>
            <ControlledXROrigin />
          </group>
        </XR>

      </Canvas>
    </>
  )
}

function ControlledXROrigin() {
  const ref = useRef(null)
  useXRControllerLocomotion(ref, { speed: 10, enabled: !!ref.current });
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