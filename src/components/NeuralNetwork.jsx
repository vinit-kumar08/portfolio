import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const LAYERS = [4, 6, 6, 3];

function Network() {
  const group = useRef();

  const { nodes, lines } = useMemo(() => {
    const nodes = [];
    LAYERS.forEach((count, l) => {
      for (let i = 0; i < count; i++) {
        nodes.push({
          layer: l,
          pos: [(l - (LAYERS.length - 1) / 2) * 1.5, (i - (count - 1) / 2) * 0.8, Math.sin(l * 7 + i * 3) * 0.5],
        });
      }
    });
    const pts = [];
    nodes.forEach((a) => nodes.forEach((b) => {
      if (b.layer === a.layer + 1) pts.push(...a.pos, ...b.pos);
    }));
    return { nodes, lines: new Float32Array(pts) };
  }, []);

  useFrame((state) => {
    const { x, y } = state.pointer;           // mouse position, -1 to 1
    const g = group.current;
    g.rotation.y += (x * 0.5 - g.rotation.y) * 0.05;   // ease toward mouse
    g.rotation.x += (-y * 0.3 - g.rotation.x) * 0.05;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#2457E6" transparent opacity={0.3} />
      </lineSegments>
      {nodes.map((n, i) => (
        <mesh key={i} position={n.pos}>
          <sphereGeometry args={[0.13, 24, 24]} />
          <meshStandardMaterial color={n.layer === LAYERS.length - 1 ? "#FF7138" : "#2457E6"} />
        </mesh>
      ))}
    </group>
  );
}

export default function NeuralNetwork() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]} aria-hidden="true">
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={1.5} />
      <Network />
    </Canvas>
  );
}