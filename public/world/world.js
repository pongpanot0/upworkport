import * as THREE from 'three';

const BOARD_THEMES = {
  white: {
    background: 0xecebe7,
    ambient: [0xffffff, 0xc8c4bc, 1.72],
    key: [0xffffff, 1.95],
    materials: {
      mask: { color: 0xffffff, roughness: 0.87 },
      edge: { color: 0xe4e3df, roughness: 0.96 },
      bench: { color: 0xe4e3df, roughness: 1 },
      chip: { color: 0x0f0f0f, roughness: 0.9, flatShading: true },
      red: { color: 0xc41e16, roughness: 0.74, flatShading: true },
      steel: { color: 0x898983, roughness: 0.65, flatShading: true },
      trim: { color: 0x393936, roughness: 0.95 },
      trace: { color: 0x0f0f0f, unlit: true },
      ticks: { color: 0xc9c9c6, unlit: true },
      pad: { color: 0xa7a7a1, unlit: true },
      headlight: { color: 0xffffff, unlit: true },
      heading: { color: 0x0f0f0f, unlit: true, transparent: true, opacity: 0, depthWrite: false },
      pulse: { color: 0xe94b3f, unlit: true },
    },
    print: {
      chipInk: '#fff', chipRule: 'rgba(255,255,255,.55)',
      sticker: '#fbfaf6', stickerRule: '#1e1e1e', stickerInk: '#252523',
      bus: '#343431', arrows: '#575753',
    },
    traceHeight: 0.012,
    j1: { fingerY: 0.1, idle: 0x7b110c, lit: 0xffd7af, emission: 0xc41e16, off: 0x000000 },
  },
  black: {
    background: 0x0c0c0d,
    ambient: [0xf4f3f0, 0xbabcc0, 1.32],
    key: [0xffe6cc, 2.55],
    rim: [0xe0e9ff, 0.72],
    materials: {
      mask: { color: 0x121315, roughness: 0.9 },
      edge: { color: 0x242528, roughness: 0.81 },
      bench: { color: 0x0c0c0d, roughness: 1 },
      chip: { color: 0x1c1d20, roughness: 0.77, flatShading: true },
      red: { color: 0xc41e16, roughness: 0.78, flatShading: true },
      steel: { color: 0x898983, roughness: 0.65, flatShading: true },
      trim: { color: 0x18191b, roughness: 0.87 },
      trace: { color: 0x575a60, roughness: 0.6, metalness: 0.2 },
      ticks: { color: 0xf2f0ea, unlit: true },
      pad: { color: 0xc9a24a, roughness: 0.48, metalness: 0.55 },
      bore: { color: 0x0c0c0d, unlit: true },
      roverStripe: { color: 0xe4e3df, roughness: 0.96 },
      roverLens: { color: 0x0f0f0f, unlit: true },
      headlight: { color: 0xffffff, unlit: true },
      heading: { color: 0xf2f0ea, unlit: true, transparent: true, opacity: 0, depthWrite: false },
      pulse: { color: 0xe94b3f, unlit: true },
    },
    print: {
      chipInk: '#f2f0ea', chipRule: 'rgba(242,240,234,.55)',
      sticker: '#fbfaf6', stickerRule: '#1e1e1e', stickerInk: '#252523',
      bus: '#f2f0ea', arrows: '#f2f0ea', footprint: '#f2f0ea',
    },
    traceHeight: 0.022,
    chipBevel: 0.065,
    plating: true,
    j1: { fingerY: 0.25, idle: 0x7b110c, lit: 0xffd18a, emission: 0xc41e16, off: 0x000000 },
  },
};
const HALF_WIDTH = 18;
const HALF_DEPTH = 16;
const BOARD_BOTTOM = -0.72;
const FRAME_MARGIN = 16;
const ROVER_RADIUS = 1.05;
const OPEN_DISTANCE = 1.65;
const RELEASE_DISTANCE = 2.35;
const REVEAL_SECONDS = 2.4;
const ARRIVAL_SECONDS = 1.6;
const START_X = -13.6;
const START_Z = 12.55;
const ENTRY_X = -HALF_WIDTH - 3.5;
const ENTRY_Z = 12.35;

// Station positions, docks and copper share the same board coordinates.
const STATIONS = [
  { id: 'start', code: 'P1', label: 'START', x: -11, z: 10.1, w: 4.6, d: 2.5,
    dock: [START_X, START_Z] },
  { id: 'samnuan', code: 'U1', label: 'SAMNUAN', status: 'LIVE · samnuan.com', x: -2.1, z: 8.6, w: 8.2, d: 5,
    dock: [-2.1, 12.55] },
  { id: 'golfmigo', code: 'U2', label: 'GOLFMIGO', status: 'BETA · iOS + Android', x: 9, z: 8.6, w: 8.2, d: 5,
    dock: [9, 12.55] },
  { id: 'also-built', code: 'U3', label: 'ALSO BUILT', th: 'งานอื่น ๆ', x: 9, z: 2.1, w: 5.8, d: 4,
    dock: [9, -1.35] },
  { id: 'track-record', code: 'U4', label: 'TRACK RECORD', th: 'ประวัติการทำงาน', x: -4.3, z: -5.2, w: 6.6, d: 4,
    dock: [-4.3, -1.75] },
  { id: 'contact', code: 'J1', label: 'START A PROJECT', th: 'เริ่มโปรเจกต์', x: -4.3, z: -14.4, w: 7.4, d: 3.2,
    dock: [-4.3, -11.35] },
];

const ROAD_BENDS = [
  [],
  [],
  [[13.72, 12.55], [15.42, 10.85], [15.42, 0.35], [13.72, -1.35]],
  [[-3.9, -1.35]],
  [[-11.1, -1.75], [-12.7, -3.35], [-12.7, -9.75], [-11.1, -11.35]],
];
const ROAD_LEGS = ROAD_BENDS.map((bends, i) => [STATIONS[i].dock, ...bends, STATIONS[i + 1].dock]);
const ROAD_END = [-4.3, -13.15];
const ROAD = [[-HALF_WIDTH + 0.12, ENTRY_Z], STATIONS[0].dock,
  ...ROAD_LEGS.flatMap(leg => leg.slice(1)), ROAD_END];
const API_BUS = [[-2.1, 6.1], [-2.1, 4.45], [1.95, 4.45], [4.3, 2.1], [6.25, 2.1]];
const VISION_TRACE = [[9, 6.1], [9.9, 5.2], [12.15, 5.2], [13.45, 3.9], [13.45, -1.35]];
const TITLE = { x: -11.7, z: 5.75, w: 9.9, d: 4.85 };
const PULSE_SECONDS = 1.35;

function bounds(station, padding = 0) {
  return {
    left: station.x - station.w / 2 - padding,
    right: station.x + station.w / 2 + padding,
    front: station.z - station.d / 2 - padding,
    back: station.z + station.d / 2 + padding,
  };
}

function distanceToPackage(x, z, station) {
  return Math.hypot(Math.max(0, Math.abs(x - station.x) - station.w / 2),
    Math.max(0, Math.abs(z - station.z) - station.d / 2));
}

