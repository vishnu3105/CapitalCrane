import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { craneMaterials } from './materials';
import {
  BoxGirderCAD,
  DetailedHookBlock,
  ElectricMotorCAD,
  EndCarriageCAD,
  FestoonCableLoops,
  GirderCatwalk,
  GroovedRopeDrum,
  HelicalGearboxCAD,
  IBeamMesh,
} from './MachineryParts';
import type { CranePresetId } from '../data/capitalData';

export interface ScrollStateRef {
  progress: number;
  velocity: number;
}

export type HoistPartId = 'frame' | 'drum' | 'motor' | 'gearbox' | 'hook';

/**
 * Reusable coiled spiral power drop hose for LCS chain hoists.
 */
function SpiralDropCable({ height = 1.4, position = [0, 0, 0] }: { height?: number; position?: [number, number, number] }) {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const turns = 11;
    const steps = 84;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * turns * Math.PI * 2;
      const r = 0.05;
      pts.push(new THREE.Vector3(Math.cos(ang) * r, -t * height, Math.sin(ang) * r));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 72, 0.011, 6, false);
  }, [height]);

  return <mesh position={position} geometry={geo} material={craneMaterials.rubberCable} castShadow />;
}

/**
 * Act 1: Photorealistic Curved Overhead Light Crane System (LCS) suspended cleanly from y=8.65 roof trusses.
 */
export function CurvedLCSSystem({
  scrollRef,
  position = [0, 0, 0],
}: {
  scrollRef: React.MutableRefObject<ScrollStateRef>;
  position?: [number, number, number];
}) {
  const hoist1Ref = useRef<THREE.Group>(null);
  const hoist2Ref = useRef<THREE.Group>(null);
  const rope1LenRef = useRef(1.85);
  const rope2LenRef = useRef(1.45);

  const { curve1, curve2, geo1, geo2, conductorGeo1, hangerPoints } = useMemo(() => {
    const c1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.5, 4.6, -4.0),
      new THREE.Vector3(-3.8, 4.6, -1.2),
      new THREE.Vector3(0.4, 4.6, 1.5),
      new THREE.Vector3(2.8, 4.6, 4.2),
      new THREE.Vector3(1.2, 4.6, 7.2),
      new THREE.Vector3(-4.2, 4.6, 8.2),
    ]);
    const c2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7.0, 4.6, -5.8),
      new THREE.Vector3(-1.5, 4.6, -3.4),
      new THREE.Vector3(3.6, 4.6, -0.5),
      new THREE.Vector3(6.2, 4.6, 2.8),
      new THREE.Vector3(4.5, 4.6, 6.4),
    ]);

    const shape = new THREE.Shape();
    shape.moveTo(-0.14, -0.2);
    shape.lineTo(0.14, -0.2);
    shape.lineTo(0.14, -0.11);
    shape.lineTo(0.055, -0.11);
    shape.lineTo(0.055, 0.12);
    shape.lineTo(0.14, 0.12);
    shape.lineTo(0.14, 0.2);
    shape.lineTo(-0.14, 0.2);
    shape.lineTo(-0.14, 0.12);
    shape.lineTo(-0.055, 0.12);
    shape.lineTo(-0.055, -0.11);
    shape.lineTo(-0.14, -0.11);
    shape.closePath();

    const g1 = new THREE.ExtrudeGeometry(shape, { steps: 96, bevelEnabled: false, extrudePath: c1 });
    const g2 = new THREE.ExtrudeGeometry(shape, { steps: 84, bevelEnabled: false, extrudePath: c2 });

    const c1Conductor = new THREE.CatmullRomCurve3(
      c1.getPoints(24).map((p) => new THREE.Vector3(p.x + 0.16, p.y + 0.04, p.z))
    );
    const condGeo = new THREE.TubeGeometry(c1Conductor, 64, 0.02, 8, false);

    const hangers: THREE.Vector3[] = [];
    for (let i = 0; i <= 6; i++) {
      hangers.push(c1.getPointAt(i / 6));
      hangers.push(c2.getPointAt(i / 6));
    }

    return { curve1: c1, curve2: c2, geo1: g1, geo2: g2, conductorGeo1: condGeo, hangerPoints: hangers };
  }, []);

  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpTan = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const t = THREE.MathUtils.clamp(scrollRef.current.progress / 0.22, 0, 1);
    const idle = Math.sin(clock.elapsedTime * 0.42) * 0.025;

    const u1 = THREE.MathUtils.clamp(0.28 + t * 0.46 + idle, 0.06, 0.94);
    const u2 = THREE.MathUtils.clamp(0.62 - t * 0.34 - idle * 0.8, 0.06, 0.94);

    if (hoist1Ref.current) {
      curve1.getPointAt(u1, tmpPos);
      curve1.getTangentAt(u1, tmpTan);
      hoist1Ref.current.position.copy(tmpPos);
      hoist1Ref.current.rotation.y = Math.atan2(tmpTan.x, tmpTan.z);
    }
    if (hoist2Ref.current) {
      curve2.getPointAt(u2, tmpPos);
      curve2.getTangentAt(u2, tmpTan);
      hoist2Ref.current.position.copy(tmpPos);
      hoist2Ref.current.rotation.y = Math.atan2(tmpTan.x, tmpTan.z);
    }

    rope1LenRef.current = 1.65 + t * 0.85;
    rope2LenRef.current = 1.35 + t * 0.7;
  });

  return (
    <group position={position}>
      {/* Overhead Secondary Steel Grid at Roof Truss Level (y=8.52) */}
      {[-4, 1, 6].map((z) => (
        <IBeamMesh
          key={z}
          length={18}
          height={0.22}
          width={0.16}
          material={craneMaterials.roofTruss}
          position={[0, 8.5, z]}
          rotation={[0, Math.PI / 2, 0]}
        />
      ))}

      {/* Curved Yellow LCS Tracks + Copper/Maroon Busbar */}
      <mesh geometry={geo1} material={craneMaterials.safetyYellow} castShadow receiveShadow />
      <mesh geometry={geo2} material={craneMaterials.safetyYellow} castShadow receiveShadow />
      <mesh geometry={conductorGeo1} material={craneMaterials.capitalMaroon} />

      {/* Full-Height Ceiling Hanger Struts Connecting Rails (y=4.6) to Roof Grid (y=8.55) */}
      {hangerPoints.map((pt, idx) => (
        <group key={idx} position={[pt.x, 6.62, pt.z]}>
          <mesh material={craneMaterials.roofTruss} castShadow>
            <boxGeometry args={[0.09, 3.92, 0.09]} />
          </mesh>
          <mesh position={[0, 1.94, 0]} material={craneMaterials.darkForged}>
            <boxGeometry args={[0.28, 0.08, 0.28]} />
          </mesh>
          <mesh position={[0, -1.9, 0]} material={craneMaterials.brushedSteel}>
            <boxGeometry args={[0.34, 0.12, 0.28]} />
          </mesh>
        </group>
      ))}

      {/* H1 Detailed Electric Chain Hoist Trolley */}
      <group ref={hoist1Ref}>
        <mesh position={[0, -0.18, 0]} material={craneMaterials.darkForged} castShadow>
          <boxGeometry args={[0.38, 0.15, 0.62]} />
        </mesh>
        {[-0.22, 0.22].map((z) => (
          <mesh key={z} position={[0, -0.05, z]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.brushedSteel}>
            <cylinderGeometry args={[0.065, 0.065, 0.32, 16]} />
          </mesh>
        ))}
        <mesh position={[0, -0.52, 0]} material={craneMaterials.safetyYellow} castShadow>
          <boxGeometry args={[0.5, 0.42, 0.68]} />
        </mesh>
        <ElectricMotorCAD radius={0.16} length={0.38} position={[0, -0.52, 0.46]} />
        <mesh position={[0.26, -0.52, 0]} material={craneMaterials.capitalMaroon}>
          <boxGeometry args={[0.04, 0.26, 0.48]} />
        </mesh>
        <mesh position={[-0.16, -0.96, -0.16]} material={craneMaterials.rubberCable} castShadow>
          <cylinderGeometry args={[0.14, 0.11, 0.56, 16]} />
        </mesh>
        <SpiralDropCable height={1.4} position={[0.24, -0.68, -0.22]} />
        <group position={[0, -0.74, 0]}>
          <DetailedHookBlock ropeLengthRef={rope1LenRef} ropeLength={1.65} scale={0.95} />
        </group>
      </group>

      {/* H2 Detailed Electric Chain Hoist Trolley */}
      <group ref={hoist2Ref}>
        <mesh position={[0, -0.18, 0]} material={craneMaterials.darkForged} castShadow>
          <boxGeometry args={[0.36, 0.14, 0.58]} />
        </mesh>
        <mesh position={[0, -0.5, 0]} material={craneMaterials.safetyYellow} castShadow>
          <boxGeometry args={[0.46, 0.4, 0.62]} />
        </mesh>
        <ElectricMotorCAD radius={0.15} length={0.34} position={[0, -0.5, -0.44]} />
        <mesh position={[-0.24, -0.5, 0]} material={craneMaterials.capitalMaroon}>
          <boxGeometry args={[0.04, 0.24, 0.44]} />
        </mesh>
        <mesh position={[0.16, -0.92, 0.14]} material={craneMaterials.rubberCable} castShadow>
          <cylinderGeometry args={[0.12, 0.1, 0.5, 16]} />
        </mesh>
        <group position={[0, -0.72, 0]}>
          <DetailedHookBlock ropeLengthRef={rope2LenRef} ropeLength={1.35} scale={0.85} spinSpeed={-0.2} />
        </group>
      </group>
    </group>
  );
}

