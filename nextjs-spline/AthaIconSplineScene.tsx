"use client";

import React, { useEffect, useRef, useState } from "react";
import Spline from "@splinetool/react-spline";
import type { Application } from "@splinetool/runtime";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface CameraKeyframe {
  scrollAt: number; // 0..1
  position: [number, number, number];
  rotation: [number, number, number];
  eyebrow: string;
  title: string;
  detail: string;
}

const ATHA_KEYFRAMES: CameraKeyframe[] = [
  {
    scrollAt: 0.0,
    position: [-36, 20, 48],
    rotation: [-0.14, -0.58, 0],
    eyebrow: "Urban Serenity · Wings A, B & C",
    title: "ĀTHA ICON",
    detail: "3 & 4 BHK Luxurious Apartments & 28 Ground Floor Shops"
  },
  {
    scrollAt: 0.3,
    position: [-8, 13, 52],
    rotation: [-0.05, -0.1, 0],
    eyebrow: "Facade Architecture",
    title: "18.00 m Avenue Frontage",
    detail: "14 residential floors with chamfered balconies & teak soffits"
  },
  {
    scrollAt: 0.65,
    position: [-12, 62, 34],
    rotation: [-1.05, -0.12, 0],
    eyebrow: "Master Site Plan",
    title: "Garden & Podium Court",
    detail: "Common plot, multipurpose hall, play area & allotted parking"
  },
  {
    scrollAt: 1.0,
    position: [40, 22, 40],
    rotation: [-0.12, 0.72, 0],
    eyebrow: "Residences",
    title: "1,174 – 1,455 Sq. Ft.",
    detail: "Wing A & B 3/4 BHK · Wing C 3 BHK residences"
  }
];

interface AthaIconSplineSceneProps {
  /** Paste your published Spline scene URL: https://prod.spline.design/.../scene.splinecode */
  sceneUrl: string;
  /** Optional object name of your Spline camera (default: "Camera") */
  cameraName?: string;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function AthaIconSplineScene({
  sceneUrl,
  cameraName = "Camera"
}: AthaIconSplineSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const splineRef = useRef<Application | null>(null);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001
  });

  const barScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  useEffect(() => {
    return smoothProgress.on("change", (p) => {
      const app = splineRef.current;
      if (!app) return;
      const cam = app.findObjectByName(cameraName);
      if (!cam) return;

      let i0 = 0;
      for (let i = 0; i < ATHA_KEYFRAMES.length - 1; i++) {
        if (p >= ATHA_KEYFRAMES[i].scrollAt) i0 = i;
      }
      const i1 = Math.min(i0 + 1, ATHA_KEYFRAMES.length - 1);
      const k0 = ATHA_KEYFRAMES[i0];
      const k1 = ATHA_KEYFRAMES[i1];
      const span = Math.max(0.001, k1.scrollAt - k0.scrollAt);
      const t = Math.min(1, Math.max(0, (p - k0.scrollAt) / span));

      cam.position.x = lerp(k0.position[0], k1.position[0], t);
      cam.position.y = lerp(k0.position[1], k1.position[1], t);
      cam.position.z = lerp(k0.position[2], k1.position[2], t);
      cam.rotation.x = lerp(k0.rotation[0], k1.rotation[0], t);
      cam.rotation.y = lerp(k0.rotation[1], k1.rotation[1], t);
      cam.rotation.z = lerp(k0.rotation[2], k1.rotation[2], t);
    });
  }, [smoothProgress, cameraName]);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: "420vh" }}>
      {/* Progress hairline */}
      <motion.div
        style={{ scaleX: barScaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#C9A864]"
      />

      {/* Sticky seamless 3D canvas (no iframe barriers!) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0F151B]">
        <Spline
          scene={sceneUrl}
          onLoad={(splineApp) => {
            splineRef.current = splineApp;
            setLoaded(true);
          }}
          className="h-full w-full"
        />

        {!loaded && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-[#0F151B] text-[#F6F2EA]">
            <p className="font-serif text-2xl tracking-[0.2em]">Loading ĀTHA ICON 3D…</p>
          </div>
        )}
      </div>

      {/* Seamless DOM overlay cards above the WebGL canvas */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-8 py-24 md:px-16">
        {ATHA_KEYFRAMES.map((kf, idx) => (
          <motion.section
            key={kf.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: 0.6 }}
            className={`pointer-events-auto max-w-md rounded-2xl border border-[#C9A864]/30 bg-[#0D1319]/70 p-7 text-[#F6F2EA] backdrop-blur-xl ${
              idx % 2 === 1 ? "self-end" : "self-start"
            }`}
          >
            <div className="mb-2 text-[11px] uppercase tracking-[0.2em] text-[#E0C27E]">
              {kf.eyebrow}
            </div>
            <h2 className="font-serif text-4xl font-medium leading-tight">{kf.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2BBB0]">{kf.detail}</p>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
