import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { titleGlyphs } from './title-outlines.mjs';

export const stock = {
  rubber: material(0x171819, .81),
  steel: material(0x777b76, .45, .64),
  black: material(0x343733, .71),
  ivory: material(0xada392, .82),
  iron: material(0x413738, .84, .26),
  red: material(0x98432f, .74),
  brass: material(0xa78a58, .55, .4),
  blue: material(0x496f79, .59, .27),
  glass: material(0x172526, .15, .35, { envMapIntensity: 1.55 })
};

export function material(color, roughness = .87, metalness = 0, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function mesh(group, geometry, x, y, z, surface, shadow = true) {
  const item = new THREE.Mesh(geometry, surface);
  item.position.set(x, y, z);
  item.castShadow = shadow;
  item.receiveShadow = true;
  group.add(item);
  return item;
}

export function box(group, x, y, z, w, h, d, surface, shadow) {
  return mesh(group, new THREE.BoxGeometry(w, h, d), x, y, z, surface, shadow);
}

export function tube(group, points, radius, surface, segments = 18) {
  const path = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
  return mesh(group, new THREE.TubeGeometry(path, segments, radius, 6, false), 0, 0, 0, surface);
}

function cylinder(group, x, y, z, r, h, surface, segments = 20, r2 = r) {
  return mesh(group, new THREE.CylinderGeometry(r, r2, h, segments), x, y, z, surface);
}

export function casing(group, x, y, z, w, h, d, radius, surface, shadow = true) {
  return mesh(group, new RoundedBoxGeometry(w, h, d, 1, radius), x, y, z, surface, shadow);
}

export function turned(group, profile, x, y, z, surface, segments = 48) {
  const points = profile.map(([r, height]) => new THREE.Vector2(r, height));
  return mesh(group, new THREE.LatheGeometry(points, segments), x, y, z, surface);
}

export function barrel(group, x, y, z, radius, length, surface, segments = 48) {
  const part = cylinder(group, x, y, z, radius, length, surface, segments);
  part.rotation.x = Math.PI / 2;
  return part;
}

export function screw(group, x, y, z, r = .015) {
  barrel(group, x, y, z, r * 1.25, .007, stock.rubber, 16);
  barrel(group, x, y, z + .004, r, .009, stock.steel, 16);
  box(group, x, y, z + .009, r * 1.49, .0035, .002, stock.rubber, false).rotation.z = (x - y) * 11;
}

function climbingBoard(group, width, height, z, slope, holds) {
  const panel = new THREE.Group();
  panel.position.set(0, height * .5 + .04, z);
  panel.rotation.x = slope;
  group.add(panel);
  casing(panel, 0, 0, -.048, width, height, .096, .018, stock.iron);
  const back = new THREE.Group();
  back.position.z = -.097;
  back.rotation.y = Math.PI;
  panel.add(back);
  const { steel, brass, rubber, black, red } = stock;
  for (const side of [-1,1]) {
    const rail = side * (width/2 - .086);
    casing(back,rail,0,.013,.053,height-.072,.036,.008,steel);
    for (let i=-2;i<=2;i++) screw(back,rail,i*height*.205,.032,.013);
    casing(back,0,side*(height/2-.082),.011,width-.18,.038,.023,.006,black);
  }
  const wired = slope===0;
  if (wired) {
    casing(back,0,-.093,.037,.31,.373,.076,.017,black);
    casing(back,0,-.093,.078,.293,.354,.028,.012,steel);
    for(const x of [-.123,.123]) for(const y of [-.24,.054]) screw(back,x,y,.093,.01);
    for(let i=0;i<8;i++) box(back,0,-.029-i*.022,.094,.191,.009,.004,rubber,false);
    casing(back,0,.026,.096,.141,.036,.011,.004,red);
  } else {
    for(const side of [-1,1]) {
      const brace = casing(back,0,0,side>0?.043:.022,.046,1.17,.02,.007,steel);
      brace.rotation.z=side*.795;
    }
    barrel(back,0,0,.06,.049,.019,brass,28);
    screw(back,0,0,.071,.026);
  }
  for(const [i,[x,worldY]] of holds.entries()) {
    const y = worldY-panel.position.y;
    barrel(back,-x,y,.009,.057,.019,steel,24);
    barrel(back,-x,y,.028,.039,.022,brass,6);
    screw(back,-x,y,.043,.021);
    if (wired) {
      const side = Math.sign(-x);
      const j = i<2?-.184:.006;
      tube(back,[[-x,y,.044],[side*.355,y,.082],[side*.356,j-.047,.072],[side*.242,j,.043],[side*.157,j,.043]],
        .011,i%2?red:rubber,18);
      casing(back,side*.156,j,.043,.048,.052,.049,.011,brass);
    }
  }
  const face = stock.black.clone();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#dddad1';
  ctx.fillRect(0,0,512,512);
  for (let y = 24; y < 512; y += 31) for (let x = 25; x < 505; x += 42) {
    for (const [ink, offset, r] of [['#ffffff',2,5],['#363435',0,5],['#0b1111',1,3]]) {
      ctx.beginPath();
      ctx.arc(x + (y % 2) * 21, y + offset, r, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
    }
  }
  face.map = new THREE.CanvasTexture(canvas);
  face.map.colorSpace = THREE.SRGBColorSpace;
  mesh(panel, new THREE.PlaneGeometry(width - .02, height - .04), 0, 0, .001, face, false);
  for (const side of [-1, 1]) {
    const x = (width / 2 - .026) * side;
    casing(panel, x, 0, -.008, .051, height, .043, .006, stock.steel);
    for (let i = -2; i <= 2; i++) screw(panel, x, height * i * .226, .014, .011);
    cylinder(group, x, .048, z - slope * height / 2 - .045, .052, .096, stock.rubber);
  }
  for (const [x, y, radius, paint] of holds) {
    const anchor = new THREE.Group();
    anchor.position.set(x, y - panel.position.y, .002);
    anchor.rotation.z = 3 * x + .41 * y;
    panel.add(anchor);
    // Sculpt an asymmetric resin lip, leaving the socket and the mounting face true.
    const rock = turned(anchor, [[1,0],[.99,.16],[.93,.37],[.8,.56],[.68,.63],
      [.5,.59],[.32,.51],[.22,.50],[.19,.46],[.19,.27],[0,.27]], 0,0,0,paint,36);
    const p = rock.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i), v = p.getZ(i), w = p.getY(i), a = Math.atan2(v,u);
      const k = THREE.MathUtils.smoothstep(Math.hypot(u,v),.24,.87);
      const bump = Math.sin(3*a + 15*x) * .114 + .07*Math.cos(5*a - 5*y);
      p.setXYZ(i, u*(1+k*bump), w*(1+k*(.27*Math.sin(a)+bump)), v*(1+k*(bump-.23)));
    }
    rock.geometry.computeVertexNormals();
    rock.rotation.x = Math.PI / 2;
    rock.scale.setScalar(radius);
    barrel(anchor,0,0,radius*.32,radius*.158,radius*.1,stock.steel,16);
    barrel(anchor,0,0,radius*.375,radius*.087,.003,stock.rubber,6);
  }
}