/**
 * Act 2: Full-span CAD Double-Girder EOT Bridge Crane riding cleanly on runway rails.
 */
export function DoubleGirderEOT({
  scrollRef,
  position = [0, 0, 0],
  startT = 0.1,
  endT = 0.34,
}: {
  scrollRef: React.MutableRefObject<ScrollStateRef>;
  position?: [number, number, number];
  startT?: number;
  endT?: number;
}) {
  const bridgeRef = useRef<THREE.Group>(null);
  const trolleyRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const p = scrollRef.current.progress;
    const localT = THREE.MathUtils.clamp((p - startT) / Math.max(0.05, endT - startT), 0, 1);
    const gentleFloat = Math.sin(clock.elapsedTime * 0.48) * 0.18;

    if (bridgeRef.current) {
      bridgeRef.current.position.z = THREE.MathUtils.lerp(-5.5, 5.2, localT) + gentleFloat;
    }
    if (trolleyRef.current) {
      trolleyRef.current.position.x = THREE.MathUtils.lerp(-4.1, 3.7, localT);
    }
  });

  return (
    <group position={position}>
      {/* True Extruded Runway I-Beams & Top Steel Crane Rails */}
      <IBeamMesh length={22} height={0.56} width={0.34} position={[-6.8, 5.2, 0]} />
      <IBeamMesh length={22} height={0.56} width={0.34} position={[6.8, 5.2, 0]} />
      <mesh position={[-6.8, 5.52, 0]} material={craneMaterials.brushedSteel}>
        <boxGeometry args={[0.11, 0.09, 22]} />
      </mesh>
      <mesh position={[6.8, 5.52, 0]} material={craneMaterials.brushedSteel}>
        <boxGeometry args={[0.11, 0.09, 22]} />
      </mesh>

      {/* Architectural Columns + Steel Corbel Brackets + Runway End-Stop Buffers */}
      {[-9, -3, 3, 9].map((z) => (
        <group key={z}>
          <mesh position={[-7.25, 3.2, z]} material={craneMaterials.concreteWall} castShadow receiveShadow>
            <boxGeometry args={[0.55, 6.4, 0.58]} />
          </mesh>
          <mesh position={[-6.85, 4.72, z]} material={craneMaterials.machinedNavy} castShadow>
            <boxGeometry args={[0.56, 0.46, 0.44]} />
          </mesh>
          <mesh position={[7.25, 3.2, z]} material={craneMaterials.concreteWall} castShadow receiveShadow>
            <boxGeometry args={[0.55, 6.4, 0.58]} />
          </mesh>
          <mesh position={[6.85, 4.72, z]} material={craneMaterials.machinedNavy} castShadow>
            <boxGeometry args={[0.56, 0.46, 0.44]} />
          </mesh>
        </group>
      ))}
      {[-10.7, 10.7].map((z) => (
        <group key={`buf-${z}`}>
          <mesh position={[-6.8, 5.66, z]} material={craneMaterials.hazardStripe}>
            <boxGeometry args={[0.26, 0.22, 0.24]} />
          </mesh>
          <mesh position={[6.8, 5.66, z]} material={craneMaterials.hazardStripe}>
            <boxGeometry args={[0.26, 0.22, 0.24]} />
          </mesh>
        </group>
      ))}

      {/* Moving EOT Bridge */}
      <group ref={bridgeRef}>
        <BoxGirderCAD span={13.5} height={0.72} width={0.44} ribCount={9} position={[0, 6.08, -0.78]} />
        <BoxGirderCAD span={13.5} height={0.72} width={0.44} ribCount={9} position={[0, 6.08, 0.78]} />

        {/* Central Bolted Girder Splice Plates */}
        {[-0.78, 0.78].map((z) => (
          <mesh key={z} position={[-3.4, 6.08, z]} material={craneMaterials.darkForged}>
            <boxGeometry args={[0.38, 0.76, 0.47]} />
          </mesh>
        ))}

        {/* Painted CAPITAL CRANES® · SWL 25 TONNES Stencil Plates Cleared Past Web Ribs (z=±1.045) */}
        <mesh position={[0, 6.08, 1.045]} material={craneMaterials.girderStencil}>
          <planeGeometry args={[5.2, 0.58]} />
        </mesh>
        <mesh position={[0, 6.08, -1.045]} rotation={[0, Math.PI, 0]} material={craneMaterials.girderStencil}>
          <planeGeometry args={[5.2, 0.58]} />
        </mesh>

        {/* Catwalk on Rear Girder so Front CAPITAL CRANES® Signage is 100% Unobstructed */}
        <group position={[0, 5.8, -1.32]} rotation={[0, Math.PI, 0]}>
          <GirderCatwalk span={12.4} position={[0, 0, 0]} />
        </group>
        <FestoonCableLoops span={11.8} loops={8} sag={0.62} position={[0, 5.82, 1.06]} />

        <EndCarriageCAD length={2.9} position={[-6.8, 5.84, 0]} />
        <EndCarriageCAD length={2.9} position={[6.8, 5.84, 0]} />

        {/* Bridge Control Cabinet & Warning Strobe Beacon */}
        <mesh position={[-5.95, 6.32, 1.3]} material={craneMaterials.cabinetGrey} castShadow>
          <boxGeometry args={[0.72, 0.92, 0.34]} />
        </mesh>
        <mesh position={[-6.78, 6.26, 1.2]} material={craneMaterials.laserAmber}>
          <cylinderGeometry args={[0.07, 0.08, 0.14, 14]} />
        </mesh>

        <ElectricMotorCAD radius={0.18} length={0.48} position={[-6.35, 5.84, 1.1]} rotation={[0, Math.PI / 2, 0]} />
        <ElectricMotorCAD radius={0.18} length={0.48} position={[6.35, 5.84, -1.1]} rotation={[0, -Math.PI / 2, 0]} />

        {/* Cross-Travel Open-Winch Crab Trolley Seated Flush on Girder Rails (y=6.55) */}
        <group ref={trolleyRef} position={[0, 6.79, 0]}>
          <mesh material={craneMaterials.capitalMaroon} castShadow>
            <boxGeometry args={[1.76, 0.24, 1.95]} />
          </mesh>
          {[-0.65, 0.65].map((x) =>
            [-0.78, 0.78].map((z) => (
              <mesh
                key={`${x}-${z}`}
                position={[x, -0.1, z]}
                rotation={[Math.PI / 2, 0, 0]}
                material={craneMaterials.brushedSteel}
              >
                <cylinderGeometry args={[0.14, 0.14, 0.09, 18]} />
              </mesh>
            ))
          )}
          <mesh position={[-0.18, 0.2, 0]} material={craneMaterials.darkForged}>
            <boxGeometry args={[1.2, 0.18, 0.6]} />
          </mesh>
          <GroovedRopeDrum radius={0.3} length={1.05} position={[-0.18, 0.44, 0]} />
          <HelicalGearboxCAD scale={0.58} position={[0.45, 0.44, -0.25]} />
          <ElectricMotorCAD radius={0.18} length={0.55} position={[0.48, 0.44, 0.45]} />
          {/* Wire ropes routed continuously straight down from drum center (y=+0.44) */}
          <group position={[-0.18, 0.44, 0]}>
            <DetailedHookBlock ropeLength={3.25} scale={1.12} />
          </group>
        </group>
      </group>
    </group>
  );
}

