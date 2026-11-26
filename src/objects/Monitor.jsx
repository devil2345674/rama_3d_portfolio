import { Text } from '@react-three/drei';

function Screen({ position, rotation = [0, 0, 0], title }) {
  return (
    <group position={position} rotation={rotation}>

      {/* Monitor frame */}
      <mesh>
        <boxGeometry args={[2.2, 1.35, 0.12]} />
        <meshStandardMaterial
          color="#101016"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Screen */}
      <mesh position={[0, 0, 0.067]}>
        <planeGeometry args={[2.05, 1.2]} />
        <meshBasicMaterial color="#080b12" />
      </mesh>

      {/* Screen heading */}
      <Text
        position={[0, 0.38, 0.075]}
        fontSize={0.13}
        color="#ff174f"
        anchorX="center"
      >
        {title}
      </Text>

      {/* Code lines */}
      {Array.from({ length: 5 }).map((_, index) => (
        <mesh
          key={index}
          position={[-0.55, 0.1 - index * 0.16, 0.078]}
        >
          <boxGeometry
            args={[0.7 + (index % 2) * 0.25, 0.025, 0.008]}
          />
          <meshBasicMaterial color="#ff315c" />
        </mesh>
      ))}

      {/* Monitor stand */}
      <mesh position={[0, -0.82, -0.02]}>
        <boxGeometry args={[0.12, 0.5, 0.12]} />
        <meshStandardMaterial color="#55555e" />
      </mesh>

      <mesh position={[0, -1.08, 0]}>
        <boxGeometry args={[0.7, 0.06, 0.4]} />
        <meshStandardMaterial color="#33333b" />
      </mesh>

    </group>
  );
}

export default function Monitor() {
  return (
    <group position={[0, 0, -0.45]}>

      <Screen
        position={[-1.2, 1.05, 0]}
        rotation={[0, 0.06, 0]}
        title="SYSTEM TERMINAL"
      />

      <Screen
        position={[1.2, 1.05, 0]}
        rotation={[0, -0.06, 0]}
        title="DEVELOPMENT"
      />

    </group>
  );
}