function ring(group, x, y, z, radius, thickness, surface) {
  return mesh(group, new THREE.TorusGeometry(radius, thickness, 8, 48), x, y, z, surface);
}

// Batch static parts by material and shadow flags, while keeping projectors and exhibits movable.
export function batch(group) {
  const sets = new Map();
  group.updateMatrixWorld(true);
  const inverse = group.matrixWorld.clone().invert();
  group.traverse(node => {
    if (!node.isMesh || Array.isArray(node.material)) return;
    for (let owner = node; owner !== group; owner = owner.parent) {
      if (owner.userData.articulated) return;
    }
    const key = [node.material.id, node.castShadow, node.receiveShadow].join(':');
    if (!sets.has(key)) sets.set(key, []);
    sets.get(key).push(node);
  });
  for (const items of sets.values()) {
    const first = items[0];
    if (items.length === 1 && first.parent === group) continue;
    const geometries = items.map(item => {
      const geometry = item.geometry.index ? item.geometry.toNonIndexed() : item.geometry.clone();
      geometry.applyMatrix4(inverse.clone().multiply(item.matrixWorld));
      return geometry;
    });
    const combined = new THREE.Mesh(mergeGeometries(geometries), first.material);
    combined.castShadow = first.castShadow;
    combined.receiveShadow = first.receiveShadow;
    group.add(combined);
    for (const item of items) {
      item.removeFromParent();
      item.geometry.dispose();
    }
    for (const geometry of geometries) geometry.dispose();
  }
}

