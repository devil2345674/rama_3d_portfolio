import { Float, Text } from "@react-three/drei";

const technologies = [
  { name: "HTML", position: [-4, 2, 0], color: "#ff5722" },
  { name: "CSS", position: [-2.5, 3, -1], color: "#2196f3" },
  { name: "JS", position: [0, 3.5, -1], color: "#ffd600" },
  { name: "REACT", position: [2.5, 3, -1], color: "#61dafb" },
  { name: "PYTHON", position: [4, 2, 0], color: "#4caf50" },
  { name: "JAVA", position: [-3, -1, 0], color: "#ff9800" },
  { name: "NODE", position: [3, -1, 0], color: "#8bc34a" },
];

export default function Technology() {
  return (
    <group>
      {technologies.map((tech, index) => (
        <Float
          key={tech.name}
          speed={1.5 + index * 0.2}
          rotationIntensity={1}
          floatIntensity={0.8}
        >
          <group position={tech.position}>
            <mesh>
              <icosahedronGeometry args={[0.45, 1]} />
              <meshStandardMaterial
                color={tech.color}
                emissive={tech.color}
                emissiveIntensity={1.5}
                wireframe
              />
            </mesh>

            <Text
              position={[0, -0.75, 0]}
              fontSize={0.18}
              color={tech.color}
              anchorX="center"
              anchorY="middle"
            >
              {tech.name}
            </Text>
          </group>
        </Float>
      ))}
    </group>
  );
}