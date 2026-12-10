import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

interface HeroCinema3DProps {
  className?: string;
}

// Reusable math objects outside animation loop (zero GC churn)
const _targetEuler = new THREE.Euler();

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { supported: false, isSoftwareGl: true };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: true };
  }
}

function createMonitorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  // Dark cinema monitor frame
  const bg = ctx.createLinearGradient(0, 0, 512, 320);
  bg.addColorStop(0, '#0d1017');
  bg.addColorStop(0.55, '#191216');
  bg.addColorStop(1, '#08090c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  // Subtle warm cinema subject glow inside viewfinder
  const glow = ctx.createRadialGradient(256, 165, 16, 256, 165, 170);
  glow.addColorStop(0, 'rgba(212, 175, 55, 0.52)');
  glow.addColorStop(0.45, 'rgba(220, 31, 38, 0.24)');
  glow.addColorStop(1, 'rgba(6, 6, 8, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 320);

  // Rule-of-thirds guides
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(170, 28);
  ctx.lineTo(170, 292);
  ctx.moveTo(341, 28);
  ctx.lineTo(341, 292);
  ctx.moveTo(28, 114);
  ctx.lineTo(484, 114);
  ctx.moveTo(28, 206);
  ctx.lineTo(484, 206);
  ctx.stroke();

  // Cinema framing brackets
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 2;
  const b = 22;
  // Top-left
  ctx.beginPath();
  ctx.moveTo(32, 32 + b);
  ctx.lineTo(32, 32);
  ctx.lineTo(32 + b, 32);
  // Top-right
  ctx.moveTo(480 - b, 32);
  ctx.lineTo(480, 32);
  ctx.lineTo(480, 32 + b);
  // Bottom-left
  ctx.moveTo(32, 288 - b);
  ctx.lineTo(32, 288);
  ctx.lineTo(32 + b, 288);
  // Bottom-right
  ctx.moveTo(480 - b, 288);
  ctx.lineTo(480, 288);
  ctx.lineTo(480, 288 - b);
  ctx.stroke();

  // Center crosshair
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.75)';
  ctx.beginPath();
  ctx.moveTo(246, 160);
  ctx.lineTo(266, 160);
  ctx.moveTo(256, 150);
  ctx.lineTo(256, 170);
  ctx.stroke();

  // Viewfinder labels (clean static cinema specs)
  ctx.fillStyle = '#dc1f26';
  ctx.fillRect(46, 46, 10, 10);
  ctx.fillStyle = '#f5f5f7';
  ctx.font = '600 15px monospace';
  ctx.fillText('REC  RAW 8K', 64, 56);
  ctx.fillStyle = 'rgba(230,234,242,0.75)';
  ctx.font = '500 13px monospace';
  ctx.fillText('24 FPS   T1.4   ISO 800   2.39:1', 46, 272);
  ctx.fillStyle = '#d4af37';
  ctx.fillText('AFAT STUDIO', 376, 56);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

function createFilmStripTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  // Glossy dark cellulose acetate base
  ctx.fillStyle = '#0a0b0e';
  ctx.fillRect(0, 0, 1024, 192);

  // Metallic silver film rails
  ctx.fillStyle = 'rgba(200, 205, 213, 0.16)';
  ctx.fillRect(0, 0, 1024, 4);
  ctx.fillRect(0, 188, 1024, 4);

  // 35mm sprocket perforations top & bottom
  ctx.fillStyle = '#020203';
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1;
  for (let x = 14; x < 1012; x += 32) {
    ctx.fillRect(x, 12, 16, 12);
    ctx.strokeRect(x, 12, 16, 12);
    ctx.fillRect(x, 168, 16, 12);
    ctx.strokeRect(x, 168, 16, 12);
  }

  // Cinematic film frames with warm amber, crimson, and slate color grades
  const palettes = [
    ['#1d150c', '#c89b3c', '#2a1215'],
    ['#10151f', '#dc1f26', '#1b1a22'],
    ['#191410', '#e0b754', '#0f1218'],
    ['#150e12', '#c72a32', '#261d14'],
    ['#0d121a', '#9ea8b8', '#221512'],
    ['#1a140d', '#d4af37', '#13161e'],
  ];

  const frameCount = 6;
  const frameW = 152;
  const gap = 16;
  for (let i = 0; i < frameCount; i++) {
    const fx = 16 + i * (frameW + gap);
    const fy = 36;
    const fh = 120;
    const p = palettes[i % palettes.length];
    const g = ctx.createLinearGradient(fx, fy, fx + frameW, fy + fh);
    g.addColorStop(0, p[0]);
    g.addColorStop(0.5, p[1]);
    g.addColorStop(1, p[2]);
    ctx.fillStyle = g;
    ctx.fillRect(fx, fy, frameW, fh);

    // Subtle specular highlight diagonal inside each frame
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.moveTo(fx, fy + fh * 0.65);
    ctx.lineTo(fx + frameW, fy + fh * 0.25);
    ctx.lineTo(fx + frameW, fy + fh * 0.42);
    ctx.lineTo(fx, fy + fh * 0.82);
    ctx.closePath();
    ctx.fill();

    // Frame border
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(fx, fy, frameW, fh);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

function createParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 250, 240, 1)');
  grad.addColorStop(0.35, 'rgba(212, 175, 55, 0.55)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

function buildCinemaCameraGroup(
  maxAnisotropy: number,
  isSoftwareGl: boolean
): {
  group: THREE.Group;
  lensRing: THREE.Mesh;
  reelFront: THREE.Mesh;
  reelBack: THREE.Mesh;
  disposables: Array<{ dispose: () => void }>;
} {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];

  // PBR Material Library (varied metalness & roughness >= 0.25 delta between adjacent parts)
  const matteBodyMat = new THREE.MeshStandardMaterial({
    color: 0x16181e,
    roughness: 0.62,
    metalness: 0.35,
  });
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x0d0e12,
    roughness: 0.72,
    metalness: 0.18,
  });
  const brushedAluminumMat = new THREE.MeshPhysicalMaterial({
    color: 0xd0d6df,
    metalness: 0.94,
    roughness: 0.2,
    anisotropy: 0.7,
    clearcoat: 0.2,
  });
  const brushedGoldMat = new THREE.MeshPhysicalMaterial({
    color: 0xd4af37,
    metalness: 0.96,
    roughness: 0.18,
    anisotropy: 0.8,
  });
  const crimsonAccentMat = new THREE.MeshPhysicalMaterial({
    color: 0xdc1f26,
    metalness: 0.45,
    roughness: 0.22,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
    emissive: 0x3b0608,
    emissiveIntensity: 0.45,
  });
  const opticalGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x132640,
    metalness: 0.1,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    ior: 1.72,
    reflectivity: 1.0,
    transmission: isSoftwareGl ? 0 : 0.78,
    thickness: 0.9,
    transparent: true,
    opacity: isSoftwareGl ? 0.55 : 0.95,
  });
  const monitorTex = createMonitorTexture(maxAnisotropy);
  const monitorScreenMat = new THREE.MeshStandardMaterial({
    map: monitorTex,
    emissive: 0xffffff,
    emissiveMap: monitorTex,
    emissiveIntensity: 0.55,
    roughness: 0.15,
    metalness: 0.1,
  });

  disposables.push(
    matteBodyMat,
    carbonMat,
    brushedAluminumMat,
    brushedGoldMat,
    crimsonAccentMat,
    opticalGlassMat,
    monitorTex,
    monitorScreenMat
  );

  // 1. Primary Silhouette: Beveled Cinema Camera Chassis (ExtrudeGeometry)
  const bodyShape = new THREE.Shape();
  const bw = 1.05;
  const bh = 0.74;
  const cr = 0.1;
  bodyShape.moveTo(-bw + cr, -bh);
  bodyShape.lineTo(bw - cr, -bh);
  bodyShape.quadraticCurveTo(bw, -bh, bw, -bh + cr);
  bodyShape.lineTo(bw, bh - cr);
  bodyShape.quadraticCurveTo(bw, bh, bw - cr, bh);
  bodyShape.lineTo(-bw + cr, bh);
  bodyShape.quadraticCurveTo(-bw, bh, -bw, bh - cr);
  bodyShape.lineTo(-bw, -bh + cr);
  bodyShape.quadraticCurveTo(-bw, -bh, -bw + cr, -bh);

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 1.65,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 4,
  });
  bodyGeo.center();
  disposables.push(bodyGeo);

  const bodyMesh = new THREE.Mesh(bodyGeo, matteBodyMat);
  bodyMesh.castShadow = !isSoftwareGl;
  bodyMesh.receiveShadow = !isSoftwareGl;
  group.add(bodyMesh);

  // Side metallic trim rails & crimson chassis stripe
  const sidePlateGeo = new THREE.BoxGeometry(0.06, 0.52, 1.32);
  const leftPlate = new THREE.Mesh(sidePlateGeo, brushedAluminumMat);
  leftPlate.position.set(-1.12, 0.04, -0.04);
  const rightPlate = new THREE.Mesh(sidePlateGeo, brushedAluminumMat);
  rightPlate.position.set(1.12, 0.04, -0.04);
  group.add(leftPlate, rightPlate);

  const stripeGeo = new THREE.BoxGeometry(2.26, 0.055, 0.96);
  const stripe = new THREE.Mesh(stripeGeo, crimsonAccentMat);
  stripe.position.set(0, 0.34, 0.02);
  group.add(stripe);
  disposables.push(sidePlateGeo, stripeGeo);

  // 2. Machined PL Lens Mount & Cinema Prime Lens Barrel (LatheGeometry)
  const lensProfile = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.62, 0.0),
    new THREE.Vector2(0.64, 0.12),
    new THREE.Vector2(0.56, 0.16),
    new THREE.Vector2(0.56, 0.55),
    new THREE.Vector2(0.62, 0.62),
    new THREE.Vector2(0.62, 0.92),
    new THREE.Vector2(0.67, 0.98),
    new THREE.Vector2(0.67, 1.38),
    new THREE.Vector2(0.58, 1.44),
    new THREE.Vector2(0.52, 1.34),
  ];
  const lensBarrelGeo = new THREE.LatheGeometry(lensProfile, 48);
  lensBarrelGeo.rotateX(Math.PI / 2);
  disposables.push(lensBarrelGeo);

  const lensBarrel = new THREE.Mesh(lensBarrelGeo, carbonMat);
  lensBarrel.position.set(0, -0.02, 0.88);
  lensBarrel.castShadow = !isSoftwareGl;
  group.add(lensBarrel);

  // Silver PL mount flange ring
  const flangeGeo = new THREE.CylinderGeometry(0.68, 0.71, 0.14, 48);
  flangeGeo.rotateX(Math.PI / 2);
  const flange = new THREE.Mesh(flangeGeo, brushedAluminumMat);
  flange.position.set(0, -0.02, 0.94);
  group.add(flange);

  // Crimson cinema focus gear ring (rotates gently in animation loop)
  const focusRingGeo = new THREE.TorusGeometry(0.63, 0.042, 16, 48);
  const lensRing = new THREE.Mesh(focusRingGeo, crimsonAccentMat);
  lensRing.position.set(0, -0.02, 1.62);
  group.add(lensRing);

  // Champagne gold aperture ring
  const goldRingGeo = new THREE.TorusGeometry(0.61, 0.026, 16, 48);
  const goldRing = new THREE.Mesh(goldRingGeo, brushedGoldMat);
  goldRing.position.set(0, -0.02, 1.34);
  group.add(goldRing);

  // Front sapphire-coated optical element + inner deep barrel recess
  const innerGlassBackGeo = new THREE.CircleGeometry(0.51, 40);
  const innerGlassBackMat = new THREE.MeshStandardMaterial({
    color: 0x050812,
    metalness: 0.9,
    roughness: 0.08,
  });
  const innerGlassBack = new THREE.Mesh(innerGlassBackGeo, innerGlassBackMat);
  innerGlassBack.position.set(0, -0.02, 2.15);
  group.add(innerGlassBack);

  const frontLensGeo = new THREE.SphereGeometry(0.53, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.34);
  frontLensGeo.rotateX(Math.PI / 2);
  const frontLens = new THREE.Mesh(frontLensGeo, opticalGlassMat);
  frontLens.position.set(0, -0.02, 1.9);
  frontLens.renderOrder = 3;
  group.add(frontLens);

  disposables.push(flangeGeo, focusRingGeo, goldRingGeo, innerGlassBackGeo, innerGlassBackMat, frontLensGeo);

  // 3. Sculpted Carbon-Fiber Matte Box & Top French Flag
  const matteBoxGroup = new THREE.Group();
  matteBoxGroup.position.set(0, -0.02, 2.38);

  const hoodFrameGeo = new THREE.BoxGeometry(1.62, 1.18, 0.36);
  const hoodRimMat = carbonMat;
  // Build hollow 4-wall matte box so lens optical glass shines straight through
  const topWallGeo = new THREE.BoxGeometry(1.68, 0.08, 0.42);
  const sideWallGeo = new THREE.BoxGeometry(0.08, 1.16, 0.42);
  const mbTop = new THREE.Mesh(topWallGeo, hoodRimMat);
  mbTop.position.set(0, 0.56, 0);
  const mbBot = new THREE.Mesh(topWallGeo, hoodRimMat);
  mbBot.position.set(0, -0.56, 0);
  const mbLeft = new THREE.Mesh(sideWallGeo, hoodRimMat);
  mbLeft.position.set(-0.8, 0, 0);
  const mbRight = new THREE.Mesh(sideWallGeo, hoodRimMat);
  mbRight.position.set(0.8, 0, 0);

  // Angled top French flag with subtle gold hinge pins
  const flagGeo = new THREE.BoxGeometry(1.66, 0.04, 0.58);
  const flag = new THREE.Mesh(flagGeo, matteBodyMat);
  flag.position.set(0, 0.72, 0.24);
  flag.rotation.x = -0.34;

  const pinGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.14, 16);
  pinGeo.rotateZ(Math.PI / 2);
  const pinL = new THREE.Mesh(pinGeo, brushedGoldMat);
  pinL.position.set(-0.84, 0.56, 0.12);
  const pinR = new THREE.Mesh(pinGeo, brushedGoldMat);
  pinR.position.set(0.84, 0.56, 0.12);

  matteBoxGroup.add(mbTop, mbBot, mbLeft, mbRight, flag, pinL, pinR);
  group.add(matteBoxGroup);
  disposables.push(hoodFrameGeo, topWallGeo, sideWallGeo, flagGeo, pinGeo);

  // 4. Top Cinema Handle & Twin Film Magazine Reels (iconic cinema silhouette)
  const handleBarGeo = new THREE.BoxGeometry(0.24, 0.12, 1.28);
  const handlePostGeo = new THREE.BoxGeometry(0.18, 0.36, 0.18);
  const handleBar = new THREE.Mesh(handleBarGeo, matteBodyMat);
  handleBar.position.set(0, 1.18, 0.18);
  const postFront = new THREE.Mesh(handlePostGeo, brushedAluminumMat);
  postFront.position.set(0, 0.96, 0.64);
  const postBack = new THREE.Mesh(handlePostGeo, brushedAluminumMat);
  postBack.position.set(0, 0.96, -0.34);
  group.add(handleBar, postFront, postBack);

  // Dual sculptural anodized cinema reels mounted cleanly on upper rear spine
  const reelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.16, 36);
  reelGeo.rotateZ(Math.PI / 2);
  const reelHubGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.2, 24);
  reelHubGeo.rotateZ(Math.PI / 2);

  const reelFront = new THREE.Mesh(reelGeo, carbonMat);
  reelFront.position.set(-0.56, 1.08, -0.18);
  const reelFrontHub = new THREE.Mesh(reelHubGeo, brushedGoldMat);
  reelFront.add(reelFrontHub);

  const reelBack = new THREE.Mesh(reelGeo, carbonMat);
  reelBack.position.set(-0.56, 1.08, -1.04);
  const reelBackHub = new THREE.Mesh(reelHubGeo, brushedGoldMat);
  reelBack.add(reelBackHub);

  group.add(reelFront, reelBack);
  disposables.push(handleBarGeo, handlePostGeo, reelGeo, reelHubGeo);

  // 5. Articulated Director's Field Monitor (Right Side)
  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(1.56, 0.56, 0.26);
  monitorGroup.rotation.y = -0.34;
  monitorGroup.rotation.x = 0.08;

  const armGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.62, 16);
  armGeo.rotateZ(Math.PI / 2.6);
  const arm = new THREE.Mesh(armGeo, brushedAluminumMat);
  arm.position.set(-0.42, -0.18, -0.05);

  const monitorFrameGeo = new THREE.BoxGeometry(1.06, 0.68, 0.08);
  const monitorFrame = new THREE.Mesh(monitorFrameGeo, matteBodyMat);
  const monitorDisplayGeo = new THREE.PlaneGeometry(0.96, 0.58);
  const monitorDisplay = new THREE.Mesh(monitorDisplayGeo, monitorScreenMat);
  monitorDisplay.position.z = 0.044;

  monitorGroup.add(arm, monitorFrame, monitorDisplay);
  group.add(monitorGroup);
  disposables.push(armGeo, monitorFrameGeo, monitorDisplayGeo);

  // 6. Dual 15mm Chrome Support Rods & Baseplate + Rear Battery Module
  const basePlateGeo = new THREE.BoxGeometry(1.52, 0.16, 1.44);
  const basePlate = new THREE.Mesh(basePlateGeo, brushedAluminumMat);
  basePlate.position.set(0, -0.88, 0.16);
  group.add(basePlate);

  const rodGeo = new THREE.CylinderGeometry(0.042, 0.042, 3.05, 16);
  rodGeo.rotateX(Math.PI / 2);
  const rodL = new THREE.Mesh(rodGeo, brushedAluminumMat);
  rodL.position.set(-0.44, -0.88, 0.92);
  const rodR = new THREE.Mesh(rodGeo, brushedAluminumMat);
  rodR.position.set(0.44, -0.88, 0.92);
  group.add(rodL, rodR);

  const batteryGeo = new THREE.BoxGeometry(1.22, 0.92, 0.42);
  const battery = new THREE.Mesh(batteryGeo, carbonMat);
  battery.position.set(0, -0.04, -1.12);
  group.add(battery);

  disposables.push(basePlateGeo, rodGeo, batteryGeo);

  return { group, lensRing, reelFront, reelBack, disposables };
}

