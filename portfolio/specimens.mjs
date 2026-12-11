import * as THREE from 'three';
import { generateTeachingImage } from '../research/image-lab.mjs';
import { haar2D } from '../research/math.mjs';
import { barrel, batch, box, casing, material, screw as fastener, stock, tube, turned } from './objects.mjs';

function add(group, geometry, surface, x, y, z, shadow = true) {
  const mesh = new THREE.Mesh(geometry, surface);
  mesh.position.set(x, y, z);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function screenTexture(render) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  canvas.getContext("2d").scale(2,2);
  render(canvas.getContext('2d'));
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

function interfacePlate(group, map, x, y, z, w, h) {
  return add(group, new THREE.PlaneGeometry(w, h), material(0xc5c6bc, .68, .04, { map }),
    x, y, z, false);
}

function traceGraph(ctx) {
  ctx.fillStyle = '#1b2324';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#566058';
  for (let i = 20; i < 254; i += 24) {
    ctx.strokeRect(i, 0, 0, 256);
    ctx.strokeRect(0, i, 256, 0);
  }
}

function opticalDetail(group) {
  const { steel, brass, iron, rubber } = stock;
  const turntable = turned(group, [[.354,0],[.354,.009],[.344,.017],[.344,.022],[0,.022]], .08,.09,-.04,steel,64);
  turntable.receiveShadow = true;
  for (let i=-12; i<=12; i++) {
    const a = i*.085;
    const tick = box(group,.08+.318*Math.sin(a),.113,-.04+.318*Math.cos(a),.006,.002,i%3?.023:.046,rubber,false);
    tick.rotation.y=a;
  }
  for (const x of [-.492, .492]) {
    casing(group, x, .096, 0, .06, .018,.622,.007,steel);
    for (const z of [-.25, .25]) {
      add(group,new THREE.CylinderGeometry(.022,.022,.019,6), brass,x,.111,z);
    }
  }
  for (const x of [-.27,.37]) {
    casing(group,x,.222,-.234,.035,.28,.05,.009,iron);
    fastener(group,x,.34,-.204);
  }
  const support = new THREE.Group();
  support.position.set(.464,.193,.26);
  support.rotation.y = -.24;
  group.add(support);
  casing(support,0,0,0,.163,.216,.052,.016,iron);
  for (let ray = 0; ray < 6; ray++) {
    const color = material([0x902e26, 0xbc5732, 0xcd982e, 0x638e56, 0x5990ac, 0x685c91][ray], .4, .2);
    box(support, (ray-2.5)*.021, 0,.027, .018,.14,.006,color,false);
  }
  for (const x of [-.049,.049]) fastener(support,x,-.085,.027,.008);
}

function glove(group) {
  const { steel, brass, rubber, ivory, iron } = stock;
  const origin = new THREE.Group();
  origin.position.set(.264, .55, .285);
  origin.rotation.set(.1, .25, -.27);
  origin.scale.setScalar(1.32);
  group.add(origin);
  casing(origin,0,0,0,.229,.254,.106,.048,rubber);
  casing(origin,0,.003,.049,.195,.197,.046,.023,steel);
  casing(origin,0,.022,.075,.137,.11,.012,.005,iron);
  for (let i=-2;i<=2;i++) box(origin,.022*i,.021,.081,.011,.082,.004,rubber,false);
  for (const x of [-.077,.077]) for (const y of [-.073,.082]) fastener(origin,x,y,.072,.008);
  group.userData.fingers = [];
  for (let i = 0; i < 5; i++) {
    const pivot = new THREE.Group();
    pivot.position.set((i-2.5)*.056, i === 0 ? -.012 : .115, 0);
    pivot.rotation.z = i===0 ? .72 : (2.5-i)*.085;
    pivot.userData.articulated = true;
    origin.add(pivot);
    group.userData.fingers.push(pivot);
    const length = [.128,.166,.201,.183,.144][i];
    for (let j=0;j<3;j++) {
      const y=length*j/3;
      barrel(pivot,0,y,.019*j,.026-j*.002,.047-j*.003,brass,16);
      fastener(pivot,0,y,.025+.019*j,.01);
      casing(pivot,0,y+length/6,.01+.019*j,.042-.003*j,length/3,.041,.013,j===2?rubber:ivory).rotation.x=.32;
    }
    batch(pivot);
  }
  for (let i=0;i<4;i++) {
    add(origin,new THREE.CylinderGeometry(.074-i*.007,.075-i*.007,.023,26),i%2?steel:rubber,0,-.12-i*.024,0);
  }
  add(group,new THREE.CylinderGeometry(.056,.076,.061,24),iron,.158,.031,.094);
  tube(origin, [[0,-.18,0],[.026,-.24,.01],[.063,-.295,-.10],[.023,-.431,-.135]], .03, rubber, 12);
  tube(origin, [[-.043,-.146,0],[-.093,-.215,-.031],[-.057,-.322,-.104],[.023,-.431,-.135]], .009, brass, 14);
}

function researchPlate(group) {
  const image = generateTeachingImage('fields', 32);
  const { coefficients } = haar2D(image, 32);
  const map = screenTexture(ctx => {
    traceGraph(ctx);
    for (let i = 0; i < image.length; i++) {
      const value = image[i];
      const cellX = i % 32;
      const cellY = Math.floor(i / 32);
      ctx.fillStyle = `rgb(${56 + value * 110}, ${61 + value * 143}, ${55 + value * 122})`;
      ctx.fillRect(10 + cellX * 3.7, 61 + cellY * 3.7, 3.8, 3.8);
      const coefficient = Math.min(1, Math.log1p(Math.abs(coefficients[i]) * 32) / 2.1);
      ctx.fillStyle = coefficient === 0 ? '#22292a' : `rgb(${34 + coefficient * 177}, ${41 + coefficient * 145}, ${43 + coefficient * 103})`;
      ctx.fillRect(139 + cellX * 3.35, 67 + cellY * 3.35, 3.5, 3.5);
    }
    ctx.fillStyle = '#c8c1a8';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('FIELD SAMPLE', 9, 38);
    ctx.fillText('HAAR', 139, 38);
    ctx.strokeStyle = '#bda77e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 128; i++) {
      const x = i * 1.80 + 13;
      const y = 229 - 27 * Math.exp(-Math.abs(i - 64) * .058);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  });
  const front = new THREE.Group();
  front.userData.articulated = true;
  group.userData.researchLayer = front;
  front.position.set(-.087, .48, .285);
  front.rotation.y = .11;
  group.add(front);
  casing(front,0,0,0,1.025,.773,.092,.024,stock.steel);
  casing(front,0,0,.045,.722,.727,.014,.007,stock.rubber);
  for (const side of [-1,1]) {
    const x=side*.427;
    for (let i=0;i<12;i++) box(front,x,.282-i*.024,.047,.083,.01,.004,stock.rubber,false);
    for (const y of [-.21,-.074]) {
      barrel(front,x,y,.063,.052,.041,stock.black,28);
      barrel(front,x,y,.088,.039,.014,stock.brass,28);
      box(front,x,y,.096,.007,.055,.003,stock.rubber,false).rotation.z=side*y*7;
    }
  }
  // Rails continue toward the operator so the moving glass stays visibly supported.
  for (const x of [-.56, .44]) {
    casing(group,x,.064,.151,.082,.128,.925,.012,stock.steel);
    casing(group,x,.147,.307,.043,.067,.612,.009,stock.brass);
    casing(group,x,.104,.619,.079,.158,.023,.008,stock.iron);
    fastener(group,x,.13,.633,.018);
    box(group, x, .235, .02, .055, .37, .067, stock.steel);
    casing(front,x+.087,-.339,.012,.09,.086,.151,.011,stock.steel);
  }
  interfacePlate(front, map, 0, 0, .053, .68, .68);
  for (const x of [-.465, .465]) for (const y of [-.354, .354]) fastener(front,x,y,y>0?.05:.088);
  batch(front);
  tube(group, [[-.50,.19,.15],[-.54,.079,.15],[-.46,.034,-.05],[-.24,.05,-.21]], .018, stock.brass, 12);
}

function routeFrame(group) {
  for (const x of [-.46, .46]) {
    casing(group,x,.033,0,.097,.066,.694,.011,stock.steel);
    tube(group,[[x,.063,-.31],[x,.39,-.24],[x,.93,-.182]],.023,stock.iron);
    casing(group,x,.087,.198,.065,.094,.051,.009,stock.steel);
    fastener(group,x,.092,.225);
  }
  casing(group,-.36,.068,.24,.14,.136,.067,.012,stock.iron);
  fastener(group,-.36,.09,.274,.025);
}

function measuringScale(group) {
  const dial = screenTexture(ctx => {
    ctx.fillStyle = '#dfd8bd';
    ctx.fillRect(0,0,256,256);
    ctx.translate(128,128);
    ctx.strokeStyle = ctx.fillStyle = '#1e2121';
    ctx.lineWidth=1.4;
    ctx.beginPath();
    ctx.arc(0,0,113,0,Math.PI*2);
    ctx.stroke();
    ctx.font = 'bold 15px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('VERDICT',0,59);
    ctx.fillRect(-36,65,72,1);
    ctx.font = 'bold 14px monospace';
    for (let i = -30; i <= 30; i++) {
      ctx.save();
      ctx.rotate(i * .055);
      ctx.fillRect(-1,-109,i%5?1.6:3,i%5?9:18);
      if (i%5===0) ctx.fillText(String(Math.abs(i)),0,-72);
      ctx.restore();
    }
    ctx.fillStyle='#b13722';
    ctx.fillRect(-2,-112,5,35);
  });
  barrel(group,0,.49,.09,.19,.132,stock.black,64);
  barrel(group,0,.49,.149,.183,.021,stock.steel,64);
  add(group,new THREE.CircleGeometry(.165,64),material(0xb4ac97,.73,.09,{map:dial}),0,.49,.161,false);
  add(group,new THREE.TorusGeometry(.169,.011,10,64),stock.brass,0,.49,.168);
  barrel(group,0,.49,.185,.019,.044,stock.iron,32);
  fastener(group,0,.49,.208,.012);
  for (const x of [-.37,.37]) {
    casing(group,x,.074,.281,.141,.052,.009,.004,stock.rubber);
    fastener(group,x*.737,.06,.28);
  }
}

function renderSpecimens(group) {
  for (const x of [-.37,0,.37]) {
    casing(group,x,.038,.222,.236,.051,.016,.004,stock.steel);
    for (const side of [-1,1]) fastener(group,x+side*.101,.038,.232,.009);
    for (let i=0;i<7;i++) box(group,x+(i-3)*.019,.037,.231,.007,i%3?.014:.026,.002,stock.rubber,false);
  }
}

function cameraBellows(group) {
  const { steel, rubber, iron, brass } = stock;
  for (let i = 0; i < 80; i++) {
    const a = i*Math.PI/40;
    box(group,-.12+.217*Math.sin(a),.42+.217*Math.cos(a),.419,.008,.011,.102,iron,false).rotation.z=-a;
  }
  for (const x of [-.441,.202]) for (const y of [.176,.608]) fastener(group,x,y,.216);
  const lettering = screenTexture(ctx => {
    ctx.fillStyle = '#181916';
    ctx.fillRect(0,0,256,256);
    ctx.translate(128,128);
    ctx.fillStyle = '#e8dfbf';
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'center';
    const words = 'LUMEN    1:1.8    50mm    MC    No.251217    ';
    for (const [i,ch] of [...words].entries()) {
      ctx.save();
      ctx.rotate(i * Math.PI * 2 / words.length - .39);
      ctx.fillText(ch,0,-96);
      ctx.restore();
    }
    for (let i=0;i<80;i++) {
      ctx.rotate(Math.PI/40);
      ctx.fillRect(-.7,-124,1.4,i%5?4:9);
    }
  });
  add(group,new THREE.RingGeometry(.134,.209,72),material(0xf2eddd,.56,.15,{map:lettering}),-.12,.42,.587,false);
  barrel(group,-.12,.42,.589,.135,.004,rubber,64);
  for (const r of [.137,.148,.207]) add(group,new THREE.TorusGeometry(r,.003,6,64),r===.148?brass:iron,-.12,.42,.591);
  const glass = material(0x163841,.087,.41,{transparent:true,depthWrite:false,opacity:.34,envMapIntensity:1.7});
  glass.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      // The curved multicoating picks up the long ceiling softboxes as the eye moves.
      vec3 reflection = reflect(-normalize(vViewPosition), normal);
      vec2 uvLens = reflection.xy;
      float strip = 1. - smoothstep(.018,.042,abs(uvLens.y - .355 - .11 * uvLens.x));
      strip *= 1. - smoothstep(.11,.31,abs(uvLens.x+.17));
      float ghost = 1. - smoothstep(.035,.062,length(uvLens - vec2(.17,-.13)));
      float coating = smoothstep(.17,.67,length(uvLens));
      outgoingLight += mix(vec3(.008,.016,.06),vec3(.11,.024,.16),coating) + strip * vec3(.87,1.2,1.14) + ghost * vec3(.05,.16,.097);
      diffuseColor.a = .33 + strip * .27 + coating * .12;
      #include <opaque_fragment>`);
  };
  const lens = add(group,new THREE.SphereGeometry(.134,48,22,0,Math.PI*2,0,Math.PI/2),glass,-.12,.42,.602,false);
  lens.rotation.x = Math.PI/2;
  lens.scale.y = .221;
}

export function detailSpecimen(id, group) {
  if (id === 'optics') opticalDetail(group);
  if (id === 'motion') glove(group);
  if (id === 'research') researchPlate(group);
  if (id === 'crux') routeFrame(group);
  if (id === 'counts') measuringScale(group);
  if (id === 'rendering') renderSpecimens(group);
  if (id === 'vision') cameraBellows(group);
}
