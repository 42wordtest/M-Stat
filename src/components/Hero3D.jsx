import { Canvas } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';

const nodes = [
  [-1.9, 0.9, 0.4],
  [-1.1, -1.2, -0.5],
  [0.6, 1.65, -0.65],
  [1.8, -0.55, 0.45],
];

function Core() {
  return (
    <group>
      {[0.88, 1.04].map((radius) => (
        <mesh key={radius} rotation={[0.5, -0.45, 0]}>
          <ringGeometry args={[radius, radius + 0.009, 128]} />
          <meshBasicMaterial color="#aab3ad" transparent opacity={0.55} side={2} />
        </mesh>
      ))}
      <mesh>
        <icosahedronGeometry args={[0.68, 2]} />
        <meshStandardMaterial color="#f7c948" flatShading />
      </mesh>
      {nodes.map((point, index) => (
        <group key={index}>
          <Line points={[[0, 0, 0], point]} color="#aab3ad" lineWidth={1.3} />
          <mesh position={point}>
            <icosahedronGeometry args={[0.24, 1]} />
            <meshStandardMaterial color={index % 2 ? '#66e3ff' : '#ff7a59'} flatShading />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas frameloop="demand" camera={{ position: [0, 0, 6], fov: 48 }} dpr={[1, 1.6]}>
      <ambientLight intensity={1.25} />
      <directionalLight position={[-3, 5, 4]} intensity={3} />
      <directionalLight position={[4, 1, -3]} intensity={2} />
      <Core />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping={false}
        rotateSpeed={0.65}
      />
    </Canvas>
  );
}
