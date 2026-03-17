import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Stars } from "@react-three/drei";
import { useState, useRef } from "react";
import GiftCube from "./component/Gift"

function EidText({ show }) {
  const ref = useRef();

  useFrame(() => {
    if (show && ref.current) {
      ref.current.scale.x = Math.min(ref.current.scale.x + 0.05, 1);
      ref.current.scale.y = Math.min(ref.current.scale.y + 0.05, 1);
      ref.current.scale.z = Math.min(ref.current.scale.z + 0.05, 1);
    }
  });

  return (
    <Text
      ref={ref}
      scale={[0, 0, 0]}
      position={[0, 0.5, 0]}   // 👈 thoda upar (important fix)
      fontSize={0.7}
      color="gold"
    >
      Eid Mubarak ✨
    </Text>
  );
}

export default function App() {

  const [open, setOpen] = useState(false);

  return (
    <div className="w-full h-screen bg-gradient-to-br from-green-900 via-black to-black">

      <Canvas camera={{ position: [0, 2, 6] }}>

        {/* 🌟 Stars */}
        <Stars 
          radius={50}
          depth={50}
          count={3000}
          factor={4}
          fade
          speed={1}
        />

        {/* 🌙 Moon */}
        <mesh position={[3, 3, -5]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial
            color="#fef9c3"
            emissive="#fde68a"
            emissiveIntensity={1}
          />
        </mesh>

        {/* Lights */}
        <ambientLight intensity={0.8} />
        <directionalLight position={[5,5,5]} />

        {/* 🎁 Cube */}
        <GiftCube open={open} setOpen={setOpen} />

        {/* ✨ Text */}
        {open && <EidText show={open} />}

        <OrbitControls />
      </Canvas>

    </div>
  );
}
