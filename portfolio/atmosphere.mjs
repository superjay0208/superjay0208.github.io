import * as THREE from 'three';
import { box, material, stock, tube } from './objects.mjs';

export function randomSequence(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// All scans are local. A neutral texel keeps each material renderable during loading.
export function roomSurfaces(wake) {
  const loader = new THREE.ImageLoader();
  function scan(name, neutral, color = false) {
    const swatch = document.createElement('canvas');
    swatch.width = swatch.height = 1;
    const ctx = swatch.getContext('2d');
    ctx.fillStyle = neutral;
    ctx.fillRect(0, 0, 1, 1);
    const map = new THREE.CanvasTexture(swatch);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = 4;
    if (color) map.colorSpace = THREE.SRGBColorSpace;
    loader.load(new URL('./assets/portfolio/materials/' + name + '.webp', document.baseURI).href, image => {
      // Reallocate the immutable WebGL storage when the full-size scan arrives.
      map.dispose();
      map.image = image;
      map.needsUpdate = true;
      wake();
    });
    return map;
  }

  const wall = material(0xb5c2c3, .88, 0, {
    map: scan('shuttering-color', '#948f87', true),
    normalMap: scan('shuttering-normal', '#8080ff'),
    normalScale: new THREE.Vector2(.74, .74), envMapIntensity: .32
  });
  const floor = material(0x959eaa, .89, 0, {
    map: scan('slab-color', '#8a8278', true),
    normalMap: scan('slab-normal', '#8080ff'),
    normalScale: new THREE.Vector2(.63, .63),
    roughnessMap: scan('slab-roughness', '#999999'), envMapIntensity: .54
  });
  // Anchor the worn inspection lane in the room rather than repeating it per slab.
  floor.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec2 floorPosition;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n floorPosition = (modelMatrix * vec4(position, 1.)).xz;');
    shader.fragmentShader = 'varying vec2 floorPosition;\n' + shader.fragmentShader.replace(
      '#include <map_fragment>', `#include <map_fragment>
        vec2 p = vec2(abs(floorPosition.x), floorPosition.y);
        float feather = max(.004, .75 * fwidth(p.y));
        float line = 1. - smoothstep(.026, .026 + feather, abs(p.y - .91));
        float fine = 1. - smoothstep(.011, .011 + feather, abs(p.y - 1.02));
        float stripe = step(.46,fract((p.x + p.y*.65) * 2.87));
        float lane = (line + fine) * smoothstep(3.71,4.02,p.x);
        lane += stripe * (1. - smoothstep(.06,.06+feather,abs(p.y-.719))) * step(4.52,p.x);
        lane += (1. - smoothstep(.03,.03 + fwidth(p.x),abs(p.x - 4.31))) * step(p.y,.91);
        float wear = texture2D(map, vMapUv * 2.72).g;
        float pigment = smoothstep(.07,.215,wear) * clamp(lane,0.,1.);
        diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.43,.28,.095)*(.33+wear),pigment*.76);
      `);
  };
  const patina = scan('steel-roughness', '#cbcbcb');
  const dents = scan('steel-normal', '#8080ff');
  const laminate = material(0x373c38, .91, 0, {
    normalMap: dents, normalScale: new THREE.Vector2(.26, .26),
    roughnessMap: patina, envMapIntensity: .48
  });
  return { wall, floor, patina, dents, laminate };
}

// Soft occlusion at the contact plane complements cast shadows from the two moving light rigs.
export function contactShade() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const pixels = ctx.createImageData(128, 128);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
    const dx = Math.max(0, Math.abs(x - 63.5) - 28);
    const dy = Math.max(0, Math.abs(y - 63.5) - 28);
    const r = Math.hypot(dx, dy);
    pixels.data[(y * 128 + x) * 4 + 3] = 255 * (.61 * Math.exp(-r * r / 222) + .39 * Math.exp(-r * r / 32));
  }
  ctx.putImageData(pixels, 0, 0);
  const map = new THREE.CanvasTexture(canvas);
  return (width, depth, opacity) => {
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), new THREE.MeshBasicMaterial({
      map, transparent: true, opacity, depthWrite: false, toneMapped: false, fog: false
    }));
    shade.rotation.x = -Math.PI / 2;
    return shade;
  };
}

