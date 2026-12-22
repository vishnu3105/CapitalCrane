import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Html, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, N8AO } from '@react-three/postprocessing';
import * as THREE from 'three';
import {
  CurvedLCSSystem,
  DoubleGirderEOT,
  ExplodedHoistAssembly,
  ProductStageCrane,
  TandemLiftStage,
  type HoistPartId,
  type ScrollStateRef,
} from './CraneAssemblies';
import { IBeamMesh } from './MachineryParts';
import { FactoryPropsLayer } from './FactoryProps';
import { craneMaterials, setBlueprintMaterialMode } from './materials';
import type { CranePresetId } from '../data/capitalData';

export interface SectionStops {
  home: number;
  about: number;
  products: number;
  precision: number;
  services: number;
  contact: number;
}

interface CameraWaypoint {
  t: number;
  pos: [number, number, number];
  look: [number, number, number];
}

function buildWaypoints(stops: SectionStops): CameraWaypoint[] {
  const { home, about, products, precision, services, contact } = stops;
  return [
    // Act 1 (#home): Looking up under curved yellow LCS overhead bay (z=24)
    { t: home, pos: [3.0, 1.85, 31.2], look: [0.0, 3.8, 24.0] },
    { t: home + (about - home) * 0.55, pos: [-2.4, 3.2, 26.8], look: [0.2, 3.4, 21.5] },

    // Act 2 (#about): Sweeping across Double-Girder EOT Bridge Crane (z=0)
    { t: about, pos: [-7.2, 4.4, 10.8], look: [0.0, 3.8, 0.0] },
    { t: about + (products - about) * 0.55, pos: [6.4, 4.3, 6.2], look: [0.0, 3.5, -1.0] },

    // Act 3 (#products): Large close-up framing of Product Turntable (x=2.6, z=-24) on right 58% of screen
    { t: products - 0.04, pos: [-1.4, 2.7, -15.8], look: [0.8, 2.0, -24.0] },
    { t: products + 0.05, pos: [0.6, 2.65, -15.6], look: [0.7, 2.0, -24.0] },

    // Act 4 (#precision): Exploded Hoist Test Rig (x=-2.2, z=-46) framed cleanly on left half
    { t: precision - 0.03, pos: [1.6, 2.65, -38.8], look: [-0.9, 2.25, -46.0] },
    { t: precision + 0.05, pos: [-1.1, 2.55, -39.2], look: [-0.9, 2.25, -46.0] },

    // Act 5 (#services): Synchronized Tandem Heavy Lift (z=-68)
    { t: services - 0.02, pos: [6.2, 3.1, -59.5], look: [0.0, 2.65, -68.0] },
    { t: services + 0.06, pos: [-4.4, 3.3, -60.2], look: [0.0, 2.7, -68.0] },

    // Act 6 (#contact): Elevated bay overview looking back down the active factory hall
    { t: Math.max(services + 0.1, contact), pos: [0.0, 5.8, -75.5], look: [0.0, 2.6, -56.0] },
    { t: 1.0, pos: [0.0, 6.2, -77.5], look: [0.0, 2.6, -56.0] },
  ];
}

function interpolateWaypoints(
  t: number,
  waypoints: CameraWaypoint[],
  outPos: THREE.Vector3,
  outLook: THREE.Vector3
) {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  let i = 0;
  while (i < waypoints.length - 2 && clamped > waypoints[i + 1].t) {
    i++;
  }
  const a = waypoints[i];
  const b = waypoints[i + 1];
  const span = Math.max(0.0001, b.t - a.t);
  const localT = THREE.MathUtils.smoothstep((clamped - a.t) / span, 0, 1);

  outPos.set(
    THREE.MathUtils.lerp(a.pos[0], b.pos[0], localT),
    THREE.MathUtils.lerp(a.pos[1], b.pos[1], localT),
    THREE.MathUtils.lerp(a.pos[2], b.pos[2], localT)
  );
  outLook.set(
    THREE.MathUtils.lerp(a.look[0], b.look[0], localT),
    THREE.MathUtils.lerp(a.look[1], b.look[1], localT),
    THREE.MathUtils.lerp(a.look[2], b.look[2], localT)
  );
}

