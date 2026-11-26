export default function Desk() {
  return (
    <group position={[0, -1.5, 0]}>

      {/* Desk top */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[6, 0.18, 2.2]} />
        <meshStandardMaterial
          color="#17171d"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Desk front neon line */}
      <mesh position={[0, 0.69, 1.11]}>
        <boxGeometry args={[5.9, 0.035, 0.035]} />
        <meshBasicMaterial color="#ff003c" />
      </mesh>

      {/* Left leg */}
      <mesh position={[-2.5, -0.8, 0]}>
        <boxGeometry args={[0.15, 1.6, 0.15]} />
        <meshStandardMaterial color="#33333b" />
      </mesh>

      {/* Right leg */}
      <mesh position={[2.5, -0.8, 0]}>
        <boxGeometry args={[0.15, 1.6, 0.15]} />
        <meshStandardMaterial color="#33333b" />
      </mesh>

      {/* Neon side lights */}
      <pointLight
        position={[0, 0.2, 1]}
        color="#ff003c"
        intensity={4}
      />

    </group>
  );
}
