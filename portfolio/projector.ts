// Original Slide Projector chassis from src/scene/room.ts.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

type ProjectorParts = {
  carouselTray: THREE.Group;
  fanImpeller: THREE.Group;
  focusRing: THREE.Group;
  powerSwitch: THREE.Mesh;
  glassMat: THREE.MeshStandardMaterial;
  halogenMat: THREE.MeshStandardMaterial;
  indicatorMat: THREE.MeshStandardMaterial;
  fanSpeed: number;
  trayAngle: number;
  trayVelocity: number;
};

function registerOwnedTexture(owner: THREE.Object3D, texture?: THREE.Texture) {
  if (!texture) return undefined;
  const list: THREE.Texture[] = (owner.userData.ownedTextures ??= []);
  if (!list.includes(texture)) list.push(texture);
  return texture;
}

function labelTexture(text: string, sub: string, bg = '#d3d1bc', color = '#222d25') {
  if (typeof document === 'undefined') return undefined;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const c = canvas.getContext('2d')!;
  c.fillStyle = bg;
  c.fillRect(0, 0, 1024, 256);
  c.strokeStyle = color;
  c.lineWidth = 6;
  c.strokeRect(14, 14, 996, 228);
  c.fillStyle = color;
  c.font = 'bold 80px Arial';
  c.fillText(text, 38, 115);
  c.font = '27px monospace';
  c.fillText(sub, 40, 192);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createProjectorModel() {
  const root = new THREE.Group();
  root.name = 'Slide projector 01';
  const housing = new THREE.MeshStandardMaterial({
    color: '#6e7461',
    roughness: 0.47,
    metalness: 0,
    envMapIntensity: 0.77,
  });
  const dark = new THREE.MeshStandardMaterial({
    color: '#151c17',
    roughness: 0.44,
    metalness: 0.72,
  });
  const metal = new THREE.MeshStandardMaterial({
    color: '#aaa992',
    roughness: 0.32,
    metalness: 0.78,
  });
  const brass = new THREE.MeshStandardMaterial({
    color: '#b89456',
    roughness: 0.3,
    metalness: 0.85,
  });
  const slideMount = new THREE.MeshStandardMaterial({
    color: '#dfd9c3',
    roughness: 0.78,
    metalness: 0.05,
  });
  const halogenMat = new THREE.MeshStandardMaterial({
    color: '#f2b866',
    emissive: '#e88b2e',
    emissiveIntensity: 1.6,
    roughness: 0.35,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#c4d8aa',
    emissive: '#d8e5bd',
    emissiveIntensity: 2,
    roughness: 0.16,
    metalness: 0.1,
  });
  const indicatorMat = new THREE.MeshStandardMaterial({
    color: '#ca3b21',
    emissive: '#ba250b',
    emissiveIntensity: 2,
    roughness: 0.3,
  });

  const box = (
    size: number[],
    pos: number[],
    material: THREE.Material = housing,
    parent: THREE.Object3D = root,
  ) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(...(size as [number, number, number])),
      material,
    );
    mesh.position.set(...(pos as [number, number, number]));
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.layers.enable(1);
    parent.add(mesh);
    return mesh;
  };

  function castShell(w: number, h: number, d: number, y: number, r: number, surface: THREE.Material) {
    const shell = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 1, r), surface);
    shell.position.y = y;
    shell.castShadow = shell.receiveShadow = true;
    shell.layers.enable(1);
    root.add(shell);
  }

  castShell(0.66, 0.253, 0.48, -0.026, 0.016, housing);
  castShell(0.648, 0.016, 0.468, 0.102, 0.006, dark);
  castShell(0.676, 0.057, 0.494, 0.139, 0.014, housing);
  box([0.52, 0.025, 0.39], [0, -0.166, 0], dark);
  const bearing = new THREE.Mesh(new THREE.CylinderGeometry(0.121, 0.132, 0.026, 32), metal);
  bearing.position.set(0, 0.173, -0.035);
  bearing.castShadow = bearing.receiveShadow = true;
  root.add(bearing);

  // Rubber feet + threaded brass leveling collars
  for (const x of [-0.24, 0.24]) {
    for (const z of [-0.15, 0.15]) {
      box([0.06, 0.04, 0.06], [x, -0.2, z], dark);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.022, 0.024, 16), brass);
      collar.position.set(x, -0.175, z);
      collar.castShadow = true;
      collar.layers.enable(1);
      root.add(collar);
    }
  }

  // Optical lens assembly (socket stays at (0, 0.045, -0.465); keep all lens meshes >= -0.456)
  const lens = new THREE.Group();
  lens.position.set(0, 0.02, -0.24);
  lens.rotation.x = 0.1;
  root.add(lens);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.115, 0.22, 32), dark);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = -0.1;
  barrel.layers.enable(1);
  barrel.castShadow = true;
  lens.add(barrel);

  // Brass focal-scale trim ring + anodized collars
  for (const [idx, z] of [-0.04, -0.15, -0.21].entries()) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.101, 0.009, 8, 40),
      idx === 1 ? brass : metal,
    );
    ring.position.z = z;
    lens.add(ring);
  }

  // Helical knurled focus collar (rotates with focusDistance)
  const focusRing = new THREE.Group();
  focusRing.position.z = -0.125;
  lens.add(focusRing);
  const collarSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.106, 0.106, 0.052, 28), dark);
  collarSleeve.rotation.x = Math.PI / 2;
  collarSleeve.layers.enable(1);
  focusRing.add(collarSleeve);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.006, 0.048), i === 0 ? brass : metal);
    rib.position.set(Math.cos(a) * 0.107, Math.sin(a) * 0.107, 0);
    rib.rotation.z = a;
    focusRing.add(rib);
  }

  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.088, 32), glassMat);
  glass.rotation.y = Math.PI;
  glass.position.z = -0.216;
  lens.add(glass);

  // Internal halogen lamp glow + 7-blade cooling fan behind side intake louvers
  const halogenCore = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.11), halogenMat);
  halogenCore.rotation.y = Math.PI / 2;
  halogenCore.position.set(0.312, 0.015, -0.02);
  root.add(halogenCore);

  const fanImpeller = new THREE.Group();
  fanImpeller.position.set(0.323, 0.015, -0.02);
  root.add(fanImpeller);
  const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.014, 14), brass);
  fanHub.rotation.z = Math.PI / 2;
  fanImpeller.add(fanHub);
  for (let b = 0; b < 7; b++) {
    const angle = (b / 7) * Math.PI * 2;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.056, 0.02), metal);
    blade.position.set(0, Math.cos(angle) * 0.036, Math.sin(angle) * 0.036);
    blade.rotation.set(angle, 0.38, 0);
    fanImpeller.add(blade);
  }

  for (const side of [-1,1]) {
    box([.004,.127,.334],[side*.331,.014,-.017],dark);
    for (let i=0;i<18;i++)
      box([.016,.127,.008],[side*.338,.015,-.171+i*.018],housing).rotation.y=side*.28;
  }

  // Rotary 24-slot 35mm Slide Carousel Tray on top deck
  const carouselTray = new THREE.Group();
  carouselTray.position.set(0, 0.22, -0.035);
  root.add(carouselTray);

  const trayDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.184, 0.188, 0.054, 36), dark);
  trayDrum.castShadow = trayDrum.receiveShadow = true;
  trayDrum.layers.enable(1);
  carouselTray.add(trayDrum);

  const trayRim = new THREE.Mesh(new THREE.TorusGeometry(0.184, 0.006, 8, 44), metal);
  trayRim.rotation.x = Math.PI / 2;
  trayRim.position.y = 0.027;
  carouselTray.add(trayRim);

  for (let s = 0; s < 24; s++) {
    const a = (s / 24) * Math.PI * 2;
    const finGroup = new THREE.Group();
    finGroup.rotation.y = a;
    carouselTray.add(finGroup);

    const divider = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.056, 0.068), metal);
    divider.position.set(0, 0.003, 0.145);
    divider.layers.enable(1);
    finGroup.add(divider);

    // Populated archival 35mm slides in slots
    if (s % 3 !== 2) {
      const slide = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.048, 0.052), slideMount);
      slide.position.set(0.009, 0.008, 0.142);
      finGroup.add(slide);
    }
  }

  const plate = document.createElement('canvas');
  plate.width = plate.height = 512;
  const pen = plate.getContext('2d')!;
  pen.fillStyle = '#252923';
  pen.fillRect(0,0,512,512);
  pen.translate(256,256);
  pen.fillStyle = '#ece1bc';
  pen.textAlign = 'center';
  pen.font='bold 32px monospace';
  for (let i=0;i<24;i++) {
    pen.fillText(String(i+1),0,-202);
    pen.fillRect(-2,-248,4,14);
    pen.rotate(Math.PI/12);
  }
  pen.fillStyle = '#bdb49a';
  pen.beginPath();
  pen.arc(0,0,153,0,Math.PI*2);
  pen.fill();
  pen.fillStyle='#292b28';
  pen.font='bold 47px Arial';
  pen.fillText('LUMEN',0,1);
  pen.font='bold 23px monospace';
  pen.fillText('24   /   35 MM',0,48);
  const capTex = new THREE.CanvasTexture(plate);
  capTex.colorSpace = THREE.SRGBColorSpace;
  registerOwnedTexture(root,capTex);
  const trayHub = new THREE.Mesh(new THREE.CylinderGeometry(.103,.107,.066,48),metal);
  trayHub.position.y=.006;
  trayHub.layers.enable(1);
  carouselTray.add(trayHub);
  const trayLabel = new THREE.Mesh(
    new THREE.CircleGeometry(.101,48),
    new THREE.MeshStandardMaterial({map:capTex,roughness:.76}),
  );
  trayLabel.rotation.x = -Math.PI / 2;
  trayLabel.position.y = 0.04;
  carouselTray.add(trayLabel);

  // A bent steel bail with a rubber sleeve and two bare pivots.
  const handlePath = new THREE.CatmullRomCurve3([
    [-.244, .174, .168], [-.238, .285, .179], [-.19, .345, .187],
    [0, .356, .19], [.19, .345, .187], [.238, .285, .179], [.244, .174, .168]
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const handle = new THREE.Mesh(new THREE.TubeGeometry(handlePath, 24, .015, 8), metal);
  handle.castShadow = handle.receiveShadow = true;
  root.add(handle);
  const rubber = new THREE.MeshStandardMaterial({ color: 0x393b33, roughness: .78 });
  const sleevePath = new THREE.CatmullRomCurve3([.26, .36, .50, .64, .74].map(t => handlePath.getPointAt(t)));
  const sleeve = new THREE.Mesh(new THREE.TubeGeometry(sleevePath, 16, .023, 10), rubber);
  sleeve.castShadow = sleeve.receiveShadow = true;
  root.add(sleeve);
  for (const x of [-.244, .244]) {
    const pivot = new THREE.Mesh(new THREE.CylinderGeometry(.036, .034, .024, 16), dark);
    pivot.position.set(x, .175, .168);
    pivot.castShadow = pivot.receiveShadow = true;
    root.add(pivot);
    box([.033, .005, .006], [x, .190, .168], metal);
  }

  // Recessed cooling grille, enamel trim and the captive screws in the back casting.
  const ventHeat = new THREE.MeshStandardMaterial({
    color: 0x2b1511, roughness: .72, emissive: 0xcc4620, emissiveIntensity: .74
  });
  box([.312,.098,.009],[-.015,-.069,.242],dark);
  for (let slot=0;slot<5;slot++) {
    const y = -.109+slot*.019;
    box([.286,.004,.003],[-.015,y,.248],ventHeat);
    box([.301,.007,.012],[-.015,y+.006,.252],housing).rotation.x = .33;
  }
  for (const x of [-.141,-.027,.107]) box([.008,.095,.008],[x,-.069,.254],dark);
  for (const x of [-.298,.298]) for (const y of [-.117,.066]) {
    const screw = new THREE.Mesh(new THREE.CylinderGeometry(.011,.013,.006,16),metal);
    screw.position.set(x,y,.242);
    screw.rotation.x = Math.PI/2;
    root.add(screw);
    box([.016,.003,.001],[x,y,.246],dark).rotation.z=x*4+y*8;
  }
  for (const [z, radius, depth, paint] of [[.242,.059,.009,dark],[.25,.045,.014,metal],
    [.264,.041,.016,dark],[.276,.036,.01,housing]] as const) {
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth,32),paint);
    knob.position.set(.224,-.048,z);
    knob.rotation.x=Math.PI/2;
    knob.castShadow=knob.receiveShadow=true;
    root.add(knob);
  }
  for (let i=-7; i<=7; i++) {
    const a=i*.3;
    box([.003,i%2===0?.013:.007,.002],[.224+Math.sin(a)*.065,-.048+Math.cos(a)*.065,.241],slideMount).rotation.z=-a;
  }
  box([.005,.025,.002],[.233,-.03,.282],slideMount).rotation.z=-.46;
  for (const side of [-1,1]) {
    for (let i=0;i<9;i++) {
      box([.058,.003,.01],[side*.258,.168,-.181+i*.023],dark);
      box([.055,.003,.003],[side*.258,.170,-.174+i*.023],metal);
    }
    const band = new THREE.Mesh(new THREE.CylinderGeometry(.027,.027,.018,24),brass);
    band.rotation.z=Math.PI/2;
    band.position.copy(sleevePath.getPointAt(side===1?.972:.028));
    root.add(band);
  }
  for (let i=1;i<19;i++) {
    const ridge = new THREE.Mesh(new THREE.TorusGeometry(.023,.0017,5,14),dark);
    ridge.position.copy(sleevePath.getPointAt(i/19));
    ridge.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),sleevePath.getTangentAt(i/19));
    root.add(ridge);
  }
  box([.287,.077,.012],[-.04,.044,.242],metal);
  // Rear instrument plate, serial badge, power rocker switch, status LED, IEC inlet
  const badgeTex = registerOwnedTexture(root, labelTexture('LUMEN   24', 'OPTICAL INSTRUMENTS    No. 0208'));
  const badge = new THREE.Mesh(
    new THREE.PlaneGeometry(0.272, 0.068),
    new THREE.MeshStandardMaterial({
      map: badgeTex ?? null,
      roughness: 0.9,
    }),
  );
  badge.position.set(-0.04, 0.045, 0.249);
  root.add(badge);

  box([0.046, 0.058, 0.012], [0.185, 0.088, 0.243], metal);
  const powerSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.038, 0.018), dark);
  powerSwitch.position.set(0.185, 0.088, 0.249);
  powerSwitch.rotation.x = -0.22;
  root.add(powerSwitch);

  const indicator = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 8), indicatorMat);
  indicator.position.set(0.25, 0.09, 0.245);
  root.add(indicator);

  box([0.075, 0.048, 0.012], [-0.232, -0.075, 0.243], dark);
  for (const x of [-.249,-.231,-.213]) box([.005,.016,.004],[x,-.075,.25],brass);

  const parts: ProjectorParts = {
    carouselTray,
    fanImpeller,
    focusRing,
    powerSwitch,
    glassMat,
    halogenMat,
    indicatorMat,
    fanSpeed: 28,
    trayAngle: 0,
    trayVelocity: 0,
  };
  root.userData.projectorParts = parts;
  return root;
}
