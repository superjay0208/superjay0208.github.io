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

// Small service details become visible when the instrument turns away from its working face.
function reverse(parent, x, y, z) {
  const rear = new THREE.Group();
  rear.rotation.y = Math.PI;
  rear.position.set(x,y,z);
  parent.add(rear);
  return rear;
}

// A small tile of pebbled leather. The rough ridges break up the reflection
// of the strip lights, especially at grazing angles across the film door.
function leatherNormal() {
  const width = 384, height = 192;
  const data = new Uint8Array(width * height * 4);
  const relief = new Float32Array(width * height);
  let seed = 3153;
  const random = () => ((seed = Math.imul(seed,1664525) + 1013904223 >>> 0) / 4294967296);
  const cell = 6, cols = width/cell, rows = height/cell;
  const centers = Array.from({length: cols*rows}, () => [random(),random()]);
  for (let y=0; y<height; y++) for (let x=0; x<width; x++) {
    const u=x/cell, v=y/cell;
    let nearest=4, next=4;
    for (let j=Math.floor(v)-1; j<=Math.floor(v)+1; j++) {
      for (let i=Math.floor(u)-1; i<=Math.floor(u)+1; i++) {
        const c=centers[((j+rows)%rows)*cols + (i+cols)%cols];
        const d=(u-i-c[0])**2 + (v-j-c[1])**2;
        if (d<nearest) { next=nearest; nearest=d; }
        else next=Math.min(d,next);
      }
    }
    relief[y*width+x]=Math.min(.45,Math.sqrt(next)-Math.sqrt(nearest)) + .16*random();
  }
  for (let i=0; i<relief.length; i++) {
    const dx=relief[(i+1)%relief.length]-relief[i];
    const dy=relief[(i+width)%relief.length]-relief[i];
    const scale=127/Math.hypot(dx,dy,1);
    data[i*4]=128-dx*scale;
    data[i*4+1]=128-dy*scale;
    data[i*4+2]=128+scale;
    data[i*4+3]=255;
  }
  const map = new THREE.DataTexture(data,width,height);
  map.generateMipmaps=true;
  map.magFilter=THREE.LinearFilter;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.needsUpdate=true;
  return map;
}

function cameraBack(group) {
  const { steel, black, iron, brass, rubber, glass } = stock;
  const rear = reverse(group,0,.34,-.207);
  const hide = rubber.clone();
  hide.normalMap = leatherNormal();
  hide.normalScale.set(.94,.94);
  hide.roughness = .52;
  hide.color.set(0x282725);
  // Pebbled leather wrap, a sprung hinge and a milled catch.
  casing(rear,0,0,.007,.971,.396,.035,.016,rubber);
  casing(rear,0,0,.028,.852,.361,.017,.008,hide);
  for (let i=-2; i<=2; i++) {
    add(rear,new THREE.CylinderGeometry(.017,.017,.071,18),i%2?steel:black,-.461,.073*i,.021);
  }
  casing(rear,.454,0,.032,.049,.19,.039,.011,iron);
  for (let i=-3;i<=3;i++) box(rear,.454,i*.018,.053,.032,.008,.005,steel,false);

  // A retained end flap from a roll of film sits in the memo clip.
  casing(rear,-.013,.002,.043,.278,.249,.014,.005,steel);
  const film = screenTexture(ctx => {
    ctx.fillStyle = '#c3ad78';
    ctx.fillRect(0,0,256,256);
    ctx.fillStyle = '#833428';
    ctx.fillRect(0,20,256,50);
    ctx.fillStyle = '#fae9bf';
    ctx.font = 'bold 30px Arial';
    ctx.fillText('LUMEN',24,56);
    ctx.fillStyle='#292724';
    ctx.font='bold 94px Arial';
    ctx.fillText('400',24,162);
    ctx.font='bold 20px monospace';
    ctx.fillText('135   /   36 EXP',25,197);
    for (let i=0;i<22;i++) ctx.fillRect(23+i*9,211,2+(i*17)%6,22);
  });
  interfacePlate(rear,film,-.013,.013,.052,.239,.238).rotation.z=-.032;
  for (const side of [-1,1]) {
    casing(rear,-.013+side*.131,0,.055,.021,.246,.017,.005,black);
    for(const y of [-.158,.158]) fastener(rear,side*.39,y,.038,.012);
  }
  casing(rear,-.013,-.112,.054,.271,.032,.021,.006,black);
  casing(rear,-.3,.044,.037,.083,.183,.016,.006,steel);
  casing(rear,-.3,.044,.047,.063,.156,.011,.004,rubber);
  casing(rear,-.3,.065,.056,.052,.061,.007,.003,brass);
  for (let i=0;i<4;i++) box(rear,-.3,.006+.017*i,.06,.04,.004,.002,iron,false);

  // Eyecup, coated finder glass and strap lugs.
  casing(rear,.12,.368,0,.263,.146,.085,.029,black);
  casing(rear,.12,.368,.049,.245,.126,.052,.022,rubber);
  casing(rear,.12,.368,.076,.176,.083,.009,.004,steel);
  casing(rear,.12,.368,.082,.155,.069,.006,.002,glass);
  for(const side of [-1,1]) {
    const x=side*.532;
    casing(group,x,.574,0,.04,.075,.092,.016,steel);
    const loop = add(group,new THREE.TorusGeometry(.044,.007,7,28),steel,side*.556,.536,0);
    loop.rotation.y=side*1.34;
    casing(group,x,.367,0,.008,.242,.191,.004,rubber);
    for(let i=-4;i<=4;i++) box(group,side*.538,.368,i*.019,.006,.218,.007,black,false);
  }
  for(const x of [-.395,.339]) {
    const scale = screenTexture(ctx => {
      ctx.fillStyle='#22231e';
      ctx.fillRect(0,0,256,256);
      ctx.translate(128,128);
      ctx.fillStyle='#d0cabc';
      ctx.font='bold 21px monospace';
      ctx.textAlign='center';
      for (const n of ['B','1','2','4','8','15','30','60','125','250','500','1K']) {
        ctx.fillText(n,0,-80);
        ctx.fillRect(-2,-122,4,15);
        ctx.rotate(Math.PI/6);
      }
    });
    add(group,new THREE.CircleGeometry(.075,40),material(0xd8d4c4,.64,.12,{map:scale}),x,.783,0,false).rotation.x=-Math.PI/2;
    add(group,new THREE.CylinderGeometry(.027,.032,.013,20),steel,x,.786,0);
    box(group,x,.794,0,.037,.003,.007,black,false).rotation.y=.39;
  }
}