/**
 * Act 4: Grounded Steel Test-Stand Gantry + Exploded Capital Maroon Wire-Rope Hoist.
 * Origin at floor level (y = 0) so stanchions, overhead I-beam, trolley wheels, and guide rods stay 100% grounded.
 */
export function ExplodedHoistAssembly({
  scrollRef,
  position = [0, 0, 0],
  forceExplode,
  highlightedPart = null,
  centerT = 0.54,
}: {
  scrollRef: React.MutableRefObject<ScrollStateRef>;
  position?: [number, number, number];
  forceExplode?: number;
  highlightedPart?: HoistPartId | null;
  centerT?: number;
}) {
  const hoistGroupRef = useRef<THREE.Group>(null);
  const leftPlateRef = useRef<THREE.Group>(null);
  const rightPlateRef = useRef<THREE.Group>(null);
  const drumGroupRef = useRef<THREE.Group>(null);
  const motorRef = useRef<THREE.Group>(null);
  const gearboxRef = useRef<THREE.Group>(null);
  const hookGroupRef = useRef<THREE.Group>(null);
  const hoistRopeLenRef = useRef(1.56);

  useFrame(() => {
    const p = scrollRef.current.progress;
    const rawExplode =
      forceExplode !== undefined
        ? forceExplode
        : Math.max(0, 1 - Math.abs(p - centerT) / 0.14);

    const e = THREE.MathUtils.smoothstep(rawExplode, 0, 1);

    if (leftPlateRef.current) {
      leftPlateRef.current.position.x = -0.88 - e * 0.56;
    }
    if (rightPlateRef.current) {
      rightPlateRef.current.position.x = 0.88 + e * 0.56;
    }
    const drumY = 2.68 + e * 0.14;
    if (drumGroupRef.current) {
      drumGroupRef.current.position.y = drumY;
    }
    if (motorRef.current) {
      motorRef.current.position.z = 0.76 + e * 0.56;
    }
    if (gearboxRef.current) {
      gearboxRef.current.position.z = -0.78 - e * 0.56;
    }
    // Anchor hook ropes directly at drumY so the braided cables NEVER detach from the drum
    const hookTargetY = 1.12 - e * 0.14;
    if (hookGroupRef.current) {
      hookGroupRef.current.position.y = drumY;
    }
    hoistRopeLenRef.current = Math.max(0.8, drumY - hookTargetY);
  });

  return (
    <group position={position}>
      {/* Grounded Steel Hoist Test-Rig Portal Frame (Floor y=0 up to I-Beam y=3.78) */}
      {[-2.35, 2.35].map((x) => (
        <group key={x}>
          {/* Heavy Anchored Baseplate + 4 Corner Anchor Bolts */}
          <mesh position={[x, 0.07, 0]} material={craneMaterials.darkForged} receiveShadow>
            <boxGeometry args={[0.78, 0.14, 1.52]} />
          </mesh>
          {[-0.28, 0.28].map((bx) =>
            [-0.6, 0.6].map((bz) => (
              <mesh key={`${bx}-${bz}`} position={[x + bx, 0.16, bz]} material={craneMaterials.brushedSteel}>
                <cylinderGeometry args={[0.032, 0.032, 0.05, 6]} />
              </mesh>
            ))
          )}
          {/* Twin A-Frame Stanchion Legs Meeting Flush Under Top Saddle Plate (y=3.55) */}
          <mesh position={[x, 1.85, -0.34]} rotation={[-0.1, 0, 0]} material={craneMaterials.machinedNavy} castShadow>
            <boxGeometry args={[0.24, 3.45, 0.24]} />
          </mesh>
          <mesh position={[x, 1.85, 0.34]} rotation={[0.1, 0, 0]} material={craneMaterials.machinedNavy} castShadow>
            <boxGeometry args={[0.24, 3.45, 0.24]} />
          </mesh>
          {/* Mid Horizontal Tie-Brace */}
          <mesh position={[x, 1.55, 0]} material={craneMaterials.machinedNavy}>
            <boxGeometry args={[0.18, 0.2, 0.72]} />
          </mesh>
          {/* Top Steel Saddle Cap Plate Bolted Directly to Overhead I-Beam Flange (y=3.59) */}
          <mesh position={[x, 3.55, 0]} material={craneMaterials.darkForged} castShadow>
            <boxGeometry args={[0.42, 0.09, 0.88]} />
          </mesh>
          {/* Diagonal Corner Knee Gusset */}
          <mesh
            position={[x > 0 ? x - 0.32 : x + 0.32, 3.25, 0]}
            rotation={[0, 0, x > 0 ? -0.78 : 0.78]}
            material={craneMaterials.capitalMaroon}
          >
            <boxGeometry args={[0.16, 0.85, 0.22]} />
          </mesh>
        </group>
      ))}
      {/* Overhead Monorail Test I-Beam Seated Flush on Saddle Plates */}
      <IBeamMesh
        length={5.4}
        height={0.38}
        width={0.28}
        material={craneMaterials.safetyYellow}
        position={[0, 3.78, 0]}
        rotation={[0, Math.PI / 2, 0]}
      />
      {/* End-Stop Buffers on Monorail */}
      {[-2.62, 2.62].map((x) => (
        <mesh key={x} position={[x, 3.78, 0]} material={craneMaterials.hazardStripe}>
          <boxGeometry args={[0.14, 0.3, 0.26]} />
        </mesh>
      ))}

      {/* Floor Calibration Test Weight Directly Under Hook */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.07, 0]} material={craneMaterials.timberCrate} receiveShadow>
          <boxGeometry args={[1.1, 0.14, 0.9]} />
        </mesh>
        <mesh position={[0, 0.32, 0]} material={craneMaterials.darkForged} castShadow receiveShadow>
          <boxGeometry args={[0.78, 0.36, 0.65]} />
        </mesh>
        <mesh position={[0, 0.54, 0]} material={craneMaterials.hazardStripe}>
          <boxGeometry args={[0.32, 0.08, 0.32]} />
        </mesh>
        <mesh position={[0, 0.62, 0]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.brushedSteel}>
          <torusGeometry args={[0.09, 0.024, 10, 20]} />
        </mesh>
      </group>

      {/* Hoist Assembly Bolted Solidly to Trolley Cheek Plates & Bottom Flange */}
      <group ref={hoistGroupRef}>
        {/* Trolley Side Cheek Plates Connecting Axle Pins (y=3.54) to Chassis (y=3.32) */}
        {[-0.24, 0.24].map((z) => (
          <mesh key={z} position={[0, 3.44, z]} material={craneMaterials.darkForged} castShadow>
            <boxGeometry args={[1.9, 0.32, 0.06]} />
          </mesh>
        ))}
        {/* Top Trolley Chassis Sitting Flush on Side Frame Tops (y=3.24) */}
        <mesh position={[0, 3.29, 0]} material={craneMaterials.darkForged} castShadow>
          <boxGeometry args={[2.04, 0.16, 1.24]} />
        </mesh>
        {/* Flanged Trolley Wheels Riding Directly on Lower Flange of Yellow I-Beam */}
        {[-0.75, 0.75].map((x) =>
          [-0.22, 0.22].map((z) => (
            <mesh
              key={`${x}-${z}`}
              position={[x, 3.56, z]}
              rotation={[Math.PI / 2, 0, 0]}
              material={craneMaterials.brushedSteel}
              castShadow
            >
              <cylinderGeometry args={[0.12, 0.12, 0.07, 20]} />
            </mesh>
          ))
        )}

        {/* Control Panel Enclosure + Cable Gland + Rotary Limit Switch Mounted on Frame */}
        <mesh position={[-1.12, 3.04, 0.42]} material={craneMaterials.cabinetGrey} castShadow>
          <boxGeometry args={[0.26, 0.44, 0.38]} />
        </mesh>
        <mesh position={[-1.12, 3.3, 0.42]} material={craneMaterials.laserAmber}>
          <cylinderGeometry args={[0.05, 0.055, 0.09, 12]} />
        </mesh>

        {/* Precision X-Axis & Z-Axis Exploded Alignment Guide Shafts */}
        <mesh position={[0, 2.68, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.brushedSteel}>
          <cylinderGeometry args={[0.042, 0.042, 2.95, 14]} />
        </mesh>
        <mesh position={[0, 3.12, -0.48]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.brushedSteel}>
          <cylinderGeometry args={[0.038, 0.038, 2.95, 14]} />
        </mesh>
        <mesh position={[0, 3.12, 0.48]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.brushedSteel}>
          <cylinderGeometry args={[0.038, 0.038, 2.95, 14]} />
        </mesh>
        <mesh position={[0, 2.68, 0]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.brushedSteel}>
          <cylinderGeometry args={[0.045, 0.045, 2.65, 14]} />
        </mesh>

        {/* Left & Right Maroon Side Plates with Bolted Stiffeners & Nameplates */}
        {[
          { ref: leftPlateRef, x: -0.88 },
          { ref: rightPlateRef, x: 0.88 },
        ].map((side, idx) => (
          <group
            key={idx}
            ref={side.ref}
            position={[side.x, 2.68, 0]}
            scale={highlightedPart === 'frame' ? 1.07 : 1}
          >
            <mesh
              material={highlightedPart === 'frame' ? craneMaterials.partHighlight : craneMaterials.capitalMaroon}
              castShadow
            >
              <boxGeometry args={[0.22, 1.16, 1.22]} />
            </mesh>
            <mesh position={[idx === 0 ? -0.12 : 0.12, 0, 0]} material={craneMaterials.darkForged}>
              <boxGeometry args={[0.04, 0.9, 0.94]} />
            </mesh>
            <mesh
              position={[idx === 0 ? -0.145 : 0.145, 0, 0]}
              rotation={[0, idx === 0 ? -Math.PI / 2 : Math.PI / 2, 0]}
              material={craneMaterials.hoistNameplate}
            >
              <planeGeometry args={[0.88, 0.34]} />
            </mesh>
            {[-0.38, 0.38].map((bz) =>
              [-0.38, 0.38].map((by) => (
                <mesh
                  key={`${bz}-${by}`}
                  position={[idx === 0 ? -0.15 : 0.15, by, bz]}
                  rotation={[0, 0, Math.PI / 2]}
                  material={craneMaterials.brushedSteel}
                >
                  <cylinderGeometry args={[0.032, 0.032, 0.04, 6]} />
                </mesh>
              ))
            )}
          </group>
        ))}

        {/* Grooved Wire-Rope Drum + Rope Guide Collar */}
        <group
          ref={drumGroupRef}
          position={[0, 2.68, 0]}
          scale={highlightedPart === 'drum' ? 1.1 : 1}
        >
          <GroovedRopeDrum radius={0.38} length={1.48} />
          <mesh rotation={[0, 0, Math.PI / 2]} material={craneMaterials.darkForged}>
            <cylinderGeometry args={[0.41, 0.41, 0.14, 28]} />
          </mesh>
          {highlightedPart === 'drum' && (
            <mesh rotation={[0, Math.PI / 2, 0]} material={craneMaterials.laserAmber}>
              <torusGeometry args={[0.46, 0.016, 8, 32]} />
            </mesh>
          )}
        </group>

        {/* Finned Electric Motor */}
        <group
          ref={motorRef}
          position={[0, 2.68, 0.76]}
          scale={highlightedPart === 'motor' ? 1.1 : 1}
        >
          <ElectricMotorCAD radius={0.3} length={0.82} />
          {highlightedPart === 'motor' && (
            <mesh material={craneMaterials.laserAmber}>
              <torusGeometry args={[0.4, 0.016, 8, 32]} />
            </mesh>
          )}
        </group>

        {/* Helical Gearbox & Electromagnetic Brake */}
        <group
          ref={gearboxRef}
          position={[0, 2.68, -0.78]}
          scale={highlightedPart === 'gearbox' ? 1.1 : 1}
        >
          <HelicalGearboxCAD scale={1.0} />
          {highlightedPart === 'gearbox' && (
            <mesh material={craneMaterials.laserAmber}>
              <torusGeometry args={[0.5, 0.016, 8, 32]} />
            </mesh>
          )}
        </group>

        {/* Dual Braided Wire Ropes Anchored Directly Into Grooved Drum (y=2.68) */}
        <group
          ref={hookGroupRef}
          position={[0, 2.68, 0]}
          scale={highlightedPart === 'hook' ? 1.12 : 1}
        >
          <DetailedHookBlock ropeLengthRef={hoistRopeLenRef} ropeLength={1.56} scale={0.96} spinSpeed={0.3} />
        </group>
      </group>
    </group>
  );
}

