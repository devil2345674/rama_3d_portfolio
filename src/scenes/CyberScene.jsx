import { useFrame, Canvas } from '@react-three/fiber';
import {
  Stars,
  Sparkles,
  Float
} from '@react-three/drei';
import CameraController from "./CameraController";
import { useRef } from 'react';
import Workstation from '../objects/Workstation';
import Technology from "../objects/Technology";
import FloatingParticles from "../objects/FloatingParticles";

function Room() {
  return (
    <group>

      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.55, 0]}
      >
        <planeGeometry args={[30, 30]} />

        <meshStandardMaterial
          color="#09090e"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 3, -4]}>
        <boxGeometry args={[18, 10, 0.3]} />

        <meshStandardMaterial color="#101016" />
      </mesh>

      {/* Side walls */}
      <mesh position={[-9, 3, 0]}>
        <boxGeometry args={[0.3, 10, 8]} />
        <meshStandardMaterial color="#0b0b12" />
      </mesh>

      <mesh position={[9, 3, 0]}>
        <boxGeometry args={[0.3, 10, 8]} />
        <meshStandardMaterial color="#0b0b12" />
      </mesh>

      {/* Neon wall lines */}
      {[-3, 0, 3].map((x) => (
        <mesh key={x} position={[x, 2.5, -3.8]}>
          <boxGeometry args={[0.035, 5, 0.04]} />
          <meshBasicMaterial color="#ff003c" />
        </mesh>
      ))}

      {/* Floor neon grid */}
      <gridHelper
        args={[30, 40, '#ff174f', '#32101b']}
        position={[0, -1.5, 0]}
      />

      {/* Ceiling light */}
      <pointLight
        position={[0, 5, 0]}
        color="#ff003c"
        intensity={12}
      />

    </group>
  );
}

function CameraMovement() {
  const cameraRef = useRef();

  useFrame(({ camera, pointer }) => {
    camera.position.x +=
      (pointer.x * 0.8 - camera.position.x) * 0.025;

    camera.position.y +=
      (2 + pointer.y * 0.4 - camera.position.y) * 0.025;

    camera.lookAt(0, 0.5, 0);
  });

  return null;
}

function Environment() {
  return (
    <>
      <color attach="background" args={['#030306']} />

      <ambientLight intensity={0.7} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={2}
      />

      <pointLight
        position={[0, 2, 3]}
        color="#ff003c"
        intensity={25}
      />

      <Room />

      <Workstation />

      <Stars
        radius={60}
        depth={40}
        count={1200}
        factor={3}
        fade
      />

      <Sparkles
        count={100}
        scale={15}
        size={2}
        speed={0.3}
        color="#ff174f"
      />

      <CameraMovement />
    </>
  );
}

export default function CyberScene() {
  return (
    <Canvas
      camera={{
        position: [0, 2, 11],
        fov: 45
      }}
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
    >
      <Environment />
      <CameraController />
      <Workstation />
      <Technology />
      <FloatingParticles />
    </Canvas>
  );
}
