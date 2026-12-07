import * as THREE from "three";

/**
 * The stage: a curved cyclorama that is pure light, a photoreal moon, and stars.
 *
 * The whole page runs one lighting plot. `setCue(s)` takes a float position along the
 * plot (0 night, 1 first light, 2 dawn, 3 day, 4 blackout) and every element of the
 * scene interpolates between the keyframes below. Nothing in here knows about the DOM
 * besides the canvas it draws into.
 *
 * Moon textures are NASA's CGI Moon Kit (LRO LROC WAC color mosaic + LOLA elevation),
 * public domain: https://svs.gsfc.nasa.gov/4720. The normal map is derived offline from
 * the elevation model, so crater relief along the terminator is real topography.
 */

const KEYS = [
  // 0 · night
  { cobalt: 0.55, rose: 0, day: 0, hb: 0.03, bw: 0.05, stars: 1, moon: [1.7, 4.0, 1], mob: [0.37, 5.4, 0.82], sun: [0.78, 0.1, 0.62], wash: 0, sky: [0.1, 0.14, 0.4], halo: 0.9, earth: 0.08, floor: 0.003, full: 0 },
  // 1 · first light
  { cobalt: 0.95, rose: 0.12, day: 0, hb: 0.08, bw: 0.1, stars: 0.55, moon: [4.1, 4.9, 0.5], mob: [0.6, -3.2, 0.5], sun: [0.75, 0.12, 0.65], wash: 0, sky: [0.1, 0.14, 0.4], halo: 0.6, earth: 0.06, floor: 0.004, full: 0 },
  // 2 · dawn
  { cobalt: 0.7, rose: 0.95, day: 0.08, hb: 0.15, bw: 0.17, stars: 0.08, moon: [-3.4, 1.6, 0.5], mob: [-0.6, -3.4, 0.5], sun: [0.85, 0.15, 0.5], wash: 0.18, sky: [0.62, 0.42, 0.5], halo: 0.2, earth: 0.02, floor: 0.03, full: 0 },
  // 3 · day
  { cobalt: 0.12, rose: 0, day: 1, hb: 0.22, bw: 0.25, stars: 0, moon: [4.3, 6.9, 0.3], mob: [0, -3.6, 0.5], sun: [1, 0.2, -0.05], wash: 1, sky: [0.86, 0.83, 0.78], halo: 0, earth: 0, floor: 0.62, full: 0 },
  // 4 · blackout (curtain call): full moon returns to center
  { cobalt: 0.22, rose: 0, day: 0, hb: 0.02, bw: 0.045, stars: 0.85, moon: [2.9, 3.7, 1.0], mob: [0, 7.45, 0.4], sun: [0.1, 0.06, 1], wash: 0, sky: [0.1, 0.14, 0.4], halo: 1, earth: 0, floor: 0.002, full: 1 },
];

const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

function mixKeys(s) {
  const i = Math.max(0, Math.min(KEYS.length - 2, Math.floor(s)));
  const raw = Math.max(0, Math.min(1, s - i));
  const t = smooth(raw);
  const a = KEYS[i], b = KEYS[i + 1];
  // Day → blackout is the curtain: the stage drops to black first, then the full moon
  // comes up, so the house is dark for a beat between the two cues.
  const curtain = i === KEYS.length - 2;
  const tLight = curtain ? smooth(Math.min(1, raw * 2)) : t;
  const tMoon = curtain ? smooth(Math.max(0, raw * 2 - 1)) : t;
  const MOON = new Set(["moon", "mob", "sun", "halo", "stars", "wash", "sky", "earth", "full"]);
  const out = {};
  for (const k in a) {
    const tk = MOON.has(k) ? tMoon : tLight;
    out[k] = Array.isArray(a[k]) ? a[k].map((v, j) => lerp(v, b[k][j], tk)) : lerp(a[k], b[k], tk);
  }
  return out;
}