export function makeTitle() {
  const group = new THREE.Group();
  const surface = material(0xc3bfb2, .53, .30, {
    normalMap: stock.steel.normalMap, normalScale: new THREE.Vector2(.26, .26),
    roughnessMap: stock.steel.roughnessMap, envMapIntensity: .62
  });
  const edge = material(0x6c665c, .58, .51);
  let advance = 0;
  for (const char of 'ZIXUN WANG') {
    const glyph = titleGlyphs[char];
    const path = new THREE.ShapePath();
    let startX;
    let startY;
    for (const [method, ...coordinates] of glyph.path) {
      const points = coordinates.map((value, index) => (value + (index % 2 ? 0 : advance)) / 1000);
      if (method === 'moveTo') [startX, startY] = points;
      if (method === 'closePath') path.lineTo(startX, startY);
      else path[method](...points);
    }
    const shapes = path.toShapes(true);
    if (shapes.length) {
      const geometry = new THREE.ExtrudeGeometry(shapes, {
        depth: .105, bevelEnabled: true, bevelThickness: .017, bevelSize: .012,
        bevelSegments: 3, steps: 1, curveSegments: 9
      });
      const letter = new THREE.Mesh(geometry, [surface, edge]);
      letter.castShadow = letter.receiveShadow = true;
      group.add(letter);
    }
    advance += glyph.width + 10;
  }
  const width = (advance - 10) / 1000;
  for (const letter of group.children) letter.position.x -= width / 2;
  return group;
}

function plaque(group, text, y, width) {
  const canvas = document.createElement('canvas');
  canvas.width = 448;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#323330';
  ctx.fillRect(0, 0, 448, 96);
  ctx.fillStyle = '#7e392c';
  ctx.fillRect(0, 0, 22, 96);
  ctx.fillStyle = '#d8c8b4';
  ctx.font = 'bold 35px monospace';
  ctx.fillText(text, 41, 60);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  mesh(group, new THREE.PlaneGeometry(width, width * .215), 0, y, .439, material(0xffffff, .75, .08, { map, emissive: 0x555148, emissiveMap: map }), false);
}

function prismGlass() {
  const surface = new THREE.MeshPhysicalMaterial({
    color: 0xb3c4b9, roughness: .12, clearcoat: .86, clearcoatRoughness: .13,
    transparent: true, depthWrite: false, opacity: .25, envMapIntensity: 1.25
  });

  surface.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 prismPoint;\nvarying vec3 prismEye;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        prismPoint = position;
        prismEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 prismPoint;\nvarying vec3 prismEye;')
      .replace('#include <opaque_fragment>', `
        // Trace the sightline through the entry face toward the alignment mark behind the prism.
        vec3 localNormal = normalize(cross(dFdx(prismPoint), dFdy(prismPoint)));
        vec3 incident = normalize(prismPoint - prismEye);
        localNormal = faceforward(localNormal, incident, localNormal);
        vec3 insideRay = refract(incident, localNormal, 1. / 1.51);
        float travel = (prismPoint.z + .17) / max(.12, -insideRay.z);
        vec2 hit = prismPoint.xy + travel * insideRay.xy;
        float edge = pow(1. - max(0., dot(-incident, localNormal)), 3.);
        float inkDistance = abs(hit.y - .010);
        float mark = (1. - smoothstep(.006, .017, inkDistance)) * step(abs(hit.x), .44);
        outgoingLight = mix(outgoingLight, vec3(.38, .33, .20), mark * .68);
        // Polished edges catch the strip lights. Trace their refraction on the rear face too.
        vec3 distances = vec3(prismPoint.y + .24,
          dot(prismPoint.xy - vec2(-.36, -.24), vec2(.83205, -.5547)),
          dot(prismPoint.xy - vec2(.35, -.24), vec2(-.86543, -.50104)));
        float lip = min(distances.x,min(distances.y,distances.z));
        float bevel = 1. - smoothstep(.0,.008,abs(lip + .006));
        float facet = 1. - smoothstep(.0,.02,abs(lip - .014));
        float rear = 1. - smoothstep(.002,.011,abs(abs(hit.x) - (.212 - .603 * hit.y)));
        float caustic = max(bevel, max(rear * .52, facet * .21));
        float side = 1. - abs(localNormal.z);
        outgoingLight = mix(outgoingLight, vec3(.044,.126,.133), side * .62);
        outgoingLight += vec3(.52,.87,.94) * caustic * (1.15 + edge);
        diffuseColor.a = clamp(.145 + .50 * edge + .64 * mark + caustic * .65 + .28 * side, 0., .91);
        #include <opaque_fragment>`);
  };
  return surface;
}

