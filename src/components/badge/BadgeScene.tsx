"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { afterIntro } from "@/lib/intro";
import { createBadge, nudgeBadge, pinPoint, raiseBadge, releasePin, stepBadge, type Vec } from "@/lib/badgePhysics";
import { ribbonIndices, ribbonVertices } from "@/lib/ribbon";
import { BADGE_NUDGE_EVENT } from "../HeroParallax";
import { CARD_H, CARD_W, SLOT, STRAP_TILE, STRAP_W, makeCardTextures } from "./cardTexture";

const ANCHOR: Vec = { x: 0, y: 2.05, z: 0 };
/** Penjepit + cincin di antara ujung tali dan kartu; dihitung sebagai bagian kaku dari kartu. */
const HANGER = 0.2;
/** Jumlah titik halus di sepanjang tali (dari 9 titik fisika). */
const STRAP_SAMPLES = 40;
const ROPE_SEGMENTS = 8;
const SEGMENT = 0.11;
const DEPTH = 0.035;
const UP = new THREE.Vector3(0, 1, 0);
const PLANE = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

function cardShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  // Lubang tali: kapsul tembus di bagian atas kartu, tempat cincin pengait masuk.
  const cy = h / 2 - SLOT.fromTop;
  const hw = SLOT.w / 2;
  const hr = SLOT.h / 2;
  const hole = new THREE.Path();
  hole.moveTo(-hw + hr, cy - hr);
  hole.lineTo(hw - hr, cy - hr);
  hole.absarc(hw - hr, cy, hr, -Math.PI / 2, Math.PI / 2, false);
  hole.lineTo(-hw + hr, cy + hr);
  hole.absarc(-hw + hr, cy, hr, Math.PI / 2, (3 * Math.PI) / 2, false);
  s.holes.push(hole);
  return s;
}

/**
 * Kait kawat berbentuk C: turun dari mata cincin di bawah penjepit, melengkung di depan kartu,
 * lalu ujung bawahnya masuk ke lubang kartu dan keluar sedikit di belakang. Titik terendah kawat
 * berada di dalam rentang tinggi lubang, jadi kawat terlihat menyangkut di tepi bawah lubang.
 */
const SLOT_Y = CARD_H / 2 - SLOT.fromTop;
const WIRE_R = 0.012;
const HOOK_BOTTOM = SLOT_Y - SLOT.h / 2 + WIRE_R + 0.006;
const EYE_Y = CARD_H / 2 + 0.065;
function hookGeometry() {
  const pts = [
    [0, EYE_Y - 0.03, 0.0],
    [-0.05, CARD_H / 2 - 0.005, 0.05],
    [-0.058, SLOT_Y + 0.045, 0.062],
    [-0.03, HOOK_BOTTOM + 0.012, 0.045],
    [0, HOOK_BOTTOM, 0],
    [0.03, HOOK_BOTTOM + 0.014, -0.04],
    [0.05, SLOT_Y + 0.05, -0.05],
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, WIRE_R, 10, false);
}

