
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import {
  modelUrl,
  ANATOMY_BY_KEY,
  ATTRIBUTION,
} from "open-anatomy-3d";

function trainingInfo(name = "") {
  const n = name.toLowerCase();

  if (/pector|chest/.test(n))
    return ["Chest", "Chest Press, Push-ups, Dumbbell Fly"];
  if (/deltoid|shoulder/.test(n))
    return ["Shoulders", "Shoulder Press, Lateral Raises"];
  if (/bicep|tricep|arm|forearm/.test(n))
    return ["Arms", "Bicep Curls, Hammer Curls, Tricep Pushdowns"];
  if (/abdom|oblique/.test(n))
    return ["Core", "Plank, Crunches, Russian Twists"];
  if (/glute/.test(n))
    return ["Glutes", "Hip Thrusts, Glute Bridges, Kickbacks"];
  if (/quad|hamstring|calf|gastrocnemius|leg/.test(n))
    return ["Legs", "Squats, Lunges, Leg Press"];
  if (/latissimus|trapezius|back|rhomboid/.test(n))
    return ["Back", "Lat Pulldown, Seated Rows, Deadlifts"];

  return ["Muscle", "Ask a trainer for suitable exercises."];
}

export default function MuscleExplorer() {
  const mountRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer;
    let controls;
    let animationId;
    let modelScene;
    let selectedMesh = null;
    let originalMaterial = null;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#FCE8E9");

    const camera = new THREE.PerspectiveCamera(
      35,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1, 3.5);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 2));

    const light = new THREE.DirectionalLight(0xffffff, 2.5);
    light.position.set(3, 5, 4);
    scene.add(light);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 0.85, 0);
   controls.minDistance = 1.1;
controls.maxDistance = 5;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

   
const onClick = (event) => {
  const rect = renderer.domElement.getBoundingClientRect();

  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);

  if (!modelScene) return;

  const hits = raycaster.intersectObject(modelScene, true);

  console.table(
  hits.slice(0, 20).map((item) => ({
    meshName: item.object.name,
    label: ANATOMY_BY_KEY[item.object.name]?.label,
    system: ANATOMY_BY_KEY[item.object.name]?.system,
  }))
);

  // Find the first actual muscle, not just the first mesh
  const hit = hits.find((item) => {
    const object = item.object;
    const structure = ANATOMY_BY_KEY[object.name];

    return (
      object.isMesh &&
      structure &&
      structure.system === "muscles"
    );
  });

  if (!hit) return;

  const mesh = hit.object;
  const structure = ANATOMY_BY_KEY[mesh.name];

  if (selectedMesh && originalMaterial) {
    selectedMesh.material = originalMaterial;
  }

  selectedMesh = mesh;
  originalMaterial = mesh.material;

  const highlighted = mesh.material.clone();

  if (highlighted.emissive) {
    highlighted.emissive.set("#D41468");
    highlighted.emissiveIntensity = 0.65;
  }

  mesh.material = highlighted;

  setSelected({
    ...structure,
    key: mesh.name,
  });
};


    const onPointerMove = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();

      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);

      if (!modelScene) return;

      const hits = raycaster.intersectObject(modelScene, true);
      const found = hits.some(
        (item) => item.object.isMesh && ANATOMY_BY_KEY[item.object.name]
      );

      renderer.domElement.style.cursor = found ? "pointer" : "grab";
    };

    renderer.domElement.addEventListener("click", onClick);
    renderer.domElement.addEventListener("pointermove", onPointerMove);

    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

    loader.load(
      modelUrl("female"),
      (gltf) => {
        modelScene = gltf.scene;

       // Show muscular anatomy only
const layers = [
  "skin",
  "skeleton",
  "organs",
  "vessels",
  "nerves",
];

layers.forEach((name) => {
  const layer = modelScene.getObjectByName(name);
  if (layer) layer.visible = false;
});

const muscles = modelScene.getObjectByName("muscles");

if (muscles) {
  muscles.visible = true;
} else {
  console.warn("Muscular layer not found in model");
}

        scene.add(modelScene);

        const box = new THREE.Box3().setFromObject(modelScene);
        const center = box.getCenter(new THREE.Vector3());

        controls.target.copy(center);
        camera.position.set(center.x, center.y, center.z + 2.5);
        controls.update();

        setLoading(false);
      },
      undefined,
      (err) => {
        console.error("Anatomy model loading failed:", err);
        setError("3D model load nahi ho paaya. Please refresh the page.");
        setLoading(false);
      }
    );

    const resizeObserver = new ResizeObserver(() => {
      if (!mount.clientWidth || !mount.clientHeight) return;

      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    });

    resizeObserver.observe(mount);

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("click", onClick);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      controls.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const info = selected ? trainingInfo(selected.label) : null;

  return (
    <section
      id="muscle-explorer"
      className="px-5 py-24 md:px-10"
      style={{ background: "#FFF3EA" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-[#D9435B]">
            KNOW YOUR BODY
          </p>
          <h2 className="text-4xl font-bold text-[#56334A] md:text-6xl">
            Muscle <span className="text-[#D9435B]">Explorer</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#806477]">
            Explore the human muscular system in 3D. Rotate, zoom
            and select muscles to discover their training benefits.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[1fr_320px]">
          <div className="overflow-hidden rounded-[28px] border border-[#F2D6DF] bg-[#FCE8E9]">
            <div className="border-b border-[#EECBD5] px-5 py-4 text-xs font-bold uppercase tracking-widest text-[#56334A]">
              3D Anatomy Model
              <span className="ml-3 font-normal normal-case tracking-normal text-[#9A687D]">
                Drag to rotate · Scroll to zoom · Click a muscle
              </span>
            </div>

            <div className="relative h-[560px] w-full" ref={mountRef}>
              {loading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center text-sm text-[#806477]">
                  Loading 3D anatomy model...
                </div>
              )}
              {error && (
                <div className="absolute inset-0 z-10 flex items-center justify-center p-5 text-center text-sm text-[#B92E4A]">
                  {error}
                </div>
              )}
            </div>

            <p className="border-t border-[#EECBD5] px-5 py-3 text-center text-[10px] leading-5 text-[#9A687D]">
              {ATTRIBUTION}
            </p>
          </div>

          <div className="rounded-[26px] border border-[#F2D6DF] bg-[#FFF9F5] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#D9435B]">
              Muscle Details
            </p>

            {selected ? (
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-[#56334A]">
                  {selected.label}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#D9435B]">
                  {info[0]}
                </p>
                <p className="mt-7 text-xs font-bold uppercase tracking-widest text-[#9A687D]">
                  Suggested Exercises
                </p>
                <p className="mt-2 text-sm leading-7 text-[#56334A]">
                  {info[1]}
                </p>
                <button
                  onClick={() => setSelected(null)}
                  className="mt-8 rounded-full bg-[#D9435B] px-6 py-3 text-xs font-bold text-white"
                >
                  Clear Selection
                </button>
              </div>
            ) : (
              <div className="mt-8">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#FADCE5] text-3xl">
                  ♀
                </div>
                <h3 className="text-xl font-bold text-[#56334A]">
                  Select a Muscle
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#806477]">
                  Click a muscle on the 3D body to see its name
                  and suggested exercises here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
