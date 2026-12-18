import * as THREE from 'three';
import {
  createBrushedSteelMap,
  createConcreteFloorMaps,
  createDropZoneDecalMap,
  createGirderStencilMap,
  createGroovedDrumMap,
  createHazardStripeMap,
  createHoistNameplateMap,
  createPaintRoughnessMap,
  createTimberCrateMap,
  createWireRopeMap,
} from './proceduralTextures';

const paintRough = createPaintRoughnessMap();
const brushedMap = createBrushedSteelMap();
const wireRopeMap = createWireRopeMap();
const groovedDrumMap = createGroovedDrumMap();
const hazardMap = createHazardStripeMap();
const concreteMaps = createConcreteFloorMaps();
const timberCrateMap = createTimberCrateMap();
const dropZoneMap = createDropZoneDecalMap();
const girderStencilMap = createGirderStencilMap();
const hoistNameplateMap = createHoistNameplateMap();

export const craneMaterials = {
  safetyYellow: new THREE.MeshStandardMaterial({
    color: '#e69b0f',
    roughness: 0.36,
    metalness: 0.32,
    roughnessMap: paintRough,
    bumpMap: paintRough,
    bumpScale: 0.008,
  }),
  capitalMaroon: new THREE.MeshStandardMaterial({
    color: '#6b1129',
    roughness: 0.34,
    metalness: 0.38,
    roughnessMap: paintRough,
    bumpMap: paintRough,
    bumpScale: 0.008,
  }),
  machinedNavy: new THREE.MeshStandardMaterial({
    color: '#1e3045',
    roughness: 0.42,
    metalness: 0.62,
    roughnessMap: paintRough,
    bumpMap: paintRough,
    bumpScale: 0.012,
  }),
  brushedSteel: new THREE.MeshStandardMaterial({
    color: '#cfd4dc',
    roughness: 0.25,
    metalness: 0.9,
    roughnessMap: brushedMap,
    bumpMap: brushedMap,
    bumpScale: 0.006,
  }),
  wireRope: new THREE.MeshStandardMaterial({
    color: '#b7bec8',
    map: wireRopeMap,
    bumpMap: wireRopeMap,
    bumpScale: 0.02,
    roughness: 0.38,
    metalness: 0.85,
  }),
  groovedDrum: new THREE.MeshStandardMaterial({
    color: '#adb5c0',
    map: groovedDrumMap,
    bumpMap: groovedDrumMap,
    bumpScale: 0.028,
    roughness: 0.32,
    metalness: 0.88,
  }),
  darkForged: new THREE.MeshStandardMaterial({
    color: '#202329',
    roughness: 0.46,
    metalness: 0.78,
    bumpMap: paintRough,
    bumpScale: 0.01,
  }),
  rubberCable: new THREE.MeshStandardMaterial({
    color: '#17191d',
    roughness: 0.78,
    metalness: 0.08,
  }),
  hazardStripe: new THREE.MeshStandardMaterial({
    map: hazardMap,
    roughness: 0.38,
    metalness: 0.22,
  }),
  concreteWall: new THREE.MeshStandardMaterial({
    color: '#e8e3da',
    roughness: 0.85,
    metalness: 0.05,
    bumpMap: concreteMaps.roughMap,
    bumpScale: 0.012,
  }),
  concreteFloor: new THREE.MeshStandardMaterial({
    map: concreteMaps.colorMap,
    roughnessMap: concreteMaps.roughMap,
    roughness: 0.72,
    metalness: 0.1,
  }),
  roofTruss: new THREE.MeshStandardMaterial({
    color: '#eae7e0',
    roughness: 0.5,
    metalness: 0.35,
  }),
  copperAccent: new THREE.MeshStandardMaterial({
    color: '#c26234',
    roughness: 0.28,
    metalness: 0.85,
  }),
  laserAmber: new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    emissive: '#f59e0b',
    emissiveIntensity: 1.6,
    roughness: 0.2,
    metalness: 0.1,
  }),
  timberCrate: new THREE.MeshStandardMaterial({
    map: timberCrateMap,
    roughness: 0.85,
    metalness: 0.02,
  }),
  dropZoneDecal: new THREE.MeshStandardMaterial({
    map: dropZoneMap,
    transparent: true,
    roughness: 0.78,
    metalness: 0.05,
    depthWrite: false,
  }),
  ledFixtureGlow: new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fffbeb',
    emissiveIntensity: 1.9,
    roughness: 0.15,
  }),
  cabinetGrey: new THREE.MeshStandardMaterial({
    color: '#bfc5cc',
    roughness: 0.42,
    metalness: 0.45,
    roughnessMap: paintRough,
  }),
  indicatorGreen: new THREE.MeshStandardMaterial({
    color: '#16a34a',
    emissive: '#22c55e',
    emissiveIntensity: 1.8,
  }),
  girderStencil: new THREE.MeshStandardMaterial({
    map: girderStencilMap,
    roughness: 0.36,
    metalness: 0.28,
  }),
  hoistNameplate: new THREE.MeshStandardMaterial({
    map: hoistNameplateMap,
    roughness: 0.34,
    metalness: 0.32,
  }),
  partHighlight: new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    emissive: '#e59b12',
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.45,
  }),
};

const ORIGINAL_COLORS = {
  safetyYellow: '#e69b0f',
  capitalMaroon: '#6b1129',
  machinedNavy: '#1e3045',
  brushedSteel: '#cfd4dc',
  darkForged: '#202329',
  concreteWall: '#e8e3da',
  roofTruss: '#eae7e0',
  cabinetGrey: '#bfc5cc',
};

/**
 * Switches the entire crane bay cleanly between photorealistic Solid Bay and CAD Blueprint X-Ray mode.
 */
export function setBlueprintMaterialMode(enabled: boolean) {
  const wireKeys: (keyof typeof ORIGINAL_COLORS)[] = [
    'safetyYellow',
    'capitalMaroon',
    'machinedNavy',
    'brushedSteel',
    'darkForged',
    'concreteWall',
    'roofTruss',
    'cabinetGrey',
  ];

  for (const key of wireKeys) {
    const mat = craneMaterials[key];
    mat.wireframe = enabled;
    if (enabled) {
      if (key === 'safetyYellow') {
        mat.color.set('#f59e0b');
        mat.emissive.set('#f59e0b');
        mat.emissiveIntensity = 0.45;
      } else if (key === 'capitalMaroon') {
        mat.color.set('#fb7185');
        mat.emissive.set('#e11d48');
        mat.emissiveIntensity = 0.45;
      } else if (key === 'concreteWall' || key === 'roofTruss') {
        mat.color.set('#1e3a5f');
        mat.emissive.set('#1d4ed8');
        mat.emissiveIntensity = 0.12;
      } else {
        mat.color.set('#38bdf8');
        mat.emissive.set('#0284c7');
        mat.emissiveIntensity = 0.35;
      }
    } else {
      mat.color.set(ORIGINAL_COLORS[key]);
      mat.emissive.set('#000000');
      mat.emissiveIntensity = 0;
    }
    mat.needsUpdate = true;
  }

  craneMaterials.concreteFloor.wireframe = enabled;
  craneMaterials.concreteFloor.color.set(enabled ? '#0f1c2e' : '#ffffff');
  craneMaterials.concreteFloor.needsUpdate = true;
}