/** Plane dengan UV 0..1 yang dipotong sesuai bentuk kartu bersudut tumpul. */
function facePlane(w: number, h: number, r: number) {
  const g = new THREE.ShapeGeometry(cardShape(w, h, r), 12);
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / w + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / h + 0.5;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

function Badge({ onReady }: { onReady: () => void }) {
  const { gl } = useThree();
  const card = useRef<THREE.Group>(null);
  const [tex, setTex] = useState<{
    front: THREE.Texture;
    back: THREE.Texture;
    strap: THREE.Texture;
  } | null>(null);
  const grab = useRef<{ offset: THREE.Vector3; pointerId: number } | null>(null);

  const sim = useMemo(() => {
    const s = createBadge({
      anchor: ANCHOR,
      ropeSegments: ROPE_SEGMENTS,
      segmentLength: SEGMENT,
      cardLength: CARD_H + HANGER,
    });
    // Intro: kartu mulai di atas-samping lalu jatuh dan berayun di tali.
    raiseBadge(s, 1.9);
    return s;
  }, []);

  const body = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(cardShape(CARD_W, CARD_H, 0.09), {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 2,
      curveSegments: 12,
    });
    g.translate(0, 0, -DEPTH / 2);
    return g;
  }, []);
  const face = useMemo(() => facePlane(CARD_W, CARD_H, 0.09), []);
  const hook = useMemo(() => hookGeometry(), []);

  // Tali: pita pipih yang mengikuti titik-titik fisika, dihaluskan dengan kurva Catmull-Rom.
  const strap = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(STRAP_SAMPLES * 6), 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(STRAP_SAMPLES * 4), 2));
    geo.setIndex(ribbonIndices(STRAP_SAMPLES));
    const mat = new THREE.MeshStandardMaterial({ color: "#0b0b0e", roughness: 0.75, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    return mesh;
  }, []);
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(Array.from({ length: ROPE_SEGMENTS + 1 }, () => new THREE.Vector3())),
    [],
  );

  useEffect(() => {
    if (!tex) return;
    const m = strap.material as THREE.MeshStandardMaterial;
    m.map = tex.strap;
    m.color.set("#ffffff");
    m.needsUpdate = true;
  }, [tex, strap]);

  useEffect(() => {
    let alive = true;
    makeCardTextures()
      .then((t) => {
        if (!alive) return;
        t.front.anisotropy = t.back.anisotropy = gl.capabilities.getMaxAnisotropy();
        setTex(t);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [gl]);

  useEffect(() => {
    if (tex) requestAnimationFrame(() => onReady());
  }, [tex, onReady]);

  const tmp = useMemo(
    () => ({
      top: new THREE.Vector3(),
      bottom: new THREE.Vector3(),
      axis: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      twist: new THREE.Quaternion(),
      hit: new THREE.Vector3(),
    }),
    [],
  );

  // Kartu baru jatuh setelah layar pembuka terangkat.
  const dropping = useRef(false);
  useEffect(() => afterIntro(() => (dropping.current = true)), []);

  useFrame((_, dt) => {
    if (dropping.current) stepBadge(sim, dt);
    const n = sim.points.length;
    const top = sim.points[n - 2];
    const bottom = sim.points[n - 1];
    tmp.top.set(top.x, top.y, top.z);
    tmp.bottom.set(bottom.x, bottom.y, bottom.z);
    tmp.axis.subVectors(tmp.top, tmp.bottom).normalize();
    tmp.q.setFromUnitVectors(UP, tmp.axis);
    tmp.twist.setFromAxisAngle(tmp.axis, sim.twist);
    if (card.current) {
      // Pusat kartu: setengah tinggi kartu di atas titik bawah (penjepit ada di atasnya).
      card.current.position.copy(tmp.bottom).addScaledVector(tmp.axis, CARD_H / 2);
      card.current.quaternion.multiplyQuaternions(tmp.twist, tmp.q);
    }
    for (let i = 0; i < n - 1; i++) curve.points[i].set(sim.points[i].x, sim.points[i].y, sim.points[i].z);
    const { positions, uvs } = ribbonVertices(curve.getPoints(STRAP_SAMPLES - 1), STRAP_W, STRAP_TILE);
    const g = strap.geometry;
    (g.attributes.position as THREE.BufferAttribute).copyArray(positions).needsUpdate = true;
    (g.attributes.uv as THREE.BufferAttribute).copyArray(uvs).needsUpdate = true;
    g.computeVertexNormals();
  });

  const toPlane = (e: ThreeEvent<PointerEvent>) => e.ray.intersectPlane(PLANE, tmp.hit);

  const onDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const hit = toPlane(e);
    if (!hit) return;
    (e.target as unknown as Element).setPointerCapture?.(e.pointerId);
    const b = sim.points[sim.points.length - 1];
    grab.current = {
      offset: new THREE.Vector3(b.x - hit.x, b.y - hit.y, 0),
      pointerId: e.pointerId,
    };
    gl.domElement.style.cursor = "grabbing";
  };
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!grab.current) {
      gl.domElement.style.cursor = "grab";
      return;
    }
    const hit = toPlane(e);
    if (!hit) return;
    pinPoint(sim, sim.points.length - 1, {
      x: hit.x + grab.current.offset.x,
      y: hit.y + grab.current.offset.y,
      z: 0,
    });
  };
  const onUp = () => {
    grab.current = null;
    releasePin(sim);
    gl.domElement.style.cursor = "grab";
  };

  useEffect(() => {
    const onNudge = (e: Event) => {
      const v = (e as CustomEvent<number>).detail;
      if (!grab.current) nudgeBadge(sim, Math.max(-0.02, Math.min(0.02, v * 0.0012)));
    };
    window.addEventListener(BADGE_NUDGE_EVENT, onNudge);
    return () => window.removeEventListener(BADGE_NUDGE_EVENT, onNudge);
  }, [sim]);

  useEffect(() => {
    window.addEventListener("pointerup", onUp);
    return () => window.removeEventListener("pointerup", onUp);
  });

  if (!tex) return <primitive object={strap} />;

  return (
    <>
      <primitive object={strap} />
      <group
        ref={card}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerOut={() => !grab.current && (gl.domElement.style.cursor = "")}
      >
        <mesh geometry={body}>
          <meshStandardMaterial color="#0d0f17" roughness={0.6} metalness={0.2} />
        </mesh>
        <mesh geometry={face} position={[0, 0, DEPTH / 2 + 0.0075]}>
          <meshPhysicalMaterial map={tex.front} roughness={0.35} clearcoat={1} clearcoatRoughness={0.25} />
        </mesh>
        <mesh geometry={face} position={[0, 0, -DEPTH / 2 - 0.0075]} rotation={[0, Math.PI, 0]}>
          <meshPhysicalMaterial map={tex.back} roughness={0.35} clearcoat={1} clearcoatRoughness={0.25} />
        </mesh>
        {/* Kait kawat yang menyangkut di lubang kartu, dan mata cincin di bawah penjepit */}
        <mesh geometry={hook}>
          <meshStandardMaterial color="#d4d4d8" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh position={[0, EYE_Y, 0]} rotation={[0, 0.55, 0]}>
          <torusGeometry args={[0.032, WIRE_R * 0.85, 10, 28]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.95} roughness={0.2} />
        </mesh>
        {/* Penjepit logam di ujung tali */}
        <mesh position={[0, CARD_H / 2 + HANGER - 0.06, 0]}>
          <boxGeometry args={[STRAP_W + 0.03, 0.12, 0.05]} />
          <meshStandardMaterial color="#9ca3af" metalness={0.75} roughness={0.3} />
        </mesh>
      </group>
    </>
  );
}