export function reflections(renderer) {
  const stage = new THREE.Scene();
  stage.background = new THREE.Color(0x24282d);
  const source = (position, width, height, color, strength) => {
    const shape = new THREE.Mesh(new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength), side: THREE.DoubleSide }));
    shape.position.set(...position);
    shape.lookAt(0, 0, 0);
    stage.add(shape);
  };
  source([-6, 5, 1], 1.25, 5.1, 0x94aeae, 3.9);
  source([6, 3, 1], .52, 4.5, 0xffd6a6, 2.7);
  source([-.9, 3.3, 6.1], 3.1, .15, 0xfff4d5, 4.2);
  source([5.4, 2.1, -4], .65, 3.8, 0xa42412, .85);
  source([-3.5, 6.5, 3.3], 5.8, .52, 0xe0e9df, 4.4);
  source([2, 2.5, 8], 4, 2, 0xb0c0cd, 1.12);
  const probe = new THREE.PMREMGenerator(renderer);
  const target = probe.fromScene(stage, .06, .1, 20, { size: 128 });
  probe.dispose();
  stage.traverse(item => {
    if (!item.isMesh) return;
    item.geometry.dispose();
    item.material.dispose();
  });
  return target;
}

export function fixtures(room, concrete, casing) {
  // Tall duct, descending cable trays and misaligned concrete at the service opening.
  const conduit = material(0x262b2d, .61, .46);
  const warning = material(0x692a21, .78, .23);
  for (const x of [-6.9, 6.9]) {
    for (const side of [-1,1]) {
      const riser = x + .34 * side;
      box(room, riser,2.57,-4.388,.054,4.92,.116,conduit);
      for (let j=0;j<6;j++) box(room,riser,.34+j*.83,-4.316,.093,.037,.032,stock.steel);
    }
    box(room, x, 4.83, -3.89, .61, 2.02, .53, casing);
    for (let slat = 0; slat < 9; slat++) {
      box(room, x, 4.22 + slat * .104, -3.61, .48, .033, .025, conduit, false);
    }
    for (const offset of [-.11, .12]) {
      tube(room, [[x + offset, 5.3, -4.05], [x + offset, 5.25, -3.68], [x + offset, 4.46, -3.7],
        [x + offset * 2.7, 3.88, -4.07], [x + offset * 2.7, .36, -4.41]], .026, conduit, 24);
    }
  }
  for (const side of [-1,1]) {
    for (let i=0;i<3;i++) {
      const x = (6.5 + i*.091)*side;
      tube(room, [[x,.146,-4.37],[x,.139,-3.65],[x*.97,.14,-2.92],[x*.856,.14,-2.23-i*.072],
        [x*.853,.14,-1.21],[x*.88,.14,.086],[x*.905,.14,.45],[x*1.11,.14,.57]],.026,conduit,36);
    }
    for (const z of [-1.5,-1.03,-.56]) box(room,side*5.68,.168,z,.41,.027,.059,stock.steel);
  }
  for (let i = 0; i < 5; i++) {
    const slab = box(room, 5.93 + i * .34, 4.67 + i * .24, -3.77 - i * .06, .88, .25, 1.21, concrete);
    slab.rotation.set(.12 * i, -.12, -.36 + i * .06);
  }
  box(room, 6.84, 1.86, -4.38, .14, 3.13, .12, warning);
  for (const side of [-1, 1]) {
    box(room, 5.95 + side * .51, 1.29, -4.182, .065, 2.28, .058, stock.steel, false);
  }
  box(room, 6.22, 1.17, -4.162, .051, .27, .06, stock.brass);
  for (let i = 0; i < 4; i++) {
    box(room, -5.97 + i * .11, .149, -.03, .068, .016, .31, i % 2 ? stock.brass : stock.black, false).rotation.y = -.54;
  }
}

function glowMap() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, 'rgba(255,255,255,.86)');
  glow.addColorStop(.15, 'rgba(255,255,255,.36)');
  glow.addColorStop(.47, 'rgba(255,255,255,.09)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

export function makeGlows(scene) {
  const map = glowMap();
  const glow = (color, opacity, width, height, x, y, z) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map, color, opacity, transparent: true, depthWrite: false, toneMapped: false,
      blending: THREE.AdditiveBlending, fog: false
    }));
    sprite.scale.set(width, height, 1);
    sprite.position.set(x, y, z);
    scene.add(sprite);
    return sprite;
  };
  glow(0xdf311d, .82, 2.43, 1.38, 5.95, 2.67, -3.87);
  const ceiling = [glow(0xcbddd7, .61, 3.8, .78, -4.96, 5.32, -2.29),
    glow(0xd9e8dc, .29, 3.6, .54, 4.96, 5.33, -2.29)];
  return { ceiling, lens: glow(0xb4d6d2, .76, .88, .43, 0, 0, 0) };
}

