import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const cameraPositions = {
  About: {
    position: [0, 1.5, 9],
    target: [0, 0, 0],
  },

  Skills: {
    position: [3.5, 2, 8],
    target: [0, 0, 0],
  },

  Projects: {
    position: [-3, 3, 9],
    target: [0, 0, 0],
  },

  Contact: {
    position: [0, 3.5, 12],
    target: [0, 0, 0],
  },
};

export default function CameraController() {
  const { camera } = useThree();

  const destination = useRef({
    position: new THREE.Vector3(0, 2, 11),
    target: new THREE.Vector3(0, 0.5, 0),
  });

  const currentTarget = useRef(new THREE.Vector3(0, 0.5, 0));

  useEffect(() => {
    const handleSectionChange = (event) => {
      const section = event.detail;
      const config = cameraPositions[section];

      if (!config) return;

      destination.current.position.set(...config.position);
      destination.current.target.set(...config.target);
    };

    window.addEventListener("portfolio-section-change", handleSectionChange);

    return () => {
      window.removeEventListener(
        "portfolio-section-change",
        handleSectionChange
      );
    };
  }, []);

  useFrame(() => {
    camera.position.lerp(destination.current.position, 0.035);

    currentTarget.current.lerp(
      destination.current.target,
      0.035
    );

    camera.lookAt(currentTarget.current);
  });

  return null;
}