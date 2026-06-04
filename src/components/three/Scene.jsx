import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Sparkles,
} from "@react-three/drei";

import { EffectComposer, Bloom } from "@react-three/postprocessing";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

import Model from "./Model";

gsap.registerPlugin(ScrollTrigger);

function CameraParallax() {
  const { camera, mouse } = useThree();

  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      mouse.x * 0.8,
      0.03
    );

    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      1 + mouse.y * 0.5,
      0.03
    );
  });

  return null;
}

export default function Scene() {
  const modelRef = useRef();

  useGSAP(() => {
    if (!modelRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    tl.to(modelRef.current.rotation, {
      y: Math.PI / 2,
      x: 0.2,
    });

    tl.to(modelRef.current.position, {
      x: -2,
      y: 1,
    });

    tl.to(modelRef.current.rotation, {
      y: Math.PI,
      x: 0.5,
    });

    tl.to(modelRef.current.position, {
      x: 2,
      y: -1,
    });

    tl.to(modelRef.current.rotation, {
      y: Math.PI * 1.5,
      x: 0,
    });

    tl.to(modelRef.current.position, {
      x: 0,
      y: 0,
    });
  }, []);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
      }}
      camera={{
        position: [0, 1, 6],
        fov: 45,
      }}
    >
      {/* HDRI */}
      <Environment preset="studio" />

      {/* Lights */}
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={3}
        castShadow
      />

      {/* Blue Accent */}
      <pointLight
        position={[5, 3, 3]}
        intensity={2}
        color="#4f46e5"
      />

      {/* Pink Accent */}
      <pointLight
        position={[-5, 3, 3]}
        intensity={2}
        color="#ec4899"
      />

      {/* Camera Parallax */}
      <CameraParallax />

      {/* Model */}
      <Model ref={modelRef} />

      {/* Particles */}
      <Sparkles
        count={100}
        scale={20}
        size={2}
        speed={0.3}
      />

      {/* Ground Shadow */}
      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.4}
        scale={20}
        blur={2}
        far={5}
      />

      {/* Bloom */}
      <EffectComposer>
        <Bloom
          intensity={0.6}
          luminanceThreshold={0.2}
          mipmapBlur
        />
      </EffectComposer>

      {/* Controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        autoRotate={false}
        enablePan={false}
        minDistance={4}
        maxDistance={10}
      />
    </Canvas>
  );
}