function ArchitecturalBayStructure() {
  const bayColumns = useMemo(() => {
    const zs: number[] = [];
    for (let z = 32; z >= -78; z -= 10) {
      zs.push(z);
    }
    return zs;
  }, []);

  return (
    <group>
      <mesh position={[0, -0.02, -24]} rotation={[-Math.PI / 2, 0, 0]} material={craneMaterials.concreteFloor} receiveShadow>
        <planeGeometry args={[56, 152]} />
      </mesh>

      <mesh position={[-5.4, 0.002, -24]} rotation={[-Math.PI / 2, 0, 0]} material={craneMaterials.safetyYellow}>
        <planeGeometry args={[0.14, 130]} />
      </mesh>
      <mesh position={[5.4, 0.002, -24]} rotation={[-Math.PI / 2, 0, 0]} material={craneMaterials.safetyYellow}>
        <planeGeometry args={[0.14, 130]} />
      </mesh>

      {bayColumns.map((z) => (
        <group key={z} position={[0, 0, z]}>
          <mesh position={[-11.5, 4.5, 0]} material={craneMaterials.concreteWall} receiveShadow>
            <boxGeometry args={[0.6, 9.0, 0.7]} />
          </mesh>
          <mesh position={[11.5, 4.5, 0]} material={craneMaterials.concreteWall} receiveShadow>
            <boxGeometry args={[0.6, 9.0, 0.7]} />
          </mesh>
          <mesh position={[-11.5, 0.08, 0]} material={craneMaterials.darkForged}>
            <boxGeometry args={[0.85, 0.16, 0.95]} />
          </mesh>
          <mesh position={[11.5, 0.08, 0]} material={craneMaterials.darkForged}>
            <boxGeometry args={[0.85, 0.16, 0.95]} />
          </mesh>
          <IBeamMesh
            length={23.5}
            height={0.36}
            width={0.22}
            material={craneMaterials.roofTruss}
            position={[0, 8.65, 0]}
            rotation={[0, Math.PI / 2, 0]}
          />
        </group>
      ))}
    </group>
  );
}

function BlueprintCallout({ position, text }: { position: [number, number, number]; text: string }) {
  return (
    <Html position={position} center distanceFactor={14} zIndexRange={[20, 0]}>
      <div className="blueprint-callout">{text}</div>
    </Html>
  );
}

function BayCameraRig({
  scrollRef,
  waypoints,
}: {
  scrollRef: React.MutableRefObject<ScrollStateRef>;
  waypoints: CameraWaypoint[];
}) {
  const { camera, pointer } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);
  const currentLook = useRef(new THREE.Vector3(0, 3.8, 24.0));

  useFrame((_, delta) => {
    interpolateWaypoints(scrollRef.current.progress, waypoints, targetPos, targetLook);

    targetPos.x += pointer.x * 0.42;
    targetPos.y += pointer.y * 0.2;
    targetLook.x += pointer.x * 0.18;

    const damp = Math.min(1, delta * 5.6);
    camera.position.lerp(targetPos, damp);
    currentLook.current.lerp(targetLook, damp);
    camera.lookAt(currentLook.current);
  });

  return null;
}