function objects() {
  const { steel, black, ivory, iron, red, brass, blue, glass } = stock;
  return {
    optics(group) {
      casing(group, 0, .045, 0, 1.12, .09, .74, .022, black);
      const wedge = new THREE.Shape();
      wedge.moveTo(-.36, -.24);
      wedge.lineTo(.35, -.24);
      wedge.lineTo(.02, .33);
      wedge.closePath();
      const mount = new THREE.Group();
      mount.position.set(.08, .37, -.16);
      mount.rotation.y = -.37;
      group.add(mount);
      const prism = mesh(mount, new THREE.ExtrudeGeometry(wedge, {
        depth: .26, bevelEnabled: true, bevelThickness: .016, bevelSize: .016, bevelSegments: 2
      }), 0, 0, 0, prismGlass(), false);
      // Retain prism-local coordinates for refraction and draw it after its alignment mark.
      prism.userData.articulated = true;
      prism.renderOrder = 1;
      casing(mount,0,-.027,-.186,.96,.104,.032,.005,iron);
      const rule = new THREE.Group();
      rule.position.set(0,-.027,-.203);
      rule.rotation.y=Math.PI;
      mount.add(rule);
      casing(rule,0,0,0,.816,.065,.008,.003,brass);
      for(let i=-25;i<=25;i++) box(rule,i*.0155,.006,.005,.003,i%5?.017:.038,.002,black,false);
      for(const x of [-.438,.438]) screw(rule,x,0,0,.015);
      for(const x of [-.27,.24]) casing(mount,x,-.166,-.18,.032,.208,.041,.007,steel);
      box(mount, 0, .010, -.165, .94, .015, .006, brass, false);
      for (const x of [-.27, .24]) {
        box(mount, x, -.249, .107, .103, .070, .31, steel);
        cylinder(mount, x, -.209, .230, .021, .011, brass, 12);
      }
      for (const x of [-.292,.293]) {
        cylinder(mount,x,-.174,.272,.018,.11,steel,16);
        cylinder(mount,x,-.124,.272,.025,.013,brass,20);
      }
      const lens = new THREE.Group();
      lens.position.set(-.395,.4,.216);
      lens.rotation.y = -.38;
      group.add(lens);
      for (const [z,r,t,m] of [[-.083,.198,.021,black],[-.046,.19,.012,steel],[0,.196,.02,brass],[.018,.171,.007,iron]]) {
        ring(lens, 0, 0, z, r, t, m);
      }
      turned(lens, [[.202,-.083],[.202,0],[.167,0],[.167,-.083]], 0,0,0,black).rotation.x = Math.PI / 2;
      const filter = material(0x78958a,.09,.32,{transparent:true,opacity:.29,envMapIntensity:1.6,side:THREE.DoubleSide,depthWrite:false});
      mesh(lens,new THREE.CircleGeometry(.168,48),0,0,.009,filter,false);
      cylinder(group, -.395, .14, .18, .03, .17, brass);
      cylinder(group, -.395, .106, .18, .062,.033,steel);
    },
    motion(group) {
      climbingBoard(group, 1.03, 1.32, -.10, 0,
        [[-.28,.32,.171,blue],[.17,.5,.14,blue],[-.19,.81,.185,red],[.22,1.09,.16,red]]);
      for (const x of [-.39, .38]) {
        tube(group, [[x, .05, .18], [x, .33, .21], [x * .78, .59, .27], [x * .55, .76, .12]], .018, brass);
        cylinder(group,x,.04,.18,.065,.08,steel);
      }
      ring(group, 0, .89, .17, .24, .011, steel);
    },
    research(group) {
      for (let depth = 1; depth < 3; depth++) {
        const plate = new THREE.Group();
        plate.position.set((depth - 1) * .10, .51 + depth * .05, (depth - 1) * -.18);
        plate.rotation.y = .11;
        group.add(plate);
        casing(plate, 0, 0, -.04, .86, .85, .05,.016, black);
        for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) {
          const value = (col * 3 + row * 7 + col * row + depth) % 4;
          box(plate, (col - 2) * .142, (row - 2) * .142, 0, .133, .133, .034 + .012 * value, [steel,iron,ivory,red][value]);
        }
      }
    },
    crux(group) {
      climbingBoard(group, 1.07, 1.16, -.032, -.27,
        [[-.25,.24,.174,ivory],[.24,.46,.168,red],[-.07,.69,.14,ivory],[.24,.89,.149,red],[-.21,1.055,.17,ivory]]);
      group.userData.route = [[-.36,.10,.278],[-.25,.26,.236],[.24,.485,.187],[-.07,.713,.104],[.24,.911,.06],[-.21,1.062,.03]];
      for (const [x,y,z] of group.userData.route.slice(1)) {
        barrel(group,x,y,z-.046,.012,.092,stock.iron,12);
        barrel(group,x,y,z,.02,.013,brass,12);
      }
      tube(group,group.userData.route,.009,red,44);
    },
    counts(group) {
      casing(group, 0, .055, 0, .98, .11, .56, .029, iron);
      casing(group, 0, .11, 0, .94, .016, .52, .007, brass);
      turned(group, [[.18,0],[.18,.016],[.16,.024],[.16,.04],[.1,.05],[.07,.076],
        [.062,.11],[.064,.127],[.047,.138],[.042,.52],[.066,.551],[.066,.604],[0,.604]],0,.118,0,brass);
      for (const h of [.26,.284,.62]) cylinder(group,0,h,0,.056,.011,iron,36);
      const beam = new THREE.Group();
      beam.position.y = .72;
      beam.userData.articulated = true;
      group.add(beam);
      group.userData.scaleBeam = beam;
      group.userData.trays = [];
      casing(beam, 0, 0, 0, .81, .046, .048,.009, brass);
      casing(beam, 0, 0, .025, .75, .013, .003, .001, iron);
      for (const x of [-.37,.37]) {
        screw(beam,x,0,.027,.023);
        const pan = new THREE.Group();
        pan.userData.articulated = true;
        pan.position.x = x;
        beam.add(pan);
        group.userData.trays.push(pan);
        for (let i = 0; i < 3; i++) {
          const a = i * Math.PI * 2 / 3;
          tube(pan, [[0,0,0],[.18*Math.sin(a),-.293,-.18*Math.cos(a)]], .0045, brass, 2);
        }
        turned(pan,[[0,0],[.08,0],[.128,.01],[.17,.035],[.19,.058],[.19,.067],
          [.178,.067],[.159,.044],[.123,.025],[.08,.017],[0,.017]],0,-.35,0,steel);
        ring(pan,0,-.286,0,.188,.005,brass).rotation.x = Math.PI / 2;
        const mass = turned(pan,[[0,0],[.084,0],[.092,.008],[.092,.022],[.08,.031],[.074,.102],
          [.065,.114],[.032,.12],[.032,.135],[.048,.141],[.048,.16],[.044,.164],[0,.164]],0,-.333,0,x<0?iron:brass);
        mass.scale.y = x < 0 ? 1 : .78;
        batch(pan);
      }
      batch(beam);
      barrel(group,0,.72,.035,.056,.068,steel);
      screw(group,0,.72,.072,.027);
      ring(group, 0, .79, 0, .073, .013, steel);
    },
    rendering(group) {
      group.userData.renderSurfaces = [];
      for (let i = 0; i < 3; i++) {
        const x = (i-1)*.37, h = i === 1 ? .31 : .07;
        const tone = [steel, red, ivory][i].clone();
        tone.emissive.set([0x1b74aa, 0xb04121, 0xffab6a][i]);
        tone.emissiveIntensity = 0;
        group.userData.renderSurfaces.push(tone);
        tone.roughness = [.37, .64, .81][i];
        casing(group,x,h/2,-.045,.355,h,.53,.014,black);
        cylinder(group,x,h+.009,0,.166,.018,brass,48);
        // The same turned silhouette exposes highlights, halftone and contour shading.
        turned(group,[[0,0],[.148,0],[.148,.019],[.14,.03],[.131,.032],[.138,.049],
          [.12,.075],[.093,.094],[.078,.12],[.06,.17],[.048,.225],[.05,.275],
          [.069,.306],[.112,.319],[.119,.33],[.113,.346],[.072,.36],[.063,.369],
          [.092,.394],[.108,.417],[.12,.45],[.124,.48],[.12,.511],[.108,.542],
          [.088,.568],[.062,.587],[.032,.6],[0,.604]],x,h+.018,0,tone,56);
      }
    },
    vision(group) {
      casing(group,0,.344,0,1.054,.603,.415,.063,black);
      casing(group,0,.097,0,1.066,.082,.428,.035,steel);
      casing(group,0,.612,0,1.066,.156,.428,.04,steel);
      casing(group,0,.536,0,1.06,.013,.421,.006,iron);
      for (const x of [-.38,.38]) cylinder(group,x,.028,0,.074,.056,stock.rubber);
      casing(group,.38,.332,.195,.233,.428,.141,.061,stock.rubber);
      for (let i = 0; i < 12; i++) box(group,.398,.177+i*.028,.265,.106,.007,.007,black,false);
      casing(group,-.12,.444,.211,.53,.471,.083,.039,iron);
      const housing = new THREE.Shape();
      housing.moveTo(-.215,0);
      housing.lineTo(-.104,.176);
      housing.lineTo(.104,.176);
      housing.lineTo(.215,0);
      housing.closePath();
      mesh(group,new THREE.ExtrudeGeometry(housing,{depth:.373,bevelSize:.012,bevelThickness:.014,bevelSegments:3}),-.12,.675,-.173,steel);
      casing(group,-.12,.753,.22,.235,.094,.034,.011,black);
      casing(group,-.12,.753,.239,.174,.056,.009,.004,glass);
      for (const x of [-.395,.339]) {
        cylinder(group,x,.708,0,.107,.038,iron,40);
        cylinder(group,x,.744,0,.097,.05,steel,48);
        cylinder(group,x,.775,0,.075,.014,black,40);
        for (let i=0;i<36;i++) {
          const a=i*Math.PI/18;
          box(group,x+.097*Math.sin(a),.744,.097*Math.cos(a),.005,.038,.006,iron,false).rotation.y=a;
        }
      }
      cylinder(group,.198,.712,.11,.046,.044,black);
      cylinder(group,.198,.746,.11,.036,.024,red);
      casing(group,.322,.614,.219,.201,.089,.019,.008,black);
      casing(group,.322,.614,.231,.153,.065,.008,.004,glass);
      for (const [z,r,length,tone] of [[.269,.265,.046,steel],[.314,.241,.049,black],
        [.346,.237,.015,brass],[.415,.217,.131,stock.rubber],[.49,.222,.019,steel],
        [.525,.214,.054,black],[.563,.218,.028,iron],[.58,.215,.012,steel]]) {
        barrel(group,-.12,.42,z,r,length,tone,64);
      }
    }
  };
}
const builders = objects();
const mark = {
  optics: '01 / OPTICS',
  motion: '02 / MOTION',
  research: '03 / FITS',
  crux: '04 / CRUX',
  counts: '05 / VERDICT',
  rendering: '06 / SHADERS',
  vision: '07 / IMAGE'
};

export function makeExhibit(id) {
  const root = new THREE.Group();
  const plinth = new THREE.Group();
  const work = new THREE.Group();
  root.add(plinth, work);
  const broad = id === 'counts' || id === 'rendering';
  const w = broad ? 1.43 : 1.26;
  casing(plinth, 0, -.048, 0, w, .096, .92,.016, stock.steel);
  casing(plinth, 0, -.34, 0, w-.15, .51, .85, .024, stock.black);
  casing(plinth, 0, -.125, 0, w-.12, .044, .865,.011, stock.rubber);
  casing(plinth,0,-.36,.428,.789,.189,.019,.009,stock.steel);
  plaque(plinth, mark[id], -.36, .69);
  for (const side of [-1, 1]) {
    screw(plinth,side*.367,-.36,.439,.013);
    for (let j=0;j<7;j++) box(plinth,side*.471,-.239-j*.034,.426,.082,.014,.004,stock.rubber,false);
  }
  builders[id](work);
  batch(plinth);
  return { id, root, plinth, work };
}