function signalRack(group) {
  const { steel, brass, black, rubber, iron, red } = stock;
  // Common crosspieces lock the staggered glass cassettes into the guide rails.
  for (const z of [-.213, -.027]) {
    casing(group,-.04,.116,z,1.103,.068,.066,.01,steel);
    for (const x of [-.25,.293]) casing(group,x,.15,z,.042,.11,.093,.008,black);
  }
  for (const x of [-.306,.398]) {
    casing(group,x,.515,-.122,.026,.034,.282,.007,brass);
  }
  const rack = reverse(group,.092,.61,-.247);
  rack.rotation.y+=.11;
  const laminate = material(0x213c34,.58,.16,{normalMap:steel.normalMap,normalScale:new THREE.Vector2(.24,.24)});
  casing(rack,0,0,.009,.759,.752,.022,.01,laminate);
  for (const x of [-.354,.354]) for(const y of [-.348,.348]) fastener(rack,x,y,.02);
  for (let i=-3;i<=3;i++) {
    const y=i*.093;
    for(const side of [-1,1]) {
      const x=side*.251;
      box(rack,x,y,.026,.111,.063,.013,rubber);
      for(let j=-2;j<=2;j++) {
        for(const row of [-1,1]) box(rack,x+j*.019,y+row*.034,.026,.008,.01,.009,steel,false);
        const u=side*(.108+j*.006);
        const v=y*.63+j*.006;
        const w=y+j*.008;
        tube(rack,[[side*.2,w,.021],[side*.162,w,.021],[u,v,.021],[side*.06,v,.021]],.0018,brass,4);
      }
    }
  }
  casing(rack,0,0,.034,.172,.439,.024,.009,black);
  for(let i=-7;i<=7;i++) box(rack,0,i*.026,.055,.153,.012,.022,steel,false);
  for (const [i,m] of [red,rubber,brass].entries()) {
    const x=-.202+i*.028;
    tube(rack,[[x,-.32,.032],[x,-.417,.053],[x+.03,-.46,.052],[x+.04,-.491,-.042]],.009,m,12);
  }
  casing(rack,-.173,-.309,.038,.114,.06,.047,.009,iron);
}

function scaleBack(group) {
  const { black, brass, steel, iron } = stock;
  const rear = reverse(group,0,.49,.023);
  barrel(rear,0,0,.002,.175,.016,steel);
  for(const side of [-1,1]) {
    for(let i=-3;i<=3;i++) {
      box(rear,side*.112,i*.019,.012,.054,.008,.004,black,false);
    }
    barrel(rear,side*.1,-.087,.017,.028,.027,iron);
    fastener(rear,side*.1,-.087,.031,.015);
    fastener(rear,side*.116,.084,.012,.013);
    casing(group,side*.352,.061,-.284,.134,.056,.012,.004,steel);
  }
  for(let i=0;i<10;i++) {
    const a=(i-4.5)*.12;
    box(rear,.142*Math.sin(a),.142*Math.cos(a),.012,.004,.02,.004,brass,false).rotation.z=-a;
  }
  barrel(rear,0,.124,.054,.025,.141,brass);
  fastener(rear,0,.124,.126,.017);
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
  signalRack(group);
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
  tube(group, [[-.56,.19,.02],[-.574,.174,-.11],[-.46,.164,-.194],[-.24,.127,-.21]], .015, stock.brass, 12);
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
  scaleBack(group);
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
  const rear = reverse(group,0,.035,-.312);
  casing(rear,0,0,0,1.07,.046,.039,.009,stock.steel);
  for (const x of [-.37,0,.37]) {
    for(const side of [-1,1]) fastener(rear,x+side*.137,0,.024,.012);
    barrel(rear,x,0,.024,.023,.021,stock.black,24);
    barrel(rear,x,0,.038,.014,.012,stock.brass,12);
    if(x!==0) tube(rear,[[x,0,.044],[x*.81,.104,.07],[x*.46,.111,.078],[x*.28,.133,.043],[x*.25,.15,0]],.011,stock.iron,12);
  }
  for(let i=0;i<6;i++) box(rear,0,.081+i*.027,.004,.142,.012,.005,stock.rubber,false);
  for (const x of [-.37,0,.37]) {
    casing(group,x,.038,.222,.236,.051,.016,.004,stock.steel);
    for (const side of [-1,1]) fastener(group,x+side*.101,.038,.232,.009);
    for (let i=0;i<7;i++) box(group,x+(i-3)*.019,.037,.231,.007,i%3?.014:.026,.002,stock.rubber,false);
  }
}

function cameraBellows(group) {
  cameraBack(group);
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
