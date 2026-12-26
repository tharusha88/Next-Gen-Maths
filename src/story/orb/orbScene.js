import {
  BoxGeometry,
  DodecahedronGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SphereGeometry,
  TetrahedronGeometry,
  WebGLRenderer,
} from 'three';
import { createGlowMaterial, createOrbMaterial } from './orbMaterials';
import { createGlassMaterial, loadPhoto } from './orbGlass';
import { createWatchdog, followPointerAndTilt, smoothstep } from './orbHelpers';

/**
 * The one WebGL scene: the light in Sir's hands. The canvas covers the hero
 * photo exactly, and the camera is set up so the 3D orb (radius 1) lands on
 * the orb painted in the photo. The five Platonic solids circle it in
 * clear glass that bends its light (orbGlass.js). As the photo scrolls up the screen they drift outwards and fade, and
 * a drop of light falls from his hands: the light that later lands at the
 * foot of the mountain and climbs it (see walkerPath.js).
 */

// The painted orb, as fractions of the photo's width and height. The 3D orb
// is drawn 4% larger so the painted edge never peeks out.
const ORB = { x: 0.2913, y: 0.62, radius: 0.1177 * 1.04 };
const FOV = 40;

// The five Platonic solids: size, orbit radius (in orb radii), speed
// (radians a second), orbit tilt and start angle
const SOLIDS = [
  { make: () => new TetrahedronGeometry(0.33), radius: 1.55, speed: 0.55, tilt: [0.35, 0.25], angle: 0.3 },
  { make: () => new BoxGeometry(0.38, 0.38, 0.38), radius: 1.8, speed: -0.42, tilt: [-0.5, 0.6], angle: 1.6 },
  { make: () => new OctahedronGeometry(0.31), radius: 1.65, speed: 0.48, tilt: [1.05, -0.3], angle: 2.9 },
  { make: () => new DodecahedronGeometry(0.28), radius: 1.9, speed: -0.36, tilt: [0.15, -0.9], angle: 4.1 },
  { make: () => new IcosahedronGeometry(0.3), radius: 1.7, speed: 0.4, tilt: [-1.0, 0.1], angle: 5.3 },
];

