import * as THREE from "three";

// NASA LRO / CGI Moon Kit, https://svs.gsfc.nasa.gov/4720
// Orthographic sphere. Intersect the view ray analytically, so the limb stays
// perfectly circular even at high DPI. The normal texture encodes LOLA relief.
const fragmentShader = /* glsl */ `
  varying vec2 screen;
  uniform mat3 orientation;
  uniform vec3 light;
  uniform sampler2D surface, relief;
  void main() {
    float radius = length(screen);
    if (radius > 1.) discard;
    vec3 view = vec3(screen, sqrt(max(0., 1. - radius * radius)));
    vec3 n = orientation * view;
    vec2 uv = vec2(atan(n.x, n.z) / 6.2831853, asin(clamp(n.y, -1., 1.)) / 3.14159265) + .5;
    vec3 east = normalize(vec3(n.z, 0., -n.x));
    vec3 north = cross(n, east);
    vec3 bumps = texture2D(relief, uv).xyz * 2. - 1.;
    bumps.xy *= .69 * (1. - smoothstep(.94, 1., abs(n.y)));
    vec3 normal = normalize(mat3(east, north, n) * bumps);
    vec3 sun = orientation * light;
    float incidence = dot(view, light);
    float micro = max(0., dot(normal, sun));
    float visibility = smoothstep(-.075, .09, incidence);
    // Lommel-Seeliger scattering, with a softer falloff near the terminator.
    float scatter = 2. * micro / (micro + max(.04, dot(normal, orientation[2])) + .001);
    float direct = mix(scatter, micro, .48) * visibility;
    float albedo = texture2D(surface, uv).r;
    float rock = pow(albedo, 1.27);
    vec3 shade = vec3(.027,.026,.035) + rock * vec3(.098,.083,.082);
    vec3 warmth = mix(vec3(1.,.53,.31), vec3(1.,.922,.825), smoothstep(.0, .87, incidence));
    vec3 lit = rock * warmth * (1.38 * pow(direct, .62));
    vec3 color = shade + lit;
    // A trace of reflected sunset along the silhouette.
    float limb = pow(1. - view.z, 4.);
    color += vec3(1., .55, .34) * limb * (.18 + .5 * max(0., incidence));
    gl_FragColor = vec4(color, 1.);
  }
`;

const phases = [.32, -.45, .995];
const clamp = THREE.MathUtils.clamp;

export function createMoon(canvas, onReady) {
  const context = canvas.getContext("webgl2", { alpha: true, powerPreference: "low-power" });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context });
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const orientation = new THREE.Matrix3();
  const rotation = new THREE.Matrix4();
  const angles = new THREE.Euler(0, 0, 0, "YXZ");
  const light = new THREE.Vector3();
  const uniforms = {
    surface: { value: null }, relief: { value: null },
    light: { value: light }, orientation: { value: orientation },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: "varying vec2 screen; void main() { screen = position.xy; gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  scene.add(quad);

  let disposed = false, ready = false, visible = false, paused = false;
  let longitude = -.12, latitude = .09, velocity = 0, phase = 0, z = phases[0];
  let raf, previous = 0, dirty = true;

  function requestFrame() {
    if (!raf && ready && visible && !document.hidden && !disposed) raf = requestAnimationFrame(draw);
  }

  function draw(now) {
    raf = 0;
    if (!visible || document.hidden || context.isContextLost()) return;
    const dt = Math.min((now - previous) / 1000, .065);
    // The slow lunar drift only needs 24 fps. Direct manipulation runs at display rate.
    const changing = Math.abs(phases[phase] - z) > .0001;
    if (!dirty && !changing && Math.abs(velocity) < .01 && dt < 1 / 25) {
      requestFrame();
      return;
    }
    previous = now;
    if (!paused) {
      longitude -= (.011 + velocity) * dt;
      velocity *= Math.exp(-4.8 * dt);
    }
    z = paused ? phases[phase] : THREE.MathUtils.damp(z, phases[phase], 5, dt);
    const side = Math.sqrt(1 - z * z);
    light.set(-.8 * side, .6 * side, z);
    orientation.setFromMatrix4(rotation.makeRotationFromEuler(angles.set(latitude, longitude, .27)));
    renderer.render(scene, camera);
    if (!canvas.hasAttribute("data-ready")) {
      canvas.dataset.ready = "";
      onReady(true);
    }
    dirty = false;
    if (!paused) requestFrame();
  }

  const resize = new ResizeObserver(() => {
    const size = Math.min(1440, Math.round(canvas.clientWidth * Math.min(3, Math.max(1.5, devicePixelRatio))));
    if (!size || canvas.width === size) return;
    renderer.setSize(size, size, false);
    dirty = true;
    requestFrame();
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) requestFrame();
  });
  observer.observe(canvas);
  const restore = () => { dirty = true; requestFrame(); };
  const fallback = () => { delete canvas.dataset.ready; onReady(false); };
  document.addEventListener("visibilitychange", restore);
  canvas.addEventListener("webglcontextlost", fallback);
  canvas.addEventListener("webglcontextrestored", restore);

  const loader = new THREE.TextureLoader();
  const tier = canvas.clientWidth < 320 || navigator.connection?.saveData ? "2k" : "4k";
  const maps = ["color", "normal"].map(name => loader.loadAsync(`/moon/moon-${name}-${tier}.webp`));
  Promise.allSettled(maps).then(results => {
    const textures = results.map(result => result.value);
    if (disposed || textures.some(t => !t)) {
      textures.forEach(t => t?.dispose());
      return;
    }
    for (const t of textures) {
      t.wrapS = THREE.RepeatWrapping;
      t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    }
    [uniforms.surface.value, uniforms.relief.value] = textures;
    ready = true;
    requestFrame();
  });

  return {
    pause(value) {
      paused = value;
      velocity = 0;
      restore();
    },
    spin(dx, dy) {
      longitude -= dx * Math.PI;
      latitude = clamp(latitude - dy * Math.PI, -1.4, 1.4);
      velocity = 0;
      restore();
    },
    release(speed) { velocity = paused ? 0 : clamp(speed * Math.PI, -5, 5); },
    next() {
      phase = (phase + 1) % phases.length;
      restore();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", restore);
      canvas.removeEventListener("webglcontextlost", fallback);
      canvas.removeEventListener("webglcontextrestored", restore);
      uniforms.surface.value?.dispose();
      uniforms.relief.value?.dispose();
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