// World-space particles. The projector cone exposes dust that is otherwise nearly invisible.
export function makeDust(scene, shadow) {
  const maximum = 1850;
  const data = new Float32Array(maximum * 3);
  const variation = new Float32Array(maximum * 3);
  const noise = randomSequence(251217038);
  for (let i = 0; i < maximum; i++) {
    const central = i % 3 !== 0;
    data.set([(noise() - .5) * (central ? 10 : 17), .12 + noise() * 6, -4.5 + noise() * 11.8], i * 3);
    variation.set([noise(), noise(), noise()], i * 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(data, 3));
  geometry.setAttribute('variation', new THREE.BufferAttribute(variation, 3));
  const uniforms = {
    projectorMatrix: { value: shadow.matrix }, occlusion: { value: null },
    tint: { value: new THREE.Color() }, time: { value: 0 }, energy: { value: 0 }, origin: { value: new THREE.Vector3() },
    heading: { value: new THREE.Vector3() }, wake: { value: new THREE.Vector3() },
    scale: { value: 360 }, aperture: { value: .20 }, resonance: { value: 0 }, specimen: { value: new THREE.Vector3() }
  };
  const dust = new THREE.Points(geometry, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 variation;
      uniform float time, energy, scale, resonance, aperture;
      uniform vec3 origin, heading, wake, specimen, tint;
      uniform mat4 projectorMatrix;
      uniform highp sampler2DShadow occlusion;
      varying vec3 color;
      varying float brightness, stripe;
      void main() {
        float speed = .28 + variation.x * .68;
        vec3 point = position + vec3(
          sin(time * speed + 33. * variation.x) * .18,
          sin(time * (speed + .37) + variation.y * 45.) * .14,
          cos(time * speed + 37. * variation.z) * .21
        );
        vec3 offset = point - origin;
        float local = exp(-dot(offset, offset) * .47);
        point += wake * local * (.22 + variation.y * .80);
        vec3 aboutSpecimen = point - specimen;
        float nearExhibit = exp(-dot(aboutSpecimen, aboutSpecimen) * 1.3);
        point.y += resonance * nearExhibit * (.22 + variation.x * .3);
        offset = point - origin;
        float axial = dot(offset, heading);
        float spread = length(offset - axial * heading);
        float beam = (1. - smoothstep(aperture * .56, aperture * 1.13, spread / max(axial, .05))) * smoothstep(.08, .70, axial);
        if (beam > .003) {
          vec4 projected = projectorMatrix * vec4(point, 1.);
          vec3 coords = projected.xyz / projected.w;
          beam *= texture(occlusion, vec3(coords.xy, coords.z - .00042));
        }
        float redZone = smoothstep(1.8, 5.8, point.x) * (1. - smoothstep(-.8, 1.7, point.z));
        float blink = .73 + .27 * sin(time * speed + variation.z * 45.);
        color = mix(tint, vec3(1., .17, .095), redZone * (1. - beam));
        brightness = blink * (.034 + redZone * .115 + beam * (.74 + energy * .44) +
          resonance * nearExhibit * .30 + local * energy * .11);
        stripe = step(.94, variation.x) * energy;
        vec4 lens = modelViewMatrix * vec4(point, 1.);
        gl_Position = projectionMatrix * lens;
        gl_PointSize = clamp(scale * (.018 + variation.z * .108) / max(1., -lens.z), 1., 9.2);
      }`,
    fragmentShader: `
      varying vec3 color;
      varying float brightness, stripe;
      void main() {
        vec2 point = gl_PointCoord * 2. - 1.;
        float shape = 1. - smoothstep(.11, 1., length(point * vec2(1. + stripe, 1.)));
        gl_FragColor = vec4(color, shape * shape * brightness);
      }`
  }));
  dust.onBeforeRender = () => { uniforms.occlusion.value = shadow.map.depthTexture; };
  dust.frustumCulled = false;
  scene.add(dust);
  return { geometry, uniforms };
}


export function makeFragments(scene) {
  const noise = randomSequence(81701);
  const pieces = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(1), material(0x7b6053, .78, .22), 37);
  pieces.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  pieces.receiveShadow = true;
  const frame = new THREE.Object3D();
  const location = new THREE.Vector3();
  const toward = new THREE.Vector3();
  const particles = Array.from({ length: pieces.count }, () => ({
    x: 4.0 + noise() * 2.9, y: 2.72 + noise() * 2.45, z: -4.11 + noise() * 1.88,
    scale: .012 + noise() ** 2 * .055, phase: noise() * Math.PI * 2,
    speed: .18 + noise() * .48, drift: .04 + noise() * .25
  }));
  scene.add(pieces);
  return function driftFragments(time, source, direction) {
    for (const [index, piece] of particles.entries()) {
      const { x, y, z, scale, phase, speed, drift } = piece;
      const progress = time * speed + phase;
      location.set(x + Math.sin(progress) * drift, y + Math.cos(progress * .79) * drift, z + Math.sin(progress * .68) * drift);
      toward.subVectors(location, source).normalize();
      const influence = THREE.MathUtils.smoothstep(toward.dot(direction), .98, .998);
      location.y += influence * .14;
      frame.position.copy(location);
      frame.scale.set(scale * 1.6, scale * .38, scale);
      frame.rotation.set(progress * .67, progress, phase + influence);
      frame.updateMatrix();
      pieces.setMatrixAt(index, frame.matrix);
    }
    pieces.instanceMatrix.needsUpdate = true;
  };
}
