import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, ContactShadows } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Mesh } from "three";

const Knot = () => {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.15;
    ref.current.rotation.y = t * 0.22;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref} scale={1.35}>
        {/* Reduced segments for perf: 220x32 -> 128x24 */}
        <torusKnotGeometry args={[1, 0.32, 128, 24]} />
        <MeshDistortMaterial
          color="#c79a4a"
          roughness={0.2}
          metalness={0.85}
          distort={0.28}
          speed={1.2}
        />
      </mesh>
    </Float>
  );
};

const Orb = () => (
  <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.6}>
    <mesh position={[2.1, -1.1, -1]} scale={0.5}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#1a3a7a" roughness={0.25} metalness={0.6} flatShading />
    </mesh>
  </Float>
);

const Cube = () => (
  <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.8}>
    <mesh position={[-2.2, 1.2, -2]} scale={0.4} rotation={[0.4, 0.6, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#ffffff" roughness={0.15} metalness={0.9} />
    </mesh>
  </Float>
);

const Scene = () => (
  <>
    <ambientLight intensity={0.6} />
    <directionalLight position={[5, 5, 5]} intensity={1.4} color="#fff5e0" />
    <directionalLight position={[-5, -2, -3]} intensity={0.7} color="#4a7fc7" />
    <pointLight position={[0, 3, 4]} intensity={0.8} color="#c79a4a" />
    <Knot />
    <Orb />
    <Cube />
    <ContactShadows position={[0, -1.9, 0]} opacity={0.3} blur={2.4} far={4} resolution={256} />
  </>
);

// Error boundary for the 3D canvas — falls back to a static glow if WebGL/assets fail
class ThreeErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: unknown) {
    console.error("[ManifestoSection] 3D scene failed to load:", error);
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

const StaticFallback = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="size-56 rounded-full bg-[radial-gradient(closest-side,hsl(38_60%_55%/0.55),transparent_70%)] blur-2xl" />
    <div className="absolute size-40 rounded-full border border-accent/40" />
    <div className="absolute size-28 rounded-full border border-white/20" />
  </div>
);

const words = ["Stratégie.", "Créativité.", "Précision.", "Impact."];

export const ManifestoSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-ink py-28 text-white md:py-40"
    >
      {/* Grid lumineuse */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* Halo */}
      <div className="pointer-events-none absolute -top-1/3 left-1/2 h-[120%] w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(217_70%_30%/0.45),transparent)]" />

      <div className="container-wide relative">
        {/* Numéro section géant en filigrane */}
        <motion.p
          style={{ y, rotate }}
          className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[18rem] leading-none text-white/[0.04] md:text-[22rem]"
        >
          01
        </motion.p>

        <div className="grid items-center gap-16 lg:grid-cols-12">
          {/* Colonne texte */}
          <div className="relative lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-accent"
            >
              <span className="h-px w-12 bg-accent" />
              Manifeste — 01
            </motion.p>

            <h2 className="mt-8 font-display text-5xl leading-[1.02] tracking-tight md:text-7xl lg:text-[5.5rem]">
              {words.map((w, i) => (
                <motion.span
                  key={w}
                  initial={{ opacity: 0, y: 40, rotateX: -45 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mr-4 inline-block"
                  style={{
                    color: i === 1 ? "hsl(var(--accent))" : "white",
                    fontStyle: i === 1 ? "italic" : "normal",
                  }}
                >
                  {w}
                </motion.span>
              ))}
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 grid max-w-2xl gap-10 md:grid-cols-2"
            >
              <div className="border-l border-white/15 pl-6">
                <p className="font-display text-3xl text-accent">01</p>
                <p className="mt-3 text-sm uppercase tracking-widest text-white/50">
                  Penser
                </p>
                <p className="mt-3 text-white/75">
                  Avant chaque pixel, chaque plan, chaque mot — une stratégie qui
                  répond à un objectif business clair.
                </p>
              </div>
              <div className="border-l border-white/15 pl-6">
                <p className="font-display text-3xl text-accent">02</p>
                <p className="mt-3 text-sm uppercase tracking-widest text-white/50">
                  Créer
                </p>
                <p className="mt-3 text-white/75">
                  L'audace d'un studio créatif. La rigueur d'une agence
                  performance. Aucun compromis sur l'exécution.
                </p>
              </div>
              <div className="border-l border-white/15 pl-6">
                <p className="font-display text-3xl text-accent">03</p>
                <p className="mt-3 text-sm uppercase tracking-widest text-white/50">
                  Mesurer
                </p>
                <p className="mt-3 text-white/75">
                  Engagement, conversion, ROI. Vous savez exactement ce que
                  votre investissement génère.
                </p>
              </div>
              <div className="border-l border-white/15 pl-6">
                <p className="font-display text-3xl text-accent">04</p>
                <p className="mt-3 text-sm uppercase tracking-widest text-white/50">
                  Faire grandir
                </p>
                <p className="mt-3 text-white/75">
                  Chaque livrable est conçu pour servir la trajectoire long
                  terme de votre marque.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-12"
            >
              <Link
                to="/a-propos"
                className="inline-flex items-center gap-3 border-b border-accent/60 pb-1 text-sm font-medium uppercase tracking-[0.2em] text-accent transition-all hover:gap-4 hover:border-accent"
              >
                Découvrir notre méthode <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>
          </div>

          {/* Colonne 3D */}
          <div className="relative h-[320px] sm:h-[400px] lg:col-span-5 lg:h-[560px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <ThreeErrorBoundary fallback={<StaticFallback />}>
                <Canvas
                  camera={{ position: [0, 0, 6.5], fov: 42 }}
                  dpr={[1, 1.5]}
                  gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                  frameloop="demand"
                  onCreated={({ invalidate }) => {
                    // Continuously invalidate to keep animation while in view
                    let raf = 0;
                    const tick = () => {
                      invalidate();
                      raf = requestAnimationFrame(tick);
                    };
                    tick();
                    return () => cancelAnimationFrame(raf);
                  }}
                >
                  <Suspense fallback={null}>
                    <Scene />
                  </Suspense>
                </Canvas>
              </ThreeErrorBoundary>

              {/* Légende flottante */}
              <div className="pointer-events-none absolute bottom-6 left-6 flex items-center gap-3">
                <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                  Live render — WebGL
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Ticker bas */}
      <div className="relative mt-24 overflow-hidden border-y border-white/10 py-6">
        <div className="marquee-track flex gap-16 whitespace-nowrap">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex shrink-0 items-center gap-16">
              {[
                "Strategy first",
                "Cinema-grade production",
                "Made in Yaoundé",
                "Data-driven creativity",
                "Brand performance",
                "Audiovisual excellence",
              ].map((t) => (
                <span
                  key={t + k}
                  className="flex items-center gap-16 font-display text-2xl italic text-white/30"
                >
                  {t}
                  <span className="size-1.5 rounded-full bg-accent/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
