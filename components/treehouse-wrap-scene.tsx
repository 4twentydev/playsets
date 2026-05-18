"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function TreehouseWrapScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const host = hostRef.current;

    if (!host) {
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#17130d");
    scene.fog = new THREE.Fog("#17130d", 16, 40);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(7, 4.2, 9);
    camera.lookAt(0, 1.8, 0);

    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    const ambient = new THREE.HemisphereLight("#f8e8bd", "#20351f", 1.35);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight("#ffe1a1", 3.1);
    sun.position.set(-5, 9, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 28;
    sun.shadow.camera.left = -12;
    sun.shadow.camera.right = 12;
    sun.shadow.camera.top = 12;
    sun.shadow.camera.bottom = -12;
    scene.add(sun);

    const fill = new THREE.DirectionalLight("#9bd0ff", 0.7);
    fill.position.set(5, 3, -6);
    scene.add(fill);

    const materials = {
      bark: new THREE.MeshStandardMaterial({
        color: "#5b3a22",
        roughness: 0.92,
      }),
      barkDark: new THREE.MeshStandardMaterial({
        color: "#3c2819",
        roughness: 0.95,
      }),
      wood: new THREE.MeshStandardMaterial({
        color: "#a86a2a",
        roughness: 0.72,
      }),
      woodLight: new THREE.MeshStandardMaterial({
        color: "#c4873c",
        roughness: 0.68,
      }),
      roof: new THREE.MeshStandardMaterial({
        color: "#4b2615",
        roughness: 0.76,
      }),
      rope: new THREE.MeshStandardMaterial({
        color: "#c8a866",
        roughness: 0.9,
      }),
      slide: new THREE.MeshStandardMaterial({
        color: "#087064",
        metalness: 0.04,
        roughness: 0.42,
      }),
      leaf: new THREE.MeshStandardMaterial({
        color: "#315f22",
        roughness: 0.85,
      }),
      leafLight: new THREE.MeshStandardMaterial({
        color: "#5f7f2a",
        roughness: 0.8,
      }),
      mulch: new THREE.MeshStandardMaterial({
        color: "#3b2418",
        roughness: 1,
      }),
      fence: new THREE.MeshStandardMaterial({
        color: "#7b4b25",
        roughness: 0.82,
      }),
    };

    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(11, 11, 0.18, 80),
      materials.mulch,
    );
    ground.position.y = -0.1;
    ground.receiveShadow = true;
    scene.add(ground);

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 1.05, 6.4, 20),
      materials.bark,
    );
    trunk.position.set(-2.1, 2.95, -0.7);
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    scene.add(trunk);

    addRoots(scene, materials.barkDark);
    addBranches(scene, materials.bark);
    addCanopy(scene, materials.leaf, materials.leafLight);
    addFence(scene, materials.fence);
    addTreehouse(scene, materials);
    addBridge(scene, materials);
    addRightDeck(scene, materials);
    addSlide(scene, materials.slide);
    addSwings(scene, materials);
    addMulchChips(scene, materials.barkDark);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      scene.rotation.y = Math.sin(elapsed * 0.22) * 0.045;
      camera.position.x = 7 + Math.sin(elapsed * 0.18) * 0.35;
      camera.lookAt(-0.2, 1.9, 0);
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      host.removeChild(renderer.domElement);
      renderer.dispose();

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
        }
      });

      Object.values(materials).forEach((material) => {
        material.dispose();
      });
    };
  }, []);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label="3D rendering of a wraparound treehouse playset with bridge, slide, ladder, and swings"
      className="relative h-full min-h-[320px] w-full overflow-hidden bg-[#17130d]"
    >
      {webglUnavailable ? <TreehouseFallback /> : null}
    </div>
  );
}

function TreehouseFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_30%_18%,rgba(132,204,22,0.32),transparent_22%),linear-gradient(145deg,#1a140d,#102014_68%)]">
      <div className="absolute right-[8%] bottom-[16%] h-[34%] w-[30%] rounded-t-xl border-4 border-[#a86a2a] border-b-0" />
      <div className="absolute right-[10%] bottom-[12%] h-[38%] w-2 rotate-[24deg] bg-[#c4873c]" />
      <div className="absolute right-[22%] bottom-[12%] h-[38%] w-2 rotate-[24deg] bg-[#c4873c]" />
      <div className="absolute right-[10%] bottom-[26%] h-2 w-[18%] rotate-[24deg] bg-[#c4873c]" />
      <div className="absolute right-[8%] bottom-[34%] h-2 w-[18%] rotate-[24deg] bg-[#c4873c]" />
      <div className="absolute left-[22%] bottom-[16%] h-[68%] w-[13%] rounded-t-full bg-[#5b3a22]" />
      <div className="absolute left-[10%] bottom-[15%] h-[8%] w-[42%] rounded-full bg-[#3c2819]" />
      <div className="absolute left-[20%] bottom-[43%] h-[18%] w-[30%] rounded-xl border-4 border-[#c4873c] bg-[#8a541f]" />
      <div className="absolute left-[17%] bottom-[57%] h-[16%] w-[36%] rotate-45 rounded-sm bg-[#4b2615]" />
      <div className="absolute left-[37%] bottom-[44%] h-3 w-[34%] rotate-[2deg] bg-[#c8a866]" />
      <div className="absolute left-[39%] bottom-[38%] h-2 w-[28%] rotate-[2deg] bg-[#c8a866]" />
      <div className="absolute left-[48%] bottom-[18%] h-[33%] w-[9%] rounded-b-full bg-[#087064]" />
      <div className="absolute left-[47%] bottom-[15%] h-[9%] w-[20%] rounded-full bg-[#087064]" />
      <div className="absolute -top-[16%] left-[4%] h-[42%] w-[46%] rounded-full bg-[#315f22]/80" />
      <div className="absolute -top-[10%] right-[8%] h-[38%] w-[44%] rounded-full bg-[#5f7f2a]/65" />
    </div>
  );
}

