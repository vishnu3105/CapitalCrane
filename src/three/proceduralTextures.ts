import * as THREE from 'three';

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

/**
 * Generates subtle orange-peel / micro-grain roughness + bump for industrial powder-coated paint.
 */
export function createPaintRoughnessMap(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 256);
  const img = ctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = 110 + Math.floor(Math.random() * 48);
    img.data[i] = n;
    img.data[i + 1] = n;
    img.data[i + 2] = n;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  // Subtle panel seam lines
  ctx.strokeStyle = 'rgba(70,70,70,0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 254, 254);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Directional brushed-metal roughness & bump texture for machined steel shafts and rails.
 */
export function createBrushedSteelMap(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 256);
  ctx.fillStyle = '#909090';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const shade = 115 + Math.floor(Math.random() * 75);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  return tex;
}

/**
 * Diagonal twisted wire-rope strand texture so cables look braided rather than smooth cylinders.
 */
export function createWireRopeMap(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(128, 128);
  ctx.fillStyle = '#8b929c';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#363b42';
  ctx.lineWidth = 5;
  for (let i = -128; i < 256; i += 14) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
  }
  ctx.strokeStyle = '#d4dae2';
  ctx.lineWidth = 2.5;
  for (let i = -128; i < 256; i += 14) {
    ctx.beginPath();
    ctx.moveTo(i + 4, 0);
    ctx.lineTo(i + 132, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 14);
  return tex;
}

/**
 * Grooved cable drum texture simulating tightly wound steel wire rope turns.
 */
export function createGroovedDrumMap(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 256);
  ctx.fillStyle = '#5a6069';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 8) {
    ctx.fillStyle = '#c2c8d1';
    ctx.fillRect(0, y, 256, 4);
    ctx.fillStyle = '#2d3239';
    ctx.fillRect(0, y + 4, 256, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 5);
  return tex;
}

/**
 * Black & Yellow industrial hazard chevron stripes for bumpers and hook blocks.
 */
export function createHazardStripeMap(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 256);
  ctx.fillStyle = '#e59b12';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#181a1f';
  for (let i = -256; i < 512; i += 48) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 24, 0);
    ctx.lineTo(i + 24 - 256, 256);
    ctx.lineTo(i - 256, 256);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

/**
 * Architectural poured concrete floor with subtle aggregate grain and slab expansion joints.
 */
export function createConcreteFloorMaps() {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = '#ddd7cc';
  ctx.fillRect(0, 0, 512, 512);

  // Fine aggregate speckle
  for (let i = 0; i < 14000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const v = 195 + Math.floor(Math.random() * 42);
    ctx.fillStyle = `rgb(${v},${v - 4},${v - 11})`;
    ctx.fillRect(x, y, 1.8, 1.8);
  }

  // Subtle concrete slab joint seams
  ctx.strokeStyle = 'rgba(120, 114, 104, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 512, 512);
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 512);
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.stroke();

  const colorMap = new THREE.CanvasTexture(canvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.repeat.set(14, 34);
  colorMap.anisotropy = 8;

  const { canvas: rCanvas, ctx: rCtx } = makeCanvas(256, 256);
  rCtx.fillStyle = '#b8b8b8';
  rCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const v = 155 + Math.floor(Math.random() * 75);
    rCtx.fillStyle = `rgb(${v},${v},${v})`;
    rCtx.fillRect(x, y, 3, 3);
  }
  const roughMap = new THREE.CanvasTexture(rCanvas);
  roughMap.wrapS = roughMap.wrapT = THREE.RepeatWrapping;
  roughMap.repeat.set(14, 34);

  return { colorMap, roughMap };
}

/**
 * Stenciled industrial timber crate wood grain + strapping texture.
 */
export function createTimberCrateMap(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 256);
  ctx.fillStyle = '#c49e6c';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 32) {
    const tone = 175 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${tone}, ${Math.floor(tone * 0.78)}, ${Math.floor(tone * 0.52)})`;
    ctx.fillRect(0, y, 256, 30);
    ctx.fillStyle = 'rgba(70, 48, 25, 0.45)';
    ctx.fillRect(0, y + 30, 256, 2);
  }
  // Diagonal brace shadow
  ctx.strokeStyle = 'rgba(92, 66, 36, 0.35)';
  ctx.lineWidth = 18;
  ctx.strokeRect(10, 10, 236, 236);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Painted floor safety drop-zone stencil decal (transparent center with yellow hatched border).
 */
export function createDropZoneDecalMap(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);

  // Outer yellow border
  ctx.strokeStyle = 'rgba(230, 155, 15, 0.85)';
  ctx.lineWidth = 12;
  ctx.strokeRect(16, 16, 480, 480);

  // Diagonal hazard border hatch strip
  ctx.save();
  ctx.beginPath();
  ctx.rect(16, 16, 480, 480);
  ctx.rect(48, 48, 416, 416);
  ctx.clip('evenodd');
  ctx.fillStyle = 'rgba(22, 24, 28, 0.75)';
  for (let i = -512; i < 1024; i += 36) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 18, 0);
    ctx.lineTo(i + 18 - 512, 512);
    ctx.lineTo(i - 512, 512);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Inner crosshairs
  ctx.strokeStyle = 'rgba(230, 155, 15, 0.45)';
  ctx.setLineDash([14, 10]);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(256, 64);
  ctx.lineTo(256, 448);
  ctx.moveTo(64, 256);
  ctx.lineTo(448, 256);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Painted steel girder stencil plate: CAPITAL CRANES® · SWL 25 TONNES · ISO 9001.
 */
export function createGirderStencilMap(label = 'CAPITAL CRANES®  ·  SWL 25 TONNES  ·  ISO 9001'): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(1024, 160);
  ctx.fillStyle = '#e69b0f';
  ctx.fillRect(0, 0, 1024, 160);

  // Riveted industrial plate border
  ctx.strokeStyle = 'rgba(21, 23, 26, 0.5)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 1008, 144);

  // Corner rivets
  ctx.fillStyle = '#25282e';
  for (const [rx, ry] of [
    [24, 24],
    [1000, 24],
    [24, 136],
    [1000, 136],
  ]) {
    ctx.beginPath();
    ctx.arc(rx, ry, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#111316';
  ctx.font = '700 34px "Plus Jakarta Sans", "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 512, 82, 920);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Capital Cranes® signature maroon hoist cover nameplate (matching real hoist branding).
 */
export function createHoistNameplateMap(): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 192);
  ctx.fillStyle = '#6b1129';
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 172);

  ctx.fillStyle = '#faf8f4';
  ctx.font = '600 56px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Capital Cranes®', 256, 86);

  ctx.fillStyle = 'rgba(250, 248, 244, 0.72)';
  ctx.font = '500 20px "Archivo", sans-serif';
  ctx.fillText('ISO 9001 · WIRE ROPE HOIST', 256, 138);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Industrial column bay placard (e.g. BAY 01 // OVERHEAD LCS).
 */
export function createBaySignMap(code: string, subtitle: string): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 256);
  ctx.fillStyle = '#181b20';
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = '#6b1129';
  ctx.fillRect(0, 0, 512, 46);

  ctx.fillStyle = '#faf8f4';
  ctx.font = '600 22px "Archivo", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('CAPITAL CRANES® FACILITY', 24, 24);

  ctx.fillStyle = '#e59b12';
  ctx.font = '700 72px "Archivo", sans-serif';
  ctx.fillText(code, 24, 125);

  ctx.fillStyle = '#d4d8df';
  ctx.font = '500 28px "Archivo", sans-serif';
  ctx.fillText(subtitle, 24, 198);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