function dock(station) {
  const [x, z] = station.dock;
  return { x, z };
}

function pushOut(position, station) {
  const box = bounds(station);
  const nearestX = THREE.MathUtils.clamp(position.x, box.left, box.right);
  const nearestZ = THREE.MathUtils.clamp(position.z, box.front, box.back);
  const dx = position.x - nearestX;
  const dz = position.z - nearestZ;
  const distance = Math.hypot(dx, dz);
  if (distance >= ROVER_RADIUS) return;
  if (distance > 0.0001) {
    const push = (ROVER_RADIUS - distance) / distance;
    position.x += dx * push;
    position.z += dz * push;
    return;
  }
  const exits = [
    [position.x - box.left, 'x', box.left - ROVER_RADIUS],
    [box.right - position.x, 'x', box.right + ROVER_RADIUS],
    [position.z - box.front, 'z', box.front - ROVER_RADIUS],
    [box.back - position.z, 'z', box.back + ROVER_RADIUS],
  ];
  exits.sort(([a], [b]) => a - b);
  const [, axis, value] = exits[0];
  position[axis] = value;
}

// A visibility graph of package corners keeps tap-to-drive clear of every package.
function routeTo(position, target) {
  const boxes = STATIONS.map(station => bounds(station, ROVER_RADIUS + 0.23));
  const nodes = [{ x: position.x, z: position.z }, target];
  for (const { left, right, front, back } of boxes) {
    nodes.push({ x: left, z: front }, { x: right, z: front },
      { x: left, z: back }, { x: right, z: back });
  }
  function clear(from, to) {
    return boxes.every(box => {
      let enter = 0;
      let exit = 1;
      for (const [axis, low, high] of [['x', box.left, box.right], ['z', box.front, box.back]]) {
        const start = from[axis];
        const delta = to[axis] - start;
        // Test the open interior so paths can run along a clearance edge.
        if (Math.abs(delta) < 1e-8) {
          if (start <= low + 1e-6 || start >= high - 1e-6) return true;
          continue;
        }
        const first = (low + 1e-6 - start) / delta;
        const last = (high - 1e-6 - start) / delta;
        enter = Math.max(enter, Math.min(first, last));
        exit = Math.min(exit, Math.max(first, last));
        if (enter >= exit) return true;
      }
      // A manually driven rover can start just inside the clearance margin.
      // Its first segment may leave that margin if it stays outside the package.
      if (from === nodes[0] && enter <= 0 && exit < 1) {
        const left = box.left + ROVER_RADIUS + 0.23;
        const right = box.right - ROVER_RADIUS - 0.23;
        const front = box.front + ROVER_RADIUS + 0.23;
        const back = box.back - ROVER_RADIUS - 0.23;
        const nx = from.x - THREE.MathUtils.clamp(from.x, left, right);
        const nz = from.z - THREE.MathUtils.clamp(from.z, front, back);
        // The nearest point's outward normal separates this segment from the obstacle.
        return Math.hypot(nx, nz) >= ROVER_RADIUS - 1e-6
          && nx * (to.x - from.x) + nz * (to.z - from.z) >= 0;
      }
      return false;
    });
  }

  const cost = nodes.map(() => Infinity);
  const previous = nodes.map(() => -1);
  const visited = new Set();
  cost[0] = 0;
  while (!visited.has(1)) {
    const index = cost.reduce((best, value, i) =>
      !visited.has(i) && value < (cost[best] ?? Infinity) ? i : best, -1);
    if (index === -1) return [];
    visited.add(index);
    nodes.forEach((node, i) => {
      if (visited.has(i)) return;
      const distance = Math.hypot(node.x - nodes[index].x, node.z - nodes[index].z);
      if (cost[index] + distance < cost[i] && clear(nodes[index], node)) {
        cost[i] = cost[index] + distance;
        previous[i] = index;
      }
    });
  }
  const path = [];
  for (let index = 1; index !== 0; index = previous[index]) path.unshift(nodes[index]);
  return path;
}

