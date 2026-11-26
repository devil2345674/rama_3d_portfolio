export default function Keyboard() {
  return (
    <group position={[0, -0.55, 0.45]}>

      {/* Keyboard body */}
      <mesh>
        <boxGeometry args={[2.2, 0.12, 0.7]} />
        <meshStandardMaterial
          color="#101015"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Keyboard keys */}
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 13 }).map((_, col) => (
          <mesh
            key={`${row}-${col}`}
            position={[
              -1 + col * 0.165,
              0.075,
              -0.25 + row * 0.12
            ]}
          >
            <boxGeometry args={[0.12, 0.06, 0.09]} />

            <meshStandardMaterial
              color="#262630"
              emissive="#ff003c"
              emissiveIntensity={0.35}
            />
          </mesh>
        ))
      )}

    </group>
  );
}