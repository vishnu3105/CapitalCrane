import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { craneMaterials } from './materials';

/**
 * True extruded I-Beam / H-Beam steel profile with flange fillets & bevels.
 */
export function IBeamMesh({
  length,
  height = 0.42,
  width = 0.24,
  flange = 0.036,
  web = 0.028,
  material = craneMaterials.machinedNavy,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: {
  length: number;
  height?: number;
  width?: number;
  flange?: number;
  web?: number;
  material?: THREE.Material;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const geo = useMemo(() => {
    const hw = width / 2;
    const hh = height / 2;
    const hweb = web / 2;
    const s = new THREE.Shape();
    s.moveTo(-hw, -hh);
    s.lineTo(hw, -hh);
    s.lineTo(hw, -hh + flange);
    s.lineTo(hweb, -hh + flange);
    s.lineTo(hweb, hh - flange);
    s.lineTo(hw, hh - flange);
    s.lineTo(hw, hh);
    s.lineTo(-hw, hh);
    s.lineTo(-hw, hh - flange);
    s.lineTo(-hweb, hh - flange);
    s.lineTo(-hweb, -hh + flange);
    s.lineTo(-hw, -hh + flange);
    s.closePath();

    const g = new THREE.ExtrudeGeometry(s, {
      depth: length,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.006,
      bevelSegments: 2,
    });
    g.translate(0, 0, -length / 2);
    return g;
  }, [length, height, width, flange, web]);

  return <mesh geometry={geo} material={material} position={position} rotation={rotation} castShadow receiveShadow />;
}

/**
 * Welded steel box girder with beveled flanges, vertical web stiffener ribs, and top rail.
 */
export function BoxGirderCAD({
  span,
  height = 0.68,
  width = 0.44,
  ribCount = 7,
  position = [0, 0, 0],
  withRail = true,
}: {
  span: number;
  height?: number;
  width?: number;
  ribCount?: number;
  position?: [number, number, number];
  withRail?: boolean;
}) {
  const webGeo = useMemo(() => {
    const hw = width / 2;
    const hh = height / 2;
    const s = new THREE.Shape();
    s.moveTo(-hw, -hh);
    s.lineTo(hw, -hh);
    s.lineTo(hw, hh);
    s.lineTo(-hw, hh);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {
      depth: span,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    g.translate(0, 0, -span / 2);
    g.rotateY(Math.PI / 2);
    return g;
  }, [span, height, width]);

  const ribOffsets = useMemo(() => {
    const arr: number[] = [];
    for (let i = 1; i <= ribCount; i++) {
      const t = i / (ribCount + 1);
      arr.push(-span / 2 + t * span);
    }
    return arr;
  }, [span, ribCount]);

  return (
    <group position={position}>
      {/* Main beveled box girder */}
      <mesh geometry={webGeo} material={craneMaterials.safetyYellow} castShadow receiveShadow />

      {/* Top & bottom protruding flange plates */}
      <mesh position={[0, height / 2 + 0.02, 0]} material={craneMaterials.safetyYellow} castShadow>
        <boxGeometry args={[span + 0.06, 0.04, width + 0.08]} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.02, 0]} material={craneMaterials.safetyYellow} castShadow>
        <boxGeometry args={[span + 0.06, 0.04, width + 0.08]} />
      </mesh>

      {/* Welded vertical web stiffener ribs */}
      {ribOffsets.map((x) => (
        <mesh key={x} position={[x, 0, 0]} material={craneMaterials.safetyYellow} castShadow>
          <boxGeometry args={[0.04, height - 0.02, width + 0.05]} />
        </mesh>
      ))}

      {/* Top machined steel wear rail */}
      {withRail && (
        <mesh position={[0, height / 2 + 0.075, 0]} material={craneMaterials.brushedSteel} castShadow>
          <boxGeometry args={[span - 0.1, 0.075, 0.09]} />
        </mesh>
      )}
    </group>
  );
}

/**
 * CAD-grade Electric Motor with extruded cooling fins, bolted end-bell, fan cowl & junction box.
 */
export function ElectricMotorCAD({
  radius = 0.28,
  length = 0.78,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: {
  radius?: number;
  length?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const finCount = 14;
  const boltCount = 8;

  const fins = useMemo(() => {
    return Array.from({ length: finCount }, (_, i) => (i / finCount) * Math.PI * 2);
  }, []);

  const bolts = useMemo(() => {
    return Array.from({ length: boltCount }, (_, i) => (i / boltCount) * Math.PI * 2);
  }, []);

  return (
    <group position={position} rotation={rotation}>
      {/* Stator Barrel */}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.machinedNavy} castShadow>
        <cylinderGeometry args={[radius, radius, length, 28]} />
      </mesh>

      {/* Radial Cooling Fins */}
      {fins.map((ang, i) => (
        <mesh
          key={i}
          position={[Math.cos(ang) * radius, Math.sin(ang) * radius, 0]}
          rotation={[0, 0, ang]}
          material={craneMaterials.machinedNavy}
          castShadow
        >
          <boxGeometry args={[0.055, 0.016, length * 0.84]} />
        </mesh>
      ))}

      {/* Front Drive End-Bell Flange + Bolts */}
      <mesh position={[0, 0, -length / 2 - 0.03]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.darkForged} castShadow>
        <cylinderGeometry args={[radius * 1.12, radius * 1.12, 0.07, 24]} />
      </mesh>
      {bolts.map((ang, i) => (
        <mesh
          key={i}
          position={[Math.cos(ang) * (radius * 0.96), Math.sin(ang) * (radius * 0.96), -length / 2 - 0.07]}
          rotation={[Math.PI / 2, 0, 0]}
          material={craneMaterials.brushedSteel}
        >
          <cylinderGeometry args={[0.018, 0.018, 0.025, 6]} />
        </mesh>
      ))}

      {/* Rear Fan Cowl */}
      <mesh position={[0, 0, length / 2 + 0.1]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.darkForged} castShadow>
        <cylinderGeometry args={[radius * 0.95, radius * 1.04, 0.22, 24]} />
      </mesh>

      {/* Top Terminal Junction Box */}
      <mesh position={[0, radius + 0.09, -length * 0.15]} material={craneMaterials.machinedNavy} castShadow>
        <boxGeometry args={[radius * 0.9, 0.18, radius * 0.95]} />
      </mesh>
      <mesh position={[0, radius + 0.185, -length * 0.15]} material={craneMaterials.darkForged}>
        <boxGeometry args={[radius * 0.94, 0.025, radius * 0.98]} />
      </mesh>
    </group>
  );
}

/**
 * Multi-stage Helical Gearbox & Electromagnetic Disc Brake assembly.
 */
export function HelicalGearboxCAD({
  scale = 1,
  position = [0, 0, 0],
}: {
  scale?: number;
  position?: [number, number, number];
}) {
  return (
    <group position={position} scale={scale}>
      {/* Main Cast Housing */}
      <mesh material={craneMaterials.machinedNavy} castShadow>
        <boxGeometry args={[0.72, 0.82, 0.44]} />
      </mesh>
      {/* Chamfered Gear Cover Bosses */}
      <mesh position={[0, 0.14, 0.24]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.machinedNavy} castShadow>
        <cylinderGeometry args={[0.28, 0.3, 0.08, 24]} />
      </mesh>
      <mesh position={[0, -0.18, 0.24]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.machinedNavy} castShadow>
        <cylinderGeometry args={[0.22, 0.24, 0.08, 24]} />
      </mesh>
      {/* Electromagnetic Brake Housing (Maroon Ring) */}
      <mesh position={[0, 0.14, -0.26]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.capitalMaroon} castShadow>
        <cylinderGeometry args={[0.24, 0.24, 0.14, 24]} />
      </mesh>
      {/* Copper Oil Drain / Sight Plug */}
      <mesh position={[0.37, -0.22, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.copperAccent}>
        <cylinderGeometry args={[0.04, 0.04, 0.04, 12]} />
      </mesh>
    </group>
  );
}

/**
 * Grooved Steel Wire-Rope Drum with retaining end-flanges & helical groove texture.
 */
export function GroovedRopeDrum({
  radius = 0.38,
  length = 1.45,
  position = [0, 0, 0],
}: {
  radius?: number;
  length?: number;
  position?: [number, number, number];
}) {
  const drumRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (drumRef.current) {
      drumRef.current.rotation.x += delta * 0.35;
    }
  });

  return (
    <group position={position}>
      <mesh ref={drumRef} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.groovedDrum} castShadow>
        <cylinderGeometry args={[radius, radius, length, 32]} />
      </mesh>
      {/* Left & Right Retaining Flanges */}
      <mesh position={[-length / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.darkForged} castShadow>
        <cylinderGeometry args={[radius * 1.18, radius * 1.18, 0.04, 32]} />
      </mesh>
      <mesh position={[length / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.darkForged} castShadow>
        <cylinderGeometry args={[radius * 1.18, radius * 1.18, 0.04, 32]} />
      </mesh>
    </group>
  );
}

/**
 * Industrial End-Carriage with double-flanged steel wheels, axle pins, bolts, and hazard bumpers.
 */
export function EndCarriageCAD({
  length = 2.8,
  position = [0, 0, 0],
}: {
  length?: number;
  position?: [number, number, number];
}) {
  const wheelZ = length * 0.38;

  return (
    <group position={position}>
      {/* Main Maroon Box Frame */}
      <mesh material={craneMaterials.capitalMaroon} castShadow receiveShadow>
        <boxGeometry args={[0.48, 0.44, length]} />
      </mesh>
      {/* Top Mounting Gusset Plate */}
      <mesh position={[0, 0.24, 0]} material={craneMaterials.darkForged}>
        <boxGeometry args={[0.56, 0.05, length * 0.58]} />
      </mesh>

      {/* Flanged Steel Wheels & Bearing Caps */}
      {[-wheelZ, wheelZ].map((z) => (
        <group key={z} position={[0, -0.14, z]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={craneMaterials.brushedSteel} castShadow>
            <cylinderGeometry args={[0.2, 0.2, 0.22, 24]} />
          </mesh>
          <mesh position={[-0.12, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.darkForged}>
            <cylinderGeometry args={[0.23, 0.23, 0.03, 24]} />
          </mesh>
          <mesh position={[0.12, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.darkForged}>
            <cylinderGeometry args={[0.23, 0.23, 0.03, 24]} />
          </mesh>
          {/* Axle Pin */}
          <mesh rotation={[0, 0, Math.PI / 2]} material={craneMaterials.darkForged}>
            <cylinderGeometry args={[0.07, 0.07, 0.58, 12]} />
          </mesh>
        </group>
      ))}

      {/* Front & Rear Hazard-Striped Rubber Shock Bumpers */}
      {[-length / 2 - 0.1, length / 2 + 0.1].map((z, idx) => (
        <group key={idx} position={[0, -0.02, z]}>
          <mesh material={craneMaterials.hazardStripe} castShadow>
            <boxGeometry args={[0.38, 0.28, 0.08]} />
          </mesh>
          <mesh position={[0, 0, idx === 0 ? -0.08 : 0.08]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.rubberCable}>
            <cylinderGeometry args={[0.08, 0.1, 0.12, 16]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Draped Catenary Power Festoon Cable Loops hanging beneath overhead rails.
 */
export function FestoonCableLoops({
  span = 11.5,
  loops = 7,
  sag = 0.65,
  position = [0, 0, 0],
}: {
  span?: number;
  loops?: number;
  sag?: number;
  position?: [number, number, number];
}) {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const step = span / loops;
    const startX = -span / 2;
    for (let i = 0; i < loops; i++) {
      const x0 = startX + i * step;
      const x1 = x0 + step;
      pts.push(new THREE.Vector3(x0, 0, 0));
      pts.push(new THREE.Vector3(x0 + step * 0.25, -sag * 0.72, 0.04));
      pts.push(new THREE.Vector3(x0 + step * 0.5, -sag, 0.05));
      pts.push(new THREE.Vector3(x0 + step * 0.75, -sag * 0.72, 0.02));
      if (i === loops - 1) {
        pts.push(new THREE.Vector3(x1, 0, 0));
      }
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, loops * 18, 0.026, 8, false);
  }, [span, loops, sag]);

  const trolleyPositions = useMemo(() => {
    const arr: number[] = [];
    const step = span / loops;
    for (let i = 0; i <= loops; i++) {
      arr.push(-span / 2 + i * step);
    }
    return arr;
  }, [span, loops]);

  return (
    <group position={position}>
      <mesh material={craneMaterials.brushedSteel}>
        <boxGeometry args={[span + 0.2, 0.04, 0.04]} />
      </mesh>
      <mesh geometry={geo} material={craneMaterials.rubberCable} castShadow />
      {trolleyPositions.map((x, idx) => (
        <mesh key={idx} position={[x, -0.02, 0]} material={craneMaterials.safetyYellow}>
          <boxGeometry args={[0.06, 0.09, 0.07]} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Full-length EOT maintenance catwalk with perforated deck & industrial yellow safety handrail.
 */
export function GirderCatwalk({
  span = 12.6,
  position = [0, 0, 0],
}: {
  span?: number;
  position?: [number, number, number];
}) {
  const postXs = useMemo(() => {
    const arr: number[] = [];
    const count = 8;
    for (let i = 0; i <= count; i++) {
      arr.push(-span / 2 + (i / count) * span);
    }
    return arr;
  }, [span]);

  return (
    <group position={position}>
      {/* Walk Deck */}
      <mesh material={craneMaterials.darkForged} receiveShadow>
        <boxGeometry args={[span, 0.05, 0.56]} />
      </mesh>
      {/* Top & Mid Safety Handrails */}
      <mesh position={[0, 0.72, 0.26]} material={craneMaterials.safetyYellow} castShadow>
        <boxGeometry args={[span, 0.035, 0.035]} />
      </mesh>
      <mesh position={[0, 0.38, 0.26]} material={craneMaterials.safetyYellow}>
        <boxGeometry args={[span, 0.028, 0.028]} />
      </mesh>
      {/* Kickplate */}
      <mesh position={[0, 0.09, 0.26]} material={craneMaterials.safetyYellow}>
        <boxGeometry args={[span, 0.12, 0.02]} />
      </mesh>
      {postXs.map((x) => (
        <mesh key={x} position={[x, 0.37, 0.26]} material={craneMaterials.safetyYellow}>
          <boxGeometry args={[0.035, 0.74, 0.035]} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Photorealistic CAD Hook Block: hazard-striped cheek plates, grooved sheave, thrust collar,
 * tapered forged C-hook & spring safety latch, suspended on braided steel wire ropes.
 * Supports dynamic `ropeLengthRef` so cables extend/retract without stretching the hook geometry.
 */
export function DetailedHookBlock({
  ropeLength = 2.0,
  ropeLengthRef,
  scale = 1,
  spinSpeed = 0.22,
}: {
  ropeLength?: number;
  ropeLengthRef?: React.MutableRefObject<number>;
  scale?: number;
  spinSpeed?: number;
}) {
  const hookRef = useRef<THREE.Group>(null);
  const rope1Ref = useRef<THREE.Mesh>(null);
  const rope2Ref = useRef<THREE.Mesh>(null);

  const forgedHookGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, -0.09, 0),
      new THREE.Vector3(0.08, -0.17, 0),
      new THREE.Vector3(0.14, -0.29, 0),
      new THREE.Vector3(0.06, -0.43, 0),
      new THREE.Vector3(-0.08, -0.44, 0),
      new THREE.Vector3(-0.16, -0.34, 0),
      new THREE.Vector3(-0.15, -0.23, 0),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.044, 14, false);
  }, []);

  useFrame((_, delta) => {
    if (hookRef.current && spinSpeed !== 0) {
      hookRef.current.rotation.y += delta * spinSpeed;
    }
    const len = ropeLengthRef ? ropeLengthRef.current : ropeLength;
    if (rope1Ref.current && rope2Ref.current && hookRef.current) {
      rope1Ref.current.scale.y = len;
      rope1Ref.current.position.y = -len / 2;
      rope2Ref.current.scale.y = len;
      rope2Ref.current.position.y = -len / 2;
      hookRef.current.position.y = -len;
    }
  });

  return (
    <group scale={scale}>
      {/* Dual Braided Steel Wire Ropes (unit length 1, scaled smoothly by len) */}
      <mesh
        ref={rope1Ref}
        position={[-0.085, -ropeLength / 2, 0]}
        scale={[1, ropeLength, 1]}
        material={craneMaterials.wireRope}
        castShadow
      >
        <cylinderGeometry args={[0.02, 0.02, 1, 12]} />
      </mesh>
      <mesh
        ref={rope2Ref}
        position={[0.085, -ropeLength / 2, 0]}
        scale={[1, ropeLength, 1]}
        material={craneMaterials.wireRope}
        castShadow
      >
        <cylinderGeometry args={[0.02, 0.02, 1, 12]} />
      </mesh>

      {/* Sheave Block + Forged Hook */}
      <group ref={hookRef} position={[0, -ropeLength, 0]}>
        {/* Hazard-Striped Outer Cheek Plates */}
        <mesh position={[0, 0, 0.085]} material={craneMaterials.hazardStripe} castShadow>
          <boxGeometry args={[0.32, 0.36, 0.045]} />
        </mesh>
        <mesh position={[0, 0, -0.085]} material={craneMaterials.hazardStripe} castShadow>
          <boxGeometry args={[0.32, 0.36, 0.045]} />
        </mesh>
        {/* Top Rope Guard Cap */}
        <mesh position={[0, 0.18, 0]} material={craneMaterials.darkForged} castShadow>
          <boxGeometry args={[0.3, 0.04, 0.2]} />
        </mesh>
        {/* Internal Steel Sheave Pulley */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.brushedSteel}>
          <cylinderGeometry args={[0.13, 0.13, 0.11, 24]} />
        </mesh>
        {/* Central Sheave Axle Pin + Nut */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.darkForged}>
          <cylinderGeometry args={[0.042, 0.042, 0.25, 14]} />
        </mesh>
        {/* Swivel Thrust Bearing Collar */}
        <mesh position={[0, -0.21, 0]} material={craneMaterials.darkForged} castShadow>
          <cylinderGeometry args={[0.075, 0.065, 0.09, 16]} />
        </mesh>
        {/* Forged C-Hook */}
        <mesh position={[0, -0.24, 0]} geometry={forgedHookGeo} material={craneMaterials.darkForged} castShadow />
        {/* Stainless Safety Latch */}
        <mesh position={[-0.07, -0.42, 0]} rotation={[0, 0, -0.55]} material={craneMaterials.brushedSteel}>
          <boxGeometry args={[0.016, 0.16, 0.025]} />
        </mesh>
      </group>
    </group>
  );
}
