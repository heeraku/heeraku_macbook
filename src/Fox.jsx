import { useAnimations, useGLTF } from '@react-three/drei'
import { useEffect, useState } from 'react'

export default function Fox()
{

  const fox = useGLTF('/Fox/glTF/Fox.gltf')
  const animations = useAnimations(fox.animations, fox.scene)

  const [isMove, setIsMove] = useState(false);


  useEffect(()=>{
    if(isMove){
      const action = animations.actions["Walk"];
      action
        .reset()
        .fadeIn(0.5)
        .play()

      return () => {
        action.fadeOut(0.5)
      }
    }
    return
  },[isMove])


  return <primitive
    object={fox.scene}
    scale={0.005}
    position={ [-2.6, 1, 2.5] }
    rotation-y={0.3}
    onClick={()=>{setIsMove(true)}}
  />

}

// useGLTF.preload('./Fox/glTF-Binary/Fox.glb')