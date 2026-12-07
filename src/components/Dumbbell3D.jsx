
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  PresentationControls,
} from "@react-three/drei";
import { Suspense } from "react";

function WeightPlate({ position, radius, depth }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, depth, 64]} />
      <meshPhysicalMaterial
        color="#D41468"
        metalness={0.35}
        roughness={0.2}
        clearcoat={1}
        clearcoatRoughness={0.12}
      />
    </mesh>
  );
}

function DumbbellModel() {
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      {/* Main handle */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.105, 0.105, 2.25, 48]} />
        <meshStandardMaterial
          color="#FFF0F6"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Left weight plates */}
      <WeightPlate position={[-0.95, 0, 0]} radius={0.62} depth={0.34} />
      <WeightPlate position={[-0.68, 0, 0]} radius={0.48} depth={0.18} />

      {/* Right weight plates */}
      <WeightPlate position={[0.95, 0, 0]} radius={0.62} depth={0.34} />
      <WeightPlate position={[0.68, 0, 0]} radius={0.48} depth={0.18} />

      {/* Handle collars */}
      {[-0.48, 0.48].map((x) => (
        <mesh key={x} position={[x, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.12, 48]} />
          <meshStandardMaterial
            color="#F8B8D2"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function Dumbbell3D() {
  return (
    <div className="relative h-[430px] w-full overflow-hidden rounded-[36px] bg-gradient-to-br from-[#FFF7FA] via-[#FADCE8] to-[#F4A4C5]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.9),transparent_55%)]" />

      <div className="absolute left-6 top-6 z-10">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D41468]">
          Pink Gym · 3D Studio
        </p>
        <h3 className="mt-2 text-2xl font-black text-[#321D2A]">
          Strength in Motion.
        </h3>
      </div>

      <Canvas
        shadows
        camera={{ position: [0, 0, 5], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.2} />
          <directionalLight
            position={[4, 5, 5]}
            intensity={2.5}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-4, -2, 3]} intensity={2} color="#FF8BB9" />

          <PresentationControls
            global
            cursor
            snap
            speed={1.5}
            zoom={0.9}
            rotation={[0.15, -0.3, 0]}
            polar={[-0.5, 0.5]}
            azimuth={[-1, 1]}
          >
            <Float
              speed={2}
              rotationIntensity={0.5}
              floatIntensity={0.8}
            >
              <DumbbellModel />
            </Float>
          </PresentationControls>

          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.35}
            scale={5}
            blur={2.5}
          />

          <Environment preset="studio" />
        </Suspense>
      </Canvas>

      <div className="absolute bottom-6 right-6 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-xs font-semibold text-[#D41468] backdrop-blur-md">
        Drag to rotate ↗
      </div>
    </div>
  );
}
