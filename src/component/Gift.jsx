
 import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function GiftCube({ open, setOpen }) {

  const group = useRef();

  useFrame(() => {
    if (!group.current) return;

    if (open) {
      group.current.children.forEach((face, i) => {
        const dir = [
          [1, 0, 0],   // right
          [-1, 0, 0],  // left
          [0, 1, 0],   // top
          [0, -1, 0],  // bottom
          [0, 0, 1],   // front
          [0, 0, -1],  // back
        ][i];

        // move outward
        face.position.x += dir[0] * 0.05;
        face.position.y += dir[1] * 0.05;
        face.position.z += dir[2] * 0.05;

        // slight rotation for realism
        face.rotation.x += 0.02;
        face.rotation.y += 0.02;
      });
    }
  });

  return (
    <group ref={group} onClick={() => setOpen(true)}>

      {/* RIGHT */}
      <mesh position={[1, 0, 0]}>
        <boxGeometry args={[0.2, 2, 2]} />
        <meshStandardMaterial color="#065f46" />
      </mesh>

      {/* LEFT */}
      <mesh position={[-1, 0, 0]}>
        <boxGeometry args={[0.2, 2, 2]} />
        <meshStandardMaterial color="#065f46" />
      </mesh>

      {/* TOP */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[2, 0.2, 2]} />
        <meshStandardMaterial color="#065f46" />
      </mesh>

      {/* BOTTOM */}
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[2, 0.2, 2]} />
        <meshStandardMaterial color="#065f46" />
      </mesh>

      {/* FRONT */}
      <mesh position={[0, 0, 1]}>
        <boxGeometry args={[2, 2, 0.2]} />
        <meshStandardMaterial color="#065f46" />
      </mesh>

      {/* BACK */}
      <mesh position={[0, 0, -1]}>
        <boxGeometry args={[2, 2, 0.2]} />
        <meshStandardMaterial color="#065f46" />
      </mesh>

    </group>
  );
} 