export function createWorld(canvas, {
  theme = 'white',
  mast = null,
  header = null,
  stationPanel = null,
  tourControl = null,
  onInspect = () => {},
  onDepart = () => {},
  onUnavailable = () => {},
  onPhase = () => {},
  onManualInput = () => {},
  onOverviewChange = () => {},
} = {}) {
  const palette = BOARD_THEMES[theme === 'white' ? 'white' : 'black'];
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(palette.background);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 150);
  scene.add(new THREE.HemisphereLight(...palette.ambient));
  const sun = new THREE.DirectionalLight(...palette.key);
  sun.position.set(-20, 34, -10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -29, right: 29, top: 27, bottom: -27, far: 78 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.045;
  sun.shadow.bias = -0.0003;
  scene.add(sun);
  if (palette.rim) {
    const rim = new THREE.DirectionalLight(...palette.rim);
    rim.position.set(12, 9, 22);
    scene.add(rim);
  }

  const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
  const planeGeometry = new THREE.PlaneGeometry(1, 1);
  const materials = Object.fromEntries(Object.entries(palette.materials).map(([name, { unlit, ...options }]) => {
    const Material = unlit ? THREE.MeshBasicMaterial : THREE.MeshStandardMaterial;
    return [name, new Material(options)];
  }));
  const contacts = palette.plating ? materials.pad : materials.steel;

  function box(parent, material, x, y, z, w, h, d, shadow = false) {
    const mesh = new THREE.Mesh(boxGeometry, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.castShadow = shadow;
    mesh.receiveShadow = material === materials.mask || material === materials.edge;
    parent.add(mesh);
    return mesh;
  }

  function batch(geometry, material, data, shadow = false) {
    const parts = new THREE.InstancedMesh(geometry, material, data.length);
    const transform = new THREE.Object3D();
    data.forEach(([x, y, z, w, h, d, yaw = 0], index) => {
      transform.position.set(x, y, z);
      transform.scale.set(w, h, d);
      transform.rotation.y = yaw;
      transform.updateMatrix();
      parts.setMatrixAt(index, transform.matrix);
    });
    parts.castShadow = shadow;
    scene.add(parts);
    return parts;
  }

  function printTexture(width, height, paint) {
    const surface = document.createElement('canvas');
    surface.width = width;
    surface.height = height;
    paint(surface.getContext('2d'));
    const texture = new THREE.CanvasTexture(surface);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    return texture;
  }

  function print(parent, texture, x, y, z, w, d) {
    const material = new THREE.MeshBasicMaterial({
      map: texture, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
    });
    const face = new THREE.Mesh(planeGeometry, material);
    face.rotation.x = -Math.PI / 2;
    face.position.set(x, y, z);
    face.scale.set(w, d, 1);
    parent.add(face);
    return face;
  }

  box(scene, materials.edge, 0, -0.44, 0, 36, 0.56, 32, true);
  box(scene, materials.mask, 0, -0.08, 0, 36, 0.16, 32);
  const bench = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), materials.bench);
  bench.rotation.x = -Math.PI / 2;
  bench.position.y = -0.75;
  bench.receiveShadow = true;
  scene.add(bench);

  const roads = [];
  const secondary = [];
  const pads = [];
  const holes = [];
  const pins = [];
  function copper(points, width, pool, y) {
    points.slice(1).forEach(([x, z], index) => {
      const [fromX, fromZ] = points[index];
      pool.push([(x + fromX) / 2, y, (z + fromZ) / 2, width, palette.traceHeight,
        Math.hypot(x - fromX, z - fromZ) + width * 0.45, Math.atan2(x - fromX, z - fromZ)]);
    });
  }
  copper(ROAD, 0.28, roads, 0.014);
  STATIONS.slice(0, -1).forEach(station => {
    copper([[station.x, station.z], [station.x, station.dock[1]]], 0.19, roads, 0.014);
  });
  for (const offset of [-0.105, 0.105]) {
    copper(API_BUS.map(([x, z]) => [x + offset, z + offset]), 0.066, roads, 0.014);
  }
  copper(VISION_TRACE, 0.11, roads, 0.014);

  for (const x of [-16.7, 16.7]) {
    for (const z of [-14.6, 14.6]) {
      pads.push([x, 0.011, z, 1.08, 0.02, 1.08]);
      holes.push([x, 0.029, z, 0.7, 0.025, 0.7]);
    }
  }
  if (palette.plating) {
    // Exposed vias at bus bends and round test pads beside the main route.
    for (const [x, z] of [API_BUS[2], VISION_TRACE[2], VISION_TRACE[3]]) {
      pads.push([x, 0.024, z, 0.26, 0.016, 0.26]);
      holes.push([x, 0.031, z, 0.11, 0.008, 0.11]);
    }
    for (const [x, z] of [[-6.55, 10.95], [13.45, -1.35]]) {
      pads.push([x, 0.024, z, 0.33, 0.02, 0.33]);
    }
  }
  for (let x = -15; x <= 15; x++) {
    secondary.push([x, 0.019, 15.45, 0.04, 0.01, x % 5 === 0 ? 0.38 : 0.19]);
    secondary.push([x, 0.019, -15.45, 0.04, 0.01, x % 5 === 0 ? 0.38 : 0.19]);
  }
  for (let z = -13; z <= 13; z++) {
    for (const x of [-17.5, 17.5]) secondary.push([x, 0.019, z, 0.22, 0.01, 0.04]);
  }
  const connector = materials.red.clone();
  const contactLight = new THREE.MeshBasicMaterial({ color: palette.j1.idle });
  const bodies = [];

  function fitText(ctx, line, x, y, size, maxWidth, font) {
    ctx.font = font(size);
    const measured = ctx.measureText(line).width;
    if (measured > maxWidth) ctx.font = font(size * maxWidth / measured);
    ctx.fillText(line, x, y);
  }

  function faceTexture(w, d, paint) {
    const scale = 104;
    return printTexture(Math.round(w * scale), Math.round(d * scale), ctx => {
      ctx.scale(ctx.canvas.width / w, ctx.canvas.height / d);
      paint(ctx, w, d);
    });
  }

  function chipLabel(station, w, d, lang) {
    return faceTexture(w, d, ctx => {
      const edge = Math.min(w, d) * 0.105;
      const rule = edge + 0.59;
      ctx.fillStyle = palette.print.chipInk;
      ctx.textBaseline = 'middle';
      ctx.beginPath();
      ctx.arc(edge + 0.105, edge + 0.18, 0.07, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '600 0.35px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(station.code, w - edge, edge + 0.18);
      ctx.fillStyle = palette.print.chipRule;
      ctx.fillRect(edge, rule, w - 2 * edge, 0.022);
      ctx.fillStyle = palette.print.chipInk;
      ctx.textAlign = 'center';
      const isTall = d > w * 1.2;
      const label = lang === 'th' && station.th ? station.th : station.label;
      const portraitLines = {
        'ALSO BUILT': ['ALSO', 'BUILT'],
        'TRACK RECORD': ['TRACK', 'RECORD'],
        'START A PROJECT': ['START A', 'PROJECT'],
      };
      const lines = isTall ? portraitLines[label] || [label] : [label];
      const center = (d + rule) / 2;
      lines.forEach((line, i) => fitText(ctx, line, w / 2,
        center + (i - (lines.length - 1) / 2) * 0.84 - (station.status ? 0.53 : 0), 0.94,
        w - 2 * edge, size => `800 ${size}px Arial, sans-serif`));
      if (station.status) {
        const status = lang === 'th' ? station.status.replace('LIVE', 'ใช้งานจริง').replace('BETA', 'เบตา') : station.status;
        const statusLines = isTall ? status.split(' · ') : [status];
        statusLines.forEach((line, i) => fitText(ctx, line, w / 2, center + 0.6 + i * 0.67, 0.54,
          w - 2 * edge, size => `600 ${size}px Arial, sans-serif`));
      }
    });
  }

  function bevelChip(w, h, d, bevel) {
    const x = w / 2 - bevel;
    const z = d / 2 - bevel;
    const shape = new THREE.Shape();
    shape.moveTo(-x, -z);
    shape.lineTo(x, -z);
    shape.lineTo(x, z);
    shape.lineTo(-x, z);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: h - 2 * bevel, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1,
    }).rotateX(-Math.PI / 2).translate(0, bevel - h / 2, 0);
  }

  const packages = STATIONS.map((station, index) => {
    const group = new THREE.Group();
    group.position.set(station.x, 0, station.z);
    scene.add(group);
    const isContact = station.code === 'J1';
    const height = index === 0 ? 0.29 : isContact ? 0.54 : 0.64;
    box(group, isContact ? connector : materials.trim, 0, 0.14, 0,
      station.w + 0.06, 0.2, station.d + 0.06, true);
    const body = box(group, isContact ? connector : materials.chip, 0, 0.23 + height / 2,
      isContact ? 0.19 : 0, station.w, height, isContact ? station.d - 0.38 : station.d, true);
    if (!isContact && palette.chipBevel) {
      body.geometry = bevelChip(station.w, height, station.d, palette.chipBevel);
      body.scale.setScalar(1);
    }
    bodies.push(body);
    const count = Math.round(station.w * 1.4);
    for (let pin = 0; pin < count; pin++) {
      const x = station.x + (pin / (count - 1) - 0.5) * (station.w - 0.75);
      if (isContact) {
        // Contact fingers sit in the edge slot and on the inward-facing landing pads.
        box(group, contacts, x - station.x, palette.j1.fingerY, -station.d / 2 + 0.09, 0.21, 0.13, 0.35);
        box(group, contacts, x - station.x, 0.052, station.d / 2 + 0.27, 0.19, 0.09, 0.67);
      } else {
        for (const side of [-1, 1]) {
          const z = station.z + side * (station.d / 2 + 0.13);
          pins.push([x, 0.10, z, 0.17, 0.13, 0.59]);
          pins.push([x, 0.21, z - side * 0.19, 0.17, 0.24, 0.14]);
          pads.push([x, 0.016, z + side * 0.21, 0.23, 0.02, 0.39]);
        }
      }
    }
    if (isContact) {
      box(group, materials.trim, 0, 0.038, -station.d / 2 + 0.1, station.w - 0.24, 0.076, 0.31);
      for (const x of [-station.w / 2 + 0.22, station.w / 2 - 0.22]) {
        box(group, connector, x, 0.4, -station.d / 2 + 0.01, 0.44, 0.8, 0.38, true);
      }
      box(group, contactLight, 0, 0.814, -station.d / 2 + 0.5, station.w - 0.68, 0.022, 0.10);
    }
    const w = station.w * 0.96;
    const d = station.d * (isContact ? 0.85 : 0.94);
    const textures = Object.fromEntries(['en', 'th'].map(lang => [lang,
      [chipLabel(station, w, d, lang), chipLabel(station, d, w, lang)]]));
    const face = print(group, textures.en[0], 0, 0.237 + height, isContact ? 0.19 : 0, w, d);
    return { group, body, station, face, w, d, textures };
  });

  function titleTexture(w, d, lang, tall) {
    return faceTexture(w, d, ctx => {
      const margin = tall ? 0.31 : 0.38;
      const left = margin + 0.23;
      ctx.fillStyle = palette.print.sticker;
      ctx.fillRect(0, 0, w, d);
      ctx.strokeStyle = palette.print.stickerRule;
      ctx.lineWidth = 0.042;
      ctx.strokeRect(margin, margin, w - 2 * margin, d - 2 * margin);
      ctx.fillStyle = palette.print.stickerInk;
      ctx.textBaseline = 'middle';
      ctx.font = '600 0.34px monospace';
      ctx.fillText('PS-2022', left, tall ? 1.1 : 0.86);
      ctx.fillRect(left, tall ? 1.7 : 1.22, w - 2 * left, 0.028);
      const name = tall ? ['Pongpanot', 'Samarkkarn'] : ['Pongpanot Samarkkarn'];
      name.forEach((line, i) => fitText(ctx, line, left, (tall ? 2.65 : 2.05) + i * 0.91,
        0.97, w - 2 * left, size => `800 ${size}px Arial, sans-serif`));
      const pitch = lang === 'th'
        ? (tall ? ['ผมพัฒนาโปรดักต์ครบวงจร', 'ด้วยตัวคนเดียว ตั้งแต่', 'API ฐานข้อมูล เว็บไซต์', 'ไปจนถึง iOS และ Android']
          : ['ผมพัฒนาโปรดักต์ครบวงจรด้วยตัวคนเดียว', 'ตั้งแต่ API ฐานข้อมูล เว็บไซต์ ไปจนถึง iOS และ Android'])
        : (tall ? ['Whole products,', 'one engineer:', 'API, database, web,', 'iOS and Android.']
          : ['Whole products, one engineer:', 'API, database, web, iOS and Android.']);
      pitch.forEach((line, i) => fitText(ctx, line, left, (tall ? 5.13 : 3.16) + i * (tall ? 0.83 : 0.62),
        tall ? 0.49 : 0.48, w - 2 * left, size => `600 ${size}px Arial, sans-serif`));
    });
  }

  const titleTextures = Object.fromEntries(['en', 'th'].map(lang => [lang, [
    titleTexture(TITLE.w, TITLE.d, lang, false), titleTexture(TITLE.d, TITLE.w, lang, true),
  ]]));
  const title = print(scene, titleTextures.en[0], TITLE.x, 0.033, TITLE.z, TITLE.w, TITLE.d);

  const busLabels = [
    { label: 'API · PostgreSQL', landscape: [-0.3, 3.74], portrait: [-3.25, 3.2] },
    { label: 'C++ vision core', landscape: [11.2, 4.50], portrait: [14.19, 2.43] },
  ].map(({ label, landscape, portrait }) => {
    const w = 4.7;
    const d = 0.68;
    const texture = faceTexture(w, d, ctx => {
      ctx.fillStyle = palette.print.bus;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, label, w / 2, d / 2, 0.55, w, size => `700 ${size}px Arial, sans-serif`);
    });
    const face = print(scene, texture, landscape[0], 0.034, landscape[1], w, d);
    return { face, landscape, portrait };
  });

  // Direction arrows and footprint outlines are printed directly on the substrate.
  const silk = printTexture(2304, 2048, ctx => {
    ctx.scale(64, 64);
    ctx.translate(18, 16);
    ctx.strokeStyle = palette.print.arrows;
    ctx.lineWidth = 0.065;
    for (const [x, z, direction] of [[-6.5, 12.55, 1], [3.6, 12.55, 1], [4.5, -1.35, -1],
      [-8, -1.75, -1], [-8, -11.35, 1]]) {
      ctx.beginPath();
      ctx.moveTo(x - 0.36 * direction, z + 0.52);
      ctx.lineTo(x + 0.36 * direction, z + 0.52);
      ctx.lineTo(x + 0.1 * direction, z + 0.33);
      ctx.moveTo(x + 0.36 * direction, z + 0.52);
      ctx.lineTo(x + 0.1 * direction, z + 0.71);
      ctx.stroke();
    }
    if (palette.print.footprint) {
      ctx.strokeStyle = palette.print.footprint;
      ctx.lineWidth = 0.055;
      for (const station of STATIONS) {
        const { left, right, front, back } = bounds(station, 0.48);
        const boardFront = Math.max(front, -HALF_DEPTH + 0.06);
        ctx.strokeRect(left, boardFront, right - left, back - boardFront);
      }
    }
  });
  print(scene, silk, 0, 0.033, 0, 36, 32);
  batch(boxGeometry, materials.trace, roads);
  batch(boxGeometry, materials.ticks, secondary);
  batch(boxGeometry, contacts, pins, true);
  const ringGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 16);
  batch(ringGeometry, materials.pad, pads);
  batch(ringGeometry, materials.bore ?? materials.trace, holes);

  const pulseGeometry = new THREE.SphereGeometry(0.14, 10, 6);
  const approach = ROAD_LEGS.slice(3).flatMap(leg => leg.slice(1));
  const pulses = [ROAD, [...API_BUS, [9, 2.1], STATIONS[3].dock, ...approach, ROAD_END],
    [...VISION_TRACE, STATIONS[3].dock, ...approach, ROAD_END]].map(points => {
    const curve = new THREE.CurvePath();
    points.slice(1).forEach(([x, z], i) => {
      const [fromX, fromZ] = points[i];
      curve.add(new THREE.LineCurve3(new THREE.Vector3(fromX, 0.08, fromZ), new THREE.Vector3(x, 0.08, z)));
    });
    const mesh = new THREE.Mesh(pulseGeometry, materials.pulse);
    mesh.visible = false;
    scene.add(mesh);
    return { curve, mesh };
  });

  const rover = new THREE.Group();
  rover.visible = false;
  rover.position.set(ENTRY_X, -0.75, ENTRY_Z);
  rover.rotation.y = Math.PI / 2;
  rover.scale.setScalar(1.32);
  scene.add(rover);
  const chassis = new THREE.Shape();
  chassis.moveTo(-0.60, 0.70);
  chassis.lineTo(0.60, 0.70);
  chassis.lineTo(0.60, 0.15);
  chassis.lineTo(0.23, -0.68);
  chassis.lineTo(-0.23, -0.68);
  chassis.lineTo(-0.60, 0.15);
  chassis.closePath();
  const shell = new THREE.Mesh(
    new THREE.ExtrudeGeometry(chassis, { depth: 0.28, bevelEnabled: false }), materials.red);
  shell.rotation.x = -Math.PI / 2;
  shell.position.y = 0.21;
  shell.castShadow = true;
  rover.add(shell);
  box(rover, materials.red, 0, 0.53, -0.24, 0.84, 0.20, 0.64, true);
  box(rover, materials.chip, 0, 0.645, -0.19, 0.50, 0.045, 0.45);
  box(rover, materials.roverStripe ?? materials.edge, 0, 0.675, -0.19, 0.36, 0.028, 0.12);
  box(rover, materials.roverLens ?? materials.trace, 0, 0.43, 0.65, 0.48, 0.15, 0.13);
  box(rover, materials.headlight, 0, 0.486, 0.69, 0.36, 0.055, 0.09);
  box(rover, materials.trim, 0, 0.29, 0.70, 0.29, 0.16, 0.17);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 6), materials.steel);
  tip.rotation.x = Math.PI / 2;
  tip.position.set(0, 0.27, 0.91);
  tip.castShadow = true;
  rover.add(tip);
  const tire = new THREE.CylinderGeometry(0.235, 0.235, 0.2, 10);
  const hub = new THREE.CylinderGeometry(0.107, 0.107, 0.024, 8);
  for (const side of [-1, 1]) {
    for (const [x, z] of [[0.60, -0.43], [0.39, 0.39]]) {
      const wheel = new THREE.Mesh(tire, materials.chip);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(side * x, 0.235, z);
      wheel.castShadow = true;
      rover.add(wheel);
      const cap = new THREE.Mesh(hub, materials.steel);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(side * (x + 0.104), 0.235, z);
      rover.add(cap);
    }
  }

  const chevron = new THREE.Shape();
  chevron.moveTo(-0.36, 0.21);
  chevron.lineTo(0, -0.24);
  chevron.lineTo(0.36, 0.21);
  chevron.lineTo(0.17, 0.21);
  chevron.lineTo(0, 0);
  chevron.lineTo(-0.17, 0.21);
  chevron.closePath();
  const headingGeometry = new THREE.ShapeGeometry(chevron).rotateX(-Math.PI / 2);
  const heading = new THREE.Mesh(headingGeometry, materials.heading);
  heading.visible = false;
  scene.add(heading);

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileLayout = window.matchMedia('(max-width: 759px)');
  const listeners = new AbortController();
  const keys = new Set();
  const horizontal = new Set(['a', 'd', 'arrowleft', 'arrowright']);
  const vertical = new Set(['w', 's', 'arrowup', 'arrowdown']);
  const down = (...input) => input.some(key => keys.has(key));
  const joystick = { x: 0, y: 0 };
  const aim = new THREE.Vector3();
  const nextAim = new THREE.Vector3();
  const cameraOffset = new THREE.Vector3();
  const macroAim = new THREE.Vector3();
  const macroOffset = new THREE.Vector3();
  const cameraRight = new THREE.Vector3();
  const cameraUp = new THREE.Vector3();
  const driveDirection = new THREE.Vector3();
  const ray = new THREE.Raycaster();
  const tapPoint = new THREE.Vector2();
  const projected = new THREE.Vector3();
  let active = null;
  let activeReleaseDistance = RELEASE_DISTANCE;
  let dismissed = null;
  let destination = null;
  let travelSource = 'tap';
  let path = [];
  let speed = 0;
  let overview = true;
  let overviewVisible = true;
  let language = 'en';
  let dockedAt = 0;
  let contactLatched = false;
  let panelOpen = false;
  let width = 1;
  let height = 1;
  let portrait = false;
  let overviewTop = FRAME_MARGIN;
  let headerBottom = FRAME_MARGIN;
  let panelWidth = 0;
  let sheetHeight = 0;
  let viewHeight = 42;
  let frame = 0;
  let lastTime = 0;
  let pointer = null;
  let phase = 'intro';
  let phaseStartedAt = 0;
  let revealProgress = 0;

  function setPhase(next, time = performance.now(), animate = false) {
    phase = next;
    phaseStartedAt = time;
    onPhase(phase, { animate });
  }

  function finishIntro(animate = false, openStart = false) {
    if (phase === 'ready') return;
    rover.position.set(START_X, 0, START_Z);
    rover.visible = true;
    renderer.shadowMap.needsUpdate = true;
    setPhase('ready', performance.now(), animate);
    if (openStart) inspect(STATIONS[0], 'intro');
    else updateCamera(0, true);
  }

  function skipIntro() {
    finishIntro();
  }

  function playIntro() {
    if (phase !== 'intro') return;
    canvas.style.cursor = '';
    if (motion.matches) finishIntro(false, true);
    else setPhase('reveal');
  }

  function advanceIntro(time) {
    const elapsed = Math.max(0, (time - phaseStartedAt) / 1000);
    if (phase === 'reveal') {
      revealProgress = Math.min(1, elapsed / REVEAL_SECONDS);
      if (revealProgress === 1) {
        rover.visible = true;
        renderer.shadowMap.needsUpdate = true;
        setPhase('arrive', time);
      }
    } else if (phase === 'arrive') {
      const progress = Math.min(1, elapsed / ARRIVAL_SECONDS);
      const travel = THREE.MathUtils.smoothstep(progress, 0, 0.8);
      const settle = THREE.MathUtils.smoothstep(progress, 0.8, 1);
      const x = THREE.MathUtils.lerp(ENTRY_X, START_X + 0.14, travel) - 0.14 * settle;
      const y = -0.75 * (1 - THREE.MathUtils.smoothstep(x, -19.5, -17.8));
      rover.position.set(x, y, THREE.MathUtils.lerp(ENTRY_Z, START_Z, travel));
      if (progress === 1) finishIntro(true, true);
    }
  }

  function nearestPackage() {
    let closest = null;
    let distance = Infinity;
    for (const station of STATIONS) {
      const candidate = distanceToPackage(rover.position.x, rover.position.z, station);
      if (candidate < distance) {
        closest = station;
        distance = candidate;
      }
    }
    return { station: closest, distance };
  }

  function setOverview(next) {
    if (overview === next) return;
    overview = next;
    if (!next && overviewVisible) {
      overviewVisible = false;
      onOverviewChange(false);
    }
  }

  function inspect(station, source) {
    active = station;
    const distance = distanceToPackage(rover.position.x, rover.position.z, station);
    activeReleaseDistance = source === 'keyboard' ? Math.max(RELEASE_DISTANCE, distance + 0.55) : RELEASE_DISTANCE;
    dismissed = null;
    panelOpen = true;
    setOverview(false);
    if (station.id === 'contact' && !['hash', 'directory'].includes(source) &&
        distance <= OPEN_DISTANCE && !contactLatched && !motion.matches) {
      contactLatched = true;
      dockedAt = performance.now();
    }
    onInspect(station.id, source);
    measureOverlays();
  }

  function dismiss() {
    dismissed = active;
    active = null;
    panelOpen = false;
  }

  function depart() {
    if (!active) return;
    active = null;
    panelOpen = false;
    onDepart();
  }

  function cancelTravel() {
    path = [];
    destination = null;
    speed = 0;
  }

  function showOverview() {
    if (phase !== 'ready') return;
    cancelTravel();
    depart();
    setOverview(true);
  }

  function jumpTo(id, source = 'directory') {
    if (phase !== 'ready') return;
    const station = STATIONS.find(entry => entry.id === id);
    if (!station) return;
    cancelTravel();
    const { x, z } = dock(station);
    rover.position.set(x, 0, z);
    rover.rotation.y = z < station.z ? 0 : Math.PI;
    renderer.shadowMap.needsUpdate = true;
    inspect(station, source);
    updateCamera(0, true);
  }

  function travelTo(id, source = 'tap') {
    if (phase !== 'ready') return false;
    const to = STATIONS.findIndex(entry => entry.id === id);
    const station = STATIONS[to];
    if (!station) return false;
    if (motion.matches) {
      jumpTo(id, source);
      return true;
    }
    const from = STATIONS.findIndex(({ dock: [x, z] }) =>
      Math.hypot(rover.position.x - x, rover.position.z - z) < 0.06);
    if (from === to) {
      cancelTravel();
      inspect(station, source);
      return true;
    }
    const leg = from === to - 1 && from >= 0 ? ROAD_LEGS[from]
      : from === to + 1 ? [...ROAD_LEGS[to]].reverse() : null;
    const targetPath = leg ? leg.slice(1).map(([x, z]) => ({ x, z })) : routeTo(rover.position, dock(station));
    if (!targetPath.length) return false;
    path = targetPath;
    destination = station;
    travelSource = source;
    speed = 0;
    setOverview(false);
    depart();
    return true;
  }

  function positionRover() {
    rover.position.x = THREE.MathUtils.clamp(rover.position.x, -HALF_WIDTH + ROVER_RADIUS, HALF_WIDTH - ROVER_RADIUS);
    rover.position.z = THREE.MathUtils.clamp(rover.position.z, -HALF_DEPTH + ROVER_RADIUS, HALF_DEPTH - ROVER_RADIUS);
    STATIONS.forEach(station => pushOut(rover.position, station));
  }

  function updateRover(dt) {
    const x = Number(down('d', 'arrowright')) - Number(down('a', 'arrowleft')) + joystick.x + (pointer?.driveX ?? 0);
    const y = Number(down('w', 'arrowup')) - Number(down('s', 'arrowdown')) - joystick.y - (pointer?.driveY ?? 0);
    const input = Math.min(1, Math.hypot(x, y));
    const driving = input > 0.04;
    if (driving) {
      setOverview(false);
      if (destination) cancelTravel();
      // Invert the board's screen projection. Compensate for foreshortening
      // along screen-up so an input diagonal remains diagonal on screen.
      const up = y / (cameraUp.x ** 2 + cameraUp.z ** 2);
      driveDirection.set(cameraRight.x * x + cameraUp.x * up, 0,
        cameraRight.z * x + cameraUp.z * up).normalize();
    }
    if (destination) {
      const next = path[0];
      const dx = next.x - rover.position.x;
      const dz = next.z - rover.position.z;
      const distance = Math.hypot(dx, dz);
      const targetAngle = Math.atan2(dx, dz);
      const delta = targetAngle - rover.rotation.y;
      if (distance > 0.035) {
        rover.rotation.y += Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, dt * 11);
      }
      const cruise = travelSource === 'tour' ? 5.4 : 8.2;
      const travel = Math.min(distance, dt * (path.length > 1 ? cruise : Math.max(2.4, Math.min(cruise, distance * 5))));
      if (distance > travel) {
        rover.position.x += dx / distance * travel;
        rover.position.z += dz / distance * travel;
      } else {
        rover.position.set(next.x, 0, next.z);
        path.shift();
        if (!path.length) {
          const station = destination;
          destination = null;
          rover.rotation.y = next.z < station.z ? 0 : Math.PI;
          inspect(station, travelSource);
        }
      }
      positionRover();
      return;
    }

    const targetSpeed = driving ? input * 8.8 : 0;
    speed += THREE.MathUtils.clamp(targetSpeed - speed, -52 * dt, 28 * dt);
    if (speed > 0) {
      const turn = Math.atan2(driveDirection.x, driveDirection.z) - rover.rotation.y;
      rover.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-20 * dt));
      rover.position.addScaledVector(driveDirection, speed * dt);
    }
    positionRover();
    if (overview) return;
    if (dismissed && distanceToPackage(rover.position.x, rover.position.z, dismissed) > RELEASE_DISTANCE) dismissed = null;
    if (active) {
      if (distanceToPackage(rover.position.x, rover.position.z, active) <= activeReleaseDistance) return;
      depart();
    }
    const nearest = nearestPackage();
    if (nearest.distance <= OPEN_DISTANCE && nearest.station !== dismissed) inspect(nearest.station, 'proximity');
  }

  function updateHeading(dx, dz, dt) {
    if (motion.matches) {
      heading.visible = false;
      heading.material.opacity = 0;
      return;
    }
    const distance = Math.hypot(dx, dz);
    if (distance > 0.001) {
      const x = rover.position.x + dx / distance * 2.35;
      const z = rover.position.z + dz / distance * 2.35;
      heading.rotation.y = Math.atan2(dx, dz);
      heading.position.set(x, 0.043, z);
      heading.material.opacity = Math.abs(x) <= HALF_WIDTH - 0.42 && Math.abs(z) <= HALF_DEPTH - 0.42 ? 1 : 0;
    } else {
      heading.material.opacity = Math.max(0, heading.material.opacity - dt * 7);
    }
    heading.visible = heading.material.opacity > 0;
  }

  function framePhoneStation(targetHeight, projectionAspect) {
    const roverRadius = 1.43;
    const roverHalfHeight = 0.46;
    const roverRight = cameraRight.dot(rover.position);
    const roverUp = cameraUp.dot(rover.position) + roverHalfHeight * cameraUp.y;
    const chipRight = cameraRight.x * active.x + cameraRight.z * active.z;
    const chipUp = cameraUp.x * active.x + cameraUp.z * active.z + 0.56 * cameraUp.y;
    const chipHalfWidth = active.w / 2 + 0.05;
    const chipHalfDepth = active.d / 2 + 0.43;
    const chipRightRadius = Math.abs(cameraRight.x) * chipHalfWidth + Math.abs(cameraRight.z) * chipHalfDepth;
    const chipUpRadius = Math.abs(cameraUp.x) * chipHalfWidth + Math.abs(cameraUp.z) * chipHalfDepth + 0.56 * cameraUp.y;
    const roverUpRadius = Math.hypot(cameraUp.x, cameraUp.z) * roverRadius + roverHalfHeight * cameraUp.y;
    const left = Math.min(chipRight - chipRightRadius, roverRight - roverRadius);
    const right = Math.max(chipRight + chipRightRadius, roverRight + roverRadius);
    const low = Math.min(chipUp - chipUpRadius, roverUp - roverUpRadius);
    const high = Math.max(chipUp + chipUpRadius, roverUp + roverUpRadius);
    const bottom = Math.max(1, height - sheetHeight - FRAME_MARGIN);
    const reservedTop = headerBottom + FRAME_MARGIN + (tourControl?.offsetHeight ?? 0);
    const top = Math.min(reservedTop, Math.max(0, bottom - 80));
    const frameHeight = Math.max(targetHeight,
      (right - left) * width / (Math.max(1, width - 2 * FRAME_MARGIN) * projectionAspect),
      (high - low) * height / (bottom - top));
    const centerY = (top + bottom) / 2;
    nextAim.set(0, 0, 0)
      .addScaledVector(cameraRight, (left + right) / 2)
      .addScaledVector(cameraUp, (low + high) / 2 + (centerY / height - 0.5) * frameHeight);
    return frameHeight;
  }

  function updateCamera(dt, cut = false) {
    const projectionAspect = width / height;
    const boardWidth = 2 * (HALF_WIDTH * Math.abs(cameraRight.x) + HALF_DEPTH * Math.abs(cameraRight.z));
    const boardHeight = 2 * (HALF_WIDTH * Math.abs(cameraUp.x) + HALF_DEPTH * Math.abs(cameraUp.z)) -
      BOARD_BOTTOM * cameraUp.y;
    const overviewHeight = Math.max(
      boardWidth * height / Math.max(1, width - 2 * FRAME_MARGIN),
      boardHeight * height / Math.max(1, height - overviewTop - 34));
    const following = portrait ? Math.max(25, 18 / projectionAspect) : Math.max(24, 25 / projectionAspect);
    let targetHeight = overview ? overviewHeight : following;
    nextAim.set(overview ? 0 : rover.position.x * 0.81, overview ? BOARD_BOTTOM / 2 : 0,
      overview ? 0 : rover.position.z * 0.78);
    if (overview) {
      nextAim.addScaledVector(cameraUp, (overviewTop - 34) * overviewHeight / (2 * height));
    }
    if (active) {
      nextAim.set((active.x + rover.position.x) / 2, 0, (active.z + rover.position.z) / 2);
    }
    const phoneSheet = panelOpen && mobileLayout.matches;
    if (panelOpen && active) {
      if (phoneSheet) targetHeight = framePhoneStation(Math.max(17, 13.2 / projectionAspect), projectionAspect);
      else nextAim.addScaledVector(cameraRight, targetHeight * panelWidth / (2 * height));
    }
    if (phase === 'intro' || phase === 'reveal') {
      const pullback = (1 - Math.exp(-4 * revealProgress)) / (1 - Math.exp(-4));
      const macroHeight = Math.max(portrait ? 11.6 : 8.9, (portrait ? 8.9 : 12.6) / projectionAspect);
      viewHeight = THREE.MathUtils.lerp(macroHeight, overviewHeight, pullback);
      aim.copy(macroAim).lerp(nextAim, pullback);
      camera.position.copy(macroOffset).lerp(cameraOffset, pullback).add(aim);
    } else {
      const blend = cut || phase === 'arrive' || motion.matches ? 1 : 1 - Math.exp(-dt * (phoneSheet ? 18 : 5.2));
      viewHeight = THREE.MathUtils.lerp(viewHeight, targetHeight, blend);
      aim.lerp(nextAim, blend);
      camera.position.copy(aim).add(cameraOffset);
    }
    camera.left = -viewHeight * projectionAspect / 2;
    camera.right = -camera.left;
    camera.top = viewHeight / 2;
    camera.bottom = -camera.top;
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
    if (overview && !overviewVisible && Math.abs(viewHeight - overviewHeight) < 0.12 &&
        aim.distanceToSquared(nextAim) < 0.015) {
      overviewVisible = true;
      onOverviewChange(true);
    }
  }

  function measureOverlays() {
    const canvasTop = canvas.getBoundingClientRect().top;
    const mastBottom = mast ? mast.getBoundingClientRect().bottom - canvasTop : 0;
    overviewTop = THREE.MathUtils.clamp(mastBottom + 12, FRAME_MARGIN, Math.max(FRAME_MARGIN, height * 0.4));
    headerBottom = header?.offsetHeight ?? FRAME_MARGIN;
    sheetHeight = stationPanel?.offsetHeight ?? Math.min(height * 0.49, 345);
    panelWidth = stationPanel?.offsetWidth ?? 0;
  }

  function updateBoardLabels() {
    for (const { face, textures, w, d } of packages) {
      face.material.map = textures[language][Number(portrait)];
      face.rotation.z = portrait ? -Math.PI / 2 : 0;
      face.scale.set(portrait ? d : w, portrait ? w : d, 1);
    }
    title.material.map = titleTextures[language][Number(portrait)];
    title.rotation.z = portrait ? -Math.PI / 2 : 0;
    title.scale.set(portrait ? TITLE.d : TITLE.w, portrait ? TITLE.w : TITLE.d, 1);
    for (const label of busLabels) {
      const [x, z] = portrait ? label.portrait : label.landscape;
      label.face.position.set(x, 0.034, z);
      label.face.rotation.z = portrait ? -Math.PI / 2 : 0;
    }
  }

  function setLanguage(lang) {
    language = lang === 'th' ? 'th' : 'en';
    updateBoardLabels();
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    const nextPortrait = width / height < 0.85;
    if (portrait !== nextPortrait) {
      portrait = nextPortrait;
      speed = 0;
      updateBoardLabels();
    }
    if (portrait) {
      cameraOffset.set(-16, 44, 0);
      macroAim.set(-11.5, 0.08, 7.35);
      macroOffset.set(-11, 27, 0);
    } else {
      cameraOffset.set(-8, 32, 23);
      macroAim.set(-11.48, 0.08, 7.02);
      macroOffset.set(-2.5, 23, 12);
    }
    cameraRight.set(cameraOffset.z, 0, -cameraOffset.x).normalize();
    cameraUp.crossVectors(cameraOffset, cameraRight).normalize();
    measureOverlays();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    updateCamera(0, true);
  }

  function updateClosingBeat(time) {
    if (contactLatched && distanceToPackage(rover.position.x, rover.position.z, STATIONS.at(-1)) > RELEASE_DISTANCE) {
      contactLatched = false;
    }
    const elapsed = (time - dockedAt) / 1000;
    const pulsing = dockedAt !== 0 && elapsed < PULSE_SECONDS && !motion.matches;
    for (const { curve, mesh } of pulses) {
      mesh.visible = pulsing;
      if (pulsing) curve.getPoint(Math.max(0, elapsed) / PULSE_SECONDS, mesh.position);
    }
    if (!pulsing) dockedAt = 0;
    const lit = active?.id === 'contact' && !motion.matches;
    const flash = pulsing ? Math.sin(Math.PI * Math.max(0, elapsed) / PULSE_SECONDS) : 0;
    connector.emissive.setHex(lit || pulsing ? palette.j1.emission : palette.j1.off);
    connector.emissiveIntensity = 0.25 + flash * 0.62;
    contactLight.color.setHex(lit || pulsing ? palette.j1.lit : palette.j1.idle);
  }

  function tick(time) {
    const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.033) : 0;
    lastTime = time;
    const beforeX = rover.position.x;
    const beforeY = rover.position.y;
    const beforeZ = rover.position.z;
    const beforeYaw = rover.rotation.y;
    if (phase === 'ready') {
      const wasTraveling = destination !== null;
      updateRover(dt);
      const moved = dt > 0 && (speed > 0 || wasTraveling);
      updateHeading(moved ? rover.position.x - beforeX : 0, moved ? rover.position.z - beforeZ : 0, dt);
    } else {
      advanceIntro(time);
    }
    if (rover.position.x !== beforeX || rover.position.y !== beforeY ||
        rover.position.z !== beforeZ || rover.rotation.y !== beforeYaw) {
      renderer.shadowMap.needsUpdate = true;
    }
    for (const { group, body, station } of packages) {
      const selected = station === active;
      const isContact = station.id === 'contact';
      const targetY = selected && !isContact ? 0.25 : 0;
      const lift = targetY - group.position.y;
      if (lift !== 0) {
        group.position.y = motion.matches || Math.abs(lift) < 0.002
          ? targetY : group.position.y + lift * Math.min(1, dt * 12);
        renderer.shadowMap.needsUpdate = true;
      }
      if (!isContact) body.material = selected ? materials.red : materials.chip;
    }
    updateClosingBeat(time);
    updateCamera(dt);
    renderer.render(scene, camera);
    frame = requestAnimationFrame(tick);
  }

  function keyDown(event) {
    if (phase !== 'ready') return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    const key = event.key.toLowerCase();
    const control = event.target !== canvas && event.target.closest?.('button, a, summary, input, textarea, select, [contenteditable]');
    const tourControl = control && event.target.closest?.('[data-tour-control]');
    if (key === 'tab' || !tourControl || (key !== 'enter' && key !== ' ')) onManualInput('key');
    if (horizontal.has(key) || vertical.has(key)) {
      if (event.target.closest?.('input, textarea, select, [contenteditable], .directory[open]')) return;
      if (key.startsWith('arrow') && event.target.closest?.('#station-content')) return;
      event.preventDefault();
      keys.add(key);
    } else if (!control && !event.target.closest?.('#station-panel') &&
        (key === ' ' || key === 'enter') && !event.repeat) {
      event.preventDefault();
      cancelTravel();
      const { station } = nearestPackage();
      inspect(station, 'keyboard');
    }
  }

  // Station under a screen point (raycast on chip bodies only), or null.
  function stationAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    tapPoint.set((clientX - rect.left) / rect.width * 2 - 1, 1 - (clientY - rect.top) / rect.height * 2);
    ray.setFromCamera(tapPoint, camera);
    const hit = ray.intersectObjects(bodies, false)[0];
    const index = hit ? bodies.indexOf(hit.object) : -1;
    return index >= 0 ? STATIONS[index].id : null;
  }

  function startPointer(event) {
    if ((phase !== 'ready' && phase !== 'intro') || !event.isPrimary || event.button !== 0) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false, driveX: 0, driveY: 0 };
    if (phase === 'ready') canvas.setPointerCapture(event.pointerId);
  }

  function movePointer(event) {
    if (phase === 'intro' && event.pointerType === 'mouse') {
      canvas.style.cursor = stationAt(event.clientX, event.clientY) === 'start' ? 'pointer' : '';
    }
    if (phase !== 'ready' || pointer?.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    const distance = Math.hypot(dx, dy);
    if (!pointer.dragging) {
      if (distance <= 12) return;
      pointer.dragging = true;
      onManualInput('drag');
    }
    const radius = Math.max(64, distance);
    pointer.driveX = dx / radius;
    pointer.driveY = dy / radius;
  }

  function endPointer(event) {
    if (pointer?.id !== event.pointerId) return;
    const moved = Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y);
    const dragging = pointer.dragging;
    pointer = null;
    if (dragging || moved > 12) return;
    if (phase === 'intro') {
      // In the close-up, the START chip is the obvious thing to press: it starts the reveal.
      if (stationAt(event.clientX, event.clientY) === 'start') playIntro();
      return;
    }
    if (phase !== 'ready') return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    tapPoint.set(x / rect.width * 2 - 1, 1 - y / rect.height * 2);
    ray.setFromCamera(tapPoint, camera);
    const hit = ray.intersectObjects(bodies, false)[0];
    let index = hit ? bodies.indexOf(hit.object) : -1;
    if (index < 0 && event.pointerType !== 'mouse') {
      let closest = 23;
      for (let i = 0; i < STATIONS.length; i++) {
        projected.set(STATIONS[i].x, 0.6, STATIONS[i].z).project(camera);
        const distance = Math.hypot(x - (projected.x + 1) * rect.width / 2,
          y - (1 - projected.y) * rect.height / 2);
        if (distance < closest) {
          closest = distance;
          index = i;
        }
      }
    }
    if (index >= 0) {
      onManualInput('tap');
      travelTo(STATIONS[index].id);
    }
  }

  const signal = { signal: listeners.signal };
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    if (phase === 'reveal' || phase === 'arrive') finishIntro(false, true);
    if (destination) jumpTo(destination.id, travelSource);
  }, signal);
  window.addEventListener('keydown', keyDown, { ...signal, capture: true });
  window.addEventListener('keyup', event => keys.delete(event.key.toLowerCase()), signal);
  window.addEventListener('blur', () => {
    keys.clear();
    joystick.x = 0;
    joystick.y = 0;
    pointer = null;
  }, signal);
  canvas.addEventListener('pointerdown', startPointer, signal);
  canvas.addEventListener('pointermove', movePointer, signal);
  canvas.addEventListener('pointerup', endPointer, signal);
  for (const type of ['pointercancel', 'lostpointercapture']) {
    canvas.addEventListener(type, event => {
      if (pointer?.id === event.pointerId) pointer = null;
    }, signal);
  }
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    onUnavailable();
  }, signal);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const overlayObserver = new ResizeObserver(measureOverlays);
  if (mast) overlayObserver.observe(mast);
  if (header) overlayObserver.observe(header);
  if (tourControl) overlayObserver.observe(tourControl);
  if (stationPanel) overlayObserver.observe(stationPanel);
  resize();
  onPhase(phase, { animate: false });
  frame = requestAnimationFrame(tick);

  return {
    stationAt,
    playIntro,
    skipIntro,
    jumpTo,
    travelTo,
    cancelTravel,
    showOverview,
    setLanguage,
    dismiss,
    setJoystick(x, y) {
      if (phase !== 'ready') return;
      if (x || y) onManualInput('joystick');
      joystick.x = THREE.MathUtils.clamp(x, -1, 1);
      joystick.y = THREE.MathUtils.clamp(y, -1, 1);
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      overlayObserver.disconnect();
      listeners.abort();
      const resources = new Set();
      scene.traverse(object => {
        if (object.geometry) resources.add(object.geometry);
        if (object.material) {
          resources.add(object.material);
          if (object.material.map) resources.add(object.material.map);
        }
      });
      Object.values(materials).forEach(material => resources.add(material));
      for (const { textures } of packages) {
        Object.values(textures).flat().forEach(texture => resources.add(texture));
      }
      Object.values(titleTextures).flat().forEach(texture => resources.add(texture));
      resources.forEach(resource => resource.dispose());
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