/**
 * Act 3: Interactive 3D Product Turntable with grounded, structurally connected CAD presets.
 */
export function ProductStageCrane({
  selectedProduct,
  scrollRef,
  position = [0, 0, 0],
}: {
  selectedProduct: CranePresetId;
  scrollRef: React.MutableRefObject<ScrollStateRef>;
  position?: [number, number, number];
}) {
  const stageRef = useRef<THREE.Group>(null);
  const jibBoomRef = useRef<THREE.Group>(null);
  const movingTrolleyRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const p = scrollRef.current.progress;
    const t = THREE.MathUtils.clamp((p - 0.32) / 0.24, 0, 1);

    if (stageRef.current) {
      stageRef.current.rotation.y = t * Math.PI * 0.65 + Math.sin(clock.elapsedTime * 0.3) * 0.16;
    }
    if (jibBoomRef.current) {
      jibBoomRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.65 + t * 3.0) * 0.95;
    }
    if (movingTrolleyRef.current) {
      if (selectedProduct === 'lcs' || selectedProduct === 'monorail') {
        const arcAngle = Math.PI * 0.72 + Math.sin(clock.elapsedTime * 0.8 + t * 3.5) * 0.6;
        movingTrolleyRef.current.position.set(Math.cos(arcAngle) * 1.65, 3.12, Math.sin(arcAngle) * 1.65);
        movingTrolleyRef.current.rotation.y = -arcAngle;
      } else {
        movingTrolleyRef.current.position.x = Math.sin(clock.elapsedTime * 0.8 + t * 4.0) * 1.55;
        movingTrolleyRef.current.rotation.y = 0;
      }
    }
  });

  return (
    <group position={position}>
      {/* Machined Steel & Concrete Inspection Turntable */}
      <mesh position={[0, -0.1, 0]} material={craneMaterials.concreteWall} receiveShadow>
        <cylinderGeometry args={[4.45, 4.65, 0.2, 64]} />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} material={craneMaterials.brushedSteel}>
        <ringGeometry args={[4.1, 4.32, 64]} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} material={craneMaterials.capitalMaroon}>
        <ringGeometry args={[3.98, 4.06, 64]} />
      </mesh>

      <group ref={stageRef}>
        {selectedProduct === 'eot-double' && (
          <group>
            {[-2.8, 2.8].map((x) => (
              <group key={x}>
                <mesh position={[x, 0.06, 0]} material={craneMaterials.darkForged}>
                  <boxGeometry args={[0.5, 0.12, 0.5]} />
                </mesh>
                <mesh position={[x, 1.7, 0]} material={craneMaterials.machinedNavy} castShadow>
                  <boxGeometry args={[0.28, 3.4, 0.28]} />
                </mesh>
                <IBeamMesh length={4.2} height={0.32} width={0.22} position={[x, 3.4, 0]} />
              </group>
            ))}
            <BoxGirderCAD span={5.9} height={0.44} width={0.3} ribCount={5} position={[0, 3.85, -0.45]} />
            <BoxGirderCAD span={5.9} height={0.44} width={0.3} ribCount={5} position={[0, 3.85, 0.45]} />
            <mesh position={[0, 3.85, 0.64]} material={craneMaterials.girderStencil}>
              <planeGeometry args={[3.4, 0.36]} />
            </mesh>
            <EndCarriageCAD length={1.75} position={[-2.8, 3.74, 0]} />
            <EndCarriageCAD length={1.75} position={[2.8, 3.74, 0]} />
            <FestoonCableLoops span={5.2} loops={5} sag={0.38} position={[0, 3.65, -0.75]} />
            <group ref={movingTrolleyRef} position={[0, 4.25, 0]}>
              <mesh material={craneMaterials.capitalMaroon} castShadow>
                <boxGeometry args={[0.98, 0.22, 1.15]} />
              </mesh>
              {[-0.36, 0.36].map((tx) =>
                [-0.45, 0.45].map((tz) => (
                  <mesh
                    key={`${tx}-${tz}`}
                    position={[tx, -0.1, tz]}
                    rotation={[Math.PI / 2, 0, 0]}
                    material={craneMaterials.brushedSteel}
                  >
                    <cylinderGeometry args={[0.09, 0.09, 0.06, 14]} />
                  </mesh>
                ))
              )}
              <mesh position={[-0.1, 0.14, 0]} material={craneMaterials.darkForged}>
                <boxGeometry args={[0.76, 0.12, 0.42]} />
              </mesh>
              <GroovedRopeDrum radius={0.2} length={0.68} position={[-0.1, 0.26, 0]} />
              <ElectricMotorCAD radius={0.14} length={0.36} position={[0.32, 0.26, 0.25]} />
              <group position={[-0.1, 0.26, 0]}>
                <DetailedHookBlock ropeLength={2.1} scale={0.78} />
              </group>
            </group>
          </group>
        )}

        {selectedProduct === 'eot-single' && (
          <group>
            {[-2.8, 2.8].map((x) => (
              <group key={x}>
                <mesh position={[x, 0.06, 0]} material={craneMaterials.darkForged}>
                  <boxGeometry args={[0.48, 0.12, 0.48]} />
                </mesh>
                <mesh position={[x, 1.7, 0]} material={craneMaterials.machinedNavy} castShadow>
                  <boxGeometry args={[0.26, 3.4, 0.26]} />
                </mesh>
                <IBeamMesh length={3.8} height={0.28} width={0.2} position={[x, 3.4, 0]} />
              </group>
            ))}
            <BoxGirderCAD span={5.8} height={0.48} width={0.34} ribCount={6} position={[0, 3.76, 0]} withRail={false} />
            <EndCarriageCAD length={1.45} position={[-2.8, 3.7, 0]} />
            <EndCarriageCAD length={1.45} position={[2.8, 3.7, 0]} />
            <FestoonCableLoops span={5.0} loops={5} sag={0.35} position={[0, 3.55, -0.35]} />
            <group ref={movingTrolleyRef} position={[0, 3.28, 0]}>
              {/* Underslung 4-Wheel Trolley Cheek Wrapping Girder Bottom Flange (y=3.52) */}
              <mesh position={[0, 0.24, 0]} material={craneMaterials.darkForged} castShadow>
                <boxGeometry args={[0.72, 0.22, 0.56]} />
              </mesh>
              <mesh material={craneMaterials.capitalMaroon} castShadow>
                <boxGeometry args={[0.78, 0.42, 0.64]} />
              </mesh>
              <ElectricMotorCAD radius={0.14} length={0.42} position={[0, 0, 0.45]} />
              <DetailedHookBlock ropeLength={1.65} scale={0.74} />
            </group>
          </group>
        )}

        {selectedProduct === 'gantry' && (
          <group>
            {/* Floor Crane Rails & End-Carriage Wheels Sitting Flush on y=0.12 */}
            {[-2.6, 2.6].map((x) => (
              <group key={x}>
                <mesh position={[x, 0.06, 0]} material={craneMaterials.brushedSteel}>
                  <boxGeometry args={[0.14, 0.12, 5.2]} />
                </mesh>
                {[-2.48, 2.48].map((bz) => (
                  <mesh key={bz} position={[x, 0.18, bz]} material={craneMaterials.hazardStripe}>
                    <boxGeometry args={[0.2, 0.16, 0.16]} />
                  </mesh>
                ))}
                <EndCarriageCAD length={2.5} position={[x, 0.46, 0]} />
                <mesh position={[x, 2.15, -0.45]} rotation={[-0.26, 0, 0]} material={craneMaterials.safetyYellow} castShadow>
                  <boxGeometry args={[0.28, 3.15, 0.3]} />
                </mesh>
                <mesh position={[x, 2.15, 0.45]} rotation={[0.26, 0, 0]} material={craneMaterials.safetyYellow} castShadow>
                  <boxGeometry args={[0.28, 3.15, 0.3]} />
                </mesh>
                <mesh position={[x, 1.95, 0]} material={craneMaterials.safetyYellow}>
                  <boxGeometry args={[0.16, 0.2, 1.05]} />
                </mesh>
                <mesh
                  position={[x > 0 ? x - 0.35 : x + 0.35, 3.2, 0]}
                  rotation={[0, 0, x > 0 ? -0.78 : 0.78]}
                  material={craneMaterials.capitalMaroon}
                >
                  <boxGeometry args={[0.16, 0.85, 0.24]} />
                </mesh>
              </group>
            ))}
            <BoxGirderCAD span={6.9} height={0.52} width={0.48} ribCount={7} position={[0, 3.74, 0]} withRail={false} />
            <FestoonCableLoops span={6.2} loops={6} sag={0.36} position={[0, 3.5, -0.42]} />
            <group ref={movingTrolleyRef} position={[0, 3.26, 0]}>
              <mesh position={[0, 0.24, 0]} material={craneMaterials.darkForged}>
                <boxGeometry args={[0.84, 0.22, 0.68]} />
              </mesh>
              <mesh material={craneMaterials.machinedNavy} castShadow>
                <boxGeometry args={[0.92, 0.44, 0.82]} />
              </mesh>
              <ElectricMotorCAD radius={0.15} length={0.45} position={[0, 0, 0.54]} />
              <DetailedHookBlock ropeLength={1.7} scale={0.78} />
            </group>
          </group>
        )}

        {selectedProduct === 'jib' && (
          <group>
            {/* Heavy Anchored Baseplate Centered Directly Beneath Pillar at x=-1.4 */}
            <mesh position={[-1.4, 0.08, 0]} material={craneMaterials.darkForged} castShadow>
              <cylinderGeometry args={[0.74, 0.82, 0.16, 28]} />
            </mesh>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const ang = (i / 6) * Math.PI * 2;
              return (
                <mesh
                  key={i}
                  position={[-1.4 + Math.cos(ang) * 0.58, 0.2, Math.sin(ang) * 0.58]}
                  material={craneMaterials.brushedSteel}
                >
                  <cylinderGeometry args={[0.04, 0.04, 0.16, 6]} />
                </mesh>
              );
            })}
            <mesh position={[-1.4, 1.98, 0]} material={craneMaterials.machinedNavy} castShadow>
              <cylinderGeometry args={[0.25, 0.3, 3.85, 24]} />
            </mesh>
            {/* 270-deg Slewing Bearing & Cantilever I-Beam Boom */}
            <group ref={jibBoomRef} position={[-1.4, 3.65, 0]}>
              <mesh material={craneMaterials.capitalMaroon} castShadow>
                <cylinderGeometry args={[0.32, 0.32, 0.54, 24]} />
              </mesh>
              <IBeamMesh
                length={3.9}
                height={0.34}
                width={0.22}
                material={craneMaterials.safetyYellow}
                position={[1.85, 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
              />
              {/* Underbrace Strut Connecting Slewing Collar to Boom Underside */}
              <mesh position={[0.92, -0.52, 0]} rotation={[0, 0, 0.45]} material={craneMaterials.darkForged} castShadow>
                <boxGeometry args={[2.0, 0.11, 0.11]} />
              </mesh>
              <group position={[2.8, -0.34, 0]}>
                <mesh material={craneMaterials.capitalMaroon} castShadow>
                  <boxGeometry args={[0.52, 0.36, 0.42]} />
                </mesh>
                <ElectricMotorCAD radius={0.12} length={0.3} position={[0, 0, 0.3]} />
                <DetailedHookBlock ropeLength={1.6} scale={0.72} />
              </group>
            </group>
          </group>
        )}

        {(selectedProduct === 'lcs' || selectedProduct === 'monorail') && (
          <group>
            {[-2.4, 2.4].map((x) =>
              [-1.8, 1.8].map((z) => (
                <group key={`${x}-${z}`}>
                  <mesh position={[x, 0.06, z]} material={craneMaterials.darkForged}>
                    <boxGeometry args={[0.34, 0.12, 0.34]} />
                  </mesh>
                  <mesh position={[x, 1.9, z]} material={craneMaterials.roofTruss} castShadow>
                    <boxGeometry args={[0.16, 3.8, 0.16]} />
                  </mesh>
                </group>
              ))
            )}
            <IBeamMesh length={5.4} height={0.22} width={0.16} material={craneMaterials.brushedSteel} position={[0, 3.65, -1.8]} rotation={[0, Math.PI / 2, 0]} />
            <IBeamMesh length={5.4} height={0.22} width={0.16} material={craneMaterials.brushedSteel} position={[0, 3.65, 1.8]} rotation={[0, Math.PI / 2, 0]} />
            {/* Overhead Cross-Headers & Drop Hangers Supporting Curved Rail */}
            {[-1.5, 0, 1.5].map((x) => (
              <IBeamMesh key={x} length={3.6} height={0.16} width={0.12} material={craneMaterials.roofTruss} position={[x, 3.65, 0]} />
            ))}
            {[0.25, 0.85, 1.55, 2.25, 2.95].map((ang, i) => (
              <mesh
                key={i}
                position={[Math.cos(ang) * 1.65, 3.51, Math.sin(ang) * 1.65]}
                material={craneMaterials.darkForged}
              >
                <boxGeometry args={[0.1, 0.28, 0.1]} />
              </mesh>
            ))}
            <mesh position={[0, 3.38, 0]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.safetyYellow} castShadow>
              <torusGeometry args={[1.65, 0.13, 14, 56, Math.PI * 1.45]} />
            </mesh>
            <group ref={movingTrolleyRef} position={[0, 3.12, 1.65]}>
              <mesh material={craneMaterials.safetyYellow} castShadow>
                <boxGeometry args={[0.56, 0.38, 0.56]} />
              </mesh>
              <ElectricMotorCAD radius={0.12} length={0.3} position={[0, 0, 0.36]} />
              <DetailedHookBlock ropeLength={1.55} scale={0.7} />
            </group>
          </group>
        )}

        {selectedProduct === 'underslung' && (
          <group>
            {[-2.4, 2.4].map((x) =>
              [-1.6, 1.6].map((z) => (
                <group key={`${x}-${z}`}>
                  <mesh position={[x, 0.06, z]} material={craneMaterials.darkForged}>
                    <boxGeometry args={[0.36, 0.12, 0.36]} />
                  </mesh>
                  <mesh position={[x, 2.1, z]} material={craneMaterials.roofTruss} castShadow>
                    <boxGeometry args={[0.18, 4.2, 0.18]} />
                  </mesh>
                </group>
              ))
            )}
            <IBeamMesh length={5.8} height={0.26} width={0.18} material={craneMaterials.roofTruss} position={[0, 4.18, -1.6]} rotation={[0, Math.PI / 2, 0]} />
            <IBeamMesh length={5.8} height={0.26} width={0.18} material={craneMaterials.roofTruss} position={[0, 4.18, 1.6]} rotation={[0, Math.PI / 2, 0]} />
            <BoxGirderCAD span={5.6} height={0.36} width={0.28} ribCount={5} position={[0, 3.55, 0]} withRail={false} />
            <EndCarriageCAD length={3.45} position={[-2.2, 3.88, 0]} />
            <EndCarriageCAD length={3.45} position={[2.2, 3.88, 0]} />
            <group ref={movingTrolleyRef} position={[0, 3.16, 0]}>
              <mesh position={[0, 0.22, 0]} material={craneMaterials.darkForged}>
                <boxGeometry args={[0.62, 0.2, 0.44]} />
              </mesh>
              <mesh material={craneMaterials.capitalMaroon} castShadow>
                <boxGeometry args={[0.68, 0.38, 0.54]} />
              </mesh>
              <ElectricMotorCAD radius={0.12} length={0.32} position={[0, 0, 0.36]} />
              <DetailedHookBlock ropeLength={1.65} scale={0.72} />
            </group>
          </group>
        )}

        {selectedProduct === 'hoist' && (
          <ExplodedHoistAssembly scrollRef={scrollRef} position={[0, 0, 0]} forceExplode={0.12} />
        )}
      </group>
    </group>
  );
}