export function BayScene({
  scrollRef,
  sectionStops,
  selectedProduct,
  blueprintMode,
  highlightedHoistPart,
}: {
  scrollRef: React.MutableRefObject<ScrollStateRef>;
  sectionStops: SectionStops;
  selectedProduct: CranePresetId;
  blueprintMode: boolean;
  highlightedHoistPart: HoistPartId | null;
}) {
  useEffect(() => {
    setBlueprintMaterialMode(blueprintMode);
  }, [blueprintMode]);

  const waypoints = useMemo(() => buildWaypoints(sectionStops), [sectionStops]);
  const bgColor = blueprintMode ? '#0c1b30' : '#eae6dd';

  return (
    <div className="webgl-stage" aria-hidden="true">
      <Canvas
        shadows="percentage"
        dpr={[1, 1.5]}
        camera={{ fov: 44, near: 0.1, far: 180, position: [3.0, 1.85, 31.2] }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: blueprintMode ? 1.15 : 1.04,
        }}
      >
        <color attach="background" args={[bgColor]} />
        <fog attach="fog" args={[bgColor, 22, 64]} />

        {/* Architectural Industrial Daylight Rig */}
        <hemisphereLight args={[blueprintMode ? '#93c5fd' : '#ffffff', blueprintMode ? '#0f172a' : '#b8b1a5', 0.72]} />
        <directionalLight
          position={[16, 26, 18]}
          intensity={2.25}
          color="#fff7ea"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0004}
          shadow-camera-near={1}
          shadow-camera-far={95}
          shadow-camera-left={-24}
          shadow-camera-right={24}
          shadow-camera-top={24}
          shadow-camera-bottom={-24}
        />
        <directionalLight position={[-14, 10, -14]} intensity={0.62} color="#dbeafe" />

        {/* High-Contrast Studio / Skylight Reflections */}
        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="rect" intensity={3.2} color="#ffffff" position={[0, 10, -4]} scale={[16, 4, 1]} />
            <Lightformer form="rect" intensity={1.8} color="#fef3c7" position={[10, 5, 4]} scale={[10, 3, 1]} />
            <Lightformer form="rect" intensity={1.4} color="#e0e7ff" position={[-10, 4, 2]} scale={[10, 4, 1]} />
            <Lightformer form="rect" intensity={0.2} color="#181a1f" position={[0, -6, 0]} scale={[24, 24, 1]} />
          </group>
        </Environment>

        <ArchitecturalBayStructure />
        {!blueprintMode && <FactoryPropsLayer />}

        {/* Act 1 Station: Curved Overhead LCS (z=24) */}
        <CurvedLCSSystem scrollRef={scrollRef} position={[0, 0, 24]} />
        {blueprintMode && <BlueprintCallout position={[0.4, 5.2, 24]} text="LCS TRACK · 125KG – 2,000KG · EEPOS PROFILE" />}

        {/* Act 2 Station: Double-Girder EOT Bridge Crane (z=0) */}
        <DoubleGirderEOT
          scrollRef={scrollRef}
          position={[0, 0, 0]}
          startT={sectionStops.about - 0.04}
          endT={sectionStops.products - 0.02}
        />
        {blueprintMode && <BlueprintCallout position={[0, 7.1, 0]} text="EOT DOUBLE GIRDER · SPAN 18.5M · SWL 25T" />}

        {/* Act 3 Station: Interactive 3D Product Turntable Framed Large on Right (x=2.6, z=-24) */}
        <ProductStageCrane
          selectedProduct={selectedProduct}
          scrollRef={scrollRef}
          position={[2.6, 0, -24]}
        />
        {blueprintMode && <BlueprintCallout position={[2.6, 4.6, -24]} text={`GA MODEL // ${selectedProduct.toUpperCase()}`} />}

        {/* Act 4 Station: Grounded Test-Rig + Exploded Capital Maroon Wire-Rope Hoist (x=-2.2, z=-46) */}
        <ExplodedHoistAssembly
          scrollRef={scrollRef}
          position={[-2.2, 0, -46]}
          highlightedPart={highlightedHoistPart}
          centerT={sectionStops.precision + 0.04}
        />
        {blueprintMode && <BlueprintCallout position={[-2.2, 4.2, -46]} text="WIRE ROPE HOIST · FEM 2M–4M · LIFT 36M" />}

        {/* Act 5 Station: Synchronized Tandem Lift (z=-68) */}
        <TandemLiftStage
          scrollRef={scrollRef}
          position={[0, 0, -68]}
          startT={sectionStops.services - 0.05}
          endT={sectionStops.contact - 0.02}
        />
        {blueprintMode && <BlueprintCallout position={[0, 5.8, -68]} text="TANDEM SYNC · CLOSED-LOOP ENCODER LOCK" />}

        {!blueprintMode && (
          <ContactShadows
            position={[0, 0.01, -24]}
            opacity={0.34}
            scale={48}
            blur={2.1}
            far={12}
            resolution={256}
            frames={1}
            color="#15171a"
          />
        )}

        {/* Lightweight Post-Processing: half-res N8AO, multisampling off, Bloom only in CAD View */}
        {blueprintMode ? (
          <EffectComposer multisampling={0}>
            <N8AO
              halfRes
              aoSamples={8}
              denoiseSamples={4}
              aoRadius={0.8}
              intensity={0.5}
              distanceFalloff={1.1}
            />
            <Bloom
              intensity={0.55}
              luminanceThreshold={0.45}
              mipmapBlur
            />
          </EffectComposer>
        ) : (
          <EffectComposer multisampling={0}>
            <N8AO
              halfRes
              aoSamples={8}
              denoiseSamples={4}
              aoRadius={0.8}
              intensity={1.5}
              distanceFalloff={1.1}
            />
          </EffectComposer>
        )}

        <BayCameraRig scrollRef={scrollRef} waypoints={waypoints} />
      </Canvas>
    </div>
  );
}