function buildFloatingFilmStrips(
  maxAnisotropy: number
): {
  group: THREE.Group;
  strips: Array<{ mesh: THREE.Mesh; speed: number; baseY: number; phase: number }>;
  disposables: Array<{ dispose: () => void }>;
} {
  const group = new THREE.Group();
  const strips: Array<{ mesh: THREE.Mesh; speed: number; baseY: number; phase: number }> = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const filmTex = createFilmStripTexture(maxAnisotropy);
  const filmMat = new THREE.MeshPhysicalMaterial({
    map: filmTex,
    roughness: 0.24,
    metalness: 0.32,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
  });
  disposables.push(filmTex, filmMat);

  const configs = [
    { radius: 3.45, height: 0.62, arc: Math.PI * 0.72, y: 1.05, rotZ: 0.2, rotY: 0.4, speed: 0.14 },
    { radius: 4.15, height: 0.56, arc: Math.PI * 0.62, y: -1.18, rotZ: -0.24, rotY: 2.3, speed: -0.11 },
    { radius: 3.85, height: 0.48, arc: Math.PI * 0.52, y: 0.15, rotZ: 0.12, rotY: 4.1, speed: 0.085 },
  ];

  configs.forEach((cfg, idx) => {
    const geo = new THREE.CylinderGeometry(
      cfg.radius,
      cfg.radius,
      cfg.height,
      48,
      1,
      true,
      0,
      cfg.arc
    );
    disposables.push(geo);

    const mesh = new THREE.Mesh(geo, filmMat);
    mesh.position.y = cfg.y;
    mesh.rotation.z = cfg.rotZ;
    mesh.rotation.y = cfg.rotY;
    group.add(mesh);

    strips.push({
      mesh,
      speed: cfg.speed,
      baseY: cfg.y,
      phase: idx * 2.1,
    });
  });

  return { group, strips, disposables };
}