/**
 * Act 5: Tandem Lift — Full Grounded Runway Columns, Twin EOT Bridges, Synchronized Ropes & Machined Rotor Load.
 */
export function TandemLiftStage({
  scrollRef,
  position = [0, 0, 0],
  startT = 0.66,
  endT = 0.86,
}: {
  scrollRef: React.MutableRefObject<ScrollStateRef>;
  position?: [number, number, number];
  startT?: number;
  endT?: number;
}) {
  const hoistLeftRef = useRef<THREE.Mesh>(null);
  const hoistRightRef = useRef<THREE.Mesh>(null);
  const hoistLeft2Ref = useRef<THREE.Mesh>(null);
  const hoistRight2Ref = useRef<THREE.Mesh>(null);
  const loadBeamRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const p = scrollRef.current.progress;
    const t = THREE.MathUtils.clamp((p - startT) / Math.max(0.05, endT - startT), 0, 1);
    const liftHeight = 0.65 + t * 1.85 + Math.sin(clock.elapsedTime * 0.75) * 0.04;

    if (loadBeamRef.current) {
      loadBeamRef.current.position.y = liftHeight;
    }

    // Exact rope span from hoist drum (y=4.68) down to shackle lug (y = liftHeight + 0.64)
    const drumY = 4.68;
    const lugY = liftHeight + 0.64;
    const ropeLen = Math.max(0.5, drumY - lugY);
    const midY = lugY + ropeLen / 2;

    for (const r of [hoistLeftRef.current, hoistRightRef.current, hoistLeft2Ref.current, hoistRight2Ref.current]) {
      if (r) {
        r.scale.y = ropeLen;
        r.position.y = midY;
      }
    }
  });

  return (
    <group position={position}>
      {/* 4 Grounded Runway Steel Columns + Baseplates + Diagonal Knee Gussets */}
      {[-4.2, 4.2].map((x) =>
        [-4.0, 4.0].map((z) => (
          <group key={`${x}-${z}`}>
            <mesh position={[x, 0.07, z]} material={craneMaterials.darkForged} receiveShadow>
              <boxGeometry args={[0.8, 0.14, 0.8]} />
            </mesh>
            <mesh position={[x, 2.5, z]} material={craneMaterials.machinedNavy} castShadow receiveShadow>
              <boxGeometry args={[0.38, 5.0, 0.38]} />
            </mesh>
            <mesh
              position={[x > 0 ? x - 0.35 : x + 0.35, 4.48, z]}
              rotation={[0, 0, x > 0 ? -0.78 : 0.78]}
              material={craneMaterials.machinedNavy}
            >
              <boxGeometry args={[0.16, 0.9, 0.24]} />
            </mesh>
          </group>
        ))
      )}

      {/* Twin Overhead Runway I-Beams Spanning X at z = ±4.0 */}
      {[-4.0, 4.0].map((z) => (
        <group key={z}>
          <IBeamMesh
            length={9.2}
            height={0.48}
            width={0.32}
            position={[0, 5.02, z]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <mesh position={[0, 5.3, z]} material={craneMaterials.brushedSteel}>
            <boxGeometry args={[9.1, 0.08, 0.1]} />
          </mesh>
        </group>
      ))}

      {/* Twin Synchronized Bridges Spanning Z Between the Two Runway Rails */}
      {[-2.4, 2.4].map((x) => (
        <group key={x}>
          {/* Maroon End-Trucks with Flanged Steel Wheels Riding on Runway Rails */}
          {[-4.0, 4.0].map((rz) => (
            <group key={rz} position={[x, 5.54, rz]}>
              <mesh rotation={[0, Math.PI / 2, 0]} material={craneMaterials.capitalMaroon} castShadow>
                <boxGeometry args={[0.42, 0.4, 1.4]} />
              </mesh>
              {[-0.48, 0.48].map((wx) => (
                <mesh key={wx} position={[wx, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.brushedSteel}>
                  <cylinderGeometry args={[0.14, 0.14, 0.14, 18]} />
                </mesh>
              ))}
            </group>
          ))}
          {/* Main Yellow Box Bridge with Web Stiffener Ribs & Capital Stencil */}
          <mesh position={[x, 5.56, 0]} material={craneMaterials.safetyYellow} castShadow>
            <boxGeometry args={[0.56, 0.6, 8.2]} />
          </mesh>
          <mesh
            position={[x + (x > 0 ? 0.32 : -0.32), 5.56, 0]}
            rotation={[0, x > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
            material={craneMaterials.girderStencil}
          >
            <planeGeometry args={[4.4, 0.46]} />
          </mesh>
          {[-3.0, -1.5, 0, 1.5, 3.0].map((rz) => (
            <mesh key={rz} position={[x, 5.56, rz]} material={craneMaterials.safetyYellow}>
              <boxGeometry args={[0.62, 0.56, 0.06]} />
            </mesh>
          ))}
          {/* Underslung Synchronized Hoist Unit + Amber Strobe */}
          <mesh position={[x, 5.04, 0]} material={craneMaterials.capitalMaroon} castShadow>
            <boxGeometry args={[0.92, 0.48, 1.18]} />
          </mesh>
          <mesh position={[x, 5.95, 0]} material={craneMaterials.laserAmber}>
            <cylinderGeometry args={[0.06, 0.07, 0.12, 12]} />
          </mesh>
          <GroovedRopeDrum radius={0.24} length={0.85} position={[x, 4.96, 0]} />
          <ElectricMotorCAD radius={0.16} length={0.44} position={[x, 4.96, 0.72]} />
        </group>
      ))}

      {/* Synchronized Laser Alignment Link */}
      <mesh position={[0, 4.86, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.laserAmber}>
        <cylinderGeometry args={[0.016, 0.016, 4.8, 8]} />
      </mesh>

      {/* Left & Right Synchronized Dual Braided Wire Ropes (Unit length 1 scaled exact to shackle!) */}
      <mesh ref={hoistLeftRef} position={[-2.47, 3.0, 0]} material={craneMaterials.wireRope} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1, 10]} />
      </mesh>
      <mesh ref={hoistLeft2Ref} position={[-2.33, 3.0, 0]} material={craneMaterials.wireRope} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1, 10]} />
      </mesh>
      <mesh ref={hoistRightRef} position={[2.33, 3.0, 0]} material={craneMaterials.wireRope} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1, 10]} />
      </mesh>
      <mesh ref={hoistRight2Ref} position={[2.47, 3.0, 0]} material={craneMaterials.wireRope} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1, 10]} />
      </mesh>

      {/* Floor Timber Dunnage Cribbing Directly Beneath Lifted Load */}
      {[-2.2, 2.2].map((x) => (
        <mesh key={x} position={[x, 0.14, 0]} material={craneMaterials.timberCrate} receiveShadow>
          <boxGeometry args={[0.45, 0.28, 1.45]} />
        </mesh>
      ))}

      {/* Machined Turbine Housing & Flanged Skid Load */}
      <group ref={loadBeamRef} position={[0, 0.85, 0]}>
        <mesh material={craneMaterials.machinedNavy} castShadow>
          <boxGeometry args={[5.9, 0.52, 1.25]} />
        </mesh>
        <mesh position={[0, 0.35, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.brushedSteel} castShadow>
          <cylinderGeometry args={[0.56, 0.56, 2.6, 32]} />
        </mesh>
        {[-1.3, -0.5, 0.5, 1.3].map((x) => (
          <mesh key={x} position={[x, 0.35, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.darkForged} castShadow>
            <cylinderGeometry args={[0.66, 0.66, 0.08, 32]} />
          </mesh>
        ))}
        {[-2.4, 2.4].map((x) => (
          <group key={x} position={[x, 0.44, 0]}>
            <mesh material={craneMaterials.hazardStripe} castShadow>
              <boxGeometry args={[0.32, 0.32, 0.24]} />
            </mesh>
            <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.darkForged}>
              <torusGeometry args={[0.14, 0.036, 12, 24]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
