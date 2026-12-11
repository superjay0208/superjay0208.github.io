import * as THREE from 'three';
import { createProjectorModel } from './projector.ts';
import { makeHandling } from './handling.mjs';
import { detailSpecimen } from './specimens.mjs';
import { batch, box, makeExhibit, makeTitle, material, stock, tube } from './objects.mjs';

import { makeServiceLight } from './service-light.mjs';
import { makeProjectPassage } from './project-passage.mjs';
import { makeExhibitReaction } from './exhibit-reactions.mjs';
import { makeRoomParticles } from './room-particles.mjs';
import { fixtures, makeDust, makeFragments, makeGlows, roomSurfaces, reflections, contactShade } from './atmosphere.mjs';

const clamp = THREE.MathUtils.clamp;
const UP = new THREE.Vector3(0, 1, 0);
const DOWN = new THREE.Vector3(0, -1, 0);
const LENS = new THREE.Vector3(0, .045, -.475);
const SETUPS = {
  wide: {
    eye: [1.37, 3.06, 10.7], look: [.08, 1.77, -.90], fov: 42,
    title: [0, 3.35, -4.15], textScale: 2.10,
    base: [-.75, 1.03, 5.55], projectorScale: 1.84, travel: 1.64,
    bench: [-.80, .59, 5.60, 4.84, 2.09],
    exhibits: [
      ['motion', -4.86, 1.58, -2.93], ['research', -1.65, 1.58, -2.93],
      ['rendering', 1.61, 1.58, -2.93], ['vision', 4.64, 1.58, -2.93],
      ['crux', -2.89, .77, -.67], ['optics', .02, .70, -.67], ['counts', 3.28, .70, -.67]
    ]
  },
  tall: {
    eye: [.34, 3.78, 12.58], look: [.07, 1.68, -1.1], fov: 43,
    title: [0, 4.29, -4.14], textScale: 1.21,
    base: [-.40, 1.03, 6.12], projectorScale: 2.15, travel: .96,
    bench: [-.08, .565, 6.13, 3.83, 1.92],
    exhibits: [
      ['motion', -2.32, 2.82, -3.62], ['research', -.78, 2.82, -3.62],
      ['rendering', .78, 2.82, -3.62], ['vision', 2.32, 2.82, -3.62],
      ['crux', -1.82, 1.07, -.66], ['optics', 0, 1.07, -.66], ['counts', 1.82, 1.07, -.66]
    ]
  }
};

function structure({ wall: walls, floor }) {
  const room = new THREE.Group();
  const dark = material(0x171a19);
  const casing = material(0x393e40, .69, .36);
  const redLight = material(0x8a1a0c, .45, 0, { emissive: 0xf02512, emissiveIntensity: 2.4 });
  const whiteLight = material(0x6e7a7d, .43, 0, { emissive: 0xa0b5bd, emissiveIntensity: 1.4 });
  box(room, 0, 3.08, -4.85, 27, 6.55, .35, dark);
  for (let row = 0; row < 3; row++) for (let col = -6; col <= 6; col++) {
    const face = box(room, col * 2.16, .99 + row * 2.02, -4.63, 2.135, 1.998, .24, walls, false);
    const uv = face.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (uv.getX(i) + col) * .54, (uv.getY(i) + row) * .50);
    }
    for (const dx of [-.85, .85]) for (const dy of [-.73, .73]) {
      const tie = new THREE.Mesh(new THREE.CircleGeometry(.030, 12), dark);
      tie.position.set(face.position.x + dx, face.position.y + dy, -4.506);
      room.add(tie);
    }
  }
  box(room, 0, 0, 2, 26, .2, 25, dark, false);
  for (let x = -4; x <= 4; x++) for (let z = -1; z <= 4; z++) {
    const slab = box(room, x * 2.65, .07, z * 2.65 - .95, 2.626, .075, 2.626, floor, false);
    const uv = slab.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + x) * .71, (uv.getY(i) - z) * .71);
  }
  for (const x of [-7.56, 7.56]) {
    for (const z of [-4.03, -.9, 2.24, 5.37]) {
      box(room, x, 3.06, z, .81, 6.1, .97, walls);
    }
    box(room, x * 1.12, 3.15, 1.75, .26, 6.30, 13.15, dark);
  }
  for (const z of [-4, -.75, 2.5, 5.75, 9]) {
    box(room, 0, 5.90, z, 18.1, .42, .58, walls);
  }
  box(room, 0, 6.27, 2.2, 25, .25, 18, dark);
  for (const side of [-1, 1]) {
    box(room, side * 5.95, 1.35, -4.40, 1.29, 2.51, .19, casing);
    box(room, side * 5.95, 1.30, -4.29, 1.09, 2.37, .05, dark);
    box(room, side * 5.95, 2.69, -4.23, 1.30, .15, .25, casing);
    box(room, side * 5.95, 2.69, -4.084, .89, .023, .03, redLight, false);
    for (let vent = 0; vent < 5; vent++) {
      box(room, side * 5.95, .54 + vent * .092, -4.252, .73, .034, .02, casing, false);
    }
    box(room, side * 4.96, 5.42, -2.5, 2.39, .10, .31, casing);
    box(room, side * 4.96, 5.36, -2.5, 2.17, .035, .13, whiteLight, false);
  }
  for (let rung = 0; rung < 10; rung++) {
    box(room, -5.83, .166, 1.06 + rung * .32, .49, .036, .16, stock.black, false);
  }
  tube(room, [[-7.1,.19,4.65],[-4.1,.15,4.38],[-3.3,.155,5.27],[-1.8,.15,6.7],[.24,.19,6.81],[.32,.78,6.35]], .025, stock.black, 29);
  fixtures(room, walls, casing);
  room.userData.fluorescent = whiteLight;
  batch(room);
  return room;
}

function makeBench(layout, laminate) {
  const [x, y, z, width, depth] = layout.bench;
  const bench = new THREE.Group();
  const cutEdge = material(0x5f5548, .84);
  const worktop = box(bench, x, y + .042, z, width, .105, depth, laminate);
  const uv = worktop.geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.8, uv.getY(i) * .86);
  for (const side of [-1, 1]) {
    box(bench, x, y + .095, z + side * (depth * .5 - .064), width - .14, .008, .017, stock.steel, false);
  }
  box(bench, x, y - .03, z, width - .03, .062, depth - .038, cutEdge);
  for (const side of [-1, 1]) for (const end of [-1, 1]) {
    box(bench, x + side * (width / 2 - .22), y / 2, z + end * (depth / 2 - .19), .104, y, .11, stock.black);
  }
  for (const end of [-1, 1]) box(bench, x, .245, z + end * (depth / 2 - .19), width - .30, .055, .06, stock.black);
  for (let bolt = 0; bolt < 7; bolt++) {
    box(bench, x - width * .42 + bolt * width * .14, y + .096, z + depth * .45, .027, .012, .027, stock.steel);
  }
  for (const side of [-1, 1]) {
    box(bench, x + side * (width * .46), y + .068, z, .045, .055, depth * .91, stock.iron);
  }
  batch(bench);
  return bench;
}

