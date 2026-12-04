import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import {
  createCoffeeBeanGeometry,
  createCoffeeSwirlShaderMaterial,
  createDropletGeometry,
  createWoodCoasterTexture,
} from './coffeeGeometries';

interface SceneProps {
  isMobile: boolean;
  prefersReducedMotion: boolean;
}

interface BeanConfig {
  pos: [number, number, number];
  scale: number;
  rot: [number, number, number];
  rotSpeed: [number, number, number];
  floatSpeed: number;
  floatAmp: number;
  phase: number;
}

interface IceCubeConfig {
  pos: [number, number, number];
  scale: [number, number, number];
  rot: [number, number, number];
  bobSpeed: number;
  bobAmp: number;
  phase: number;
}

interface DropletConfig {
  pos: [number, number, number];
  scale: number;
  rotZ: number;
  color: string;
  speed: number;
  phase: number;
}

const ICE_CUBES: IceCubeConfig[] = [
  { pos: [-0.24, 0.94, 0.16], scale: [1.0, 0.92, 0.96], rot: [0.32, 0.5, 0.18], bobSpeed: 1.15, bobAmp: 0.032, phase: 0.0 },
  { pos: [0.22, 0.98, 0.12], scale: [0.95, 1.0, 0.9], rot: [-0.25, 1.1, 0.4], bobSpeed: 1.35, bobAmp: 0.028, phase: 1.4 },
  { pos: [0.02, 0.92, -0.22], scale: [1.05, 0.95, 1.0], rot: [0.45, -0.3, -0.22], bobSpeed: 0.95, bobAmp: 0.025, phase: 2.8 },
  { pos: [-0.14, 0.62, 0.25], scale: [0.85, 0.85, 0.85], rot: [0.2, 0.8, 0.5], bobSpeed: 1.05, bobAmp: 0.018, phase: 4.1 },
  { pos: [0.24, 0.58, -0.1], scale: [0.82, 0.88, 0.82], rot: [-0.4, 0.2, 0.3], bobSpeed: 1.25, bobAmp: 0.016, phase: 5.2 },
];

const DESKTOP_BEANS: BeanConfig[] = [
  { pos: [0.06, 1.72, 0.22], scale: 0.72, rot: [0.4, 0.7, 0.2], rotSpeed: [0.35, 0.52, 0.18], floatSpeed: 1.1, floatAmp: 0.07, phase: 0.2 },
  { pos: [0.58, 1.98, -0.15], scale: 0.64, rot: [1.1, 0.2, 0.6], rotSpeed: [-0.28, 0.44, 0.24], floatSpeed: 0.9, floatAmp: 0.09, phase: 1.3 },
  { pos: [-0.28, 1.94, -0.08], scale: 0.58, rot: [0.6, 1.4, -0.3], rotSpeed: [0.42, -0.36, 0.2], floatSpeed: 1.25, floatAmp: 0.08, phase: 2.4 },
  { pos: [0.32, 2.28, 0.14], scale: 0.66, rot: [-0.4, 0.9, 0.5], rotSpeed: [0.22, 0.61, -0.28], floatSpeed: 1.0, floatAmp: 0.08, phase: 3.1 },
  { pos: [0.95, 1.45, -0.35], scale: 0.54, rot: [0.9, -0.5, 0.3], rotSpeed: [-0.34, 0.38, 0.32], floatSpeed: 0.85, floatAmp: 0.07, phase: 4.0 },
  { pos: [-0.88, 1.12, 0.32], scale: 0.52, rot: [0.2, 1.2, -0.7], rotSpeed: [0.3, -0.45, 0.15], floatSpeed: 1.15, floatAmp: 0.06, phase: 4.9 },
  { pos: [1.08, 0.22, 0.24], scale: 0.5, rot: [0.7, 0.4, 0.9], rotSpeed: [0.26, 0.33, -0.24], floatSpeed: 0.95, floatAmp: 0.06, phase: 5.5 },
  { pos: [-0.95, -0.72, 0.38], scale: 0.48, rot: [-0.3, 0.8, 0.4], rotSpeed: [-0.25, 0.48, 0.22], floatSpeed: 1.05, floatAmp: 0.05, phase: 0.9 },
];

