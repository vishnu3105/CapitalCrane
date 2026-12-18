import { useMemo } from 'react';
import { craneMaterials } from './materials';
import { IBeamMesh } from './MachineryParts';
import { createBaySignMap } from './proceduralTextures';

/**
 * Industrial VFD / PLC Crane Control Cabinet mounted beside bay columns.
 */
function VFDControlCabinet({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Grounded Plinth Base */}
      <mesh position={[0, 0.11, 0]} material={craneMaterials.darkForged} receiveShadow>
        <boxGeometry args={[0.94, 0.22, 0.46]} />
      </mesh>
      {/* Main Steel Enclosure */}
      <mesh position={[0, 1.04, 0]} material={craneMaterials.cabinetGrey} castShadow receiveShadow>
        <boxGeometry args={[0.92, 1.65, 0.44]} />
      </mesh>
      {/* Door Seam & Handle */}
      <mesh position={[0.36, 1.04, 0.23]} material={craneMaterials.darkForged}>
        <boxGeometry args={[0.04, 0.22, 0.04]} />
      </mesh>
      {/* Emergency Stop Mushroom + Green Power LED */}
      <mesh position={[-0.22, 1.47, 0.23]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.capitalMaroon}>
        <cylinderGeometry args={[0.045, 0.045, 0.05, 16]} />
      </mesh>
      <mesh position={[-0.08, 1.47, 0.23]} rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.indicatorGreen}>
        <cylinderGeometry args={[0.024, 0.024, 0.03, 12]} />
      </mesh>
      {/* Hazard HV Plate */}
      <mesh position={[0.18, 1.47, 0.225]} material={craneMaterials.safetyYellow}>
        <boxGeometry args={[0.16, 0.16, 0.015]} />
      </mesh>
      {/* Conduit Pipe Running Upward to Runway */}
      <mesh position={[0.25, 3.55, -0.08]} material={craneMaterials.brushedSteel}>
        <cylinderGeometry args={[0.03, 0.03, 3.4, 10]} />
      </mesh>
    </group>
  );
}

/**
 * Yellow & Black Steel Column Guard Bollards.
 */
function SafetyBollard({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.03, 0]} material={craneMaterials.darkForged}>
        <boxGeometry args={[0.28, 0.06, 0.28]} />
      </mesh>
      <mesh position={[0, 0.56, 0]} material={craneMaterials.safetyYellow} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 1.05, 16]} />
      </mesh>
      <mesh position={[0, 0.85, 0]} material={craneMaterials.darkForged}>
        <cylinderGeometry args={[0.083, 0.083, 0.18, 16]} />
      </mesh>
      <mesh position={[0, 1.1, 0]} material={craneMaterials.safetyYellow}>
        <sphereGeometry args={[0.08, 16, 12]} />
      </mesh>
    </group>
  );
}

/**
 * Stacked Structural Steel I-Beams resting on timber cribbing.
 */
function SteelBeamStack({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Timber Dunnage Skids */}
      {[-1.5, 1.5].map((z) => (
        <mesh key={z} position={[0, 0.08, z]} material={craneMaterials.timberCrate} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.16, 0.22]} />
        </mesh>
      ))}
      {/* Bottom Layer of 3 Steel I-Beams */}
      {[-0.48, 0, 0.48].map((x) => (
        <IBeamMesh
          key={`b-${x}`}
          length={4.2}
          height={0.32}
          width={0.22}
          material={craneMaterials.machinedNavy}
          position={[x, 0.32, 0]}
        />
      ))}
      {/* Middle Timber Spacers */}
      {[-1.4, 1.4].map((z) => (
        <mesh key={`s-${z}`} position={[0, 0.52, z]} material={craneMaterials.timberCrate}>
          <boxGeometry args={[1.45, 0.08, 0.16]} />
        </mesh>
      ))}
      {/* Top Layer of 2 Steel I-Beams */}
      {[-0.26, 0.26].map((x) => (
        <IBeamMesh
          key={`t-${x}`}
          length={4.2}
          height={0.32}
          width={0.22}
          material={craneMaterials.brushedSteel}
          position={[x, 0.72, 0]}
        />
      ))}
    </group>
  );
}

/**
 * Stenciled Industrial Wooden Export Crates on Pallets.
 */
