import { forwardRef } from "react";
import { useGLTF, Center, Bounds } from "@react-three/drei";

const Model = forwardRef((props, ref) => {
  const { scene } = useGLTF("/models/anime.glb");

  return (
    <Bounds fit clip observe margin={1.2}>
      <Center>
        <primitive
          ref={ref}
          object={scene}
          scale={1.5}
        />
      </Center>
    </Bounds>
  );
});

export default Model;

useGLTF.preload("/models/anime.glb");