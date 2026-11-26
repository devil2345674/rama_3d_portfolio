import Desk from './Desk';
import Monitor from './Monitor';
import Keyboard from './Keyboard';
import { Float, Text } from '@react-three/drei';

function Speakers() {
  return (
    <group position={[-2.3, -0.2, -0.3]}>
      {[-0.9, 0.9].map((x) => (
        <group key={x} position={[x, 0, 0]}>

          <mesh>
            <boxGeometry args={[0.35, 0.75, 0.3]} />
            <meshStandardMaterial color="#17171d" />
          </mesh>

          <mesh position={[0, 0, 0.16]}>
            <circleGeometry args={[0.12, 32]} />
            <meshBasicMaterial color="#ff174f" />
          </mesh>

        </group>
      ))}
    </group>
  );
}

function Hologram() {
  return (
    <Float speed={1.5} floatIntensity={0.25}>
      <group position={[0, 2.8, -0.5]}>

        <mesh>
          <boxGeometry args={[2.8, 0.75, 0.025]} />
          <meshBasicMaterial
            color="#ff003c"
            transparent
            opacity={0.12}
          />
        </mesh>

        <Text
          fontSize={0.22}
          color="#ff315c"
          anchorX="center"
        >
          RAMA // DIGITAL WORKSPACE
        </Text>

      </group>
    </Float>
  );
}

export default function Workstation() {
  return (
    <group>

      <Desk />

      <Monitor />

      <Keyboard />

      <Speakers />

      <Hologram />

    </group>
  );
}