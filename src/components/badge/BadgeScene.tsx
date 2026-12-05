"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { afterIntro } from "@/lib/intro";
import { createBadge, nudgeBadge, pinPoint, raiseBadge, releasePin, stepBadge, type Vec } from "@/lib/badgePhysics";
import { BADGE_NUDGE_EVENT } from "../HeroParallax";
import { CARD_H, CARD_W, makeCardTextures } from "./cardTexture";

const ANCHOR: Vec = { x: 0, y: 1.85, z: 0 };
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
  return s;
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
  const { size, gl } = useThree();
  const card = useRef<THREE.Group>(null);
  const [tex, setTex] = useState<{
    front: THREE.Texture;
    back: THREE.Texture;
  } | null>(null);
  const grab = useRef<{ offset: THREE.Vector3; pointerId: number } | null>(null);

  const sim = useMemo(() => {
    const s = createBadge({
      anchor: ANCHOR,
      ropeSegments: ROPE_SEGMENTS,
      segmentLength: SEGMENT,
      cardLength: CARD_H,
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

  const rope = useMemo(() => {
    const geo = new LineGeometry();
    geo.setPositions(new Array((ROPE_SEGMENTS + 1) * 3).fill(0));
    const mat = new LineMaterial({
      color: 0xff7a1a,
      linewidth: 7,
      worldUnits: false,
    });
    return new Line2(geo, mat);
  }, []);

  useEffect(() => {
    rope.material.resolution.set(size.width, size.height);
  }, [rope, size]);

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
      card.current.position.addVectors(tmp.top, tmp.bottom).multiplyScalar(0.5);
      card.current.quaternion.multiplyQuaternions(tmp.twist, tmp.q);
    }
    const flat: number[] = [];
    for (let i = 0; i < n - 1; i++) flat.push(sim.points[i].x, sim.points[i].y, sim.points[i].z);
    rope.geometry.setPositions(flat);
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

  if (!tex) return <primitive object={rope} />;

  return (
    <>
      <primitive object={rope} />
      <group
        ref={card}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerOut={() => !grab.current && (gl.domElement.style.cursor = "")}
      >
        <mesh geometry={body}>
          <meshStandardMaterial color="#1d1d21" roughness={0.6} metalness={0.2} />
        </mesh>
        <mesh geometry={face} position={[0, 0, DEPTH / 2 + 0.0075]}>
          <meshPhysicalMaterial map={tex.front} roughness={0.35} clearcoat={1} clearcoatRoughness={0.25} />
        </mesh>
        <mesh geometry={face} position={[0, 0, -DEPTH / 2 - 0.0075]} rotation={[0, Math.PI, 0]}>
          <meshPhysicalMaterial map={tex.back} roughness={0.35} clearcoat={1} clearcoatRoughness={0.25} />
        </mesh>
        {/* Klip logam */}
        <mesh position={[0, CARD_H / 2 + 0.02, 0]}>
          <boxGeometry args={[0.22, 0.1, 0.06]} />
          <meshStandardMaterial color="#c9c9cf" metalness={0.9} roughness={0.25} />
        </mesh>
      </group>
    </>
  );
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
      camera={{ position: [0, 0, 7.7], fov: 25 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[-3, 4, 6]} intensity={2.2} />
      <directionalLight position={[4, -2, -5]} intensity={1.4} color="#ff7a1a" />
      <Badge onReady={onReady} />
    </Canvas>
  );
}