export function createOrbScene(container, { onReady, onFail }) {
  const renderer = new WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
    failIfMajorPerformanceCaveat: true,
  });
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  container.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);
  const disposables = [];
  const keep = (thing) => {
    disposables.push(thing);
    return thing;
  };

  // The orb and the solids tilt together towards the pointer
  const tiltGroup = new Group();
  scene.add(tiltGroup);

  const orbMaterial = keep(createOrbMaterial());
  const orb = new Mesh(keep(new SphereGeometry(1, 64, 40)), orbMaterial);
  orb.rotation.x = 0.45;
  orb.renderOrder = 1;
  tiltGroup.add(orb);

  const plane = keep(new PlaneGeometry(1, 1));
  const orbGlowMaterial = keep(createGlowMaterial());
  const orbGlow = new Mesh(plane, orbGlowMaterial);
  orbGlow.scale.setScalar(3.6);
  orbGlow.renderOrder = 2;
  scene.add(orbGlow);

  const photo = keep(loadPhoto());
  const solids = SOLIDS.map((def, i) => {
    const geometry = keep(def.make());
    const glass = keep(createGlassMaterial(geometry, photo));
    const body = new Group();
    const faces = new Mesh(geometry, glass);
    faces.renderOrder = 3;
    body.add(faces);
    body.rotation.set(i * 0.7, i * 1.3, 0);
    const pivot = new Group();
    pivot.rotation.set(def.tilt[0], 0, def.tilt[1]);
    pivot.add(body);
    tiltGroup.add(pivot);
    return { ...def, body, glass };
  });

  // The drop of light that falls from his hands as the visitor scrolls on
  const spark = new Group();
  const sparkCoreMaterial = keep(new MeshBasicMaterial({ color: 0xffffff, transparent: true }));
  const sparkCore = new Mesh(keep(new SphereGeometry(0.06, 16, 12)), sparkCoreMaterial);
  const sparkGlowMaterial = keep(createGlowMaterial([0.75, 0.97, 1.0]));
  const sparkGlow = new Mesh(plane, sparkGlowMaterial);
  sparkGlow.scale.setScalar(1.5);
  sparkCore.renderOrder = 5;
  sparkGlow.renderOrder = 6;
  spark.add(sparkCore, sparkGlow);
  spark.visible = false;
  scene.add(spark);

  // Fit the canvas to the photo and put the orb's centre on the painted one.
  // The camera looks at the orb; setViewOffset crops its view to the canvas.
  const resize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 500 ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    const orbX = ORB.x * width;
    const orbY = ORB.y * height;
    const fullWidth = 2 * Math.max(orbX, width - orbX);
    const fullHeight = 2 * Math.max(orbY, height - orbY);
    camera.aspect = fullWidth / fullHeight;
    camera.setViewOffset(fullWidth, fullHeight, fullWidth / 2 - orbX, fullHeight / 2 - orbY, width, height);
    camera.position.z = fullHeight / (2 * ORB.radius * width * Math.tan((FOV * Math.PI) / 360));
    camera.updateProjectionMatrix();
  };
  resize();

  let time = 0;
  let last = 0;
  let frame = 0;
  let inView = true;
  let ready = false;
  let failed = false;
  const pointer = followPointerAndTilt();
  const watchdog = createWatchdog();

  const fail = (reason) => {
    if (failed) return;
    failed = true;
    stop();
    onFail?.(reason);
  };

  const draw = (delta) => {
    time += delta;
    const tilt = pointer.update(delta);
    tiltGroup.rotation.set(tilt.x + 0.06 * Math.sin(time * 0.4), tilt.y + 0.08 * Math.sin(time * 0.3), 0);
    orb.rotation.y = time * 0.18;
    orbMaterial.uniforms.uTime.value = time;
    orbGlowMaterial.uniforms.uStrength.value = 0.62 + 0.14 * Math.sin(time * 1.6);

    // How far the visitor has scrolled past the hero: 0 while the orb is in
    // the lower part of the screen, 1 once it nears the top. Measured from the
    // photo itself, so it is the same with the photo beside or below the text.
    const box = container.getBoundingClientRect();
    const orbOnScreen = box.top + ORB.y * box.height;
    // On phones his photo is at the top of the hero, so the orb is already
    // high up: it starts leaving from where it rests, never before a scroll.
    const viewport = window.innerHeight;
    const rests = orbOnScreen + window.scrollY;
    const leaving = smoothstep(Math.min(0.6 * viewport, rests), 0.15 * viewport, orbOnScreen);

    // Solids drift outwards and fade
    const spread = 1 + 0.3 * leaving;
    for (const solid of solids) {
      solid.angle += solid.speed * delta * (1 + 1.5 * leaving);
      solid.body.position.set(Math.cos(solid.angle) * solid.radius * spread, 0, Math.sin(solid.angle) * solid.radius * spread);
      solid.body.rotation.x += delta * 0.5;
      solid.body.rotation.y += delta * 0.35;
      solid.body.visible = leaving < 1;
      solid.glass.uniforms.uOpacity.value = 1 - leaving;
    }

    // The drop leaves the bottom of the orb and falls between his hands,
    // speeding up like a falling thing, out through the photo's lower edge
    const fall = smoothstep(0.04, 0.9, leaving);
    const sparkAlpha = smoothstep(0, 0.12, fall) * (1 - smoothstep(0.8, 1, fall));
    spark.visible = sparkAlpha > 0.001;
    if (spark.visible) {
      spark.position.set(0.12 - 0.3 * fall, -0.95 - 3.4 * fall * fall, 0.6);
      sparkCoreMaterial.opacity = sparkAlpha;
      sparkGlowMaterial.uniforms.uStrength.value = sparkAlpha * (0.9 + 0.1 * Math.sin(time * 9));
    }

    renderer.render(scene, camera);
  };

  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    const delta = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
    const verdict = last ? watchdog.add(now - last) : null;
    if (verdict === 'slow') {
      fail('slow');
      return;
    }
    last = now;
    draw(delta);
    // Show the canvas only once the frame rate has proved good enough
    if (verdict === 'fine' && !ready) {
      ready = true;
      onReady?.();
    }
  };

  const start = () => {
    if (frame || failed || !inView || document.hidden) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };

  // More than a screen away the canvas shrinks to one pixel, so a phone gets its
  // graphics memory back for the rest of the page. Created before the observer
  // below, so on the way back the canvas has its size before it is drawn.
  let near = true;
  const fit = () => (near ? resize() : renderer.setSize(1, 1, false));
  const nearness = new IntersectionObserver(
    ([entry]) => {
      near = entry.isIntersecting;
      fit();
    },
    { rootMargin: '100% 0px' },
  );
  nearness.observe(container);

  // Draw only while the photo is on screen and the tab is visible
  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) start();
    else stop();
  });
  visibility.observe(container);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);
  const sizeWatcher = new ResizeObserver(fit);
  sizeWatcher.observe(container);
  const onContextLost = () => fail('context-lost');
  canvas.addEventListener('webglcontextlost', onContextLost);

  start();

  return {
    dispose() {
      failed = true;
      stop();
      visibility.disconnect();
      nearness.disconnect();
      sizeWatcher.disconnect();
      pointer.dispose();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      disposables.forEach((thing) => thing.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
