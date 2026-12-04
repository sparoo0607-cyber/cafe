import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import {
  createCoffeeBeanGeometry,
  createCoffeeSwirlShaderMaterial,
  createDropletGeometry,
} from './coffeeGeometries';

interface FrappeSceneProps {
  variant: 'chocolate' | 'caramel';
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

interface FloatingChunk {
  pos: [number, number, number];
  scale: [number, number, number];
  rot: [number, number, number];
  speed: number;
  phase: number;
}

const CHOCOLATE_CHUNKS: FloatingChunk[] = [
  { pos: [-0.95, 1.35, 0.25], scale: [0.22, 0.14, 0.08], rot: [0.4, 0.8, 0.2], speed: 1.05, phase: 0.2 },
  { pos: [0.92, 1.55, 0.18], scale: [0.26, 0.16, 0.09], rot: [-0.3, 0.5, 0.7], speed: 0.9, phase: 1.3 },
  { pos: [0.58, 2.02, -0.15], scale: [0.19, 0.13, 0.07], rot: [0.9, -0.4, 0.3], speed: 1.2, phase: 2.5 },
  { pos: [-0.52, 1.96, 0.12], scale: [0.21, 0.12, 0.08], rot: [0.2, 1.2, -0.5], speed: 0.95, phase: 3.4 },
  { pos: [1.05, 0.35, 0.3], scale: [0.18, 0.12, 0.07], rot: [-0.5, 0.6, 0.4], speed: 1.1, phase: 4.6 },
  { pos: [-1.02, -0.18, 0.32], scale: [0.16, 0.11, 0.06], rot: [0.6, -0.3, 0.8], speed: 0.85, phase: 5.1 },
];

const FRAPPE_BEANS = [
  { pos: [0.78, 1.85, 0.22] as [number, number, number], scale: 0.56, speed: 0.55, phase: 0.4 },
  { pos: [-0.82, 1.62, 0.24] as [number, number, number], scale: 0.52, speed: -0.48, phase: 1.7 },
  { pos: [0.12, 2.28, -0.1] as [number, number, number], scale: 0.58, speed: 0.62, phase: 2.9 },
  { pos: [0.96, 0.88, -0.22] as [number, number, number], scale: 0.48, speed: -0.42, phase: 4.1 },
  { pos: [-0.94, 0.48, 0.26] as [number, number, number], scale: 0.46, speed: 0.5, phase: 5.2 },
];

function FrappeAssembly({ variant, isMobile, prefersReducedMotion }: FrappeSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const chunkRefs = useRef<(THREE.Mesh | null)[]>([]);
  const beanRefs = useRef<(THREE.Mesh | null)[]>([]);
  const dropletRefs = useRef<(THREE.Mesh | null)[]>([]);
  const { pointer } = useThree();
  const smoothPointer = useRef({ x: 0, y: 0 });

  const beanGeo = useMemo(() => createCoffeeBeanGeometry(), []);
  const dropletGeo = useMemo(() => createDropletGeometry(), []);
  const liquidMat = useMemo(
    () => createCoffeeSwirlShaderMaterial(variant === 'chocolate' ? 'mocha' : 'iced'),
    [variant]
  );

  // Sculpted whipped cream spiral mound geometry
  const creamSwirlGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const turns = 3.25;
    const steps = 72;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * turns;
      const radius = THREE.MathUtils.lerp(0.62, 0.03, Math.pow(t, 0.9));
      const y = 0.92 + t * 0.68;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 84, 0.145, 16, false);
  }, []);

  // Golden caramel / chocolate drizzle ribbon winding over the whipped cream
  const drizzleGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const turns = 2.6;
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * turns + 0.6;
      const radius = THREE.MathUtils.lerp(0.68, 0.06, Math.pow(t, 0.85)) + 0.07;
      const y = 0.95 + t * 0.69;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 72, 0.028, 10, false);
  }, []);

  useEffect(() => {
    return () => {
      beanGeo.dispose();
      dropletGeo.dispose();
      liquidMat.dispose();
      creamSwirlGeo.dispose();
      drizzleGeo.dispose();
    };
  }, [beanGeo, dropletGeo, liquidMat, creamSwirlGeo, drizzleGeo]);

  const activeChunks = isMobile ? CHOCOLATE_CHUNKS.slice(0, 3) : CHOCOLATE_CHUNKS;
  const activeBeans = isMobile ? FRAPPE_BEANS.slice(0, 3) : FRAPPE_BEANS;

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    if (!prefersReducedMotion) {
      liquidMat.uniforms.uTime.value = elapsed;
    }

    const tx = isMobile || prefersReducedMotion ? 0 : pointer.x;
    const ty = isMobile || prefersReducedMotion ? 0 : pointer.y;
    smoothPointer.current.x = THREE.MathUtils.lerp(smoothPointer.current.x, tx, Math.min(1, delta * 4));
    smoothPointer.current.y = THREE.MathUtils.lerp(smoothPointer.current.y, ty, Math.min(1, delta * 4));

    if (rootRef.current) {
      rootRef.current.rotation.y = smoothPointer.current.x * 0.24 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.08);
      rootRef.current.rotation.x = -smoothPointer.current.y * 0.1 + 0.08;
      rootRef.current.position.y = -0.2 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.85) * 0.035);
    }

    if (prefersReducedMotion) return;

    chunkRefs.current.forEach((mesh, idx) => {
      const cfg = activeChunks[idx];
      if (!mesh || !cfg) return;
      mesh.position.y = cfg.pos[1] + Math.sin(elapsed * cfg.speed + cfg.phase) * 0.07;
      mesh.rotation.x = cfg.rot[0] + elapsed * 0.35 * (idx % 2 === 0 ? 1 : -1);
      mesh.rotation.y = cfg.rot[1] + elapsed * 0.45;
    });

    beanRefs.current.forEach((mesh, idx) => {
      const cfg = activeBeans[idx];
      if (!mesh || !cfg) return;
      mesh.position.y = cfg.pos[1] + Math.sin(elapsed * 1.1 + cfg.phase) * 0.065;
      mesh.rotation.x = elapsed * cfg.speed;
      mesh.rotation.y = elapsed * (cfg.speed * 1.3);
    });

    dropletRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      mesh.position.y += Math.sin(elapsed * 1.4 + idx) * 0.0006;
    });
  });

  const isChocolate = variant === 'chocolate';

  return (
    <group ref={rootRef} position={[0, -0.2, 0]}>
      {/* Fluted / Flared Glass Body */}
      <mesh position={[0, -0.08, 0]} material={liquidMat}>
        <cylinderGeometry args={[0.74, 0.46, 1.98, 48, 16]} />
      </mesh>

      {/* Outer Crystal Glass Shell */}
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.79, 0.5, 2.06, 48, 1, true]} />
        <meshPhysicalMaterial
          color="#FFFDF9"
          transmission={0.93}
          transparent
          ior={1.5}
          thickness={0.14}
          roughness={0.04}
          clearcoat={1}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Glass Stemmed Foot */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.48, 0.52, 0.24, 48]} />
        <meshPhysicalMaterial color="#FFFDF8" transmission={0.92} ior={1.5} roughness={0.05} />
      </mesh>
      <mesh position={[0, -1.38, 0]}>
        <cylinderGeometry args={[0.72, 0.76, 0.1, 48]} />
        <meshPhysicalMaterial color="#FFFDF8" transmission={0.9} ior={1.5} roughness={0.08} />
      </mesh>

      {/* Sculpted Whipped Cream Swirl */}
      <mesh geometry={creamSwirlGeo} castShadow>
        <meshStandardMaterial
          color="#FFF3DF"
          roughness={0.42}
          metalness={0.02}
          envMapIntensity={0.85}
        />
      </mesh>

      {/* Caramel or Dark Chocolate Drizzle */}
      <mesh geometry={drizzleGeo}>
        <meshPhysicalMaterial
          color={isChocolate ? '#3E1709' : '#C8782B'}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Floating Chocolate Pieces or Caramel Chunks */}
      {activeChunks.map((chunk, idx) => (
        <mesh
          key={`chunk-${idx}`}
          ref={(el) => {
            chunkRefs.current[idx] = el;
          }}
          position={chunk.pos}
          scale={chunk.scale}
          rotation={chunk.rot}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={isChocolate ? '#2A1007' : '#C77A32'}
            roughness={isChocolate ? 0.34 : 0.16}
            metalness={isChocolate ? 0.04 : 0.08}
          />
        </mesh>
      ))}

      {/* Floating Roasted Coffee Beans */}
      {activeBeans.map((bean, idx) => (
        <mesh
          key={`frappe-bean-${idx}`}
          ref={(el) => {
            beanRefs.current[idx] = el;
          }}
          geometry={beanGeo}
          position={bean.pos}
          scale={bean.scale}
        >
          <meshStandardMaterial vertexColors roughness={0.35} metalness={0.05} />
        </mesh>
      ))}

      {/* Floating Caramel / Cream Droplets */}
      {[
        { pos: [-0.48, 1.48, 0.38] as [number, number, number], color: '#C87B32', scale: 0.45 },
        { pos: [0.54, 1.38, 0.34] as [number, number, number], color: '#FFF0D2', scale: 0.38 },
        { pos: [0.22, 1.88, 0.25] as [number, number, number], color: '#B87942', scale: 0.34 },
      ].map((drop, idx) => (
        <mesh
          key={`fdrop-${idx}`}
          ref={(el) => {
            dropletRefs.current[idx] = el;
          }}
          geometry={dropletGeo}
          position={drop.pos}
          scale={drop.scale}
        >
          <meshPhysicalMaterial
            color={drop.color}
            transmission={0.35}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
      ))}

      <ContactShadows position={[0, -1.48, 0]} opacity={0.5} scale={4.2} blur={2.4} color="#0D0401" />
    </group>
  );
}

export function Frappe3DScene({ variant, isMobile, prefersReducedMotion }: FrappeSceneProps) {
  return (
    <div className="relative h-full w-full select-none" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.2, 7.2], fov: 35 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <ambientLight intensity={0.42} color="#FFF0D2" />
        <directionalLight position={[4, 5, 4]} intensity={1.9} color="#FFF7E8" />
        <directionalLight position={[-4, 2, -2]} intensity={1.35} color="#B87942" />
        <pointLight position={[0, 2.5, 2.5]} intensity={1.1} color="#EAD0B2" />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#FFF9EE"
            position={[3.5, 2.5, 4]}
            scale={[2, 5.5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#B87942"
            position={[-4, 1, 2]}
            scale={[1.5, 5, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <FrappeAssembly
          variant={variant}
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />
      </Canvas>
    </div>
  );
}