const CAMERA_Z = 7.7;
const BASE_FOV = 25;
/** Tambahan tinggi area 3D di atas slot pada desktop (md:-top-36 dibanding -top-24 sebelumnya). */
const EXTRA_TOP_MD = 48;

/**
 * Area 3D di desktop lebih tinggi 48px ke atas. Kamera menyesuaikan sudut pandang dan posisinya
 * supaya ukuran dan letak kartu di layar sama seperti sebelumnya; hanya talinya yang terlihat lebih panjang.
 */
function CameraFit() {
  const { camera, size } = useThree();
  useEffect(() => {
    const extra = window.matchMedia("(min-width: 768px)").matches ? EXTRA_TOP_MD : 0;
    const cam = camera as THREE.PerspectiveCamera;
    const half = Math.tan(THREE.MathUtils.degToRad(BASE_FOV / 2));
    const unitsPerPx = (2 * CAMERA_Z * half) / Math.max(1, size.height - extra);
    cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan((unitsPerPx * size.height) / (2 * CAMERA_Z)));
    cam.position.y = (extra / 2) * unitsPerPx;
    cam.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

type SceneProps = { active: boolean; onReady: () => void; eventSource: React.RefObject<HTMLDivElement | null> };

export default function BadgeScene({ active, onReady, eventSource }: SceneProps) {
  return (
    <Canvas
      eventSource={eventSource as React.RefObject<HTMLElement>}
      eventPrefix="client"
      onCreated={(state) =>
        state.setEvents({
          // Posisi pointer relatif ke canvas (yang lebih besar dari slot penerima event).
          compute: (event, st) => {
            const r = st.gl.domElement.getBoundingClientRect();
            st.pointer.set(((event.clientX - r.left) / r.width) * 2 - 1, -((event.clientY - r.top) / r.height) * 2 + 1);
            st.raycaster.setFromCamera(st.pointer, st.camera);
          },
        })
      }
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ position: [0, 0, CAMERA_Z], fov: BASE_FOV }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[-3, 4, 6]} intensity={2.2} />
      <directionalLight position={[4, -2, -5]} intensity={1.4} color="#3b82f6" />
      <CameraFit />
      <Badge onReady={onReady} />
    </Canvas>
  );
}
