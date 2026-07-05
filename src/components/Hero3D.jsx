import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

function Core() {
  const group = useRef();

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
  });

  const nodes = useMemo(
    () => [
      [-1.9, 0.9, 0.4],
      [-1.1, -1.2, -0.5],
      [0.6, 1.35, -0.65],
      [1.7, -0.35, 0.45],
      [0, 0, 0],
    ],
    []
  );

  return (
    <group ref={group}>
      {nodes.slice(0, -1).map((point, index) => (
        <Line
          key={`line-${index}`}
          points={[nodes[4], point]}
          color={index % 2 ? '#66e3ff' : '#f7c948'}
          lineWidth={1.3}
          transparent
          opacity={0.75}
        />
      ))}

      {nodes.map((position, index) => (
        <Float key={position.join('-')} speed={1.4 + index * 0.15} floatIntensity={0.45}>
          <mesh position={position}>
            <icosahedronGeometry args={[index === 4 ? 0.62 : 0.25, 1]} />
            <meshStandardMaterial
              color={index === 4 ? '#f7c948' : index % 2 ? '#66e3ff' : '#ff7a59'}
              roughness={0.32}
              metalness={0.45}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function CodeDust({ count = 90 }) {
  const mesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        radius: 2.3 + Math.random() * 2.7,
        angle: (index / count) * Math.PI * 2,
        speed: 0.07 + Math.random() * 0.08,
        y: -1.8 + Math.random() * 3.6,
        scale: 0.025 + Math.random() * 0.045,
      })),
    [count]
  );

  useFrame((state) => {
    if (!mesh.current) return;
    particles.forEach((particle, index) => {
      const angle = particle.angle + state.clock.elapsedTime * particle.speed;
      dummy.position.set(
        Math.cos(angle) * particle.radius,
        particle.y + Math.sin(state.clock.elapsedTime * 0.7 + index) * 0.08,
        Math.sin(angle) * particle.radius
      );
      dummy.scale.setScalar(particle.scale);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#f8f5e8" transparent opacity={0.5} />
    </instancedMesh>
  );
}

function ReducedMotionFallback() {
  return (
    <Text fontSize={0.5} color="#f7c948" anchorX="center" anchorY="middle">
      build - automate - refine
    </Text>
  );
}

export default function Hero3D() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="hero-canvas">
      <Canvas camera={{ position: [0, 0, 6], fov: 48 }} dpr={[1, 1.6]}>
        <color attach="background" args={['#081014']} />
        <ambientLight intensity={0.72} />
        <pointLight position={[4, 4, 5]} intensity={18} color="#f7c948" />
        <pointLight position={[-4, -2, 3]} intensity={9} color="#66e3ff" />
        <Suspense fallback={null}>
          {prefersReduced ? (
            <ReducedMotionFallback />
          ) : (
            <>
              <Core />
              <CodeDust />
            </>
          )}
        </Suspense>
        {!prefersReduced && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableDamping
            dampingFactor={0.08}
            rotateSpeed={0.45}
          />
        )}
      </Canvas>
    </div>
  );
}