export const HeroCinema3D: React.FC<HeroCinema3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowMemory =
      typeof (navigator as Navigator & { deviceMemory?: number }).deviceMemory === 'number' &&
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 2;

    const { supported, isSoftwareGl } = detectSoftwareWebGL();
    if (!supported || lowMemory) {
      setFallbackMode(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060608, 0.048);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0.3, 0.45, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Mandatory studio reflection environment map (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    // Balanced Studio 3-Point Rig + Warm/Cool Contrast
    const hemiLight = new THREE.HemisphereLight(0xcfd9ec, 0x1a0c0e, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffebd2, 2.2);
    keyLight.position.set(5.5, 6.2, 5.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -5;
      keyLight.shadow.camera.right = 5;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // Signature Crimson Cinema Rim Light
    const crimsonRim = new THREE.PointLight(0xdc1f26, 7.5, 16, 1.8);
    crimsonRim.position.set(-4.2, 1.4, -2.5);
    scene.add(crimsonRim);

    // Champagne Gold Accent Light (tracks pointer softly)
    const goldAccent = new THREE.PointLight(0xd4af37, 5.2, 15, 1.8);
    goldAccent.position.set(3.4, -1.8, 3.6);
    scene.add(goldAccent);

    // Studio Softbox RectAreaLight on hardware GPU
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xfff4e0, 4.0, 4.5, 2.2);
      softbox.position.set(2.5, 4.2, 4.0);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Master stage pivot shifted slightly right on desktop so left typography breathes freely
    const stageGroup = new THREE.Group();
    const updateStagePlacement = (vw: number) => {
      if (vw >= 1024) {
        stageGroup.position.set(1.95, -0.08, 0);
        stageGroup.scale.setScalar(1.0);
      } else if (vw >= 640) {
        stageGroup.position.set(0.45, -0.35, -0.6);
        stageGroup.scale.setScalar(0.84);
      } else {
        stageGroup.position.set(0, -0.75, -1.2);
        stageGroup.scale.setScalar(0.68);
      }
    };
    updateStagePlacement(width);
    scene.add(stageGroup);

    // Build Composite 3D Cinema Camera
    const cameraAssembly = buildCinemaCameraGroup(maxAnisotropy, isSoftwareGl);
    cameraAssembly.group.rotation.set(0.14, -0.58, -0.04);
    stageGroup.add(cameraAssembly.group);

    // Grounded Contact Shadow Plane beneath camera
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(5.2, 5.2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.78, 0.25);
    stageGroup.add(shadowPlane);

    // Build Floating Curved 35mm Cinema Film Strips
    const filmAssembly = buildFloatingFilmStrips(maxAnisotropy);
    stageGroup.add(filmAssembly.group);

    // Subtle Atmospheric Studio Dust Particles
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const goldColor = new THREE.Color(0xd4af37);
    const silverColor = new THREE.Color(0xc8cdd5);
    const redColor = new THREE.Color(0xdc1f26);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9;
      const pick = Math.random();
      const c = pick < 0.55 ? silverColor : pick < 0.85 ? goldColor : redColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleTex = createParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.11,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth pointer tracking
    const pointer = { targetX: 0, targetY: 0, curX: 0, curY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateStagePlacement(w);
    };
    window.addEventListener('resize', onResize);

    // Pause animation when hero is scrolled completely out of view for battery/CPU efficiency
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    // Animation loop with software WebGL fenceSync pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      if (isVisible) {
        if (!reducedMotion) {
          pointer.curX = THREE.MathUtils.damp(pointer.curX, pointer.targetX, 3.2, delta);
          pointer.curY = THREE.MathUtils.damp(pointer.curY, pointer.targetY, 3.2, delta);

          // Cinema camera gentle studio levitation + pointer orientation
          cameraAssembly.group.position.y = Math.sin(elapsed * 0.9) * 0.14;
          _targetEuler.set(
            0.14 + pointer.curY * 0.18,
            -0.58 + pointer.curX * 0.32 + Math.sin(elapsed * 0.35) * 0.08,
            -0.04 - pointer.curX * 0.05
          );
          cameraAssembly.group.rotation.x = THREE.MathUtils.damp(
            cameraAssembly.group.rotation.x,
            _targetEuler.x,
            4,
            delta
          );
          cameraAssembly.group.rotation.y = THREE.MathUtils.damp(
            cameraAssembly.group.rotation.y,
            _targetEuler.y,
            4,
            delta
          );
          cameraAssembly.group.rotation.z = THREE.MathUtils.damp(
            cameraAssembly.group.rotation.z,
            _targetEuler.z,
            4,
            delta
          );

          // Subtle mechanical motion on focus ring and cinema reels
          cameraAssembly.lensRing.rotation.z = Math.sin(elapsed * 0.7) * 0.5;
          cameraAssembly.reelFront.rotation.x += delta * 0.45;
          cameraAssembly.reelBack.rotation.x += delta * 0.45;

          // Floating film strips orbit
          for (let i = 0; i < filmAssembly.strips.length; i++) {
            const s = filmAssembly.strips[i];
            s.mesh.rotation.y += delta * s.speed;
            s.mesh.position.y = s.baseY + Math.sin(elapsed * 0.65 + s.phase) * 0.12;
          }

          // Interactive gold & crimson studio light sweeps
          goldAccent.position.x = 3.2 + pointer.curX * 1.8;
          goldAccent.position.y = -1.4 - pointer.curY * 1.4;
          crimsonRim.intensity = 7.0 + Math.sin(elapsed * 1.4) * 1.2;

          // Atmospheric dust drift
          particles.rotation.y = elapsed * 0.025 + pointer.curX * 0.08;
          particles.rotation.x = pointer.curY * 0.04;
        }

        renderer.render(scene, camera);
      }

      if (reducedMotion) {
        // Render one pristine static frame when reduced-motion is preferred
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      cameraAssembly.disposables.forEach((d) => d.dispose());
      filmAssembly.disposables.forEach((d) => d.dispose());
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      particleTex.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle 680px at 74% 48%, rgba(220,31,38,0.2), rgba(212,175,55,0.08) 45%, rgba(6,6,8,0.96) 78%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
};
