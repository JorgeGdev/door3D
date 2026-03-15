import { FrontSide } from 'three'
import { useGLTF } from '@react-three/drei'
import { frameFinishOptions } from '../data/frameFinishOptions'

export default function SimpleDoor({ frameFinish = 'silver', ...props }) {
  const { nodes } = useGLTF('/models/simpleDoor.glb')

  const selectedFinish =
    frameFinishOptions.find((finish) => finish.id === frameFinish) ||
    frameFinishOptions[0]

  return (
    <group {...props} dispose={null}>
      <mesh
        geometry={nodes.Box001.geometry}
        position={[0, 1.113, 0]}
        scale={[1, 1.026, 1]}
      >
        <meshPhysicalMaterial
          color="#f7fbff"
          metalness={0}
          roughness={0.01}
          transmission={1}
          thickness={0.05}
          ior={1.18}
          envMapIntensity={0.5}
          attenuationColor="#ffffff"
          attenuationDistance={50}
          clearcoat={0.28}
          clearcoatRoughness={0.06}
          side={FrontSide}
          depthWrite={false}
        />
      </mesh>

      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Box002.geometry}
        position={[0, 1.109, 0.002]}
        scale={[1.015, 0.952, 0.036]}
      >
        <meshPhysicalMaterial
          color={selectedFinish.color}
          metalness={1}
          roughness={0.22}
          envMapIntensity={2}
          clearcoat={0.55}
          clearcoatRoughness={0.14}
        />
      </mesh>

      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cylinder_1003.geometry}
        position={[-0.362, 1.144, -0.007]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={1.198}
      >
        <meshPhysicalMaterial
          color="#8f9aa8"
          metalness={1}
          roughness={0.16}
          envMapIntensity={2.2}
          clearcoat={0.72}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </group>
  )
}

useGLTF.preload('/models/simpleDoor.glb')