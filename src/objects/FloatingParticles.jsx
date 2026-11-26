import { Sparkles, Stars } from "@react-three/drei";

export default function FloatingParticles() {
  return (
    <>
      <Sparkles
        count={150}
        scale={[12, 8, 8]}
        size={3}
        speed={0.5}
        color="#ff1744"
      />

      <Stars
        radius={30}
        depth={20}
        count={1500}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
    </>
  );
}