
import { usePlane } from '@react-three/cannon'

function Floor(props) {
    const [ref] = usePlane(() => ({ type: 'Static', ...props }))
    return (
      <mesh ref={ref} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshPhongMaterial
          color="#878790"
          blur={[400, 400]}
          resolution={1024}
          mixBlur={1}
          mixStrength={3}
          depthScale={1}
          minDepthThreshold={0.85}
          metalness={0}
          roughness={1}
        />
      </mesh>
    )
  }

export default Floor;
