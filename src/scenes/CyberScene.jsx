import { Canvas } from "@react-three/fiber";
import {
  Stars,
  Sparkles,
  Float,
  Text
} from "@react-three/drei";

import CameraController from "./CameraController";

import Workstation from "../objects/Workstation";
import Technology from "../objects/Technology";
import FloatingParticles from "../objects/FloatingParticles";
import ProfileHologram from "../objects/ProfileHologram";

// ===================================
// CYBERPUNK ROOM
// ===================================

function CyberpunkRoom() {
  return (
    <group>

      {/* Main Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.55, 0]}
      >
        <planeGeometry args={[30, 30]} />

        <meshStandardMaterial
          color="#08080d"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 3, -4]}>
        <boxGeometry args={[18, 10, 0.3]} />

        <meshStandardMaterial
          color="#0b0b14"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-9, 3, 0]}>
        <boxGeometry args={[0.3, 10, 8]} />

        <meshStandardMaterial color="#090911" />
      </mesh>

      {/* Right Wall */}
      <mesh position={[9, 3, 0]}>
        <boxGeometry args={[0.3, 10, 8]} />

        <meshStandardMaterial color="#090911" />
      </mesh>

      {/* Neon Vertical Wall Lights */}
      {[-7, -4, 0, 4, 7].map((x, index) => (
        <mesh
          key={index}
          position={[x, 2.5, -3.8]}
        >
          <boxGeometry args={[0.035, 6, 0.05]} />

          <meshBasicMaterial color="#ff003c" />
        </mesh>
      ))}

      {/* Neon Horizontal Wall Lights */}
      {[-1, 5].map((y, index) => (
        <mesh
          key={index}
          position={[0, y, -3.78]}
        >
          <boxGeometry args={[16, 0.025, 0.05]} />

          <meshBasicMaterial color="#ff174f" />
        </mesh>
      ))}

      {/* Side Wall Neon Panels */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 8.8, 2, 0]}>
          <mesh>
            <boxGeometry args={[0.04, 5, 5]} />

            <meshBasicMaterial
              color="#27000d"
              wireframe
            />
          </mesh>
        </group>
      ))}

      {/* Floor Neon Grid */}
      <gridHelper
        args={[30, 50, "#ff003c", "#250914"]}
        position={[0, -1.5, 0]}
      />

      {/* Floor Neon Rails */}
      {[-7, 7].map((x) => (
        <mesh
          key={x}
          position={[x, -1.48, 0]}
        >
          <boxGeometry args={[0.04, 0.025, 16]} />

          <meshBasicMaterial color="#ff003c" />
        </mesh>
      ))}

      {/* Ceiling Beams */}
      {[-5, 0, 5].map((x) => (
        <mesh
          key={x}
          position={[x, 7.8, 0]}
        >
          <boxGeometry args={[0.08, 0.08, 8]} />

          <meshBasicMaterial color="#ff003c" />
        </mesh>
      ))}

      {/* Ceiling Light */}
      <pointLight
        position={[0, 7, 0]}
        color="#ff003c"
        intensity={18}
        distance={18}
      />

      {/* Red Ambient Lighting */}
      <pointLight
        position={[-6, 2, 1]}
        color="#ff003c"
        intensity={12}
        distance={15}
      />

      {/* Purple Accent Lighting */}
      <pointLight
        position={[6, 3, -2]}
        color="#7800ff"
        intensity={10}
        distance={15}
      />

      {/* Cyan Accent Lighting */}
      <pointLight
        position={[0, 3, 4]}
        color="#00d9ff"
        intensity={5}
        distance={12}
      />

      {/* Holographic Room Label */}
      <Float
        speed={2}
        rotationIntensity={0.1}
        floatIntensity={0.2}
      >
        <Text
          position={[0, 6, -3.7]}
          fontSize={0.35}
          color="#ff174f"
          anchorX="center"
        >
          R G  //  DIGITAL SPACE
        </Text>
      </Float>

    </group>
  );
}

// ===================================
// ENVIRONMENT
// ===================================

function Environment() {
  return (
    <>
      {/* Background */}
      <color attach="background" args={["#030306"]} />

      {/* Atmospheric Fog */}
      <fog
        attach="fog"
        args={["#08020a", 12, 35]}
      />

      {/* Ambient Lighting */}
      <ambientLight intensity={0.6} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={1.5}
      />

      {/* Main Neon Light */}
      <pointLight
        position={[0, 2, 3]}
        color="#ff003c"
        intensity={20}
        distance={20}
      />

      {/* Cyberpunk Room */}
      <CyberpunkRoom />

      {/* Workstation */}
      <Workstation />

      {/* Stars */}
      <Stars
        radius={60}
        depth={40}
        count={1200}
        factor={3}
        fade
      />

      {/* Red Floating Particles */}
      <Sparkles
        count={100}
        scale={15}
        size={2}
        speed={0.3}
        color="#ff174f"
      />

    </>
  );
}

// ===================================
// MAIN SCENE
// ===================================

export default function CyberScene() {
  return (
    <Canvas
      camera={{
        position: [0, 2, 11],
        fov: 45
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        powerPreference: "high-performance"
      }}
    >

      <Environment />

      {/* Camera Controller */}
      <CameraController />

      {/* Interactive Technology Objects */}
      <Technology />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Profile Hologram */}
      <ProfileHologram />

    </Canvas>
  );
}