function ShippingCrateCluster({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Large Crate */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.07, 0]} material={craneMaterials.timberCrate}>
          <boxGeometry args={[1.55, 0.14, 1.25]} />
        </mesh>
        <mesh position={[0, 0.74, 0]} material={craneMaterials.timberCrate} castShadow receiveShadow>
          <boxGeometry args={[1.5, 1.2, 1.2]} />
        </mesh>
        {/* Black Steel Strapping Bands */}
        {[-0.45, 0.45].map((x) => (
          <mesh key={x} position={[x, 0.74, 0]} material={craneMaterials.darkForged}>
            <boxGeometry args={[0.04, 1.22, 1.22]} />
          </mesh>
        ))}
      </group>
      {/* Smaller Stacked Crate */}
      <group position={[1.42, 0, 0.18]} rotation={[0, 0.18, 0]}>
        <mesh position={[0, 0.46, 0]} material={craneMaterials.timberCrate} castShadow receiveShadow>
          <boxGeometry args={[1.0, 0.92, 0.95]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Heavy Coiled Sheet-Steel Rolls on Heavy Skid.
 */
function SteelCoilSkid({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.08, 0]} material={craneMaterials.darkForged} receiveShadow>
        <boxGeometry args={[1.9, 0.16, 1.35]} />
      </mesh>
      {[-0.5, 0.5].map((x) => (
        <group key={x} position={[x, 0.68, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.brushedSteel} castShadow>
            <cylinderGeometry args={[0.52, 0.52, 0.75, 28]} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={craneMaterials.darkForged}>
            <cylinderGeometry args={[0.2, 0.2, 0.78, 20]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Capital Maroon Rolling Mechanic Tool Chest.
 */
function RollingToolCabinet({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Casters */}
      {[-0.45, 0.45].map((x) =>
        [-0.22, 0.22].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.08, z]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.rubberCable}>
            <cylinderGeometry args={[0.08, 0.08, 0.05, 14]} />
          </mesh>
        ))
      )}
      {/* Maroon Cabinet Body */}
      <mesh position={[0, 0.62, 0]} material={craneMaterials.capitalMaroon} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.92, 0.58]} />
      </mesh>
      {/* Brushed Steel Top Workbench */}
      <mesh position={[0, 1.1, 0]} material={craneMaterials.brushedSteel}>
        <boxGeometry args={[1.22, 0.05, 0.62]} />
      </mesh>
      {/* Drawer Pull Strips */}
      {[0.3, 0.48, 0.66, 0.84, 0.98].map((y) => (
        <mesh key={y} position={[0, y, 0.295]} material={craneMaterials.brushedSteel}>
          <boxGeometry args={[1.02, 0.032, 0.025]} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Counterbalanced Yellow Industrial Forklift establishing authentic plant scale.
 */
function IndustrialForklift({ position, rotationY = 0 }: { position: [number, number, number]; rotationY?: number }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Pneumatic Wheels */}
      {[
        [-0.58, 0.34, 0.78],
        [0.58, 0.34, 0.78],
        [-0.54, 0.26, -0.82],
        [0.54, 0.26, -0.82],
      ].map(([x, r, z], idx) => (
        <group key={idx} position={[x, r, z]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={craneMaterials.rubberCable} castShadow>
            <cylinderGeometry args={[r, r, 0.24, 22]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} material={craneMaterials.safetyYellow}>
            <cylinderGeometry args={[r * 0.52, r * 0.52, 0.26, 16]} />
          </mesh>
        </group>
      ))}

      {/* Main Chassis & Counterweight */}
      <mesh position={[0, 0.66, -0.1]} material={craneMaterials.safetyYellow} castShadow receiveShadow>
        <boxGeometry args={[1.08, 0.68, 2.05]} />
      </mesh>
      <mesh position={[0, 0.74, -0.95]} material={craneMaterials.darkForged} castShadow>
        <boxGeometry args={[1.06, 0.72, 0.45]} />
      </mesh>

      {/* Seat & Overhead ROPS Roll Cage */}
      <mesh position={[0, 1.15, -0.25]} material={craneMaterials.rubberCable}>
        <boxGeometry args={[0.48, 0.42, 0.45]} />
      </mesh>
      {[
        [-0.44, -0.58],
        [0.44, -0.58],
        [-0.44, 0.45],
        [0.44, 0.45],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 1.54, z]} material={craneMaterials.darkForged} castShadow>
          <boxGeometry args={[0.07, 1.12, 0.07]} />
        </mesh>
      ))}
      <mesh position={[0, 2.1, -0.06]} material={craneMaterials.darkForged} castShadow>
        <boxGeometry args={[0.98, 0.07, 1.15]} />
      </mesh>
      {/* Amber Strobe Beacon */}
      <mesh position={[0, 2.2, -0.45]} material={craneMaterials.laserAmber}>
        <cylinderGeometry args={[0.065, 0.075, 0.14, 14]} />
      </mesh>

      {/* Vertical Twin Mast + Steel Forks */}
      {[-0.32, 0.32].map((x) => (
        <group key={x}>
          <mesh position={[x, 1.45, 1.05]} material={craneMaterials.darkForged} castShadow>
            <boxGeometry args={[0.12, 2.45, 0.14]} />
          </mesh>
          <mesh position={[x * 0.9, 0.14, 1.65]} material={craneMaterials.brushedSteel} castShadow>
            <boxGeometry args={[0.13, 0.055, 1.18]} />
          </mesh>
        </group>
      ))}
      {/* Mast Carriage Backrest */}
      <mesh position={[0, 0.52, 1.14]} material={craneMaterials.darkForged}>
        <boxGeometry args={[0.95, 0.72, 0.06]} />
      </mesh>
    </group>
  );
}

/**
 * Heavy Machined Assembly resting on Cribbing inside Drop Zone under Act 1/2 hooks.
 */