function addRoots(scene: THREE.Scene, material: THREE.Material) {
  for (let index = 0; index < 12; index += 1) {
    const angle = (index / 12) * Math.PI * 2;
    const root = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.22, 2.6, 10),
      material,
    );
    root.position.set(
      -2.1 + Math.cos(angle) * 1.05,
      0.12,
      -0.7 + Math.sin(angle) * 1.05,
    );
    root.rotation.z = Math.PI / 2;
    root.rotation.y = -angle;
    root.castShadow = true;
    root.receiveShadow = true;
    scene.add(root);
  }
}

function addBranches(scene: THREE.Scene, material: THREE.Material) {
  const branchData = [
    [0.9, 4.8, 0.2, 2.8, 0.35, -0.35],
    [-3.8, 4.6, 0.8, 3.6, -0.55, 0.2],
    [-0.1, 5.2, -2.6, 3.2, 0.65, 0.7],
    [1.5, 5.5, 1.5, 2.9, -0.4, -0.95],
  ];

  branchData.forEach(([x, y, z, length, rz, ry]) => {
    const branch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.36, length, 14),
      material,
    );
    branch.position.set(x, y, z);
    branch.rotation.z = rz;
    branch.rotation.y = ry;
    branch.castShadow = true;
    scene.add(branch);
  });
}

function addCanopy(
  scene: THREE.Scene,
  leaf: THREE.Material,
  leafLight: THREE.Material,
) {
  const leaves = [
    [-4.5, 6.3, -1.1, 2.2, leaf],
    [-1.8, 7.2, -1.5, 2.6, leafLight],
    [1.4, 6.5, -0.8, 2.4, leaf],
    [-0.4, 6.8, 1.7, 2.1, leafLight],
    [3.4, 5.8, 1.3, 1.8, leaf],
  ];

  leaves.forEach(([x, y, z, radius, material]) => {
    const crown = new THREE.Mesh(
      new THREE.IcosahedronGeometry(radius as number, 2),
      material as THREE.Material,
    );
    crown.position.set(x as number, y as number, z as number);
    crown.castShadow = true;
    scene.add(crown);
  });
}

function addFence(scene: THREE.Scene, material: THREE.Material) {
  for (let index = 0; index < 18; index += 1) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 1.1, 0.08),
      material,
    );
    post.position.set(-6 + index * 0.72, 0.5, -5.5);
    post.castShadow = true;
    scene.add(post);
  }

  [-0.05, 0.45, 0.85].forEach((height) => {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(13.4, 0.08, 0.08),
      material,
    );
    rail.position.set(0.05, height, -5.5);
    rail.castShadow = true;
    scene.add(rail);
  });
}

function addTreehouse(
  scene: THREE.Scene,
  materials: Record<string, THREE.Material>,
) {
  addDeck(scene, -2.3, 2.25, -0.2, 4.0, 2.9, materials.wood, true);

  const house = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 1.1, 1.35),
    materials.wood,
  );
  house.position.set(-2.75, 3.05, -0.45);
  house.castShadow = true;
  house.receiveShadow = true;
  scene.add(house);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(1.35, 0.85, 4),
    materials.roof,
  );
  roof.position.set(-2.75, 3.98, -0.45);
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  scene.add(roof);

  const posts = [
    [-4.05, 1.05, -1.3],
    [-0.55, 1.05, -1.3],
    [-4.05, 1.05, 0.9],
    [-0.55, 1.05, 0.9],
  ];

  posts.forEach(([x, y, z]) => {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 2.15, 0.16),
      materials.woodLight,
    );
    post.position.set(x, y, z);
    post.castShadow = true;
    scene.add(post);
  });
}

