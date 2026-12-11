import * as THREE from 'three';

const { clamp, smoothstep } = THREE.MathUtils;
const TAU = Math.PI * 2;

// Response in radians/sec, release time in seconds, tilt stop and lift above the feet.
// The tall boards resist a change of direction. The smaller camera rolls over quickly.
const profiles = {
  optics:    { response: 31, coast: .072, stop: 1.14, rise: .135 },
  motion:    { response: 23, coast: .091, stop:  .96, rise: .112 },
  research:  { response: 26, coast: .066, stop: 1.01, rise: .148 },
  crux:      { response: 21, coast: .104, stop:  .98, rise: .106 },
  counts:    { response: 22, coast: .083, stop:  .386, rise: .177 },
  rendering: { response: 28, coast: .089, stop: 1.06, rise: .145 },
  vision:    { response: 35, coast: .060, stop: 1.24, rise: .170 }
};

function axis(value) {
  return { value, goal: value, speed: 0, origin: value };
}

// Integrate the damped response in short steps, including on a slow touch device.
function advance(a, frequency, elapsed, immediate) {
  if (immediate || (Math.abs(a.goal - a.value) < .0004 && Math.abs(a.speed) < .009)) {
    a.value = a.goal;
    a.speed = 0;
    return;
  }
  const count = Math.ceil(elapsed * 160);
  const h = elapsed / count;
  for (let i = 0; i < count; i++) {
    const torque = frequency * frequency * (a.goal - a.value) - 1.76 * frequency * a.speed;
    a.speed += torque * h;
    a.value += a.speed * h;
  }
}

export function makeHandling(entry) {
  const { work, seat, id } = entry;
  const profile = profiles[id];
  // Bounds are measured once in object space before the light effects and cabinet are added.
  const hull = new THREE.Box3().setFromObject(work, true);
  const center = hull.getCenter(new THREE.Vector3());
  const half = hull.getSize(new THREE.Vector3()).multiplyScalar(.5);
  const pickBox = hull.clone().expandByScalar(.055);
  const inverse = new THREE.Matrix4();
  const localRay = new THREE.Ray();
  const yaw = axis(0), pitch = axis(0);
  const turn = new THREE.Quaternion(), rest = new THREE.Quaternion();
  const attitude = new THREE.Euler();
  const offset = new THREE.Vector3();
  const position = new THREE.Vector3();
  const sole = new THREE.Vector3();
  const rotation = new THREE.Matrix4();
  let lastDrag = 0;
  let moved = false;
  let distance = 0;
  let lastMix = 0, startReturn = 1;

  function take() {
    yaw.origin = yaw.goal = yaw.value;
    pitch.origin = pitch.goal = pitch.value;
    yaw.speed *= .12;
    pitch.speed *= .12;
    moved = false;
  }

  function drag(dx, dy, span, now) {
    const radians = Math.PI / clamp(span * .51, 185, 480);
    yaw.goal = yaw.origin + dx * radians;
    // A progressively softer stop at either end avoids an abrupt vertical clamp.
    const limit = profile.stop;
    const start = Math.atanh(clamp(pitch.origin / limit, -.992, .992));
    pitch.goal = limit * Math.tanh(start + dy * radians * .85 / limit);
    lastDrag = now;
    moved = true;
  }

  function letGo(now, immediate) {
    if (!moved || immediate) return;
    // A stationary hand should never launch a throw on release.
    const momentum = profile.coast * (1 - smoothstep(now - lastDrag, 25, 130));
    yaw.goal += clamp(yaw.speed * momentum, -.64, .64);
    pitch.goal = clamp(pitch.goal + pitch.speed * momentum * .4, -profile.stop, profile.stop);
  }

  function update(mix, seconds, returning, immediate) {
    const oldYaw = yaw.value, oldPitch = pitch.value;
    if (!returning) {
      advance(yaw, profile.response, seconds, immediate);
      advance(pitch, profile.response * .95, seconds, immediate);
    }
    const changed = oldYaw !== yaw.value || oldPitch !== pitch.value || mix !== lastMix;
    lastMix = mix;
    if (changed) {
      distance += Math.hypot(yaw.value - oldYaw, pitch.value - oldPitch);
      turn.setFromEuler(attitude.set(pitch.value, yaw.value, 0, 'XYZ'));
      // Use the shortest arc when placing an object back, even after several revolutions.
      work.quaternion.copy(turn);
      if (returning) work.quaternion.slerp(rest, 1 - mix / startReturn);
      const m = rotation.makeRotationFromQuaternion(work.quaternion).elements;
      const depth = Math.abs(m[1])*half.x + Math.abs(m[5])*half.y + Math.abs(m[9])*half.z;
      const rise = Math.max(profile.rise * mix, depth - center.y + .047 * mix);
      position.copy(center);
      position.y += rise;
      position.z += .194 * mix;
      work.position.copy(position).sub(offset.copy(center).applyQuaternion(work.quaternion));
      work.updateMatrixWorld(true);

      // The soft contact patch follows the weight. The projected shadows use the actual meshes.
      sole.set(0,-half.y,0).applyQuaternion(work.quaternion).add(position);
      const gap = Math.max(0,position.y-depth);
      const scale = entry.root.scale.x;
      seat.material.opacity = .75 * Math.exp(-gap * 3.8);
      seat.rotation.z = Math.atan2(m[8],m[10]);
      seat.position.x = entry.root.position.x + clamp(sole.x,-.17,.17)*scale*mix;
      seat.position.z = entry.root.position.z + clamp(sole.z,-.18,.18)*scale*mix;
    }
    return changed;
  }

  function reset() {
    yaw.value = yaw.goal = pitch.value = pitch.goal = 0;
    yaw.speed = pitch.speed = distance = lastMix = 0;
    work.position.set(0,0,0);
    work.quaternion.identity();
    work.updateMatrixWorld(true);
    seat.material.opacity = .75;
    seat.position.x = entry.root.position.x;
    seat.position.z = entry.root.position.z;
    seat.rotation.z = 0;
  }

  return {
    returnFromHere() { startReturn = Math.max(lastMix, .001); },
    take, drag, letGo, update, reset, center,
    hit(ray) {
      inverse.copy(work.matrixWorld).invert();
      return localRay.copy(ray).applyMatrix4(inverse).intersectsBox(pickBox);
    },
    get moving() { return yaw.value !== yaw.goal || pitch.value !== pitch.goal || yaw.speed !== 0 || pitch.speed !== 0; },
    get angle() { return yaw.value % TAU; },
    get tilt() { return pitch.value; },
    get rotationSpeed() { return yaw.speed; },
    get activity() { return Math.min(1, distance * .42); }
  };
}