function beamVolume() {
  const surface = new THREE.ShaderMaterial({
    uniforms: {
      origin: { value: new THREE.Vector3() },
      direction: { value: new THREE.Vector3() },
      throwLength: { value: 0 },
      angleSquared: { value: 0 },
      energy: { value: 0 },
      tint: { value: new THREE.Color(.63, .75, .91) },
      occlusion: { value: null },
      projectorMatrix: { value: new THREE.Matrix4() }
    },
    vertexShader: `
      varying vec3 worldPoint;
      void main() {
        worldPoint = (modelMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPoint, 1.);
      }`,
    fragmentShader: `
      uniform vec3 origin;
      uniform vec3 direction;
      uniform float throwLength;
      uniform float angleSquared, energy;
      uniform vec3 tint;
      uniform highp sampler2DShadow occlusion;
      uniform mat4 projectorMatrix;
      varying vec3 worldPoint;
      void main() {
        vec3 ray = normalize(worldPoint - cameraPosition);
        vec3 fromLens = worldPoint - origin;
        float alongRay = dot(ray, direction);
        float axialStart = dot(fromLens, direction);

        // worldPoint is already on the cone. Solve for the other
        // intersection, then integrate a short chord of illuminated haze.
        float a = alongRay * alongRay - angleSquared;
        float halfB = axialStart * alongRay - angleSquared * dot(fromLens, ray);
        float chord = abs(a) < 0.00001 ? 0. : max(0., -2. * halfB / a);
        float endPlane = alongRay > 0. ? throwLength : 0.;
        if (abs(alongRay) > 0.00001) chord = min(chord, max(0., (endPlane - axialStart) / alongRay));
        // Stagger the shadow samples so thin moving blockers leave a continuous wake in the haze.
        float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
        float scatter = 0.;
        for (int i = 0; i < 6; ++i) {
          vec3 point = fromLens + ray * chord * ((float(i) + .25 + jitter * .5) / 6.);
          float axial = dot(point, direction);
          float radius = length(point - direction * axial);
          float width = max(.01, axial * sqrt((1. - angleSquared) / angleSquared));
          float feather = 1. - smoothstep(.60, 1., radius / width);
          float grain = .90 + .10 * sin(16. * point.x + 5. * point.y) * sin(9. * point.z - 13. * point.y);
          vec4 projected = projectorMatrix * vec4(origin + point, 1.);
          vec3 coordinates = projected.xyz / projected.w;
          float lit = texture(occlusion, vec3(coordinates.xy, coordinates.z - 0.0007));
          scatter += lit * feather * grain / (1. + axial * axial * .057);
        }
        float density = min(.18, scatter * chord * (.033 + energy * .022));
        // Fade the cone wall as the viewer crosses into the beam. Nearby dust stays visible.
        float nearEye = smoothstep(.18,2.6,distance(worldPoint,cameraPosition));
        gl_FragColor = vec4(tint, density * nearEye);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
  return new THREE.Mesh(new THREE.ConeGeometry(1, 1, 48, 1, true), surface);
}

export function mountRoom({ room, canvas, grip, reveal, links }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.23;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x131514);
  scene.fog = new THREE.FogExp2(0x242a30, .037);
  const surfaces = roomSurfaces(wakeRoom);
  for (const surface of [stock.steel, stock.brass, stock.black, stock.iron, stock.red, stock.blue]) {
    surface.normalMap = surfaces.dents;
    surface.normalScale.set(.4, .4);
    surface.roughnessMap = surfaces.patina;
  }
  for (const surface of [stock.ivory,stock.rubber]) {
    surface.normalMap = surfaces.dents;
    surface.normalScale.set(.71,.71);
  }
  stock.steel.envMapIntensity = .89;
  stock.brass.envMapIntensity = .95;
  const shade = contactShade();
  scene.environment = reflections(renderer).texture;
  scene.environmentIntensity = .62;
  const camera = new THREE.PerspectiveCamera(42, 1, .14, 34);
  const passage = makeProjectPassage(room, camera);
  const architecture = structure(surfaces);
  scene.add(architecture);
  const service = makeServiceLight(scene);
  const breakerButton = room.querySelector('#service-breaker');
  let servicePower = false;
  const title = makeTitle();
  scene.add(title);

  const ambient = new THREE.HemisphereLight(0xc0c4bd, 0x706257, .77);
  scene.add(ambient);
  const strip = new THREE.DirectionalLight(0xdfebe4, 1.36);
  strip.position.set(-5.45, 8.25, 2.8);
  strip.castShadow = true;
  strip.shadow.autoUpdate = false;
  strip.shadow.mapSize.set(1536, 1536);
  Object.assign(strip.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7, far: 25 });
  strip.shadow.bias = -.00022;
  strip.shadow.normalBias = .014;
  strip.shadow.radius = 3.7;
  scene.add(strip);
  const reflected = new THREE.PointLight(0xbbd5d7, 14, 9, 2);
  reflected.position.set(2.58, 2.92, 2.2);
  scene.add(reflected);
  const edgeLight = new THREE.PointLight(0xc7e2e1, 30, 10.5, 2);
  edgeLight.position.set(.7, 4.45, .27);
  scene.add(edgeLight);
  const kick = new THREE.PointLight(0xf33923, 27, 8.4, 2);
  kick.position.set(5.65, 3.20, -3.5);
  scene.add(kick);
  const blueSpill = new THREE.PointLight(0xbdcfce, 26, 8.7, 2);
  blueSpill.position.set(-4.35, 4.05, -3.06);
  scene.add(blueSpill);
  const bounce = new THREE.PointLight(0xc84925, 5.5, 6, 2);
  bounce.position.set(6.32, .52, -2.30);
  scene.add(bounce);
  const frontBounce = new THREE.PointLight(0xd7e5df, 42, 9, 2);
  frontBounce.position.set(-1.9, 4.30, 7.5);
  scene.add(frontBounce);

  const projector = createProjectorModel();
  const footing = new THREE.Vector3();
  const projectorShade = shade(1.14, .82, .76);
  scene.add(projectorShade);
  const switchShade = shade(1.13, 1.11, .7);
  scene.add(switchShade);
  projector.traverse(item => {
    if (!item.isMesh || item.material.map || item.material.emissiveIntensity > 1) return;
    const paint = item.material;
    paint.normalMap = surfaces.dents;
    paint.normalScale.set(.32, .32);
    paint.roughnessMap = surfaces.patina;
    paint.roughness = Math.max(.56, paint.roughness);
  });
  batch(projector);
  scene.add(projector);
  const beam = beamVolume();
  scene.add(beam);
  const glows = makeGlows(scene);
  const lensGlow = glows.lens;
  const workingLight = new THREE.Color(0xe7f0e4);
  const inspectionLight = new THREE.Color(0xffad68);
  const whiteHaze = new THREE.Color(.66, .76, .73);
  const warmHaze = new THREE.Color(.98, .53, .27);
  const bursts = makeRoomParticles(scene);
  const driftFragments = makeFragments(scene);
  const spot = new THREE.SpotLight(0xdcecff, 610, 24, .197, .53, 2);
  spot.castShadow = true;
  spot.shadow.autoUpdate = false;
  spot.shadow.mapSize.set(1536, 1536);
  spot.shadow.camera.near = .16;
  spot.shadow.bias = -.00027;
  spot.shadow.normalBias = .009;
  spot.shadow.radius = 4.25;
  scene.add(spot, spot.target);
  const dust = makeDust(scene, spot.shadow);
  beam.onBeforeRender = () => {
    beam.material.uniforms.occlusion.value = spot.shadow.map.depthTexture;
    beam.material.uniforms.projectorMatrix.value.copy(spot.shadow.matrix);
  };

  const entries = new Map([...links.keys()].map(id => {
    const entry = makeExhibit(id);
    detailSpecimen(id, entry.work);
    batch(entry.work);
    const broad = id === 'rendering' || id === 'optics';
    entry.seat = shade(broad ? 1.86 : 1.64, id==='vision' ? .86 : 1.13,.75);
    scene.add(entry.seat);
    entry.footprint = shade(2.17, 1.67, .69);
    scene.add(entry.footprint);
    entry.bounds = new THREE.Box3();
    entry.activation = 0;
    entry.gesture = 0;
    entry.handling = makeHandling(entry);
    entry.reaction = makeExhibitReaction(entry, scene);
    scene.add(entry.root);
    return [id, entry];
  }));
  const raycaster = new THREE.Raycaster();
  const cursor = new THREE.Vector2();
  const position = new THREE.Vector3();
  const liftedAim = new THREE.Vector3();
  const source = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const toObject = new THREE.Vector3();
  const pickupVolumes = [
    new THREE.Box3(new THREE.Vector3(-.345, -.222, -.253), new THREE.Vector3(.345, .178, .255)),
    new THREE.Box3(new THREE.Vector3(-.208, .165, -.231), new THREE.Vector3(.208, .272, .160)),
    new THREE.Box3(new THREE.Vector3(-.266, .166, .142), new THREE.Vector3(.266, .383, .220)),
    new THREE.Box3(new THREE.Vector3(-.117, -.08, -.459), new THREE.Vector3(.117, .130, -.243))
  ];
  const pickupCorners = pickupVolumes.flatMap(({min, max}) => {
    const corners = [];
    for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z]) {
      corners.push(new THREE.Vector3(x, y, z));
    }
    return corners;
  });
  const pickupProjection = pickupCorners.map(() => new THREE.Vector3());
  const pickupInverse = new THREE.Matrix4();
  const pickupRay = new THREE.Ray();
  const projectorHits = [];
  const matrix = new THREE.Matrix4();
  const screen = new THREE.Vector3();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const witness = new THREE.Vector3();
  const targetPoint = new THREE.Vector3();
  const pickLocation = new THREE.Vector3();
  const projectorBase = new THREE.Vector3();
  const initialAim = new THREE.Vector3();
  const goalPosition = new THREE.Vector3();
  const goalAim = new THREE.Vector3();
  const wake = new THREE.Vector3();
  const burstPoint = new THREE.Vector3();
  const contour = new THREE.Vector3();
  const hover = new THREE.Vector2();
  const delta = new THREE.Vector3();
  const inspection = new THREE.Vector2();
  const response = {power:0, progress:0, side:0, lastSide:1, time:0, x:0, y:0, source};
  let opening;
  let departure = 0;
  let recovery = 0;
  const warmedDestinations = new Set();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let previousPreference;
  try { previousPreference = localStorage.getItem('zw-motion'); } catch { /* Settings storage is optional. */ }

  let layout, bench, supportRail, grab, pendingClick, selected, frame = 0, lastTime = 0;
  let visible = true;
  let steered = false;
  let available = true;
  let lastInput = -Infinity;
  let particleTime = 0;
  let dustTimer = 0;
  let angle = 0;
  let lastFrame = 0;
  let lightDirty = true;
  let paperInLastShadow = false;
  let downstroke = false, lastPuff = -Infinity;
  let aperture = spot.angle, targetAperture = spot.angle;
  let resolutionPenalty = 1, slowFrames = 0, lastDemand = -Infinity;
  let width = 0, height = 0;
  let chosenAt = -Infinity;
  let pinch;

  function stillsOnly() {
    return reduced.matches || previousPreference === 'off';
  }

  function renderSize() {
    const budget = layout === SETUPS.tall ? 1100000 : 2780000;
    const quality = Math.min(devicePixelRatio || 1, 2.1, Math.sqrt(budget / (width * height)));
    renderer.setPixelRatio(quality * resolutionPenalty);
    renderer.setSize(width, height, false);
    dust.uniforms.scale.value = Math.min(980, canvas.height * .77);
    bursts.resize(layout === SETUPS.tall, Math.min(1130, canvas.height * .86));
  }

  function wakeRoom() {
    lastInput = performance.now();
    schedule();
  }

  function quietRoom() {
    cancelAnimationFrame(frame);
    clearTimeout(dustTimer);
    frame = 0;
    dustTimer = 0;
    lastTime = 0;
    lastFrame = 0;
  }

  function schedule() {
    if (!frame && !opening?.leaving && (visible || opening) && !document.hidden && available) frame = requestAnimationFrame(draw);
  }

  // A hold or a deliberate drag lifts the real instrument out of its mount.
  // Leave it under the light between grabs so a second turn starts where the last ended.
  const approachEye = new THREE.Vector3(), approachTarget = new THREE.Vector3();
  const roomEye = new THREE.Vector3(), roomLook = new THREE.Vector3();
  const offsetVector = new THREE.Vector3(), beamTarget = new THREE.Vector3(), rimHome = reflected.position.clone();
  let study, approach = 0, approachTime = 0, returning = false;

  function startStudy(press) {
    study = press.entry;
    returning = false;
    press.examined = true;
    approachTime = performance.now() - 16;
    room.classList.add('studying');
    inspection.set(0,0);
    study.handling.take();
    wakeRoom();
  }

  function endStudy() {
    if (!study) return;
    study.handling.reset();
    study = null;
    approach = 0;
    returning = false;
    reflected.position.copy(rimHome);
    room.classList.remove('studying');
    canvas.classList.remove('over-object','inspecting');
    if (layout) {
      resetCamera(layout);
      updateGrip();
      placeGrip(breakerButton, service.hitBounds, service.breaker.matrixWorld);
      if (selected) placeGrip(reveal,selected.bounds);
    }
    strip.shadow.needsUpdate = spot.shadow.needsUpdate = lightDirty = true;
    schedule();
  }

  function putDown() {
    if (!study || opening || returning) return;
    returning = true;
    study.handling.returnFromHere();
    wakeRoom();
  }

  function examine(now, immediate) {
    if (opening || !study) return false;

    const step = clamp(now - approachTime, 1, 75);
    approachTime = now;
    const old = approach;
    approach = immediate ? Number(!returning) : clamp(approach + (returning ? -step / 540 : step / 625), 0, 1);
    if (!approach) {
      endStudy();
      return true;
    }
    const t = THREE.MathUtils.smootherstep(approach,0,1);
    const heldObject = study.handling;
    const changed = heldObject.update(t, step / 1000, returning, immediate);
    const tall = study.id === 'motion' || study.id === 'crux';
    const scale = study.root.scale.x;
    approachTarget.copy(heldObject.center);
    approachTarget.y += study.id === 'research' ? .252 : .18;
    approachTarget.z += .194;
    approachTarget.multiplyScalar(scale).add(study.root.position);
    const offset = study.root.position.x > 3 ? -.22 : .24;
    const deep = study.id === 'research';
    const distance = Math.max(tall ? 2.67 : deep ? 2.69 : 2.34, (tall || deep ? 2.38 : 2.10) / camera.aspect);
    approachEye.set(offset, .35, distance).multiplyScalar(scale).add(approachTarget);
    camera.position.copy(roomEye.set(...layout.eye)).lerp(approachEye,t);
    camera.lookAt(roomLook.set(...layout.look).lerp(approachTarget,THREE.MathUtils.smoothstep(t,0,.90)));
    camera.updateMatrixWorld();
    // A fixed glancing light across the object reveals the changing surface normals.
    reflected.position.copy(approachTarget).add(offsetVector.set(1.38,1.12,-.61)).lerp(rimHome,1-t);
    if (old !== approach) refreshLight();
    if (changed) strip.shadow.needsUpdate = spot.shadow.needsUpdate = true;
    return approach < 1 || heldObject.moving;
  }

  function resetCamera(view) {
    camera.position.set(...view.eye);
    camera.lookAt(...view.look);
    camera.fov = view.fov;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  function cancelEntry() {
    cancelAnimationFrame(departure);
    clearTimeout(recovery);
    departure = 0;
    recovery = 0;
    opening = null;
    endStudy();
    passage.restore();
    if (layout) resetCamera(layout);
    lightDirty = true;
    schedule();
  }

  function resize() {
    width = room.clientWidth;
    height = room.clientHeight;
    if (!width || !height) return;
    const next = width / height < .92 ? SETUPS.tall : SETUPS.wide;
    camera.aspect = width / height;
    if (opening && next !== layout) cancelEntry();
    if (study && next !== layout) {
      if (pendingClick) finishPointer({pointerId: pendingClick.id}, false);
      endStudy();
    }
    if (!opening) resetCamera(next);
    else camera.updateProjectionMatrix();
    const [shadowSize, particles] = next === SETUPS.tall ? [1536, 1080] : [2048, 1850];
    if (spot.shadow.mapSize.x !== shadowSize) {
      spot.shadow.mapSize.set(shadowSize, shadowSize);
      spot.shadow.map?.dispose();
      spot.shadow.map = null;
    }
    dust.geometry.setDrawRange(0, particles);
    lightDirty = true;
    if (next !== layout) {
      if (bench) {
        bench.removeFromParent();
        bench.traverse(item => { if (item.isMesh) item.geometry.dispose(); });
      }
      const narrow = next === SETUPS.tall;
      kick.position.set(narrow ? 3.40 : 5.65, narrow ? 3.74 : 3.20, -3.5);
      blueSpill.position.set(narrow ? -2.78 : -4.35, narrow ? 4.59 : 4.05, -2.75);
      bench = makeBench(next, surfaces.laminate);
      scene.add(bench);
      if (supportRail) {
        supportRail.removeFromParent();
        supportRail.geometry.dispose();
      }
      const [, left, shelfHeight] = next.exhibits[0];
      const [, right] = next.exhibits[3];
      supportRail = box(scene, (left + right) * .5, shelfHeight - .62, -4.43,
        right - left + 1.22, .16, .14, stock.steel);
      title.position.set(...next.title);
      title.scale.setScalar(next.textScale);
      for (const [id, x, y, z] of next.exhibits) {
        const entry = entries.get(id);
        entry.root.position.set(x, y, z);
        entry.root.scale.setScalar(next === SETUPS.tall ? .91 : 1.13);
        entry.bounds.setFromObject(entry.root).expandByScalar(.075);
        placeBracket(entry, x, y, z);
        entry.seat.position.set(x,y+.003,z);
        entry.seat.scale.setScalar(entry.root.scale.x);
        entry.footprint.visible = z > -2;
        entry.footprint.position.set(x, .109, z);
        entry.footprint.scale.setScalar(entry.root.scale.x);
      }
      projectorBase.set(...next.base);
      projector.scale.setScalar(next.projectorScale);
      initialAim.set(-.99, next.title[1] + .44, -4.30);
      position.copy(projectorBase);
      goalPosition.copy(position);
      liftedAim.copy(initialAim);
      goalAim.copy(initialAim);
      steered = false;
      select(null);
      layout = next;
      downstroke = false;
      refreshLight();
      strip.shadow.needsUpdate = true;
    }
    service.layout(layout === SETUPS.tall, layout.bench, camera.aspect);
    goalPosition.x = railPosition(goalPosition.x);
    lightDirty = true;
    switchShade.position.copy(service.breaker.position);
    switchShade.position.y = layout.bench[1] + .097;
    switchShade.scale.setScalar(service.breaker.scale.x);
    switchShade.rotation.z = service.breaker.rotation.y;
    placeGrip(breakerButton, service.hitBounds, service.breaker.matrixWorld);
    renderSize();
    wakeRoom();
  }

  function railPosition(x) {
    // Keep the body and its pickup area clear of the toggle, even at full yaw.
    // On narrow screens the left end also needs to stay within reach.
    const clearance = layout.projectorScale * .415 + service.breaker.scale.x * .392;
    const right = service.breaker.position.x - clearance;
    const left = layout === SETUPS.tall ? Math.min(projectorBase.x,.52 - camera.aspect * 2.42) : -Infinity;
    return clamp(x, Math.max(left,projectorBase.x-layout.travel), Math.max(projectorBase.x,right));
  }

  function refreshLight() {
    const lift = Math.max(0, position.y - projectorBase.y);
    // Seat the lowest levelling foot on the bench when the barrel tilts up.
    beamTarget.copy(liftedAim);
    if (study) beamTarget.lerp(approachTarget, THREE.MathUtils.smootherstep(approach,0,1));
    matrix.lookAt(position,beamTarget,UP);
    const axes = matrix.elements;
    const heel = .22*axes[5] + .15*Math.abs(axes[9]) + .24*Math.abs(axes[1]);
    footing.copy(position);
    footing.y = layout.bench[1] + .095 + heel * layout.projectorScale + lift;
    projector.position.copy(footing);
    matrix.lookAt(footing, beamTarget, UP);
    projector.quaternion.setFromRotationMatrix(matrix);
    projector.rotateZ(angle);
    projector.updateMatrixWorld(true);
    projectorShade.position.set(position.x, layout.bench[1] + .097, position.z);
    projectorShade.rotation.z = Math.atan2(projector.matrixWorld.elements[8], projector.matrixWorld.elements[10]);
    projectorShade.scale.setScalar(layout.projectorScale * (1 + lift));
    projectorShade.material.opacity = .76 * Math.exp(-lift * 3.5);
    strip.shadow.needsUpdate = true;
    source.copy(LENS).applyMatrix4(projector.matrixWorld);
    direction.subVectors(beamTarget, source).normalize();
    spot.angle = aperture;
    spot.shadow.radius = 1.7 + aperture * 7.3;
    // Meter against the actual throw so nearby metal retains specular detail.
    const throwDistance = source.distanceTo(beamTarget);
    const flux = 2.95 + THREE.MathUtils.smoothstep(-beamTarget.z, 3.2, 4.28) * 1.42;
    spot.intensity = clamp(throwDistance * throwDistance * flux, 55, 480) * (.197 / aperture) ** .43;
    spot.position.copy(source);
    spot.target.position.copy(beamTarget);
    const depth = Math.min(14, (-4.50 - source.z) / Math.min(-.15, direction.z));
    const rim = Math.tan(spot.angle) * depth;
    beam.scale.set(rim, depth, rim);
    beam.position.copy(source).addScaledVector(direction, depth / 2);
    beam.quaternion.setFromUnitVectors(DOWN, direction);
    const uniforms = beam.material.uniforms;
    uniforms.origin.value.copy(source);
    uniforms.direction.value.copy(direction);
    uniforms.throwLength.value = depth;
    uniforms.angleSquared.value = Math.cos(spot.angle) ** 2;
    uniforms.energy.value = Math.min(1, wake.length() * .8);
    lensGlow.position.copy(source).addScaledVector(direction, .07);
    lensGlow.material.opacity = .86 + uniforms.energy.value * .12;
  }

  function draw(now) {
    frame = 0;
    if (!layout || (!visible && !opening) || document.hidden || !available) return;
    const dt = lastTime ? Math.min(48, now - lastTime) : 16;
    const immediate = stillsOnly();
    const lensShift = Math.abs(targetAperture - aperture);
    const focusing = lensShift > .0005;
    aperture = immediate || !focusing ? targetAperture
      : THREE.MathUtils.lerp(aperture, targetAperture, 1 - Math.exp(-dt / 86));
    const displacement = position.distanceToSquared(goalPosition) + liftedAim.distanceToSquared(goalAim);
    const moving = displacement > .00004;
    const targetRoll = grab?.moved && !immediate ? clamp((goalPosition.x - position.x) * -.12, -.11, .11) : 0;
    const rolling = Math.abs(angle - targetRoll) > .001;
    if (moving && !immediate) {
      const fraction = 1 - Math.exp(-dt / (grab?.moved ? 34 : 58));
      delta.subVectors(goalPosition, position);
      wake.lerp(delta.multiplyScalar(1.7), .24);
      position.lerp(goalPosition, fraction);
      liftedAim.lerp(goalAim, fraction);
      lastTime = now;
    } else {
      position.copy(goalPosition);
      liftedAim.copy(goalAim);
      lastTime = 0;
    }
    angle = rolling ? THREE.MathUtils.lerp(angle, targetRoll, .22) : targetRoll;
    if (!moving) wake.multiplyScalar(.84);

    if (displacement || rolling || lensShift || lightDirty) {
      refreshLight();
      updateGrip();
      updateSelection();
      spot.shadow.needsUpdate = true;
      lightDirty = false;
    }
    if (opening) {
      opening.progress = immediate ? 1 : passage.position(opening, now);
    }
    const elapsed = lastFrame ? now - lastFrame : 16;
    const approaching = examine(now, immediate);
    const reacting = animateSpecimens(Math.min(60,elapsed), immediate);
    if (!immediate) particleTime += Math.min(82, elapsed) * .001;
    lastFrame = now;
    const frantic = !immediate && (grab?.moved || study?.handling.moving || opening || moving || focusing || paperInLastShadow);
    if (frantic) lastDemand = now;
    slowFrames = frantic && elapsed > 28 ? slowFrames + 1 : 0;
    if (resolutionPenalty === 1 && slowFrames >= 5) {
      resolutionPenalty = .78;
      renderSize();
    } else if (resolutionPenalty < 1 && now - Math.max(lastInput, lastDemand) > 650) {
      resolutionPenalty = 1;
      renderSize();
    }

    if (immediate) downstroke = false;
    if (downstroke && position.y - projectorBase.y < .054) {
      burstPoint.copy(position);
      burstPoint.y = layout.bench[1] + .11;
      bursts.emit('impact', burstPoint, particleTime, 1);
      downstroke = false;
    }
    if (!immediate && grab?.moved && wake.lengthSq() > .18 && particleTime - lastPuff > .105) {
      burstPoint.copy(source).addScaledVector(direction, .32);
      bursts.emit('wake', burstPoint, particleTime, wake.length());
      lastPuff = particleTime;
    }
    bursts.update(particleTime, source, direction, aperture, !immediate);
    const uniforms = dust.uniforms;
    uniforms.time.value = particleTime;
    uniforms.origin.value.copy(source);
    uniforms.heading.value.copy(direction);
    uniforms.aperture.value = Math.tan(aperture);
    uniforms.wake.value.copy(wake);
    uniforms.energy.value = Math.min(1, wake.length() * 1.45);
    uniforms.resonance.value = selected?.activation ?? 0;
    if (selected) uniforms.specimen.value.copy(selected.root.position).y += .55;
    const circuit = service.update(Math.min(elapsed, 125), particleTime, servicePower, immediate,
      source, direction, Math.tan(aperture), canvas.height, Boolean(opening));
    if (circuit.paperInBeam || paperInLastShadow) spot.shadow.needsUpdate = true;
    paperInLastShadow = circuit.paperInBeam;
    const power = circuit.level;
    spot.color.copy(workingLight).lerp(inspectionLight, power);
    const close = opening ? Math.max(opening.startClose, THREE.MathUtils.smoothstep(opening.progress,.25,.64)) : approach;
    beam.material.uniforms.tint.value.copy(whiteHaze).lerp(warmHaze, power).multiplyScalar(1 - .87 * close);
    uniforms.tint.value.copy(whiteHaze).lerp(warmHaze,power);
    lensGlow.material.color.copy(spot.color);
    renderer.toneMappingExposure = 1.23 - .145 * close;
    scene.environmentIntensity = .62 + .23 * close;
    glows.ceiling.forEach((light, i) => { light.material.opacity = (i ? .29 : .61) * (1 - .92 * power); });
    architecture.userData.fluorescent.emissiveIntensity = 1.4 - power * 1.32;
    ambient.intensity = .42 - .14 * power;
    edgeLight.intensity = 26 - 14 * power;
    strip.intensity = 1.6 - 1.16 * power;
    kick.intensity = 45 + 59 * power;
    blueSpill.intensity = 26 - 16 * power;
    frontBounce.intensity = 38 - 15 * power;
    reflected.intensity = THREE.MathUtils.lerp(14 - 9 * power, 6.8 - power * 1.2, approach);
    bounce.intensity = 5.5 + 7.5 * power;
    driftFragments(particleTime, source, direction);
    renderer.render(scene, camera);

    if (opening && !immediate) passage.paint(opening, opening.progress);
    if (opening?.progress === 1) {
      departure ||= requestAnimationFrame(() => finishOpening(immediate));
      return;
    }
    if (!immediate && (moving || rolling || reacting || approaching || focusing || circuit.settling)) schedule();
    else if (!immediate && (circuit.paperFlying || now - lastInput < 5200) && !dustTimer) {
      dustTimer = setTimeout(() => {
        dustTimer = 0;
        schedule();
      }, circuit.paperFlying ? 25 : 53);
    }
  }

  function animateSpecimens(dt, immediate) {
    const blend = immediate ? 1 : 1 - Math.exp(-dt / 124);
    let animating = Boolean(opening);
    for (const entry of entries.values()) {
      const focused = entry === selected;
      const target = focused ? 1 : 0;
      const previous = entry.activation;
      const difference = target - previous;
      entry.activation = Math.abs(difference) < .003 ? target : previous + difference * blend;
      if (!entry.activation && !previous) continue;

      const hand = entry === study ? entry.handling : null;
      let goal = hand && !returning ? .24 + .48 * hand.activity : 0;
      if (opening?.entry === entry) {
        goal = opening.startGesture + (1 - opening.startGesture) * THREE.MathUtils.smoothstep(opening.progress, 0, .69);
      }
      const gap = goal - entry.gesture;
      entry.gesture = immediate || Math.abs(gap) < .004 ? goal : entry.gesture + gap * blend;
      response.power = entry.activation;
      response.progress = entry.gesture;
      response.time = particleTime;
      response.x = hand ? Math.sin(hand.angle) * approach : focused ? inspection.x : 0;
      response.y = hand ? -Math.sin(hand.tilt) * approach : focused ? inspection.y : 0;
      response.speed = hand && !returning && !opening ? hand.rotationSpeed : 0;
      response.tilt = hand ? hand.tilt * approach : 0;
      response.inHand = Boolean(hand);
      response.side = response.x ? Math.sign(response.x) : (entry.side ?? 1);
      response.lastSide = entry.side ?? 1;
      entry.reaction.update(response);

      if (hand) {
        if (entry.activation !== previous || Math.abs(gap) > .004) {
          spot.shadow.needsUpdate = strip.shadow.needsUpdate = animating = true;
        }
        continue;
      }
      // Outside inspection the object only leans toward the edge of the light.
      const lift = entry.id === 'rendering' ? entry.activation * .024 : 0;
      const yaw = entry.activation * response.x * (entry.id === 'optics' ? .28 : .11);
      const pitch = entry.activation * response.y * .08;
      const orient = entry.work.rotation;
      const error = Math.abs(orient.y - yaw) + Math.abs(orient.x - pitch);
      const pivot = immediate || error < .003 ? 1 : Math.min(1, blend * 2.1);
      if (entry.work.position.y !== lift || error > 0) {
        entry.work.position.y = lift;
        orient.set(THREE.MathUtils.lerp(orient.x, pitch, pivot), THREE.MathUtils.lerp(orient.y, yaw, pivot), 0);
        spot.shadow.needsUpdate = true;
      }
      if (entry.activation !== previous || Math.abs(gap) > .004 || error > .003) {
        spot.shadow.needsUpdate = strip.shadow.needsUpdate = true;
      }
      if (entry.activation !== target || Math.abs(gap) > .004 || error > .003) animating = true;
    }
    return animating;
  }

  function placeGrip(element, bounds, worldMatrix) {
    const { min, max } = bounds;
    let left = 1, right = -1, bottom = 1, top = -1;
    for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z]) {
      witness.set(x, y, z);
      if (worldMatrix) witness.applyMatrix4(worldMatrix);
      witness.project(camera);
      left = Math.min(left, witness.x);
      right = Math.max(right, witness.x);
      bottom = Math.min(bottom, witness.y);
      top = Math.max(top, witness.y);
    }
    element.style.left = `${(left + 1) * 50}%`;
    element.style.top = `${(1 - top) * 50}%`;
    element.style.width = `${(right - left) * 50}%`;
    element.style.height = `${(top - bottom) * 50}%`;
    element.hidden = false;
  }

  function updateGrip() {
    pickupInverse.copy(projector.matrixWorld).invert();
    const points = pickupProjection;
    for (let i = 0; i < pickupCorners.length; i++) {
      points[i].copy(pickupCorners[i]).applyMatrix4(projector.matrixWorld).project(camera);
    }
    points.sort((a, b) => a.x - b.x || a.y - b.y);

    // The convex outline leaves the floor beside the slanted cabinet available to native touch scrolling.
    const edge = points => {
      const hull = [];
      for (const c of points) {
        while (hull.length >= 2) {
          const a = hull[hull.length - 2], b = hull[hull.length - 1];
          if ((b.x - a.x) * (c.y - a.y) > (c.x - a.x) * (b.y - a.y)) break;
          hull.pop();
        }
        hull.push(c);
      }
      hull.pop();
      return hull;
    };
    const polygon = edge(points).concat(edge(points.reverse()));
    const left = points[points.length - 1].x, right = points[0].x;
    const top = Math.max(...polygon.map(point => point.y)), bottom = Math.min(...polygon.map(point => point.y));
    grip.style.left = `${(left + 1) * 50}%`;
    grip.style.top = `${(1 - top) * 50}%`;
    grip.style.width = `${(right - left) * 50}%`;
    grip.style.height = `${(top - bottom) * 50}%`;
    grip.style.clipPath = `polygon(${polygon.map(point =>
      `${(point.x - left) / (right - left) * 100}% ${(top - point.y) / (top - bottom) * 100}%`).join(',')})`;
    grip.hidden = false;
  }

  function select(entry) {
    if (entry === selected) return;
    selected = entry;
    inspection.set(0, 0);
    if (!entry) {
      reveal.hidden = true;
      return;
    }
    if (performance.now() - chosenAt > 160 && !stillsOnly()) {
      contour.copy(entry.root.position);
      contour.y += .51;
      contour.z += .18;
      bursts.emit('exhibit', contour, particleTime);
      chosenAt = performance.now();
    }
    placeGrip(reveal, entry.bounds);
    const link = links.get(entry.id);
    reveal.href = link.href;
    reveal.firstElementChild.textContent = link.textContent;
    reveal.hidden = false;
  }

  function updateSelection() {
    if (!steered) return;
    let closest = null;
    let best = Math.cos(Math.min(aperture * .83, .127));
    for (const entry of entries.values()) {
      toObject.copy(entry.root.position);
      toObject.y += .46;
      toObject.z += .13;
      toObject.sub(source).normalize();
      const alignment = direction.dot(toObject);
      if (alignment > best) {
        closest = entry;
        best = alignment;
      }
    }
    if (!opening && !study && !pendingClick) select(closest);
    if (selected) placeGrip(reveal, selected.bounds);
  }

  function ray(event) {
    const bound = canvas.getBoundingClientRect();
    cursor.set((event.clientX - bound.left) / bound.width * 2 - 1,
      1 - (event.clientY - bound.top) / bound.height * 2);
    raycaster.setFromCamera(cursor, camera);
  }

  function atDepth(z, target) {
    plane.constant = -z;
    return raycaster.ray.intersectPlane(plane, target);
  }

  function overProjector() {
    pickupRay.copy(raycaster.ray).applyMatrix4(pickupInverse);
    return pickupVolumes.some(volume => pickupRay.intersectsBox(volume));
  }

  function pointAim() {
    let pointed;
    let closest = Infinity;
    for (const entry of entries.values()) {
      if (!raycaster.ray.intersectBox(entry.bounds, witness)) continue;
      const distance = raycaster.ray.origin.distanceToSquared(witness);
      if (distance < closest) {
        pointed = entry;
        closest = distance;
      }
    }
    if (pointed && atDepth(pointed.root.position.z + .13, targetPoint)) {
      // A little assist toward the exhibit, with the actual pointer retaining control.
      contour.copy(pointed.root.position);
      contour.y += .46;
      contour.z += .13;
      targetPoint.lerp(contour, .17);
      return true;
    }
    if (service.aimAt(raycaster.ray, targetPoint, closest)) return true;
    if (!atDepth(-2.30, targetPoint)) return false;
    targetPoint.x = clamp(targetPoint.x, -6.7, 6.7);
    targetPoint.y = clamp(targetPoint.y, .22, 5.76);
    return true;
  }

  function placeBracket(entry, x, y, z) {
    if (z > -2) {
      if (!entry.support) entry.support = box(scene, x, 0, z, 1,1,.65,stock.iron);
      const height = y - entry.root.scale.x * .59 - .107;
      entry.support.visible = height > 0;
      entry.support.scale.set(.98 * entry.root.scale.x, Math.max(.001,height), entry.root.scale.x);
      entry.support.position.set(x, .107 + height/2,z);
      return;
    }
    if (!entry.bracket) {
      entry.bracket = new THREE.Group();
      box(entry.bracket, 0, -.12, -.27, .83, .13, 1.81, stock.steel);
      box(entry.bracket, 0, -.18, -1.06, .96, .63, .13, stock.iron);
      for (const side of [-1, 1]) {
        tube(entry.bracket, [[side * .32, -.41, -1.06], [side * .32, -.31, -.44], [side * .32, -.16, .44]], .053, stock.steel, 6);
        box(entry.bracket, side * .35, -.38, -.98, .10, .08, .057, stock.brass);
      }
      batch(entry.bracket);
      scene.add(entry.bracket);
    }
    if (entry.bracket) {
      // The long edge meets the wall rail in both room layouts.
      const scale = (-4.39 - z) / -1.22;
      entry.bracket.position.set(x, y - .43, z - .16 * scale);
      entry.bracket.scale.z = scale;
    }
  }

  function overSelected() {
    return selected && raycaster.ray.intersectsBox(selected.bounds);
  }

  function startOpening(entry, side) {
    if (!entry || opening) return;
    entry.side = side || 1;
    opening = passage.begin(entry, performance.now(), study === entry);
    opening.startClose = approach;
    opening.startGesture = Math.min(entry.gesture, .78);
    if (!stillsOnly()) {
      passage.cover();
      const link = links.get(entry.id);
      const url = new URL(link.href);
      if (url.origin === location.origin && url.pathname !== location.pathname && !warmedDestinations.has(url.href)) {
        warmedDestinations.add(url.href);
        const warmup = document.createElement('link');
        warmup.rel = 'prefetch';
        warmup.href = url.href;
        document.head.append(warmup);
      }
    }
    wakeRoom();
  }

  function finishOpening(immediate) {
    departure = 0;
    if (!opening || opening.leaving) return;
    opening.leaving = true;
    const { entry } = opening;
    const destination = links.get(entry.id);
    if (entry.id === 'vision') {
      document.getElementById('project-index').open = true;
      opening = null;
      endStudy();
      resetCamera(layout);
      lightDirty = true;
      destination.click();
      document.getElementById('vision-heading').focus({ preventScroll: true });
      passage.unveil();
      schedule();
      return;
    }

    if (!immediate && ['optics', 'research', 'counts', 'rendering'].includes(entry.id)) {
      try {
        const url = new URL(destination.href);
        sessionStorage.setItem('archive-project-entry', JSON.stringify({ path: url.pathname, time: Date.now(), exhibit: entry.id }));
      } catch {
        // The destination still opens when browser storage is unavailable.
      }
    }
    destination.click();
    recovery = window.setTimeout(cancelEntry, 4500);
  }

  function inScene(target) {
    return target === canvas || target === grip || target === breakerButton || reveal.contains(target);
  }

  room.addEventListener('pointerdown', event => {
    if (!available || opening || pendingClick || event.button !== 0 || !inScene(event.target)) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (study) {
      if (returning) return;
      event.preventDefault();
      ray(event);
      pendingClick = { id: event.pointerId, x: event.clientX, y: event.clientY, entry: study,
        side: study.side || 1, close: true, hit: study.handling.hit(raycaster.ray), start: performance.now() };
      study.handling.take();
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.add('inspecting');
      wakeRoom();
      return;
    }
    if (grab) {
      if (event.pointerType === 'touch' && !pinch && grab.id !== event.pointerId) {
        pinch = { id: event.pointerId, x: event.clientX, y: event.clientY,
          span: Math.max(20, Math.hypot(event.clientX - grab.lastX, event.clientY - grab.lastY)), aperture: targetAperture };
        canvas.setPointerCapture(event.pointerId);
      }
      return;
    }
    ray(event);
    if (event.isPrimary) service.steerPaper(raycaster.ray);
    if (event.target === breakerButton) {
      // The handle can pass behind the projector when the chassis is carried to the end of its rail.
      projectorHits.length = 0;
      const front = overProjector() && raycaster.intersectObject(projector, true, projectorHits)[0];
      const hardware = raycaster.intersectObject(service.breaker, true)[0];
      if (!front || (hardware && hardware.distance < front.distance)) return;
    }
    const onExhibit = reveal.contains(event.target) || overSelected();
    const nearProjector = event.target === grip || (event.pointerType !== 'touch' && overProjector());
    // Projected rectangles can overlap. Only the visible chassis wins the overlap.
    projectorHits.length = 0;
    const onProjector = nearProjector &&
      (!onExhibit || raycaster.intersectObject(projector, true, projectorHits).length > 0);
    if (onProjector) {
      if (!atDepth(position.z, pickLocation)) return;
      event.preventDefault();
      grab = {
        id: event.pointerId, x: event.clientX, y: event.clientY,
        lastX: event.clientX, lastY: event.clientY,
        offsetX: position.x - pickLocation.x, startZ: position.z, aim: liftedAim.clone()
      };
      downstroke = false;
      pendingClick = null;
      canvas.classList.remove('inspecting');
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.add('dragging');
      canvas.classList.remove('over-object');
    } else if (onExhibit) {
      if (!selected || opening || pendingClick) return;
      // Native link drags would cancel pointer capture during the instrument gesture.
      event.preventDefault();
      const label = reveal.firstElementChild.contains(event.target);
      const box = reveal.getBoundingClientRect();
      const side = event.clientX < box.left + box.width * .5 ? -1 : 1;
      pendingClick = { id: event.pointerId, x: event.clientX, y: event.clientY, entry: selected, label, side, start: performance.now(), hit: reveal.contains(event.target) };
      const press = pendingClick;
      if (!label) press.hold = setTimeout(() => {
        if (pendingClick === press && !study && selected === press.entry && !opening) startStudy(press);
      }, 235);
      wakeRoom();
      canvas.setPointerCapture(event.pointerId);
    }
  });
  room.addEventListener('pointermove', event => {
    if (!available || opening) return;
    if (event.pointerType === 'mouse' && event.buttons === 0 &&
        (grab?.id === event.pointerId || pendingClick?.id === event.pointerId)) {
      finishPointer(event, false);
    }
    ray(event);
    if (event.isPrimary && !study) service.steerPaper(raycaster.ray);
    const inspecting = pendingClick?.id === event.pointerId && pendingClick.entry === selected;
    if (inspecting) {
      const dx = event.clientX - pendingClick.x;
      const dy = event.clientY - pendingClick.y;
      if (Math.hypot(dx, dy) < 7 && !pendingClick.moved) return;
      pendingClick.moved = true;
      if (pendingClick.label) return;
      if (!study) startStudy(pendingClick);
      study.handling.drag(dx, dy, Math.min(width, height), performance.now());
      if (Math.abs(dx) > 4) pendingClick.side = Math.sign(dx);
      selected.side = pendingClick.side;
      canvas.classList.add('inspecting');
      if (!stillsOnly() && particleTime - lastPuff > .16 &&
          Math.hypot(event.movementX, event.movementY) > 4) {
        burstPoint.copy(selected.root.position);
        burstPoint.y += .59;
        burstPoint.z += .27;
        bursts.emit('wake', burstPoint, particleTime, .58);
        lastPuff = particleTime;
      }
      wakeRoom();
      return;
    }
    if (study) {
      if (!pendingClick) canvas.classList.toggle('over-object',study.handling.hit(raycaster.ray));
      return;
    }
    if (pinch?.id === event.pointerId) {
      pinch.x = event.clientX;
      pinch.y = event.clientY;
      adjustPinch();
      return;
    }
    if (grab?.id !== event.pointerId) {
      if (event.pointerType === 'mouse' && selected &&
          (reveal.contains(event.target) || (event.target === canvas && overSelected()))) {
        screen.copy(selected.root.position);
        screen.y += .53;
        screen.project(camera);
        hover.set(clamp((cursor.x - screen.x) * 5.5, -1, 1), clamp((screen.y - cursor.y) * 5.5, -1, 1));
        if (hover.distanceToSquared(inspection) > .002) {
          inspection.copy(hover);
          wakeRoom();
        }
      } else if (inspection.lengthSq() > 0) {
        inspection.set(0, 0);
        wakeRoom();
      }
      const picking = overProjector();
      canvas.classList.toggle('over-projector', picking);
      canvas.classList.toggle('over-object', !picking && overSelected());
      return;
    }
    grab.lastX = event.clientX;
    grab.lastY = event.clientY;
    if (pinch) {
      adjustPinch();
      return;
    }
    const dx = event.clientX - grab.x;
    const dy = event.clientY - grab.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 5 && !grab.moved) return;
    grab.moved = true;
    steered = true;

    // Continue the aim past either end of the rail.
    if (atDepth(grab.startZ, pickLocation)) {
      goalPosition.x = railPosition(pickLocation.x + grab.offsetX);
      goalPosition.y = projectorBase.y + clamp(.105 - dy / room.clientHeight * .57, .074, .32);
      goalPosition.z = clamp(grab.startZ + dy / room.clientHeight * .64, projectorBase.z - .60, projectorBase.z + .53);
    }
    if (pointAim()) {
      goalAim.copy(grab.aim).lerp(targetPoint, clamp((distance - 5) / 48, 0, 1));
    }
    wakeRoom();
  });
  function adjustPinch() {
    const span = Math.hypot(pinch.x - grab.lastX, pinch.y - grab.lastY);
    targetAperture = clamp(pinch.aperture * (span / pinch.span) ** .75, .117, .33);
    wakeRoom();
  }

  room.addEventListener('wheel', event => {
    if (opening) {
      event.preventDefault();
      return;
    }
    if (study && !returning) {
      event.preventDefault();
      if (!pendingClick && Math.abs(event.deltaY) > 1) putDown();
      return;
    }
    if (!grab) return;
    event.preventDefault();
    const step = event.deltaMode === 0 ? .00033 : .027;
    targetAperture = clamp(targetAperture + clamp(event.deltaY * step, -.045, .045), .117, .33);
    wakeRoom();
  }, { passive: false });

  function finishPointer(event, released) {
    const id = event.pointerId;
    if (pinch?.id === id) {
      pinch = null;
      if (grab) {
        ray({ clientX: grab.lastX, clientY: grab.lastY });
        if (atDepth(position.z, pickLocation)) {
          grab.offsetX = position.x - pickLocation.x;
          grab.startZ = position.z;
        }
        grab.x = grab.lastX;
        grab.y = grab.lastY;
        grab.aim.copy(liftedAim);
      }
    }
    if (grab?.id === id) {
      downstroke = Boolean(grab.moved && !stillsOnly());
      const second = pinch?.id;
      grab = null;
      pinch = null;
      goalPosition.y = projectorBase.y;
      if (second !== undefined && canvas.hasPointerCapture(second)) canvas.releasePointerCapture(second);
      canvas.classList.remove('dragging', 'over-projector');
      wakeRoom();
    }
    if (pendingClick?.id === id) {
      const press = pendingClick;
      clearTimeout(press.hold);
      pendingClick = null;
      canvas.classList.remove('inspecting');
      inspection.set(0, 0);
      const now = performance.now();
      if (study && press.moved) study.handling.letGo(now, !released || stillsOnly());
      if (released && press.entry === selected && !press.moved && !press.examined &&
          Math.hypot(event.clientX - press.x, event.clientY - press.y) < 9) {
        if (press.close) {
          if (!press.hit) putDown();
          else if (now - press.start < 340) startOpening(press.entry, press.side);
        } else if (press.hit || overSelected()) startOpening(press.entry, press.side);
      }
      wakeRoom();
    }
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  }

  room.addEventListener('contextmenu',event => {
    if (pendingClick && inScene(event.target)) event.preventDefault();
  });
  window.addEventListener('pointerup', event => finishPointer(event, true));
  window.addEventListener('pointercancel', event => finishPointer(event, false));
  canvas.addEventListener('lostpointercapture', event => finishPointer(event, false));
  window.addEventListener('blur', () => {
    for (const id of [grab?.id, pendingClick?.id, pinch?.id]) {
      if (id !== undefined) finishPointer({ pointerId: id }, false);
    }
  });
  canvas.addEventListener('pointerleave', () => canvas.classList.remove('over-projector', 'over-object'));

  breakerButton.addEventListener('click', () => {
    if (!available || opening || grab || study) return;
    servicePower = !servicePower;
    breakerButton.setAttribute('aria-pressed', String(servicePower));
    wakeRoom();
  });

  reveal.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (event.detail === 0) startOpening(selected, selected?.side);
  });
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (pendingClick) finishPointer({ pointerId: pendingClick.id }, false);
    if (opening) cancelEntry();
    else putDown();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) cancelEntry();
  });
  new ResizeObserver(resize).observe(room);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else if (!opening) quietRoom();
  }).observe(room);
  document.addEventListener('visibilitychange', () => document.hidden ? quietRoom() : schedule());
  reduced.addEventListener('change', () => { quietRoom(); schedule(); });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    available = false;
    quietRoom();
    canvas.classList.remove('dragging', 'over-projector', 'over-object', 'inspecting');
    grab = null;
    pinch = null;
    pendingClick = null;
    cancelEntry();
    room.classList.remove('ready');
    grip.hidden = true;
    select(null);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    available = true;
    room.classList.add('ready');
    strip.shadow.needsUpdate = true;
    resize();
  });
  room.classList.add('ready');
  resize();
}