function addDeck(
  scene: THREE.Scene,
  x: number,
  y: number,
  z: number,
  width: number,
  depth: number,
  material: THREE.Material,
  wrapRail = false,
) {
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.18, depth),
    material,
  );
  deck.position.set(x, y, z);
  deck.castShadow = true;
  deck.receiveShadow = true;
  scene.add(deck);

  const railPositions = [
    [x, y + 0.62, z - depth / 2, width, 0.08, 0.08],
    [x, y + 0.62, z + depth / 2, width, 0.08, 0.08],
    [x - width / 2, y + 0.62, z, 0.08, 0.08, depth],
    [x + width / 2, y + 0.62, z, 0.08, 0.08, depth],
  ];

  railPositions.forEach(([rx, ry, rz, rw, rh, rd]) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(rw, rh, rd), material);
    rail.position.set(rx, ry, rz);
    rail.castShadow = true;
    scene.add(rail);
  });

  const postCount = wrapRail ? 18 : 10;

  for (let index = 0; index < postCount; index += 1) {
    const side = index % 4;
    const t = (index % Math.ceil(postCount / 4)) / Math.ceil(postCount / 4);
    const px =
      side < 2
        ? x - width / 2 + t * width
        : x + (side === 2 ? -width / 2 : width / 2);
    const pz =
      side < 2
        ? z + (side === 0 ? -depth / 2 : depth / 2)
        : z - depth / 2 + t * depth;
    const picket = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 0.78, 0.07),
      material,
    );
    picket.position.set(px, y + 0.3, pz);
    picket.castShadow = true;
    scene.add(picket);
  }
}

function addBridge(
  scene: THREE.Scene,
  materials: Record<string, THREE.Material>,
) {
  for (let index = 0; index < 8; index += 1) {
    const plank = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.08, 1.05),
      materials.woodLight,
    );
    plank.position.set(
      -0.15 + index * 0.38,
      2.22 + Math.sin(index * 0.7) * 0.07,
      -0.15,
    );
    plank.rotation.z = Math.sin(index * 0.6) * 0.06;
    plank.castShadow = true;
    scene.add(plank);
  }

  [-0.7, 0.4].forEach((z) => {
    const rope = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 3.1, 10),
      materials.rope,
    );
    rope.position.set(1.1, 2.65, z);
    rope.rotation.z = Math.PI / 2;
    rope.castShadow = true;
    scene.add(rope);
  });
}

function addRightDeck(
  scene: THREE.Scene,
  materials: Record<string, THREE.Material>,
) {
  addDeck(scene, 3.45, 2.1, -0.15, 2.0, 2.0, materials.woodLight);

  const ladder = new THREE.Group();
  const sideA = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 2.5, 0.09),
    materials.woodLight,
  );
  const sideB = sideA.clone();
  sideA.position.x = -0.38;
  sideB.position.x = 0.38;
  ladder.add(sideA, sideB);

  for (let index = 0; index < 6; index += 1) {
    const rung = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.07, 0.08),
      materials.woodLight,
    );
    rung.position.y = -1.0 + index * 0.38;
    ladder.add(rung);
  }

  ladder.position.set(4.25, 1.15, 0.95);
  ladder.rotation.z = -0.32;
  ladder.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.castShadow = true;
    }
  });
  scene.add(ladder);
}

function addSlide(scene: THREE.Scene, material: THREE.Material) {
  const slide = new THREE.Group();

  for (let index = 0; index < 12; index += 1) {
    const segment = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.12, 0.5),
      material,
    );
    const angle = index * 0.28;
    segment.position.set(
      -0.65 + Math.sin(angle) * 0.75,
      2.02 - index * 0.13,
      1.05 + index * 0.18,
    );
    segment.rotation.y = angle;
    segment.rotation.x = -0.18;
    segment.castShadow = true;
    slide.add(segment);
  }

  scene.add(slide);
}

function addSwings(
  scene: THREE.Scene,
  materials: Record<string, THREE.Material>,
) {
  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.12, 0.12),
    materials.woodLight,
  );
  beam.position.set(3.35, 2.08, -2.15);
  beam.castShadow = true;
  scene.add(beam);

  [-0.65, 0.65].forEach((offset) => {
    const ropeA = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1.15, 8),
      materials.rope,
    );
    const ropeB = ropeA.clone();
    ropeA.position.set(3.35 + offset - 0.16, 1.48, -2.15);
    ropeB.position.set(3.35 + offset + 0.16, 1.48, -2.15);
    const seat = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.07, 0.22),
      materials.slide,
    );
    seat.position.set(3.35 + offset, 0.88, -2.15);
    seat.castShadow = true;
    scene.add(ropeA, ropeB, seat);
  });
}

function addMulchChips(scene: THREE.Scene, material: THREE.Material) {
  for (let index = 0; index < 42; index += 1) {
    const chip = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.025, 0.06),
      material,
    );
    const angle = index * 2.399;
    const radius = 1.8 + (index % 9) * 0.45;
    chip.position.set(Math.cos(angle) * radius, 0.02, Math.sin(angle) * radius);
    chip.rotation.y = angle;
    scene.add(chip);
  }
}
