
import { Canvas } from "@react-three/fiber";
import {
  Float,
  ContactShadows,
  Environment,
  PresentationControls,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import { Suspense } from "react";
import { motion } from "framer-motion";

function Dumbbell({ position, rotation = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <cylinderGeometry args={[0.09, 0.09, 1.35, 32]} />
        <meshStandardMaterial color="#FFF0F6" metalness={0.8} roughness={0.2} />
      </mesh>

      {[-0.62, 0.62].map((x) => (
        <group key={x} position={[0, x, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.32, 0.32, 0.22, 48]} />
            <meshPhysicalMaterial
              color="#D41468"
              metalness={0.3}
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, x > 0 ? 0.12 : -0.12, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.04, 48]} />
            <meshStandardMaterial color="#F8A8C8" metalness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Ring({ radius, color, rotation, scale = 1 }) {
  return (
    <mesh rotation={rotation} scale={scale}>
      <torusGeometry args={[radius, 0.035, 16, 100]} />
      <meshStandardMaterial
        color={color}
        metalness={0.65}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}

function FitnessScene() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 6, 5]} intensity={2.5} castShadow />
      <pointLight position={[-4, 2, 2]} color="#FF68A5" intensity={35} />
      <pointLight position={[4, -2, -2]} color="#F7B7D0" intensity={20} />

      <Sparkles
        count={90}
        scale={7}
        size={3}
        speed={0.35}
        color="#FFFFFF"
      />

      <PresentationControls
        global
        cursor
        snap
        speed={1.5}
        rotation={[0.1, -0.3, 0]}
        polar={[-0.6, 0.6]}
        azimuth={[-1, 1]}
      >
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
          {/* Floating platform */}
          <RoundedBox
            args={[2.8, 0.28, 2.1]}
            radius={0.16}
            position={[0, -0.9, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#D41468"
              metalness={0.35}
              roughness={0.22}
              clearcoat={1}
            />
          </RoundedBox>

          <RoundedBox
            args={[2.45, 0.12, 1.8]}
            radius={0.12}
            position={[0, -0.7, 0]}
          >
            <meshStandardMaterial color="#FADCE8" metalness={0.3} />
          </RoundedBox>

          {/* Main floating dumbbell */}
          <Float speed={2} floatIntensity={0.7} rotationIntensity={0.4}>
            <Dumbbell
              position={[0, 0.1, 0]}
              rotation={[0.1, 0.1, Math.PI / 2]}
              scale={1.1}
            />
          </Float>

          {/* Floating side dumbbells */}
          <Float speed={2.5} floatIntensity={0.8}>
            <Dumbbell
              position={[-1.6, 0.15, -0.3]}
              rotation={[0.2, 0.2, 0.9]}
              scale={0.55}
            />
          </Float>

          <Float speed={1.8} floatIntensity={0.7}>
            <Dumbbell
              position={[1.6, 0.4, -0.5]}
              rotation={[0.3, -0.3, -0.8]}
              scale={0.48}
            />
          </Float>

          {/* 3D orbit rings */}
          <Float speed={1} floatIntensity={0.2}>
            <Ring
              radius={2.1}
              color="#F17AAA"
              rotation={[1.1, 0.2, 0.4]}
            />
            <Ring
              radius={2.35}
              color="#FFFFFF"
              rotation={[0.4, 1.1, 0.2]}
              scale={0.9}
            />
          </Float>
        </Float>
      </PresentationControls>

      <ContactShadows
        position={[0, -1.08, 0]}
        opacity={0.35}
        scale={6}
        blur={2.5}
      />

      <Environment preset="studio" />
    </>
  );
}

export default function FitnessWorld3D() {
  return (
    <section className="relative overflow-hidden bg-[#321D2A] py-24 md:py-28">
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#D41468]/25 blur-[110px]" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#F17AAA]/20 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#F7A8C8]">
            Experience the energy
          </p>

          <h2 className="mt-6 text-5xl font-black leading-[1.08] text-white md:text-6xl">
            Make Your
            <br />
            <span className="text-[#F17AAA]">Strength</span>
            <br />
            Your Superpower.
          </h2>

          <p className="mt-7 max-w-lg text-base leading-8 text-white/65">
            Every movement brings you closer to a stronger, healthier and
            more confident version of yourself. Your journey starts here.
          </p>

          <a
            href="#contact"
            className="mt-9 inline-flex items-center rounded-full bg-[#F17AAA] px-8 py-4 font-bold text-[#321D2A] shadow-xl shadow-pink-900/30 transition hover:-translate-y-1 hover:bg-white"
          >
            Discover Pink Gym <span className="ml-3">↗</span>
          </a>
        </motion.div>

        <div className="relative h-[460px] w-full">
          <div className="absolute inset-8 rounded-full bg-[#D41468]/20 blur-3xl" />

          <Canvas
            shadows
            camera={{ position: [0, 0, 6], fov: 38 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
          >
            <Suspense fallback={null}>
              <FitnessScene />
            </Suspense>
          </Canvas>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-medium text-white/80 backdrop-blur-lg">
            ✦ Drag the scene to explore in 3D
          </div>
        </div>
      </div>
    </section>
  );
}