function FloorWorkpieceAssembly({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.09, 0]} material={craneMaterials.timberCrate}>
        <boxGeometry args={[2.1, 0.18, 1.35]} />
      </mesh>
      <mesh position={[0, 0.48, 0]} material={craneMaterials.machinedNavy} castShadow receiveShadow>
        <boxGeometry args={[1.75, 0.6, 1.05]} />
      </mesh>
      <mesh position={[0, 0.88, 0]} rotation={[0, 0, Math.PI / 2]} material={craneMaterials.brushedSteel} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 1.25, 24]} />
      </mesh>
      {[-0.65, 0.65].map((x) => (
        <mesh key={x} position={[x, 0.82, 0]} material={craneMaterials.capitalMaroon}>
          <boxGeometry args={[0.16, 0.16, 0.16]} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Complete Realistic Factory Floor, Overhead High-Bay Lighting & Scale Props.
 */
export function FactoryPropsLayer() {
  const bollardZs = [26, 16, 6, -4, -14, -24, -34, -44, -54, -64];

  const baySigns = useMemo(
    () => [
      { z: 24, x: -11.15, rotY: Math.PI / 2, map: createBaySignMap('BAY 01', 'OVERHEAD LCS · EEPOS') },
      { z: 2, x: 11.15, rotY: -Math.PI / 2, map: createBaySignMap('BAY 02', 'DOUBLE GIRDER EOT · 25T') },
      { z: -24, x: -11.15, rotY: Math.PI / 2, map: createBaySignMap('BAY 03', 'EQUIPMENT STAGE') },
      { z: -46, x: 11.15, rotY: -Math.PI / 2, map: createBaySignMap('BAY 04', 'WIRE ROPE HOIST') },
      { z: -66, x: -11.15, rotY: Math.PI / 2, map: createBaySignMap('BAY 05', 'TANDEM SYNC LIFT') },
    ],
    []
  );

  return (
    <group>
      {/* Bay Identification Column Placards */}
      {baySigns.map((sign, i) => (
        <mesh key={i} position={[sign.x, 3.6, sign.z]} rotation={[0, sign.rotY, 0]}>
          <planeGeometry args={[1.45, 0.72]} />
          <meshStandardMaterial map={sign.map} roughness={0.35} metalness={0.2} />
        </mesh>
      ))}

      {/* Safety Bollards Protecting Columns */}
      {bollardZs.map((z) => (
        <group key={`bol-${z}`}>
          <SafetyBollard position={[-10.6, 0, z]} />
          <SafetyBollard position={[10.6, 0, z]} />
        </group>
      ))}

      {/* VFD Control Cabinets Along Columns */}
      <VFDControlCabinet position={[-10.9, 0, 16]} rotationY={Math.PI / 2} />
      <VFDControlCabinet position={[10.9, 0, -4]} rotationY={-Math.PI / 2} />
      <VFDControlCabinet position={[-10.9, 0, -34]} rotationY={Math.PI / 2} />
      <VFDControlCabinet position={[10.9, 0, -58]} rotationY={-Math.PI / 2} />

      {/* Painted Drop-Zone Floor Stencils Under Crane Bays */}
      <mesh position={[0.4, 0.004, 24.5]} rotation={[-Math.PI / 2, 0, 0]} material={craneMaterials.dropZoneDecal}>
        <planeGeometry args={[5.2, 5.2]} />
      </mesh>
      <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]} material={craneMaterials.dropZoneDecal}>
        <planeGeometry args={[6.4, 6.4]} />
      </mesh>
      <mesh position={[0, 0.004, -68]} rotation={[-Math.PI / 2, 0, 0]} material={craneMaterials.dropZoneDecal}>
        <planeGeometry args={[7.8, 5.4]} />
      </mesh>

      {/* Act 1 & Act 2 Ground Workpieces & Scale Props */}
      <FloorWorkpieceAssembly position={[0.4, 0, 24.5]} />
      <SteelBeamStack position={[-8.2, 0, 20.5]} rotationY={0.1} />
      <ShippingCrateCluster position={[7.8, 0, 21.5]} rotationY={-0.35} />

      <IndustrialForklift position={[7.4, 0, 8.5]} rotationY={-2.35} />
      <RollingToolCabinet position={[-8.4, 0, 3.2]} rotationY={Math.PI / 2} />
      <SteelCoilSkid position={[8.1, 0, -5.5]} rotationY={-0.2} />

      {/* Act 3 & Act 4 Aisle Fabrication Props */}
      <SteelBeamStack position={[-8.2, 0, -21.5]} rotationY={0.05} />
      <RollingToolCabinet position={[8.4, 0, -33.5]} rotationY={-Math.PI / 2} />
      <ShippingCrateCluster position={[8.0, 0, -45.0]} rotationY={0.4} />

      {/* Act 5 Tandem Bay Staging Props */}
      <SteelCoilSkid position={[-8.2, 0, -61.0]} rotationY={0.3} />
      <SteelBeamStack position={[8.2, 0, -65.0]} rotationY={-0.12} />
    </group>
  );
}
