import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import {
  Bounds,
  Center,
  Environment,
  Lightformer,
  OrbitControls,
} from '@react-three/drei'
import SimpleDoor from './SimpleDoor'
import HandleModel from './HandleModel'

export default function PreviewCanvas({
  activeHandle = 'handle1',
  frameFinish = 'silver',
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      style={{ width: '100%', height: '100%' }}
      camera={{ position: [0, 0.96, 3.9], fov: 30 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
    >
      <color attach="background" args={['#ffffff']} />

      <ambientLight intensity={0.3} />
      <hemisphereLight
        intensity={0.34}
        color="#ffffff"
        groundColor="#dfe7f1"
      />
      <directionalLight position={[0.4, 1.9, 7]} intensity={0.95} />
      <directionalLight
        castShadow
        position={[4.8, 6.3, 5.4]}
        intensity={1.2}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.00005}
      />
      <directionalLight position={[-4, 2.8, 3.2]} intensity={0.58} />
      <directionalLight position={[0, 3.5, -4.5]} intensity={0.36} />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={4.8}
          color="#ffffff"
          position={[0, 1.8, 6.4]}
          scale={[9.5, 3.6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={5.6}
          color="#ffffff"
          position={[0, 5, 4]}
          scale={[11, 4.2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.4}
          color="#dce9ff"
          position={[-5.5, 1.9, 2.4]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffffff"
          position={[5.8, 1.2, 2.2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[7.2, 2.8, 1]}
        />
      </Environment>

      <Bounds fit clip observe margin={1.02}>
        <Center>
          <group>
            <SimpleDoor
  frameFinish={frameFinish}
  scale={2.9}
  rotation={[0, 0.12, 0]}
/>
            <HandleModel
              activeHandle={activeHandle}
              scale={2.9}
              rotation={[0, 0.12, 0]}
            />
          </group>
        </Center>
      </Bounds>

      <OrbitControls
  makeDefault
  enableDamping
  dampingFactor={0.08}
  rotateSpeed={0.65}
  zoomSpeed={0.75}
  minDistance={2.8}
  maxDistance={5.5}
  minAzimuthAngle={-Math.PI}
  maxAzimuthAngle={Math.PI}
  minPolarAngle={Math.PI * 0.38}
  maxPolarAngle={Math.PI * 0.62}
  enablePan={false}
  enableZoom={false}
/>
    </Canvas>
  )
}