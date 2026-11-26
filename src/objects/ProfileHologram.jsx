import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text, Html } from "@react-three/drei";
import * as THREE from "three";

export default function ProfileHologram() {
  const outerRing = useRef();
  const innerRing = useRef();

  useFrame((state, delta) => {
    if (outerRing.current) {
      outerRing.current.rotation.z += delta * 0.35;
    }

    if (innerRing.current) {
      innerRing.current.rotation.z -= delta * 0.5;
    }
  });

  return (
    <group position={[0, 1.8, -2]}>

      <Float
        speed={1.5}
        rotationIntensity={0.08}
        floatIntensity={0.25}
      >

        {/* Outer Holographic Ring */}
        <mesh ref={outerRing}>
          <torusGeometry args={[1.35, 0.035, 16, 120]} />

          <meshBasicMaterial
            color="#ff003c"
          />
        </mesh>

        {/* Inner Ring */}
        <mesh ref={innerRing}>
          <torusGeometry args={[1.15, 0.018, 16, 120]} />

          <meshBasicMaterial
            color="#ff5577"
          />
        </mesh>

        {/* Profile Placeholder Circle */}
        <mesh position={[0, 0, -0.08]}>
          <circleGeometry args={[1.05, 64]} />

          <meshBasicMaterial
            color="#160813"
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Placeholder Initials */}
        <Text
          position={[0, 0, 0.05]}
          fontSize={0.65}
          color="#ff174f"
          anchorX="center"
          anchorY="middle"
        >
          RG
        </Text>

        {/* Name */}
        <Text
          position={[0, -1.75, 0]}
          fontSize={0.22}
          color="white"
          anchorX="center"
        >
          RAMA SUBRAHMANYAM GUTTULA
        </Text>

        {/* Professional Title */}
        <Text
          position={[0, -2.1, 0]}
          fontSize={0.13}
          color="#ff5577"
          anchorX="center"
        >
          FULL STACK DEVELOPER | AI ENTHUSIAST
        </Text>

        {/* Status */}
        <Text
          position={[0, -2.45, 0]}
          fontSize={0.11}
          color="#00ff99"
          anchorX="center"
        >
          ● AVAILABLE FOR OPPORTUNITIES
        </Text>

      </Float>

    </group>
  );
}