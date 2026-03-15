import { useGLTF } from '@react-three/drei'

export default function HandleOne(props) {
  const { scene } = useGLTF('/models/handle1.glb')

  return <primitive object={scene.clone()} {...props} />
}

useGLTF.preload('/models/handle1.glb')