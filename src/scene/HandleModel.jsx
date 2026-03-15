import { useGLTF } from '@react-three/drei'

const handlePaths = {
  handle1: '/models/handle1.glb',
  handle2: '/models/handle2.glb',
  handle3: '/models/handle3.glb',
  handle4: '/models/handle4.glb',
}

useGLTF.preload('/models/handle1.glb')
useGLTF.preload('/models/handle2.glb')
useGLTF.preload('/models/handle3.glb')
useGLTF.preload('/models/handle4.glb')

export default function HandleModel({ activeHandle = 'handle1', ...props }) {
  const path = handlePaths[activeHandle] || handlePaths.handle1
  const { scene } = useGLTF(path)

  return <primitive object={scene.clone()} {...props} />
}