function initializeScene(THREE) {
const canvas = document.querySelector(".love-scene");
const world = document.querySelector(".poster-world");
if (!canvas || !world) throw new Error("The wedding scene canvas is missing.");

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
} catch (error) {
  console.error("The 3D wedding scene could not start because WebGL is unavailable.", error);
}

if (!renderer) {
  canvas.hidden = true;
} else {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.z = 18;
  scene.add(new THREE.AmbientLight(0xffe6f4, 1.8));

  const keyLight = new THREE.DirectionalLight(0xfff0ce, 3.4);
  keyLight.position.set(-4, 7, 9);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xf19ee8, 24, 18);
  rimLight.position.set(4, 1, 5);
  scene.add(rimLight);

  const gold = new THREE.MeshPhysicalMaterial({
    color: 0xffd979,
    metalness: 0.82,
    roughness: 0.2,
    clearcoat: 0.8,
    emissive: 0x80561b,
    emissiveIntensity: 0.24,
  });
  const rose = new THREE.MeshPhysicalMaterial({
    color: 0xffb4da,
    metalness: 0.28,
    roughness: 0.24,
    clearcoat: 1,
    emissive: 0x78335f,
    emissiveIntensity: 0.48,
  });
  const petalMaterials = [
    new THREE.MeshPhysicalMaterial({ color: 0xffc7dd, roughness: 0.28, clearcoat: 0.8, emissive: 0x642943, emissiveIntensity: 0.22 }),
    new THREE.MeshPhysicalMaterial({ color: 0xffe5cb, roughness: 0.3, clearcoat: 0.7, emissive: 0x684d35, emissiveIntensity: 0.18 }),
    new THREE.MeshPhysicalMaterial({ color: 0xdca9ee, roughness: 0.25, clearcoat: 0.9, emissive: 0x56336b, emissiveIntensity: 0.25 }),
  ];

  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, -0.5);
  heartShape.bezierCurveTo(-1.35, 0.38, -1.12, 1.34, 0, 1.08);
  heartShape.bezierCurveTo(1.12, 1.34, 1.35, 0.38, 0, -0.5);
  const heartGeometry = new THREE.ExtrudeGeometry(heartShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.08,
    bevelThickness: 0.07,
  });
  heartGeometry.center();
  const heart = new THREE.Mesh(heartGeometry, rose);
  scene.add(heart);

  const weddingRings = new THREE.Group();
  const ringGeometry = new THREE.TorusGeometry(0.78, 0.075, 20, 72);
  const firstRing = new THREE.Mesh(ringGeometry, gold);
  firstRing.rotation.set(0.82, 0.18, -0.25);
  firstRing.position.x = -0.37;
  const secondRing = new THREE.Mesh(ringGeometry, gold);
  secondRing.rotation.set(0.58, -0.42, 0.34);
  secondRing.position.x = 0.38;
  weddingRings.add(firstRing, secondRing);
  scene.add(weddingRings);

  const flower = new THREE.Group();
  const petalGeometry = new THREE.SphereGeometry(1, 20, 14);
  for (let index = 0; index < 10; index += 1) {
    const angle = (index / 10) * Math.PI * 2;
    const petal = new THREE.Mesh(petalGeometry, petalMaterials[index % petalMaterials.length]);
    petal.scale.set(0.21, 0.62, 0.095);
    petal.position.set(Math.sin(angle) * 0.31, Math.cos(angle) * 0.31, 0);
    petal.rotation.z = -angle;
    flower.add(petal);
  }
  const flowerCenter = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 24, 18),
    new THREE.MeshPhysicalMaterial({ color: 0xf3cb72, metalness: 0.5, roughness: 0.24 }),
  );
  flower.add(flowerCenter);
  scene.add(flower);

  const floatingPetals = [];
  for (let index = 0; index < 42; index += 1) {
    const petal = new THREE.Mesh(petalGeometry, petalMaterials[index % petalMaterials.length]);
    const size = 0.055 + (index % 4) * 0.018;
    petal.scale.set(size, size * 1.75, size * 0.42);
    petal.position.set(
      Math.sin(index * 9.17) * 8.5,
      -5.8 + (index % 12) * 1.08,
      -2 + (index % 7) * 0.75,
    );
    petal.rotation.set(index * 0.71, index * 0.48, index * 1.33);
    scene.add(petal);
    floatingPetals.push(petal);
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = new THREE.Vector2();
  const pointerTarget = new THREE.Vector2();
  const clock = new THREE.Clock();
  let frameId = 0;

  function resizeScene() {
    const width = world.clientWidth;
    const height = world.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const compact = width < 800;
    heart.position.set(compact ? -1.65 : -4.1, compact ? 4.35 : 2.2, 0.7);
    heart.scale.setScalar(compact ? 0.42 : 0.7);
    flower.position.set(compact ? -1.6 : -5.6, compact ? 2.55 : 1.45, 0.3);
    flower.scale.setScalar(compact ? 0.4 : 0.72);
    weddingRings.position.set(compact ? 1.15 : 3.4, compact ? -1.75 : -2.05, 1.25);

    const visibleHalfWidth = (height / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)))) * camera.aspect * 0.92;
    floatingPetals.forEach((petal, index) => {
      petal.position.x = Math.sin(index * 9.17) * Math.min(visibleHalfWidth, 8.5);
    });
  }

  function render() {
    renderer.render(scene, camera);
  }

  function animate() {
    frameId = window.requestAnimationFrame(animate);
    if (document.hidden) return;

    const delta = Math.min(clock.getDelta(), 0.05);
    const time = clock.elapsedTime;
    pointer.lerp(pointerTarget, 0.035);
    camera.position.x += (pointer.x * 0.42 - camera.position.x) * 0.035;
    camera.position.y += (pointer.y * 0.28 - camera.position.y) * 0.035;
    camera.lookAt(0, 0, 0);

    heart.rotation.y = Math.sin(time * 0.55) * 0.42;
    heart.rotation.x = Math.cos(time * 0.42) * 0.12;
    heart.position.y += Math.sin(time * 0.7) * delta * 0.16;
    weddingRings.rotation.y += delta * 0.12;
    weddingRings.rotation.z = Math.sin(time * 0.45) * 0.12;
    weddingRings.position.y = (world.clientWidth < 800 ? -1.75 : -2.05) + Math.sin(time * 0.8) * 0.12;
    flower.rotation.y = Math.sin(time * 0.4) * 0.24;
    flower.rotation.z += delta * 0.08;

    floatingPetals.forEach((petal, index) => {
      petal.position.y += delta * (0.12 + (index % 5) * 0.035);
      if (petal.position.y > 6.4) petal.position.y = -6.4;
      petal.rotation.x += delta * (0.12 + (index % 3) * 0.04);
      petal.rotation.z += delta * 0.16;
    });
    render();
  }

  function onPointerMove(event) {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    pointerTarget.set(
      (event.clientX / window.innerWidth - 0.5) * 2,
      (0.5 - event.clientY / window.innerHeight) * 2,
    );
  }

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("blur", () => pointerTarget.set(0, 0));
  window.addEventListener("resize", resizeScene);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(frameId);
      return;
    }
    clock.getDelta();
    if (!reducedMotion) animate();
    else render();
  });

  resizeScene();
  render();
  if (!reducedMotion) animate();
}
}

function loadThreeForFilePreview() {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js";
    script.onload = () => resolve(window.THREE);
    script.onerror = () => reject(new Error("The Three.js file-preview script could not be loaded."));
    document.head.append(script);
  });
}

const threeLibrary = window.location.protocol === "file:"
  ? loadThreeForFilePreview()
  : import("https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js");

threeLibrary.then(initializeScene).catch((error) => {
  console.error("The 3D wedding scene could not load; the photo background will remain visible.", error);
  const canvas = document.querySelector(".love-scene");
  if (canvas) canvas.hidden = true;
});