const cycVertex = /* glsl */ `
  varying vec2 vUv; varying vec3 vW;
  void main() { vUv = uv; vW = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }
`;
const cycFragment = /* glsl */ `
  uniform float uCobalt, uRose, uDay, uHb, uBw;
  varying vec2 vUv; varying vec3 vW;
  float hash(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    float y = clamp((vW.y + 0.6) / 16.0, 0.0, 1.0);
    vec3 black  = vec3(0.010, 0.012, 0.022);
    vec3 cobalt = vec3(0.012, 0.050, 0.520); // #1d3fbf
    vec3 rose   = vec3(0.880, 0.420, 0.470);
    float band  = exp(-pow((y - uHb) / uBw, 2.0));
    float roseB = exp(-pow((y - uHb - uBw * 1.5) / (uBw * 1.6), 2.0));
    vec3 col = black;
    col = mix(col, cobalt, clamp(band * uCobalt, 0.0, 1.0));
    col = mix(col, rose, clamp(roseB * uRose * 0.85, 0.0, 1.0));
    // cobalt bleeds faintly up the cloth: the wall is never flat black once lit
    col += cobalt * 0.05 * uCobalt * (1.0 - y);
    vec3 daySky = mix(vec3(0.905, 0.862, 0.790), vec3(0.80, 0.80, 0.80), pow(y, 0.9)); // warm #f4efe6 wash
    col = mix(col, daySky, uDay);
    col += (hash(floor(vUv * vec2(1800.0, 900.0))) - 0.5) * 0.010;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

const moonVertex = /* glsl */ `
  varying vec2 vUv; varying vec3 vN; varying vec3 vT; varying vec3 vB; varying vec3 vView;
  void main() {
    vUv = uv;
    vec3 n = normalize(normal);
    vec3 t = cross(vec3(0.0, 1.0, 0.0), n);
    t = length(t) < 1e-4 ? vec3(1.0, 0.0, 0.0) : normalize(t);
    vec3 b = cross(n, t); // points north, matches +v of the equirectangular maps
    mat3 m = mat3(modelMatrix);
    vN = normalize(m * n); vT = normalize(m * t); vB = normalize(m * b);
    vec4 w = modelMatrix * vec4(position, 1.0);
    vView = cameraPosition - w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;
const moonFragment = /* glsl */ `
  uniform sampler2D uMap, uNormal;
  uniform vec3 uSun; uniform float uRelief, uEarth, uWash, uExposure;
  uniform vec3 uSky;
  varying vec2 vUv; varying vec3 vN; varying vec3 vT; varying vec3 vB; varying vec3 vView;
  void main() {
    vec3 N = normalize(vN);
    vec3 L = normalize(uSun), V = normalize(vView);
    // relief reads by grazing light: near full phase the moon is flat, and the polar
    // rows of the equirectangular map are stretched, so both fade the normal map out
    float phase = dot(L, V);
    float lat = abs(vUv.y - 0.5) * 2.0;
    float relief = uRelief * mix(1.0, 0.18, smoothstep(0.55, 0.98, phase)) * (1.0 - smoothstep(0.7, 0.95, lat));
    vec3 mapN = texture2D(uNormal, vUv).xyz * 2.0 - 1.0;
    mapN.xy *= relief;
    vec3 n = normalize(mat3(normalize(vT), normalize(vB), N) * mapN);
    float mu0 = max(dot(n, L), 0.0);
    float mu  = max(dot(n, V), 0.0);
    float mu0m = max(dot(N, L), 0.0);
    // Lommel-Seeliger: regolith stays bright to the limb (no plastic-ball falloff),
    // blended with a little Lambert so relief still reads away from the terminator.
    float ls = mu0 / (mu0 + mu + 1e-4) * 2.0;
    float shade = mix(ls, mu0, 0.3);
    // never let micro relief punch holes in the lit disc
    shade = max(shade, mu0m / (mu0m + max(dot(N, V), 0.0) + 1e-4) * 0.35);
    // macro terminator is soft over ~1 degree, micro relief stays crisp
    shade *= smoothstep(-0.02, 0.06, dot(N, L));
    vec3 alb = texture2D(uMap, vUv).rgb;
    vec3 col = alb * shade * uExposure;
    float nightSide = 1.0 - smoothstep(-0.1, 0.12, dot(N, L));
    col += alb * uEarth * vec3(0.42, 0.52, 0.78) * nightSide;
    // in a daylit sky the moon is added light: the dark side is just sky
    col = mix(col, uSky + col * 0.62, uWash);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createStage(canvas, { onReady } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  const small = Math.min(innerWidth, innerHeight) < 700;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 2 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  camera.position.set(0, 1.7, 12);

  // Cyclorama
  const cycU = { uCobalt: { value: 0 }, uRose: { value: 0 }, uDay: { value: 0 }, uHb: { value: 0.03 }, uBw: { value: 0.05 } };
  const cyc = new THREE.Mesh(
    new THREE.CylinderGeometry(22, 22, 40, 128, 1, true, Math.PI * 0.6, Math.PI * 0.8),
    new THREE.ShaderMaterial({ side: THREE.BackSide, toneMapped: false, uniforms: cycU, vertexShader: cycVertex, fragmentShader: cycFragment }),
  );
  cyc.position.set(0, 19.4, 6);
  scene.add(cyc);

  // Stage floor: the cyc's lower edge meets it in one clean horizon
  const floorMat = new THREE.MeshBasicMaterial({ color: 0x0a0a0d, toneMapped: false });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.6;
  scene.add(floor);

  // Stars on the cloth, varied in size and temperature
  const SN = small ? 900 : 1700;
  const pos = new Float32Array(SN * 3), size = new Float32Array(SN), tone = new Float32Array(SN), seed = new Float32Array(SN);
  for (let i = 0; i < SN; i++) {
    const a = Math.PI * 0.62 + Math.random() * Math.PI * 0.76;
    const h = 1.2 + Math.pow(Math.random(), 0.7) * 26;
    pos[i * 3] = Math.cos(a) * 21.6; pos[i * 3 + 1] = h; pos[i * 3 + 2] = Math.sin(a) * 21.6 + 6;
    size[i] = Math.pow(Math.random(), 6) * 3.2 + 0.6; tone[i] = Math.random(); seed[i] = Math.random() * 100;
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  sg.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
  sg.setAttribute("aTone", new THREE.BufferAttribute(tone, 1));
  sg.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const starU = { uOpacity: { value: 1 }, uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() } };
  const stars = new THREE.Points(sg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: starU,
    vertexShader: /* glsl */ `
      attribute float aSize, aTone, aSeed; uniform float uTime, uPx; varying float vA; varying vec3 vC;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float tw = 0.75 + 0.25 * sin(uTime * (0.6 + fract(aSeed) * 1.4) + aSeed);
        vA = tw * clamp(aSize / 2.0, 0.35, 1.0);
        vC = mix(vec3(1.0, 0.86, 0.72), vec3(0.78, 0.86, 1.0), aTone);
        gl_PointSize = aSize * uPx;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uOpacity; varying float vA; varying vec3 vC;
      void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); gl_FragColor = vec4(vC, a * a * vA * uOpacity); }`,
  }));
  scene.add(stars);

  // Moon
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const prep = (t, srgb) => {
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = maxAniso;
    return t;
  };
  const moonU = {
    uMap: { value: null }, uNormal: { value: null },
    uSun: { value: new THREE.Vector3(1, 0.1, 0.3) }, uRelief: { value: 1.25 },
    uEarth: { value: 0.1 }, uWash: { value: 0 }, uExposure: { value: 1.18 },
    uSky: { value: new THREE.Color(0.74, 0.82, 0.94) },
  };
  const moonMat = new THREE.ShaderMaterial({ uniforms: moonU, vertexShader: moonVertex, fragmentShader: moonFragment });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(2.1, 192, 96), moonMat);
  moon.visible = false;
  scene.add(moon);

  // A faint atmospheric halo, never a neon glow
  const haloU = { uO: { value: 1 } };
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: haloU,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform float uO; varying vec2 vUv; void main(){ float d = length(vUv-.5)*2.; float a = pow(smoothstep(1.,.44,d),2.2)*.16*uO; gl_FragColor = vec4(.70,.76,1.,a); }",
  }));
  scene.add(halo);

  const big = !small && devicePixelRatio * Math.max(innerWidth, innerHeight) > 1400;
  Promise.all([
    loader.loadAsync("/moon/moon-color-1k.webp"),
    loader.loadAsync("/moon/moon-normal-2k.webp"),
  ]).then(([c, n]) => {
    moonU.uMap.value = prep(c, true);
    moonU.uNormal.value = prep(n, false);
    moon.visible = true;
    onReady?.();
    // upgrade quietly once the first frame is up
    const colorHi = big ? "/moon/moon-color-4k.webp" : "/moon/moon-color-2k.webp";
    loader.loadAsync(colorHi).then((t) => { moonU.uMap.value = prep(t, true); c.dispose(); });
    if (big) loader.loadAsync("/moon/moon-normal-4k.webp").then((t) => { moonU.uNormal.value = prep(t, false); n.dispose(); });
  }).catch(() => onReady?.());

  // State
  let target = 0, cue = 0, w = 1, h = 1, narrow = false;
  let dragX = 0, dragY = 0, libX = 0, libY = 0, velX = 0, velY = 0, lastDrag = 0, holding = false;
  let px = 0, py = 0;
  const sun = new THREE.Vector3(), toCam = new THREE.Vector3();
  const clock = new THREE.Timer();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    w = innerWidth; h = innerHeight;
    narrow = w / h < 0.85;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = narrow ? 50 : 32;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener("resize", resize);
  const onPointer = (e) => { px = e.clientX / w - 0.5; py = e.clientY / h - 0.5; };
  addEventListener("pointermove", onPointer, { passive: true });

  let running = true;
  const onVis = () => { running = !document.hidden; if (running) clock.reset?.(); };
  document.addEventListener("visibilitychange", onVis);

  function frame() {
    if (!running) return;
    clock.update(); const dt = Math.min(clock.getDelta(), 0.05), t = clock.getElapsed();
    cue += (target - cue) * Math.min(1, dt * (reduce ? 30 : 3.2));
    const k = mixKeys(cue);

    cycU.uCobalt.value = k.cobalt; cycU.uRose.value = k.rose; cycU.uDay.value = k.day; cycU.uHb.value = k.hb; cycU.uBw.value = k.bw;
    starU.uOpacity.value = k.stars; starU.uTime.value = reduce ? 0 : t;
    const f = k.floor; floorMat.color.setRGB(f * 0.98, f * 0.96, f * 0.93);

    // moon placement: narrow screens use their own keyframes so the moon never sits behind copy
    const [mx, my, ms] = narrow ? k.mob : k.moon;
    moon.position.set(mx + (reduce ? 0 : px * 0.18), my - (reduce ? 0 : py * 0.12), 0);
    moon.scale.setScalar(ms);
    // drag spins the moon freely; on release it coasts and stays where it was left
    if (!holding) {
      const fr = Math.exp(-dt * 2.6);
      dragX += velX * dt; dragY = Math.max(-0.9, Math.min(0.9, dragY + velY * dt));
      velX *= fr; velY *= fr;
    }
    libX += (dragX - libX) * Math.min(1, dt * 14); libY += (dragY - libY) * Math.min(1, dt * 14);
    moon.rotation.set(0.12 + libY, -Math.PI / 2 + libX + (reduce ? 0 : Math.sin(t * 0.05) * 0.04), 0.06);
    sun.set(k.sun[0], k.sun[1], k.sun[2]).normalize();
    if (k.full > 0) sun.lerp(toCam.subVectors(camera.position, moon.position).normalize(), k.full).normalize();
    moonU.uSun.value.copy(sun);
    moonU.uEarth.value = k.earth; moonU.uWash.value = k.wash; moonU.uSky.value.setRGB(k.sky[0], k.sky[1], k.sky[2]);
    halo.position.set(moon.position.x, moon.position.y, -0.6);
    halo.scale.setScalar(ms * 9.5);
    haloU.uO.value = k.halo;

    camera.position.set(reduce ? 0 : px * 0.25, 1.7 + Math.min(cue, 3) * 0.12, 12);
    camera.lookAt(0, 3.2, 0);
    renderer.render(scene, camera);
  }
  renderer.setAnimationLoop(frame);

  return {
    setCue(s, immediate = false) { target = s; if (immediate) cue = s; },
    drag(dx, dy) {
      const now = performance.now(), gap = Math.max(8, now - lastDrag) / 1000;
      const ax = dx * 0.0085, ay = dy * 0.006;
      dragX += ax; dragY = Math.max(-0.9, Math.min(0.9, dragY + ay));
      // velocity for the coast after release (rad/s), smoothed and capped
      velX = Math.max(-9, Math.min(9, velX * 0.5 + (ax / gap) * 0.5));
      velY = Math.max(-6, Math.min(6, velY * 0.5 + (ay / gap) * 0.5));
      lastDrag = now; holding = true;
    },
    release() {
      holding = false;
      if (performance.now() - lastDrag > 90) { velX = 0; velY = 0; } // held still, then let go
    },
    dispose() {
      renderer.setAnimationLoop(null);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
      moonU.uMap.value?.dispose(); moonU.uNormal.value?.dispose();
      renderer.dispose();
    },
  };
}