const DROPLETS: DropletConfig[] = [
  { pos: [-0.36, 1.56, 0.28], scale: 0.58, rotZ: 0.24, color: '#C67B35', speed: 1.4, phase: 0.4 },
  { pos: [0.46, 1.68, 0.25], scale: 0.44, rotZ: -0.18, color: '#8A4219', speed: 1.6, phase: 1.8 },
  { pos: [-0.08, 2.18, 0.05], scale: 0.38, rotZ: 0.12, color: '#D48A42', speed: 1.3, phase: 2.9 },
  { pos: [0.78, 1.92, -0.1], scale: 0.46, rotZ: -0.32, color: '#A35422', speed: 1.5, phase: 3.7 },
  { pos: [-0.62, 1.82, 0.12], scale: 0.32, rotZ: 0.35, color: '#D48A42', speed: 1.2, phase: 4.5 },
  { pos: [0.18, 1.44, 0.42], scale: 0.36, rotZ: -0.08, color: '#5A240C', speed: 1.7, phase: 5.1 },
];

function IcedCoffeeAssembly({ isMobile, prefersReducedMotion }: SceneProps) {
  const rootGroup = useRef<THREE.Group>(null);
  const glassGroup = useRef<THREE.Group>(null);
  const floatLayerRef = useRef<THREE.Group>(null);
  const iceRefs = useRef<(THREE.Mesh | null)[]>([]);
  const beanRefs = useRef<(THREE.Mesh | null)[]>([]);
  const dropletRefs = useRef<(THREE.Mesh | null)[]>([]);

  const { pointer } = useThree();
  const smoothPointer = useRef({ x: 0, y: 0 });

  // Entrance timeline state animated by GSAP
  const entrance = useRef({
    x: prefersReducedMotion ? 0 : 4.2,
    y: prefersReducedMotion ? 0 : -0.15,
    rotY: prefersReducedMotion ? -0.14 : 1.35,
    rotZ: prefersReducedMotion ? 0 : -0.16,
    scale: prefersReducedMotion ? 1 : 0.88,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const tl = gsap.timeline({ delay: 0.52 });
    tl.to(entrance.current, {
      x: 0,
      y: 0,
      rotY: -0.14,
      rotZ: 0,
      scale: 1,
      duration: 1.45,
      ease: 'power3.out',
    });

    return () => {
      tl.kill();
    };
  }, [prefersReducedMotion]);

  const beanGeo = useMemo(() => createCoffeeBeanGeometry(), []);
  const dropletGeo = useMemo(() => createDropletGeometry(), []);
  const woodTexture = useMemo(() => createWoodCoasterTexture(), []);
  const liquidMat = useMemo(() => createCoffeeSwirlShaderMaterial('iced'), []);

  // Curved metal straw geometry
  const strawGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.24, -0.78, -0.04),
      new THREE.Vector3(-0.08, 0.35, 0.04),
      new THREE.Vector3(-0.34, 1.15, 0.06),
      new THREE.Vector3(-0.46, 1.36, 0.05),
      new THREE.Vector3(-1.38, 1.66, 0.02),
    ]);
    return new THREE.TubeGeometry(curve, 52, 0.036, 16, false);
  }, []);

  // Dynamic splash ribbon around top rim
  const splashGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.12, 1.02, 0.14),
      new THREE.Vector3(-0.22, 1.24, 0.19),
      new THREE.Vector3(-0.33, 1.44, 0.24),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.024, 10, false);
  }, []);

  // Condensation droplet positions along outer glass wall
  const condensationDots = useMemo(() => {
    const count = isMobile ? 12 : 30;
    const list: { pos: [number, number, number]; scale: number }[] = [];
    for (let i = 0; i < count; i++) {
      const t = (i * 0.6180339887) % 1;
      const y = -0.85 + t * 1.65;
      const angle = (i * 2.39996) % (Math.PI * 2);
      // Only place on front hemisphere facing camera
      const frontAngle = ((angle % Math.PI) - Math.PI * 0.5) * 0.92;
      const hNorm = (y + 1.15) / 2.38;
      const r = THREE.MathUtils.lerp(0.585, 0.775, hNorm);
      list.push({
        pos: [Math.sin(frontAngle) * r, y, Math.cos(frontAngle) * r],
        scale: 0.65 + ((i * 17) % 10) * 0.08,
      });
    }
    return list;
  }, [isMobile]);

  useEffect(() => {
    return () => {
      beanGeo.dispose();
      dropletGeo.dispose();
      woodTexture.dispose();
      liquidMat.dispose();
      strawGeo.dispose();
      splashGeo.dispose();
    };
  }, [beanGeo, dropletGeo, woodTexture, liquidMat, strawGeo, splashGeo]);

  const activeBeans = isMobile ? DESKTOP_BEANS.slice(0, 4) : DESKTOP_BEANS;
  const activeDroplets = isMobile ? DROPLETS.slice(0, 3) : DROPLETS;

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();

    // Update liquid shader swirl continuously
    if (!prefersReducedMotion) {
      liquidMat.uniforms.uTime.value = elapsed;
    }

    // Smooth mouse-based parallax on desktop
    const targetX = isMobile || prefersReducedMotion ? 0 : pointer.x;
    const targetY = isMobile || prefersReducedMotion ? 0 : pointer.y;
    smoothPointer.current.x = THREE.MathUtils.lerp(smoothPointer.current.x, targetX, Math.min(1, delta * 4.5));
    smoothPointer.current.y = THREE.MathUtils.lerp(smoothPointer.current.y, targetY, Math.min(1, delta * 4.5));

    if (rootGroup.current) {
      rootGroup.current.position.x = entrance.current.x + smoothPointer.current.x * 0.14;
      rootGroup.current.position.y =
        entrance.current.y +
        smoothPointer.current.y * 0.09 +
        (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.035);
      rootGroup.current.scale.setScalar(entrance.current.scale);
    }

    if (glassGroup.current) {
      glassGroup.current.rotation.y = entrance.current.rotY + smoothPointer.current.x * 0.22;
      glassGroup.current.rotation.x = -smoothPointer.current.y * 0.1 + 0.05;
      glassGroup.current.rotation.z =
        entrance.current.rotZ + (prefersReducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.014);
    }

    if (floatLayerRef.current) {
      floatLayerRef.current.position.x = smoothPointer.current.x * 0.24;
      floatLayerRef.current.position.y = smoothPointer.current.y * 0.16;
    }

    if (prefersReducedMotion) return;

    // Independent ice cube bobbing & subtle tilt
    iceRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cfg = ICE_CUBES[i];
      mesh.position.y = cfg.pos[1] + Math.sin(elapsed * cfg.bobSpeed + cfg.phase) * cfg.bobAmp;
      mesh.rotation.x = cfg.rot[0] + Math.sin(elapsed * 0.8 + cfg.phase) * 0.06;
      mesh.rotation.z = cfg.rot[2] + Math.cos(elapsed * 0.7 + cfg.phase) * 0.05;
    });

    // Floating coffee beans with distinct rotation speeds
    beanRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cfg = activeBeans[i];
      if (!cfg) return;
      mesh.position.y = cfg.pos[1] + Math.sin(elapsed * cfg.floatSpeed + cfg.phase) * cfg.floatAmp;
      mesh.position.x = cfg.pos[0] + Math.cos(elapsed * cfg.floatSpeed * 0.7 + cfg.phase) * 0.03;
      mesh.rotation.x = cfg.rot[0] + elapsed * cfg.rotSpeed[0];
      mesh.rotation.y = cfg.rot[1] + elapsed * cfg.rotSpeed[1];
      mesh.rotation.z = cfg.rot[2] + elapsed * cfg.rotSpeed[2];
    });

    // Coffee & caramel droplets oscillating around the rim
    dropletRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const cfg = activeDroplets[i];
      if (!cfg) return;
      mesh.position.y = cfg.pos[1] + Math.sin(elapsed * cfg.speed + cfg.phase) * 0.055;
      mesh.rotation.y = elapsed * 0.45 + cfg.phase;
    });
  });

  return (
    <group ref={rootGroup} position={[0, -0.1, 0]}>
      <group ref={glassGroup}>
        {/* Wooden Coaster */}
        <group position={[0, -1.32, 0]}>
          <mesh receiveShadow castShadow>
            <cylinderGeometry args={[1.14, 1.18, 0.13, 48]} />
            <meshStandardMaterial map={woodTexture} roughness={0.62} metalness={0.04} />
          </mesh>
          <mesh position={[0, 0.065, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.13, 0.018, 12, 48]} />
            <meshStandardMaterial color="#59321A" roughness={0.58} />
          </mesh>
        </group>

        {/* Swirling Iced Coffee Liquid Body */}
        <mesh position={[0, -0.14, 0]} material={liquidMat}>
          <cylinderGeometry args={[0.725, 0.535, 2.02, 48, 20]} />
        </mesh>

        {/* Top Espresso Crema Meniscus */}
        <mesh position={[0, 0.87, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.725, 48]} />
          <meshStandardMaterial color="#381709" roughness={0.28} metalness={0.05} />
        </mesh>

        {/* Independent Floating Ice Cubes */}
        {ICE_CUBES.map((cube, idx) => (
          <RoundedBox
            key={idx}
            ref={(el) => {
              iceRefs.current[idx] = el;
            }}
            args={[0.34, 0.31, 0.34]}
            radius={0.045}
            smoothness={3}
            position={cube.pos}
            scale={cube.scale}
            rotation={cube.rot}
          >
            <meshPhysicalMaterial
              color="#FFF9F0"
              transmission={0.86}
              opacity={1}
              transparent
              ior={1.31}
              thickness={0.48}
              roughness={0.09}
              clearcoat={1}
              clearcoatRoughness={0.08}
              attenuationColor="#E8CEAD"
              attenuationDistance={0.9}
            />
          </RoundedBox>
        ))}

        {/* Curved Metallic Straw */}
        <mesh geometry={strawGeo} castShadow>
          <meshStandardMaterial
            color="#3D1C0F"
            metalness={0.9}
            roughness={0.18}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Heavy Clear Glass Base Puck */}
        <mesh position={[0, -1.16, 0]}>
          <cylinderGeometry args={[0.575, 0.555, 0.18, 48]} />
          <meshPhysicalMaterial
            color="#FFFDF8"
            transmission={0.92}
            ior={1.52}
            thickness={0.4}
            roughness={0.05}
            clearcoat={1}
          />
        </mesh>

        {/* Outer Tapered Crystal Glass Wall */}
        <mesh position={[0, -0.04, 0]}>
          <cylinderGeometry args={[0.785, 0.58, 2.38, 48, 1, true]} />
          <meshPhysicalMaterial
            color="#FFFDF9"
            transmission={0.94}
            opacity={1}
            transparent
            ior={1.5}
            thickness={0.14}
            roughness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.03}
            envMapIntensity={1.5}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Specular Glass Top Rim */}
        <mesh position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.785, 0.017, 14, 48]} />
          <meshPhysicalMaterial
            color="#FFFDF8"
            transmission={0.9}
            ior={1.5}
            roughness={0.04}
            clearcoat={1}
          />
        </mesh>

        {/* Exterior Condensation Beads */}
        {condensationDots.map((dot, idx) => (
          <mesh key={idx} position={dot.pos} scale={dot.scale}>
            <sphereGeometry args={[0.014, 8, 8]} />
            <meshPhysicalMaterial
              color="#FFF9F0"
              transmission={0.9}
              ior={1.33}
              roughness={0.05}
              clearcoat={1}
            />
          </mesh>
        ))}

        {/* Coffee Splash Tendril */}
        <mesh geometry={splashGeo}>
          <meshPhysicalMaterial
            color="#B86B2D"
            transmission={0.45}
            ior={1.36}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
      </group>

      {/* Parallaxed Floating Coffee Beans & Droplets Layer */}
      <group ref={floatLayerRef}>
        {activeBeans.map((bean, idx) => (
          <mesh
            key={`bean-${idx}`}
            ref={(el) => {
              beanRefs.current[idx] = el;
            }}
            geometry={beanGeo}
            position={bean.pos}
            scale={bean.scale}
            rotation={bean.rot}
            castShadow
          >
            <meshStandardMaterial
              vertexColors
              roughness={0.36}
              metalness={0.05}
              envMapIntensity={1.15}
            />
          </mesh>
        ))}

        {activeDroplets.map((drop, idx) => (
          <mesh
            key={`drop-${idx}`}
            ref={(el) => {
              dropletRefs.current[idx] = el;
            }}
            geometry={dropletGeo}
            position={drop.pos}
            scale={drop.scale}
            rotation={[0, 0, drop.rotZ]}
          >
            <meshPhysicalMaterial
              color={drop.color}
              transmission={0.55}
              ior={1.38}
              thickness={0.25}
              roughness={0.05}
              clearcoat={1}
            />
          </mesh>
        ))}
      </group>

      {/* Soft Contact Shadow on Coaster/Ground */}
      <ContactShadows
        position={[0, -1.4, 0]}
        opacity={0.48}
        scale={4.5}
        blur={2.2}
        far={2.5}
        color="#1A0702"
      />
    </group>
  );
}

export function IcedCoffeeHeroScene({ isMobile, prefersReducedMotion }: SceneProps) {
  return (
    <div className="relative h-full w-full select-none" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.3, isMobile ? 8.3 : 7.4], fov: 35 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        shadows="soft"
      >
        <ambientLight intensity={0.45} color="#FFF0D2" />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.7}
          color="#FFF7E8"
          castShadow
        />
        <directionalLight position={[-4, 3, -3]} intensity={1.1} color="#B87942" />
        <pointLight position={[0.5, -1, 3]} intensity={0.85} color="#EAD0B2" />

        {/* Studio Softbox Lightformers (zero external network fetches) */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#FFF9EE"
            position={[3.5, 2.5, 4]}
            scale={[2.2, 6, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#FFF0D2"
            position={[-4, 1.5, 2]}
            scale={[1.4, 5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#B87942"
            position={[0, 4.5, -2]}
            scale={[4, 4, 1]}
            target={[0, 0, 0]}
          />
        </Environment>

        <IcedCoffeeAssembly
          isMobile={isMobile}
          prefersReducedMotion={prefersReducedMotion}
        />
      </Canvas>
    </div>
  );
}
