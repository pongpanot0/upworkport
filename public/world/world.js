import * as THREE from 'three';

const BRAND_BLUE = 0x2563eb;
const BRAND_EDGE = ['#6ed8ff', '#3b82f6', '#8176f6'];
const BOARD_FONT = 'Inter, "Noto Sans Thai", sans-serif';

const PHOSIQ_BOARD = {
  background: 0x070e20,
  ambient: [0xf4f7ff, 0x9aaac7, 1.32],
  key: [0xf4f7ff, 2.55],
  rim: [0xe0e9ff, 0.72],
  materials: {
    mask: { color: 0x101d42, roughness: 0.9 },
    edge: { color: 0x0b1530, roughness: 0.81 },
    bench: { color: 0xffffff, roughness: 1 },
    chip: { color: 0x151d2e, roughness: 0.77, flatShading: true },
    action: { color: BRAND_BLUE, roughness: 0.78, flatShading: true },
    steel: { color: 0x898d98, roughness: 0.65, flatShading: true },
    trim: { color: 0x101726, roughness: 0.87 },
    trace: { color: 0x8b8067, roughness: 0.6, metalness: 0.2 },
    ticks: { color: 0xdce4f0, unlit: true },
    pad: { color: 0xb5a271, roughness: 0.48, metalness: 0.55 },
    bore: { color: 0x070e20, unlit: true },
    pour: { color: 0x172646, roughness: 0.73 },
    buried: { color: 0x293956, roughness: 0.72 },
    via: { color: 0x776e5c, roughness: 0.63 },
    viaHole: { color: 0x0b1530, unlit: true },
    headlight: { color: 0xf4f7ff, unlit: true },
    heading: { color: 0x6ed8ff, unlit: true, transparent: true, opacity: 0, depthWrite: false },
    avenue: { color: 0x7d725a, unlit: true },
    lot: { color: 0x1b2a48, roughness: 0.86 },
  },
  print: {
    chipInk: '#f4f7ff', chipRule: 'rgba(220,228,240,.58)',
    title: '#101d42', titleRule: '#7690b5', titleSecondary: '#dce4f0',
    bus: '#dce4f0', arrows: '#dce4f0', footprint: '#9aaac7', detail: '#9aaac7', district: '#c0cbe1',
    road: '#b5a98c', shoulder: '#776e5c', mat: '#070f25', grid: '#182744', ruler: '#293d60',
  },
  traceHeight: 0.022,
  chipBevel: 0.065,
  plating: true,
  fingerY: 0.25,
};

// Keep the original alternate-board URL with its flatter package geometry.
const LIGHTER_BOARD = {
  ...PHOSIQ_BOARD,
  materials: {
    ...PHOSIQ_BOARD.materials,
    mask: { color: 0x1e3357, roughness: 0.87 },
    edge: { color: 0x172646, roughness: 0.96 },
    pour: { color: 0x25436d, roughness: 0.72 },
    lot: { color: 0x203653, roughness: 0.9 },
    buried: { color: 0x3b5273, roughness: 0.76 },
  },
  traceHeight: 0.012,
  chipBevel: 0,
  plating: false,
  fingerY: 0.1,
};
const DETAIL_MATERIALS = {
  ceramic: { color: 0x554237, roughness: 0.68 },
  resistor: { color: 0x252426, roughness: 0.69 },
  gold: { color: 0xa79a76, roughness: 0.54, metalness: 0.25 },
  silver: { color: 0xa2a39f, roughness: 0.4, metalness: 0.33 },
  rubber: { color: 0x151618, roughness: 0.96 },
  tread: { color: 0x38393c, roughness: 0.89 },
  lens: { color: 0x13171b, roughness: 0.24 },
  package: { color: 0x383a3e, roughness: 0.76 },
  anodized: { color: 0x42474b, roughness: 0.48, metalness: 0.48 },
  winding: { color: 0x94765b, roughness: 0.54, metalness: 0.38 },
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
const PORT_X = -4.3;
const PORT_Z = -14.4;
const TIMELINE_SLOPE = 0.58;
const timelineZ = x => PORT_Z - TIMELINE_SLOPE * (x - PORT_X);
// The lane parallels the row, clearing the packages and reaching J1's landing pads.
const timelineDock = x => [x + 1.78, timelineZ(x) + 3.2];
const timelinePosition = x => ({ x, z: timelineZ(x), dock: timelineDock(x) });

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
  { id: 'y2022', code: 'T1', label: '2022', role: ['PROGRAMMER', 'โปรแกรมเมอร์'],
    ...timelinePosition(-16.76), w: 2.08, d: 3.5, height: 0.51 },
  { id: 'y2023', code: 'T2', label: '2023–2025', role: ['BACK-END', 'แบ็กเอนด์'],
    ...timelinePosition(-14.47), w: 2.18, d: 3.65, height: 0.55 },
  { id: 'y2025', code: 'T3', label: '2025–2026', role: ['FULL-STACK', 'ฟูลสแตก'],
    ...timelinePosition(-12.12), w: 2.28, d: 3.9, height: 0.59 },
  { id: 'now', code: 'T4', label: '2026 · NOW', th: 'ปัจจุบัน', role: ['SENIOR ENGINEER', 'วิศวกรอาวุโส'],
    ...timelinePosition(-9.75), w: 2.42, d: 4.25, height: 0.64 },
  { id: 'contact', code: 'J1', label: 'START A PROJECT', th: 'เริ่มโปรเจกต์',
    ...timelinePosition(PORT_X), w: 7.4, d: 3.2 },
];

const TIMELINE_APPROACH = [[-12.9, -1.35], [-14.6, -3.1]];
const ROAD_BENDS = [
  [],
  [],
  [[13.72, 12.55], [15.42, 10.85], [15.42, 0.35], [13.72, -1.35]],
  TIMELINE_APPROACH,
  [],
  [],
  [],
  [],
];
const ROAD_LEGS = ROAD_BENDS.map((bends, i) => [STATIONS[i].dock, ...bends, STATIONS[i + 1].dock]);
const ROAD_END = timelineDock(-2.68);
const ROAD = [[-HALF_WIDTH + 0.12, ENTRY_Z], STATIONS[0].dock,
  ...ROAD_LEGS.flatMap(leg => leg.slice(1)), ROAD_END];
const ERAS = STATIONS.filter(station => station.role);
const TIMELINE_ROAD = ROAD.slice(ROAD.indexOf(ERAS[0].dock));
const API_BUS = [[-2.1, 6.1], [-2.1, 4.45], [1.95, 4.45], [4.3, 2.1], [6.25, 2.1]];
const VISION_TRACE = [[9, 6.1], [9.9, 5.38], [12.15, 5.38], [13.45, 3.9], [13.45, -1.35]];
const API_APPROACH = [[5.2, 2.1], [5.2, -0.45], [4.3, -1.35]];
const SERVICE_BUS = [[-1.02, -5.9], [1.05, -5.9], [2.25, -7.1], [2.25, -11.1],
  [0.97, -12.38], [-3.27, -12.38], [-4.3, -13.15]];
const ANTENNA = [[16.2, 5.4], [17.15, 5.4]];
for (let i = 0; i < 6; i++) {
  const z = 5.4 + i * 0.52;
  ANTENNA.push([17.15, z + 0.24], [16.44, z + 0.24], [16.44, z + 0.52], [17.15, z + 0.52]);
}
const TITLE = { x: -11.7, z: 5.75, w: 9.9, d: 4.85 };
const CITADEL = { id: 'start', x: -0.92, z: 1.7, w: 2.32, d: 2.22, dock: [-0.92, 4.05] };
const PLAZA_RADIUS = 2.58;
const FUTURE = { x: 13.7, z: -13.64, w: 5.7, d: 3.55 };
const PULSE_SECONDS = 1.35;
const SCAN_SECONDS = 0.6;
const angleBetween = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from));

function offsetTrace(points, offset) {
  const normals = points.slice(1).map(([x, z], i) => {
    const dx = x - points[i][0];
    const dz = z - points[i][1];
    const length = Math.hypot(dx, dz);
    return [-dz / length, dx / length];
  });
  return points.map(([x, z], i) => {
    const before = normals[Math.max(0, i - 1)];
    const after = normals[Math.min(i, normals.length - 1)];
    const miter = offset / (1 + before[0] * after[0] + before[1] * after[1]);
    return [x + (before[0] + after[0]) * miter, z + (before[1] + after[1]) * miter];
  });
}

function capsuleOutline(path, halfRun, radius) {
  path.absarc(halfRun, 0, radius, -Math.PI / 2, Math.PI / 2, false);
  path.absarc(-halfRun, 0, radius, Math.PI / 2, Math.PI * 1.5, false);
  path.closePath();
  return path;
}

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
function routeTo(position, target, obstacles, padding = 0.13) {
  const clearance = ROVER_RADIUS + padding;
  const boxes = obstacles.map(obstacle => bounds(obstacle, clearance));
  const nodes = [{ x: position.x, z: position.z }, target,
    ...ROAD.slice(1, -1).map(([x, z]) => ({ x, z }))];
  const addCorner = (x, z) => {
    if (Math.abs(x) <= HALF_WIDTH - ROVER_RADIUS && Math.abs(z) <= HALF_DEPTH - ROVER_RADIUS) {
      nodes.push({ x, z });
    }
  };
  for (const { left, right, front, back } of boxes) {
    addCorner(left, front);
    addCorner(right, front);
    addCorner(left, back);
    addCorner(right, back);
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
        const left = box.left + clearance;
        const right = box.right - clearance;
        const front = box.front + clearance;
        const back = box.back - clearance;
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
    if (index === -1) return padding ? routeTo(position, target, obstacles, 0) : [];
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
  theme = 'black',
  brandIcon = null,
  mast = null,
  header = null,
  caption = null,
  stationPanel = null,
  tourControl = null,
  onInspect = () => {},
  onDepart = () => {},
  onUnavailable = () => {},
  onPhase = () => {},
  onManualInput = () => {},
  onOverviewChange = () => {},
} = {}) {
  const palette = theme === 'white' ? LIGHTER_BOARD : PHOSIQ_BOARD;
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
  const materials = Object.fromEntries(Object.entries({ ...DETAIL_MATERIALS, ...palette.materials })
    .map(([name, { unlit, ...options }]) => {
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

  function batch(geometry, material, data, shadow = false, parent = scene) {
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
    parts.receiveShadow = shadow;
    parent.add(parts);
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
  const matSize = 128;
  materials.bench.map = printTexture(2048, 2048, ctx => {
    ctx.fillStyle = palette.print.mat;
    ctx.fillRect(0, 0, 2048, 2048);
    ctx.scale(2048 / matSize, 2048 / matSize);
    ctx.translate(matSize / 2, matSize / 2);
    ctx.strokeStyle = palette.print.grid;
    ctx.lineWidth = 0.04;
    ctx.beginPath();
    for (let i = -matSize / 2; i < matSize / 2; i += 2) {
      ctx.moveTo(i, -matSize / 2);
      ctx.lineTo(i, matSize / 2);
      ctx.moveTo(-matSize / 2, i);
      ctx.lineTo(matSize / 2, i);
    }
    ctx.stroke();
    ctx.fillStyle = ctx.strokeStyle = palette.print.ruler;
    ctx.lineWidth = 0.055;
    ctx.strokeRect(-20, -18, 40, 36);
    ctx.font = `600 0.38px ${BOARD_FONT}`;
    ctx.textAlign = 'center';
    for (let i = -20; i <= 20; i++) {
      const tick = i % 5 === 0 ? 0.48 : 0.23;
      ctx.fillRect(i - 0.026, 18, 0.052, tick);
      ctx.fillRect(i - 0.026, -18 - tick, 0.052, tick);
      if (i % 5 === 0) {
        ctx.fillText(String(i + 20).padStart(2, '0'), i, 19.02);
        ctx.fillText(String(i + 20).padStart(2, '0'), i, -18.73);
      }
    }
    for (let i = -17; i <= 17; i++) {
      const tick = i % 5 === 0 ? 0.48 : 0.23;
      ctx.fillRect(20, i - 0.026, tick, 0.052);
      ctx.fillRect(-20 - tick, i - 0.026, tick, 0.052);
    }
  });
  const bench = new THREE.Mesh(new THREE.PlaneGeometry(matSize, matSize), materials.bench);
  bench.rotation.x = -Math.PI / 2;
  bench.position.y = -0.75;
  bench.receiveShadow = true;
  scene.add(bench);

  const roads = [];
  const secondary = [];
  const pads = [];
  const holes = [];
  const pins = [];
  function copper(points, width, pool, y, thickness = palette.traceHeight) {
    points.slice(1).forEach(([x, z], index) => {
      const [fromX, fromZ] = points[index];
      pool.push([(x + fromX) / 2, y, (z + fromZ) / 2, width, thickness,
        Math.hypot(x - fromX, z - fromZ) + width * 0.45, Math.atan2(x - fromX, z - fromZ)]);
    });
  }
  copper(ROAD, 0.96, roads, 0.014);
  STATIONS.slice(0, -1).forEach(station => {
    const branchEnd = station.role ? station.dock : [station.x, station.dock[1]];
    copper([[station.x, station.z], branchEnd], 0.19, roads, 0.014);
  });
  const buried = [];
  const avenues = [];
  for (const path of [API_BUS, API_APPROACH, SERVICE_BUS, VISION_TRACE]) {
    for (const offset of [-0.36, -0.18, 0.18, 0.36]) {
      copper(offsetTrace(path, offset), 0.061, avenues, 0.015, 0.008);
    }
  }
  const exposed = [];
  copper(ANTENNA, 0.086, exposed, 0.016, 0.008);
  copper([[-16.42, 9.88], [-15.4, 9.88], [-15.18, 10.1], [-13.3, 10.1]], 0.09, buried, 0.006, 0.004);
  copper([[-13.6, -13.28], [-13.2, -13.28], [-12.8, -12.88], [-12.33, -12.88]], 0.07, buried, 0.006, 0.004);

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
  const connector = materials.action.clone();
  connector.emissive.setHex(BRAND_BLUE);
  connector.emissiveIntensity = 0;
  const edgeIdle = new THREE.Color(0x7388b5);
  const edgeLit = new THREE.Color(0xffffff);
  const contactLight = new THREE.MeshBasicMaterial({
    color: edgeIdle,
    map: printTexture(128, 4, ctx => {
      const gradient = ctx.createLinearGradient(0, 0, 128, 0);
      BRAND_EDGE.forEach((color, index) => gradient.addColorStop(index / (BRAND_EDGE.length - 1), color));
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 128, 4);
    }),
    toneMapped: false,
  });
  const bodies = [];
  const silkLabels = [];
  const detailBoxes = new Map();
  const cityBoxes = new Map();
  const cityCylinders = new Map();
  const coilWindings = [];
  const cityObstacles = [];
  const towerBands = [];
  const memoryWindows = [];
  const roofLamps = [];
  const windowGlass = new THREE.MeshBasicMaterial({ color: 0x3877ae, toneMapped: false });
  const passiveTypes = {
    C: [materials.ceramic, 0.34, 0.19, 0.115],
    R: [materials.resistor, 0.28, 0.15, 0.08],
    FB: [materials.trim, 0.48, 0.25, 0.165],
  };

  function stagePart(pool, material, part) {
    if (!pool.has(material)) pool.set(material, []);
    pool.get(material).push(part);
  }
  const detailBox = (material, ...part) => stagePart(detailBoxes, material, part);
  const cityBox = (material, ...part) => stagePart(cityBoxes, material, part);
  const cityCylinder = (material, x, y, z, diameter, h) =>
    stagePart(cityCylinders, material, [x, y, z, diameter, h, diameter]);

  function passive(x, z, kind, yaw = 0) {
    const [material, w, d, h] = passiveTypes[kind];
    detailBox(material, x, h / 2 + 0.018, z, w, h, d, yaw);
    for (const end of [-1, 1]) {
      const dx = Math.cos(yaw) * end * w * 0.42;
      const dz = -Math.sin(yaw) * end * w * 0.42;
      detailBox(materials.gold, x + dx, h / 2 + 0.019, z + dz, w * 0.24, h + 0.012, d + 0.018, yaw);
    }
  }

  // Decouplers and terminations follow the package edges, leaving the docks clear.
  const passiveRows = [
    [-14.1, 9.56, true, 'CRCFB', 'C12'], [-7.91, 9.02, true, 'RCCR', 'R44'],
    [5.46, 5.49, false, 'CRCCRC', 'C26'], [12.55, 0.47, true, 'CCRCRC', 'C33'],
    [-14.52, -13.22, false, 'CRCCRRCC', 'C41'], [-0.17, -4.85, true, 'RCFBR', 'R63'],
    [0.5, -14.09, false, 'CCRCC', 'C52'],
  ];
  for (const [x, z, column, pattern, label] of passiveRows) {
    pattern.match(/FB|[CR]/g).forEach((kind, i) => {
      const step = i * 0.47;
      passive(x + (column ? 0 : step), z + (column ? step : 0), kind, column ? Math.PI / 2 : 0);
    });
    silkLabels.push([label, x - (column ? 0.42 : 0), z - (column ? 0 : 0.38), 0.25]);
  }

  // USB-C shell around a dark opening and a thin contact tongue facing the board edge.
  for (const y of [0.067, 0.51]) detailBox(materials.silver, -17.2, y, 9.88, 1.56, 0.11, 1.72);
  for (const z of [9.06, 10.70]) detailBox(materials.silver, -17.2, 0.29, z, 1.56, 0.42, 0.14);
  detailBox(materials.trim, -16.7, 0.29, 9.88, 0.5, 0.36, 1.52);
  detailBox(materials.resistor, -17.44, 0.24, 9.88, 0.97, 0.09, 1.07);
  for (let i = 0; i < 8; i++) detailBox(materials.gold, -17.48, 0.291, 9.46 + i * 0.12, 0.63, 0.02, 0.042);
  const usbOutline = capsuleOutline(new THREE.Shape(), 0.59, 0.27);
  usbOutline.holes.push(capsuleOutline(new THREE.Path(), 0.56, 0.177));
  const usbGeometry = new THREE.ExtrudeGeometry(usbOutline, {
    depth: 0.075, bevelEnabled: false, curveSegments: 8,
  }).rotateY(-Math.PI / 2);
  const usbRim = new THREE.Mesh(usbGeometry, materials.silver);
  usbRim.position.set(-17.84, 0.29, 9.88);
  scene.add(usbRim);
  silkLabels.push(['PWR · 5V', -15.43, 8.83, 0.35, 2.14]);

  cityBox(materials.trim, 12.35, 0.091, 14.47, 2.38, 0.15, 0.92);
  cityBox(materials.silver, 12.35, 0.265, 14.47, 2.24, 0.24, 0.8);
  cityBox(materials.gold, 12.35, 0.056, 14.47, 1.98, 0.08, 1.05);
  silkLabels.push(['Y1 24.000MHz', 12.35, 13.62, 0.32, 3.3], ['ANT1', 16.8, 4.96, 0.34]);

  detailBox(materials.trim, -16.2, 0.136, -11.2, 1.96, 0.25, 0.94);
  for (const z of [-11.43, -10.97]) {
    for (let i = 0; i < 5; i++) detailBox(materials.gold, -16.91 + i * 0.355, 0.36, z, 0.11, 0.34, 0.11);
  }
  silkLabels.push(['J2 SWD', -16.2, -12, 0.34, 2.23, 0.56]);

  const ledGeometry = new THREE.SphereGeometry(0.5, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  const leds = [[-14.7, 13.57], [-7.45, 13.57], [1.2, 13.57], [10.1, 13.57], [16.46, 2.45],
    [13.65, -2.36], [2.68, -2.36], [-11.05, -2.65], [-17.05, -9.95], [-7.47, -11.52]];
  for (const [x, z] of leds) {
    cityBox(materials.gold, x, 0.04, z, 0.36, 0.072, 0.31);
    cityBox(materials.trim, x, 0.087, z, 0.28, 0.1, 0.26);
  }
  batch(ledGeometry, materials.headlight, leds.map(([x, z]) => [x, 0.13, z, 0.21, 0.26, 0.21]));

  const viaPads = [];
  const viaHoles = [];
  function via(x, z, diameter = 0.135, base = 0) {
    viaPads.push([x, base + 0.01, z, diameter, 0.011, diameter]);
    viaHoles.push([x, base + 0.016, z, diameter * 0.46, 0.007, diameter * 0.46]);
  }
  for (let i = -15; i <= 15; i++) {
    via(i, 14.92);
    if (i < -8 || i > 0) via(i, -14.94);
  }
  for (let z = -13; z <= 13; z++) {
    if (z < 9 || z > 12) via(-16.96, z);
    if (z < 4 || z > 9) via(17.3, z);
  }
  for (const [x, z, columns, rows] of [[-15.82, 10.36, 4, 3], [-5.47, 4.16, 4, 3], [5.4, 5.84, 6, 1],
    [11.63, -0.28, 5, 3], [-1.9, -9.55, 6, 3], [8.09, -11.4, 4, 5]]) {
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) via(x + col * 0.29 + row % 2 * 0.12, z + row * 0.29);
    }
  }

  // Round through-holes span the road where the buses and station branches join.
  for (const [x, z] of [[-2.1, 12.55], [9, 12.55], [4.3, -1.35], [13.45, -1.35]]) {
    for (let i = -2; i <= 2; i++) via(x + 0.24, z + i * 0.29, 0.16, 0.021);
  }

  function footprint(x, z, w, d, clearance = 0) {
    cityBox(materials.lot, x, 0.009, z, w + 0.32, 0.014, d + 0.32);
    silkLabels.push(['', x, z, 0.28, w + 0.42, d + 0.42]);
    if (clearance) cityObstacles.push({ x, z, w: w + clearance, d: d + clearance });
  }

  function chip(x, z, w, d, h, leads, label, layout = 'soic') {
    footprint(x, z, w, d, h >= 0.46 ? 0.14 : 0);
    cityBox(materials.trim, x, 0.069, z, w + 0.1, 0.12, d + 0.1);
    cityBox(layout === 'array' ? materials.resistor : materials.package, x, 0.12 + h / 2, z, w, h, d);
    cityBox(materials.anodized, x, 0.125 + h, z, w - 0.15, 0.025, d - 0.14);
    cityCylinder(materials.silver, x - w / 2 + 0.21, 0.147 + h, z - d / 2 + 0.2, 0.11, 0.024);
    // QFNs terminate on all four edges; DRAM leads are on the long sides.
    const edges = layout === 'qfn' ? [0, Math.PI / 2] : [0];
    for (const yaw of edges) {
      const across = yaw ? d : w;
      const depth = yaw ? w : d;
      for (let i = 0; i < leads; i++) {
        const along = (i / (leads - 1) - 0.5) * (across - 0.32);
        for (const side of [-1, 1]) {
          const out = side * depth / 2;
          cityBox(layout === 'array' ? materials.gold : materials.silver,
            x + (yaw ? out : along), 0.076, z + (yaw ? -along : out),
            Math.min(0.16, across / leads * 0.67), 0.1, 0.29, yaw);
        }
      }
    }
    if (label) silkLabels.push([label, x, z + d / 2 + 0.39, 0.3, w]);
  }

  function capacitor(x, z, diameter, height) {
    footprint(x, z, diameter, diameter, 0.1);
    cityCylinder(materials.trim, x, 0.085, z, diameter + 0.12, 0.14);
    cityCylinder(materials.anodized, x, height / 2 + 0.12, z, diameter, height);
    cityCylinder(materials.silver, x, height + 0.12, z, diameter * 0.92, 0.11);
    for (const floor of [0.24, 0.39, 0.54, 0.69, 0.84]) {
      const y = 0.12 + height * floor;
      for (let pane = 0; pane < 12; pane++) {
        const yaw = pane * Math.PI / 6;
        const r = diameter * 0.504;
        towerBands.push([x + r * Math.sin(yaw), y, z + r * Math.cos(yaw),
          diameter * 0.19, 0.043, 0.026, yaw]);
      }
    }
    roofLamps.push([x + diameter * 0.27, height + 0.18, z - diameter * 0.22, 0.12, 0.1, 0.12]);
    // The sleeve's polarity stripe wraps a short arc of the can.
    cityBox(materials.silver, x, height / 2 + 0.13, z + diameter * 0.489,
      diameter * 0.28, height * 0.94, diameter * 0.048);
    for (const yaw of [0, Math.PI / 2]) {
      cityBox(materials.anodized, x, height + 0.181, z, diameter * 0.56, 0.018, 0.045, yaw);
    }
  }

  function inductor(x, z, size, height, label) {
    footprint(x, z, size, size, 0.12);
    cityBox(materials.package, x, height / 2 + 0.03, z, size, height, size);
    cityCylinder(materials.anodized, x, height + 0.045, z, size * 0.77, 0.065);
    for (const turn of [0.66, 0.86, 1]) {
      coilWindings.push([x, height + 0.113, z, size * turn, 0.95, size * turn]);
    }
    cityCylinder(materials.trim, x, height + 0.125, z, size * 0.28, 0.09);
    for (const side of [-1, 1]) {
      cityBox(materials.gold, x + side * size * 0.46, 0.095, z, size * 0.21, 0.13, size * 0.76);
    }
    silkLabels.push([label, x, z + size / 2 + 0.36, 0.29, size]);
  }

  function headerRow(x, z, count) {
    const w = (count - 1) * 0.33 + 0.36;
    footprint(x, z, w, 0.82);
    cityBox(materials.trim, x, 0.142, z, w, 0.25, 0.82);
    for (let i = 0; i < count; i++) {
      for (const side of [-1, 1]) {
        cityBox(materials.gold, x + (i - (count - 1) / 2) * 0.33, 0.36, z + side * 0.21, 0.115, 0.33, 0.115);
      }
    }
  }

  // Downtown runs between U1 and U2 and across the copper frontage.
  for (const [x, z, diameter, h] of [[3.47, 6.65, 1.1, 2.32], [3.48, 8.42, 1.49, 3.48],
    [3.51, 10.33, 1.19, 2.71], [-5.51, 4.73, 1.62, 2.62], [-5.23, 2.81, 1.21, 1.83],
    [-7.12, 2.17, 1.28, 2.28]]) capacitor(x, z, diameter, h);
  for (const [x, z, w, d, h, leads, label, layout] of [
    [-14.61, 1.43, 3.67, 1.42, 0.83, 9, 'U5'],
    [-10.21, 1.41, 3.48, 1.48, 1.16, 9, 'U6', 'qfn'],
    [-11.4, -14.67, 3.18, 2.27, 0.93, 9, '', 'qfn'],
    [3.83, 1.12, 1.75, 1.98, 0.61, 6, '', 'qfn'],
    [-13.15, 14.51, 2.95, 0.94, 0.3, 8, '', 'array'],
    [-9.35, 14.51, 3.25, 0.94, 0.3, 9, '', 'array'],
    [-4.63, 14.49, 4.42, 0.94, 0.29, 11, 'RN1', 'array'],
    [0.16, 14.5, 3.88, 0.93, 0.3, 10, '', 'array'],
    [5.02, 14.49, 4.32, 0.94, 0.28, 11, 'RN2', 'array'],
    [9.08, 14.47, 2.76, 0.9, 0.27, 7, '', 'array'],
    [14.83, 14.42, 1.95, 0.92, 0.27, 6, '', 'array'],
  ]) chip(x, z, w, d, h, leads, label, layout);
  for (const z of [-1.29, 0.45, 3.55, 10.09, 11.82]) chip(17.02, z, 0.94, 1.08, 0.24, 4, '', 'qfn');

  // Workshop's ordered memory bank sits in front of the U10 heatsink.
  for (let i = 0; i < 4; i++) {
    const x = 3.85 + i * 2.88;
    chip(x, -4.12, 2.48, 2.21, 0.69, 9, '');
    for (const side of [-1, 1]) {
      for (const y of [0.38, 0.62]) {
        for (let pane = -2; pane <= 2; pane++) {
          memoryWindows.push([x + pane * 0.43, y, -4.12 + side * 1.108, 0.34, 0.046, 0.025]);
        }
      }
    }
    roofLamps.push([x + 0.91, 0.86, -4.83, 0.12, 0.095, 0.12]);
  }
  chip(0.97, -3.73, 2.68, 2.36, 0.72, 8, 'U7', 'qfn');
  chip(15.59, -4.36, 2.13, 2.48, 0.94, 6, 'U9', 'qfn');
  chip(5.53, -7.4, 3.72, 2.58, 1.04, 9, 'U8', 'qfn');
  chip(9.38, -13.43, 2.2, 2.1, 0.82, 8, 'U11');
  inductor(8.83, -7.15, 1.78, 0.64, 'L2');
  inductor(2.18, -14.47, 1.55, 0.61, 'L3');
  footprint(13.48, -8.84, 6.07, 5.54, 0.04);
  cityBox(materials.trim, 13.48, 0.2, -8.84, 6.02, 0.37, 5.49);
  cityBox(materials.package, 13.48, 0.55, -8.84, 5.82, 0.42, 5.27);
  cityBox(materials.silver, 13.48, 0.9, -8.84, 5.46, 0.28, 4.84);
  for (let i = 0; i < 12; i++) {
    cityBox(materials.anodized, 10.98 + i * 0.455, 1.9, -8.84, 0.23, 1.75, 4.68);
    cityBox(materials.silver, 10.98 + i * 0.455, 2.79, -8.84, 0.18, 0.045, 4.61);
  }
  silkLabels.push(['U10', 14.21, -5.76, 0.37, 1.25]);

  // The coin cell is recessed into a stamped holder with an exposed spring clip.
  footprint(5.68, -12.08, 4.7, 4.7, 0.02);
  cityCylinder(materials.trim, 5.68, 0.19, -12.08, 4.58, 0.33);
  cityCylinder(materials.anodized, 5.68, 0.365, -12.08, 4.15, 0.18);
  cityCylinder(materials.silver, 5.68, 0.52, -12.08, 3.68, 0.24);
  cityCylinder(materials.steel, 5.68, 0.652, -12.08, 3.21, 0.045);
  for (const side of [-1, 1]) {
    cityBox(materials.silver, 5.68 + side * 1.96, 0.405, -12.08, 0.32, 0.57, 0.97);
    cityBox(materials.silver, 5.68 + side * 1.84, 0.687, -12.08, 0.46, 0.10, 0.85);
  }
  cityBox(materials.silver, 5.68, 0.68, -12.08, 0.92, 0.028, 0.1);
  cityBox(materials.silver, 5.68, 0.68, -12.08, 0.1, 0.028, 0.92);
  silkLabels.push(['BT1', 7.73, -14.58, 0.36, 1.25]);

  // Old Town's FPC runs between the approach and the timeline lane.
  for (const x of [-5.7, -2.8]) headerRow(x, -6.28, 7);
  chip(-1.27, -8.0, 2.42, 1.22, 0.27, 7, '', 'array');
  headerRow(-15.7, -14.87, 9);
  chip(-14.65, -12.4, 2.84, 1.21, 0.37, 8, 'RN3', 'array');
  headerRow(-15.52, -0.81, 7);
  footprint(-6, -3.98, 8.52, 2.74, 0.08);
  cityBox(materials.trim, -6, 0.24, -3.98, 8.52, 0.45, 2.74);
  cityBox(materials.anodized, -6, 0.57, -3.34, 8.38, 0.28, 0.74);
  cityBox(materials.ceramic, -6, 0.42, -4.38, 8.1, 0.27, 1.37);
  cityBox(materials.silver, -6, 0.63, -5.07, 8.35, 0.48, 0.26);
  for (const x of [-9.93, -2.07]) cityBox(materials.silver, x, 0.61, -4.07, 0.42, 0.35, 2.15);
  for (let i = 0; i < 30; i++) {
    cityBox(materials.gold, -9.62 + i * 0.25, 0.567, -4.39, 0.093, 0.04, 1.06);
  }
  silkLabels.push(['J3 FPC', -6, -2.42, 0.32, 2.3]);
  cityObstacles.push(CITADEL);
  const obstacles = [...STATIONS, ...cityObstacles];

  const pourRegions = [
    [[-17, -12.8], [-14, -12.8], [-13.4, -12.2], [-13.4, -4.2], [-14.9, -2.7], [-17, -2.7]],
    [[-16.7, -1], [-13.4, -1], [-10.6, 1.8], [-16.7, 1.8]],
    [[-8.2, 0.02], [-5.1, 0.02], [-3.16, 1.96], [-3.16, 2.76], [-5.33, 2.76], [-8.2, 1.35]],
    [[3.45, -14.55], [8.48, -14.55], [10.4, -12.63], [10.4, -11.02], [8.2, -8.82],
      [4.6, -8.82], [3.45, -9.97]],
    [[11.4, -11.85], [16.95, -11.85], [16.95, -2.96], [14.42, -2.96], [11.4, -5.98]],
    [[-10.32, -10.5], [-4.2, -10.5], [-4.2, -9.81], [-4.84, -9.17],
      [-9.62, -9.17], [-10.32, -9.87]],
    [[-11.52, 13.3], [-3.45, 13.3], [-2.34, 14.41], [-10.41, 14.41]],
    [[1.25, 13.35], [10.65, 13.35], [11.53, 14.23], [2.13, 14.23]],
  ];
  const pourPositions = pourRegions.flatMap(region => {
    const outline = region.map(([x, z]) => new THREE.Vector2(x, -z));
    return THREE.ShapeUtils.triangulateShape(outline, []).flatMap(triangle =>
      triangle.flatMap(i => [outline[i].x, 0.002, -outline[i].y]));
  });
  const pourGeometry = new THREE.BufferGeometry();
  pourGeometry.setAttribute('position', new THREE.Float32BufferAttribute(pourPositions, 3));
  pourGeometry.computeVertexNormals();
  const pour = new THREE.Mesh(pourGeometry, materials.pour);
  pour.receiveShadow = true;
  scene.add(pour);

  function fitText(ctx, line, x, y, size, maxWidth, font) {
    ctx.font = font(size);
    const measured = ctx.measureText(line).width;
    const fittedSize = measured > maxWidth ? size * maxWidth / measured : size;
    if (fittedSize !== size) ctx.font = font(fittedSize);
    ctx.fillText(line, x, y);
    return fittedSize;
  }

  function faceTexture(w, d, paint, scale = 104) {
    return printTexture(Math.round(w * scale), Math.round(d * scale), ctx => {
      ctx.scale(ctx.canvas.width / w, ctx.canvas.height / d);
      paint(ctx, w, d);
    });
  }

  function chipLabel(station, w, d, lang) {
    const ink = [];
    const texture = faceTexture(w, d, ctx => {
      function text(line, x, y, size, maxWidth, weight) {
        const font = pixels => `${weight} ${pixels}px ${BOARD_FONT}`;
        const fittedSize = fitText(ctx, line, x, y, size, maxWidth, font);
        // Measure at texture resolution to avoid rounding the small board-unit font.
        ctx.font = font(fittedSize * 104);
        const metrics = ctx.measureText(line);
        ink.push([
          (x - metrics.actualBoundingBoxLeft / 104) / w - 0.5,
          0.5 - (y - metrics.actualBoundingBoxAscent / 104) / d,
          (x + metrics.actualBoundingBoxRight / 104) / w - 0.5,
          0.5 - (y + metrics.actualBoundingBoxDescent / 104) / d,
        ]);
      }

      const edge = Math.min(w, d) * 0.105;
      const rule = edge + 0.59;
      ctx.fillStyle = palette.print.chipInk;
      ctx.textBaseline = 'middle';
      ctx.beginPath();
      ctx.arc(edge + 0.105, edge + 0.18, 0.07, 0, Math.PI * 2);
      ctx.fill();
      ctx.textAlign = 'right';
      text(station.code, w - edge, edge + 0.18, 0.35, Infinity, 600);
      ctx.fillStyle = palette.print.chipRule;
      ctx.fillRect(edge, rule, w - 2 * edge, 0.022);
      ctx.fillStyle = palette.print.chipInk;
      ctx.textAlign = 'center';
      const isTall = d > w * 1.2;
      const label = lang === 'th' && station.th ? station.th : station.label;
      const center = (d + rule) / 2;
      if (station.role) {
        const scale = Math.min(1, (d - rule) / 1.4);
        text(label, w / 2, center - 0.31 * scale, 0.77 * scale,
          w - 2 * edge, 800);
        text(station.role[lang === 'th' ? 1 : 0], w / 2, center + 0.37 * scale, 0.49 * scale,
          w - 2 * edge, 700);
        return;
      }
      const portraitLines = {
        'ALSO BUILT': ['ALSO', 'BUILT'],
        'START A PROJECT': ['START A', 'PROJECT'],
      };
      const lines = isTall ? portraitLines[label] || [label] : [label];
      lines.forEach((line, i) => text(line, w / 2,
        center + (i - (lines.length - 1) / 2) * 0.84 - (station.status ? 0.53 : 0), 0.94,
        w - 2 * edge, 800));
      if (station.status) {
        const status = lang === 'th' ? station.status.replace('LIVE', 'ใช้งานจริง').replace('BETA', 'เบตา') : station.status;
        const statusLines = isTall ? status.split(' · ') : [status];
        statusLines.forEach((line, i) => text(line, w / 2, center + 0.48 + i * 0.64, 0.54,
          w - 2 * edge, 600));
        text('PHOSIQ', w / 2, center + 0.52 + statusLines.length * 0.64, 0.3, Infinity, 800);
      }
    });
    texture.userData.ink = ink;
    return texture;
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
    const height = station.height ?? (index === 0 ? 0.29 : isContact ? 0.54 : 0.64);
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
    const edgeFingers = [];
    const dockFingers = [];
    for (let pin = 0; pin < count; pin++) {
      const x = station.x + (pin / (count - 1) - 0.5) * (station.w - 0.75);
      if (isContact) {
        // Contact fingers sit in the edge slot and on the inward-facing landing pads.
        edgeFingers.push([x - station.x, palette.fingerY, -station.d / 2 + 0.09, 0.21, 0.13, 0.35]);
        dockFingers.push([x - station.x, 0.073, station.d / 2 + 0.51, 0.26, 0.13, 1.18]);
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
      batch(boxGeometry, materials.gold, edgeFingers, true, group);
      batch(boxGeometry, materials.gold, dockFingers, true, group);
      box(group, materials.trim, 0, 0.038, -station.d / 2 + 0.1, station.w - 0.24, 0.076, 0.31);
      for (const x of [-station.w / 2 + 0.22, station.w / 2 - 0.22]) {
        box(group, connector, x, 0.4, -station.d / 2 + 0.01, 0.44, 0.8, 0.38, true);
      }
      box(group, contactLight, 0, 0.814, -station.d / 2 + 0.5, station.w - 0.68, 0.022, 0.10);
    }
    if (station.id === 'golfmigo') {
      box(group, materials.trim, -3.04, 0.899, 1.82, 1.55, 0.075, 0.73, true);
      batch(boxGeometry, materials.steel, Array.from({ length: 8 }, (_, i) =>
        [-3.7 + i * 0.19, 1.015, 1.82, 0.082, 0.18, 0.68]), true, group);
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
      const maxWidth = w - 2 * left;
      const thai = lang === 'th';
      const headingY = tall ? 1.45 : 1.12;
      const iconSize = tall ? 1.08 : 1.02;
      // Measure and draw at texture-pixel font sizes, with positions in board units.
      const pixelScale = ctx.canvas.height / d;
      function drawLine(line, x, y, size, width, weight) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(1 / pixelScale, 1 / pixelScale);
        fitText(ctx, line, 0, 0, size * pixelScale, width * pixelScale,
          pixels => `${weight} ${pixels}px ${BOARD_FONT}`);
        ctx.restore();
      }
      ctx.fillStyle = palette.print.title;
      ctx.fillRect(0, 0, w, d);
      ctx.strokeStyle = palette.print.titleRule;
      ctx.lineWidth = 0.042;
      ctx.strokeRect(margin, margin, w - 2 * margin, d - 2 * margin);
      ctx.fillStyle = palette.print.chipInk;
      ctx.textBaseline = 'middle';
      if (brandIcon) ctx.drawImage(brandIcon, left, headingY - iconSize / 2, iconSize, iconSize);
      const nameX = left + (brandIcon ? iconSize + 0.21 : 0);
      drawLine('PHOSIQ', nameX, headingY, tall ? 1.03 : 1.02, w - left - nameX, 800);
      ctx.fillStyle = palette.print.titleSecondary;
      const descriptor = thai
        ? (tall ? ['สตูดิโอซอฟต์แวร์ที่ดูแล', 'โดยวิศวกรคนเดียว'] : ['สตูดิโอซอฟต์แวร์ที่ดูแลโดยวิศวกรคนเดียว'])
        : (tall ? ['One-Person', 'Software Studio'] : ['One-Person Software Studio']);
      descriptor.forEach((line, i) => drawLine(line, left, (tall ? 2.63 : 1.86) + i * 0.67,
        tall ? 0.52 : 0.44, maxWidth, 800));
      ctx.fillStyle = palette.print.titleRule;
      ctx.fillRect(left, tall ? 4.02 : 2.38, maxWidth, 0.028);
      ctx.fillStyle = palette.print.chipInk;
      const pitch = thai
        ? (tall ? ['พัฒนาผลิตภัณฑ์ครบวงจร', 'โดยวิศวกรคนเดียว', 'ตั้งแต่ API ฐานข้อมูล เว็บไซต์', 'ไปจนถึง iOS และ Android']
          : ['พัฒนาผลิตภัณฑ์ครบวงจรโดยวิศวกรคนเดียว', 'ตั้งแต่ API ฐานข้อมูล เว็บไซต์ ไปจนถึง iOS และ Android'])
        : (tall ? ['Whole products,', 'one engineer:', 'API, database, web,', 'iOS and Android.']
          : ['Whole products, one engineer:', 'API, database, web, iOS and Android.']);
      pitch.forEach((line, i) => drawLine(line, left, (tall ? 4.7 : 2.93) + i * (tall ? 0.71 : 0.58),
        0.48, maxWidth, 600));
      ctx.fillStyle = palette.print.titleSecondary;
      const founder = thai
        ? (tall ? ['ก่อตั้งโดย', 'Pongpanot Samarkkarn'] : ['ก่อตั้งโดย Pongpanot Samarkkarn'])
        : (tall ? ['Founded by', 'Pongpanot Samarkkarn'] : ['Founded by Pongpanot Samarkkarn']);
      founder.forEach((line, i) => drawLine(line, left, (tall ? 8.02 : 3.98) + i * 0.6,
        tall ? 0.35 : 0.32, maxWidth, 600));
    });
  }

  const titleTextures = Object.fromEntries(['en', 'th'].map(lang => [lang, [
    titleTexture(TITLE.w, TITLE.d, lang, false), titleTexture(TITLE.d, TITLE.w, lang, true),
  ]]));
  const title = print(scene, titleTextures.en[0], TITLE.x, 0.033, TITLE.z, TITLE.w, TITLE.d);

  const busLabels = [
    { label: 'API · PostgreSQL', landscape: [3.65, 3.55], portrait: [2.19, 4.35] },
    { label: 'C++ vision core', landscape: [10.04, 4.68], portrait: [14.19, 2.43] },
  ].map(({ label, landscape, portrait }) => {
    const w = 4.7;
    const d = 0.68;
    const texture = faceTexture(w, d, ctx => {
      ctx.fillStyle = palette.print.bus;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, label, w / 2, d / 2, 0.55, w, size => `700 ${size}px ${BOARD_FONT}`);
    });
    const face = print(scene, texture, landscape[0], 0.034, landscape[1], w, d);
    return { face, landscape, portrait };
  });

  const districtLabels = [
    ['DOWNTOWN · SHIPPED', [0.64, 5.36], [-6.58, 6.95], 4.55],
    ['WORKSHOP · SIDE BUILDS', [8.84, -2.48], [10.22, -8.74], 6.7],
    ['OLD TOWN', [-16.1, -2.3], [-17.15, -2.5], 2.7],
    ['PORT · START A PROJECT', [-5.45, -12.14], [-0.24, -12.88], 5.55],
    ['SINCE 2022', [-16.45, -3.13], [-16.27, -2.9], 2.6, 0.65],
  ].map(([label, landscape, portrait, w, opacity = 1]) => {
    const d = 0.56;
    const texture = faceTexture(w, d, ctx => {
      ctx.globalAlpha = opacity;
      ctx.fillStyle = palette.print.district;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      fitText(ctx, label, w / 2, d / 2, 0.43, w - 0.14, size => `600 ${size}px ${BOARD_FONT}`);
    });
    const face = print(scene, texture, landscape[0], 0.035, landscape[1], w, d);
    return { face, landscape, portrait };
  });
  const switchableLabels = [...busLabels, ...districtLabels];

  const fiducials = [[-15.58, -13.64], [17.14, -13.64], [15.62, 13.67]];
  silkLabels.push(['PHOSIQ', 8.7, -9.13, 0.38, 3.15, 0.79],
    ['Designed in Bangkok', 8.7, -9.65, 0.29, 3.15]);
  // Keep board text and markings in one substrate texture.
  const silk = printTexture(2304, 2048, ctx => {
    ctx.scale(64, 64);
    ctx.translate(18, 16);
    function paintTrace(points) {
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (const point of points.slice(1)) ctx.lineTo(...point);
      ctx.stroke();
    }
    ctx.lineJoin = 'round';
    ctx.strokeStyle = palette.print.shoulder;
    ctx.lineWidth = 0.05;
    for (const offset of [-0.68, 0.68]) paintTrace(offsetTrace(ROAD, offset));
    ctx.strokeStyle = palette.print.road;
    ctx.lineWidth = 0.052;
    ctx.setLineDash([0.34, 0.29]);
    paintTrace(ROAD);
    ctx.setLineDash([]);
    ctx.strokeStyle = palette.print.arrows;
    ctx.lineWidth = 0.065;
    function paintArrow(x, z, dx, dz) {
      ctx.beginPath();
      ctx.moveTo(x - 0.36 * dx, z - 0.36 * dz);
      ctx.lineTo(x + 0.36 * dx, z + 0.36 * dz);
      ctx.lineTo(x + 0.1 * dx + 0.13 * dz, z + 0.1 * dz - 0.13 * dx);
      ctx.moveTo(x + 0.36 * dx, z + 0.36 * dz);
      ctx.lineTo(x + 0.1 * dx - 0.13 * dz, z + 0.1 * dz + 0.13 * dx);
      ctx.stroke();
    }
    for (const [x, z, direction] of [[-6.5, 12.55, 1], [3.6, 12.55, 1], [4.5, -1.35, -1]]) {
      paintArrow(x, z + 0.92, direction, 0);
    }
    const length = Math.hypot(1, TIMELINE_SLOPE);
    const forwardX = 1 / length;
    const forwardZ = -TIMELINE_SLOPE / length;
    const normalX = -forwardZ;
    const normalZ = forwardX;
    TIMELINE_ROAD.slice(1).forEach(([x, z], i) => {
      const [fromX, fromZ] = TIMELINE_ROAD[i];
      paintArrow((fromX + x) / 2 - normalX * 0.31, (fromZ + z) / 2 - normalZ * 0.31, forwardX, forwardZ);
    });
    ctx.fillStyle = palette.print.arrows;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ERAS.forEach(({ dock: [x, z], label }, i) => {
      const side = i === 0 ? -1 : 1;
      const dx = side * normalX;
      const dz = side * normalZ;
      paintTrace([[x + 0.54 * dx, z + 0.54 * dz], [x + 0.81 * dx, z + 0.81 * dz]]);
      fitText(ctx, label, x + 1.12 * dx, z + 1.12 * dz, 0.31, 2.8,
        size => `600 ${size}px ${BOARD_FONT}`);
    });
    if (palette.print.footprint) {
      ctx.strokeStyle = palette.print.footprint;
      ctx.lineWidth = 0.055;
      for (const station of STATIONS) {
        const { left, right, front, back } = bounds(station, 0.48);
        const boardFront = Math.max(front, -HALF_DEPTH + 0.06);
        const inset = station.role ? 0.44 : 0;
        ctx.strokeRect(left + inset, boardFront, right - left - 2 * inset, back - boardFront);
      }
    }
    ctx.fillStyle = ctx.strokeStyle = palette.print.detail;
    ctx.lineWidth = 0.035;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const [label, x, z, size, w = 2.5, d] of silkLabels) {
      if (d) ctx.strokeRect(x - w / 2, z - d / 2, w, d);
      if (label) fitText(ctx, label, x, z, size, w - 0.15, value => `600 ${value}px ${BOARD_FONT}`);
    }
    for (const [x, z] of fiducials) {
      ctx.beginPath();
      ctx.arc(x, z, 0.32, 0, 2 * Math.PI);
      ctx.stroke();
      for (const direction of [-1, 1]) {
        ctx.fillRect(x + direction * 0.39 - 0.05, z - 0.0175, 0.1, 0.035);
        ctx.fillRect(x - 0.0175, z + direction * 0.39 - 0.05, 0.035, 0.1);
      }
    }
    for (const [x, z] of [[-12.2, -12.81], [9.14, -10.2], [4.02, -5.15], [7.89, -8.58]]) {
      ctx.beginPath();
      ctx.arc(x, z, 0.068, 0, 2 * Math.PI);
      ctx.fill();
    }
  });
  print(scene, silk, 0, 0.033, 0, 36, 32);
  batch(boxGeometry, materials.trace, roads);
  batch(boxGeometry, materials.ticks, secondary);
  batch(boxGeometry, contacts, pins, true);
  batch(boxGeometry, materials.buried, buried);
  batch(boxGeometry, materials.avenue, avenues);
  batch(boxGeometry, materials.via, exposed);
  for (const [material, parts] of detailBoxes) batch(boxGeometry, material, parts);
  for (const { id, x, z, w, d } of STATIONS.slice(0, -1)) {
    cityBox(materials.lot, x, 0.026, z, w + 0.86, 0.052, d + (id === 'also-built' ? 0.5 : 0.94));
  }
  for (const [material, parts] of cityBoxes) batch(boxGeometry, material, parts, material !== materials.lot);
  batch(boxGeometry, windowGlass, [...towerBands, ...memoryWindows]);
  const ringGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 12);
  const canGeometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 28);
  for (const [material, parts] of cityCylinders) batch(canGeometry, material, parts, true);
  const coilGeometry = new THREE.TorusGeometry(0.31, 0.026, 6, 20).rotateX(-Math.PI / 2);
  batch(coilGeometry, materials.winding, coilWindings, true);
  batch(ringGeometry, materials.pad, pads);
  batch(ringGeometry, materials.bore ?? materials.trace, holes);
  batch(ringGeometry, materials.via, viaPads);
  batch(ringGeometry, materials.viaHole, viaHoles);
  batch(ringGeometry, materials.gold, fiducials.map(([x, z]) => [x, 0.017, z, 0.32, 0.022, 0.32]));

  const cyan = new THREE.Color(BRAND_EDGE[0]);
  const cyanLight = new THREE.MeshBasicMaterial({ color: cyan, toneMapped: false });
  const roofBeacons = batch(ledGeometry, new THREE.MeshBasicMaterial({ toneMapped: false }), roofLamps);
  const beaconIdle = new THREE.Color(0x306b9d);
  const beaconPeak = new THREE.Color(0xa3e5ff);
  const beaconColor = new THREE.Color();
  beaconColor.copy(beaconIdle).lerp(beaconPeak, 0.36);
  roofLamps.forEach((_, i) => roofBeacons.setColorAt(i, beaconColor));
  roofBeacons.instanceColor.setUsage(THREE.DynamicDrawUsage);

  function lightLines(points, color, opacity) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    const lines = new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({
      color, transparent: true, opacity, depthWrite: false, toneMapped: false,
    }));
    scene.add(lines);
    return lines;
  }

  function outline(x, y, z, w, d, dash = Infinity) {
    const corners = [[x - w / 2, z - d / 2], [x + w / 2, z - d / 2],
      [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]];
    const positions = [];
    for (let i = 0; i < corners.length; i++) {
      const [ax, az] = corners[i];
      const [bx, bz] = corners[(i + 1) % corners.length];
      const count = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / dash));
      for (let j = 0; j < count; j++) {
        const from = j / count;
        const to = (j + (dash === Infinity ? 1 : 0.61)) / count;
        positions.push(THREE.MathUtils.lerp(ax, bx, from), y, THREE.MathUtils.lerp(az, bz, from),
          THREE.MathUtils.lerp(ax, bx, to), y, THREE.MathUtils.lerp(az, bz, to));
      }
    }
    return positions;
  }

  lightLines(outline(0, 0.018, 0, 35.94, 31.94), cyan, 0.64);
  lightLines(outline(FUTURE.x, 0.032, FUTURE.z, FUTURE.w, FUTURE.d, 0.37), cyan, 0.32);

  const capital = new THREE.Group();
  capital.position.set(CITADEL.x, 0, CITADEL.z);
  scene.add(capital);
  const deck = new THREE.Mesh(new THREE.CircleGeometry(PLAZA_RADIUS, 8).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x152d51, roughness: 0.87 }));
  deck.position.y = 0.039;
  deck.receiveShadow = true;
  capital.add(deck);
  const levels = [
    [materials.trim, 0.27, 2.32, 0.46, 2.22],
    [materials.action, 0.54, 2.21, 0.13, 2.11],
    [materials.package, 1.09, 1.94, 0.98, 1.84],
    [materials.action, 1.63, 2.03, 0.12, 1.93],
    [materials.trim, 2.18, 1.65, 1.01, 1.56],
    [materials.action, 2.73, 1.76, 0.14, 1.68],
    [materials.package, 3.29, 1.34, 1.02, 1.27],
    [materials.action, 3.85, 1.47, 0.13, 1.39],
    [materials.trim, 4.18, 0.98, 0.55, 0.92],
  ];
  const capitalHits = levels.map(([material, y, w, h, d]) => box(capital, material, 0, y, 0, w, h, d, true));
  capitalHits.push(deck);
  const capitalAccents = [];
  for (const [y, w, d] of [[0.61, 2.16, 2.08], [1.69, 1.99, 1.89], [2.81, 1.71, 1.64], [3.92, 1.42, 1.34]]) {
    for (const side of [-1, 1]) {
      for (const offset of [-0.25, 0, 0.25]) {
        capitalAccents.push([offset * w, y, side * d / 2, 0.17 * w, 0.036, 0.052]);
        capitalAccents.push([side * w / 2, y, offset * d, 0.05, 0.036, 0.17 * d]);
      }
    }
  }
  batch(boxGeometry, cyanLight, capitalAccents, false, capital);

  const gradient = BRAND_EDGE.map(color => new THREE.Color(color));
  const ring = new THREE.TorusGeometry(0.83, 0.136, 10, 48);
  const vertices = ring.attributes.position;
  const ringColors = new Float32Array(vertices.count * 3);
  const color = new THREE.Color();
  for (let i = 0; i < vertices.count; i++) {
    const t = THREE.MathUtils.clamp(1 + (vertices.getX(i) - vertices.getY(i)) * 0.77, 0, 2);
    const stop = t < 1 ? 0 : 1;
    color.copy(gradient[stop]).lerp(gradient[stop + 1], t - stop).toArray(ringColors, i * 3);
  }
  ring.setAttribute('color', new THREE.BufferAttribute(ringColors, 3));
  const crown = new THREE.Group();
  crown.position.y = 5.7;
  capital.add(crown);
  const crownRing = new THREE.Mesh(ring, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  crown.add(crownRing);
  const sparkle = new THREE.Shape();
  sparkle.moveTo(0, 0.48);
  sparkle.bezierCurveTo(0.084, 0.193, 0.193, 0.084, 0.48, 0);
  sparkle.bezierCurveTo(0.193, -0.084, 0.084, -0.193, 0, -0.48);
  sparkle.bezierCurveTo(-0.084, -0.193, -0.193, -0.084, -0.48, 0);
  sparkle.bezierCurveTo(-0.193, 0.084, -0.084, 0.193, 0, 0.48);
  const crownStar = new THREE.Mesh(new THREE.ExtrudeGeometry(sparkle, {
    depth: 0.07, bevelEnabled: false, curveSegments: 8,
  }), materials.headlight);
  crown.add(crownStar);
  capitalHits.push(crownRing, crownStar);

  const shield = new THREE.Mesh(new THREE.SphereGeometry(PLAZA_RADIUS, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: { tint: { value: cyan } },
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
      vertexShader: `
        varying vec3 viewNormal;
        void main() {
          viewNormal = normalMatrix * normal;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 tint;
        varying vec3 viewNormal;
        void main() {
          float edge = pow(1.0 - abs(normalize(viewNormal).z), 4.0);
          gl_FragColor = vec4(tint, 0.008 + 0.22 * edge);
          #include <colorspace_fragment>
        }`,
    }));
  shield.position.y = 0.045;
  capital.add(shield);

  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 4.2, 16, 1, true),
    new THREE.ShaderMaterial({
      uniforms: { tint: { value: cyan } },
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false,
      vertexShader: `
        varying float rise;
        void main() {
          rise = uv.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 tint;
        varying float rise;
        void main() {
          gl_FragColor = vec4(tint, 0.21 * smoothstep(0.0, 0.24, rise) * (1.0 - smoothstep(0.3, 1.0, rise)));
          #include <colorspace_fragment>
        }`,
    }));
  beam.position.y = 6.53;
  capital.add(beam);

  function boardLegend(lines, w, h, ink, background = null) {
    return faceTexture(w, h, ctx => {
      if (background) {
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillStyle = ink;
      lines.forEach((line, index) => fitText(ctx, line, w / 2, h * (index + 0.51) / lines.length,
        h * 0.68 / lines.length, w - 0.23, size => `800 ${size}px ${BOARD_FONT}`));
    });
  }

  const silkscreens = [
    {
      poses: [[CITADEL.x, CITADEL.z + 1.86, 3.8, 0.59], [CITADEL.x - 1.98, CITADEL.z, 4.14, 0.85]],
      en: [['PHOSIQ CITADEL'], ['PHOSIQ CITADEL']],
      th: [['นครหลวง PHOSIQ'], ['นครหลวง PHOSIQ']],
      ink: '#cbebff', background: '#132847', y: 0.051,
    },
    {
      poses: [[FUTURE.x, FUTURE.z, 4.98, 0.66], [FUTURE.x, FUTURE.z, 3.28, 1.92]],
      en: [['FUTURE TERRITORY'], ['FUTURE', 'TERRITORY']],
      th: [['ดินแดนในอนาคต'], ['ดินแดน', 'ในอนาคต']],
      ink: '#7999b9', y: 0.037,
    },
  ].map(({ poses, en, th, ink, background, y }) => {
    const textures = { en: [], th: [] };
    poses.forEach(([, , w, h], index) => {
      textures.en.push(boardLegend(en[index], w, h, ink, background));
      textures.th.push(boardLegend(th[index], w, h, ink, background));
    });
    const [x, z, w, h] = poses[0];
    const face = print(scene, textures.en[0], x, y, z, w, h);
    face.renderOrder = 2;
    return { poses, textures, face };
  });

  const timeline = packages.filter(({ station }) => station.role);
  const firstYear = timeline[0].station;
  const lastYear = timeline.at(-1).station;
  const timelineX = (firstYear.x + lastYear.x) / 2;
  function chipTerritory(code) {
    const { station, face, group } = packages.find(chip => chip.station.code === code);
    return { x: station.x, z: station.z + face.position.z, y: face.position.y, group,
      halfWidth: station.w / 2, halfDepth: (station.d - (code === 'J1' ? 0.38 : 0)) / 2, slope: 0 };
  }
  const territories = [
    { en: 'SAMNUAN', th: 'SAMNUAN', width: 4.6, anchor: chipTerritory('U1'), node: [-2.15, 1.48, 6.18] },
    { en: 'GOLFMIGO', th: 'GOLFMIGO', width: 4.8, anchor: chipTerritory('U2'), node: [9.0, 1.62, 6.24] },
    { en: 'WORKSHOP', th: 'เวิร์กช็อป', width: 4.8, anchor: chipTerritory('U3'), node: [8.12, 1.46, 0.29] },
    { en: 'CHRONICLE', th: 'เส้นทาง', width: 5.8, phoneHeight: 1.0, follow: true, node: [-9.81, 1.43, -10.92],
      anchor: { x: timelineX, z: timelineZ(timelineX), y: timeline.at(-1).face.position.y,
        halfWidth: (lastYear.x - firstYear.x + firstYear.w) / 2,
        halfDepth: firstYear.d / 2, slope: TIMELINE_SLOPE } },
    { en: 'PORT', th: 'ท่าเชื่อมต่อ', width: 4.0, phoneWidth: 5.0, follow: true,
      anchor: chipTerritory('J1'), node: [-4.42, 1.16, -13.63] },
  ];
  const holograms = territories.map(({ en, th, width, phoneWidth = 5.85, phoneHeight = 1.48, anchor, follow }) => {
    const sizes = [[width, 1.14], [phoneWidth, phoneHeight]];
    const sign = (line, [w, h], typeSize) => faceTexture(w, h, ctx => {
      ctx.fillStyle = 'rgba(7,20,40,.95)';
      ctx.fillRect(0.08, 0.09, w - 0.16, h - 0.18);
      ctx.fillStyle = 'rgba(110,216,255,.07)';
      for (let y = 0.18; y < h - 0.12; y += 0.09) ctx.fillRect(0.1, y, w - 0.2, 0.012);
      ctx.strokeStyle = 'rgba(110,216,255,.70)';
      ctx.lineWidth = 0.023;
      ctx.strokeRect(0.08, 0.09, w - 0.16, h - 0.18);
      ctx.fillStyle = BRAND_EDGE[0];
      ctx.fillRect(0.08, 0.09, 0.23, 0.05);
      ctx.fillRect(w - 0.31, h - 0.14, 0.23, 0.05);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#e2f4ff';
      fitText(ctx, line, w / 2, h * 0.51, typeSize, w - 0.57, size => `800 ${size}px ${BOARD_FONT}`);
    }, 78);
    const signTextures = line => [sign(line, sizes[0], 0.58), sign(line, sizes[1], Math.min(0.89, phoneHeight * 0.65))];
    const textures = { en: signTextures(en) };
    textures.th = en === th ? textures.en : signTextures(th);
    const face = new THREE.Mesh(planeGeometry, new THREE.MeshBasicMaterial({
      map: textures.en[0], transparent: true, depthWrite: false, toneMapped: false,
    }));
    face.position.set(anchor.x, anchor.y, anchor.z);
    face.visible = false;
    face.renderOrder = 3;
    scene.add(face);
    return { face, textures, sizes, anchor, follow };
  });

  const arcs = territories.map(({ node }, i) => {
    const [x, y, z] = node;
    const dx = x - CITADEL.x;
    const dz = z - CITADEL.z;
    return new THREE.QuadraticBezierCurve3(new THREE.Vector3(CITADEL.x, 4.42, CITADEL.z),
      new THREE.Vector3(CITADEL.x + dx * 0.42 - dz * 0.09, 5.55 + i * 0.2, CITADEL.z + dz * 0.45 + dx * 0.09),
      new THREE.Vector3(x, y, z));
  });
  const arcPositions = arcs.flatMap(curve => {
    const points = curve.getPoints(32);
    return points.slice(1).flatMap((point, i) => [points[i].x, points[i].y, points[i].z, point.x, point.y, point.z]);
  });
  lightLines(arcPositions, cyan, 0.31);

  const shuttleGeometry = new THREE.BufferGeometry();
  const nose = [0, 0, 0.38];
  const ridge = [0, 0.14, -0.08];
  const leftWing = [-0.23, 0, -0.23];
  const rightWing = [0.23, 0, -0.23];
  const trailLeft = [-0.1, 0, -0.18];
  const trailRight = [0.1, 0, -0.18];
  const trailEnd = [0, 0, -1.19];
  const hullLight = new THREE.Color(0xc2e9ff);
  const hullShade = new THREE.Color(0x4a85e1);
  shuttleGeometry.setAttribute('position', new THREE.Float32BufferAttribute([
    ...nose, ...ridge, ...leftWing, ...nose, ...rightWing, ...ridge, ...leftWing, ...ridge, ...rightWing,
    ...trailLeft, ...trailEnd, ...trailRight,
  ], 3));
  shuttleGeometry.setAttribute('color', new THREE.Float32BufferAttribute([
    ...[hullLight, hullLight, hullShade, hullLight, hullShade, hullShade, hullShade, hullLight, hullShade]
      .flatMap(tint => [tint.r, tint.g, tint.b, 1]),
    cyan.r, cyan.g, cyan.b, 0.64, cyan.r, cyan.g, cyan.b, 0, cyan.r, cyan.g, cyan.b, 0.64,
  ], 4));
  const flightLanes = [arcs[1], arcs[3], arcs[4]];
  const shuttles = new THREE.InstancedMesh(shuttleGeometry, new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, toneMapped: false,
  }), flightLanes.length);
  const packets = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 8, 6), cyanLight, arcs.length * 2);
  for (const group of [shuttles, packets]) {
    group.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    group.frustumCulled = false;
    group.visible = false;
    scene.add(group);
  }
  const flightPose = new THREE.Object3D();
  const flightAhead = new THREE.Vector3();

  function traceCurve(points) {
    const curve = new THREE.CurvePath();
    points.slice(1).forEach(([x, z], i) => {
      const [fromX, fromZ] = points[i];
      curve.add(new THREE.LineCurve3(new THREE.Vector3(fromX, 0.08, fromZ), new THREE.Vector3(x, 0.08, z)));
    });
    return curve;
  }

  const trafficPaths = [
    offsetTrace(ROAD, -0.25),
    offsetTrace([...API_BUS.slice(0, -1), ...API_APPROACH, ...TIMELINE_APPROACH, ...TIMELINE_ROAD], 0.18),
    offsetTrace(SERVICE_BUS, -0.18),
    offsetTrace([...ROAD_LEGS.at(-1), ROAD_END], 0.27),
    offsetTrace(SERVICE_BUS.slice(-3), 0.22),
  ].map(traceCurve);
  const vehicleColors = [0xb9a276, 0xd4ccba, 0xb9a276, 0xd4ccba, 0xb9a276];
  const vehicles = new THREE.InstancedMesh(boxGeometry, materials.headlight, trafficPaths.length);
  const vehicleLights = new THREE.InstancedMesh(boxGeometry, materials.headlight, trafficPaths.length);
  vehicleColors.forEach((color, i) => vehicles.setColorAt(i, new THREE.Color(color)));
  for (const mesh of [vehicles, vehicleLights]) {
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);
  }
  const vehiclePose = new THREE.Object3D();
  const vehicleAhead = new THREE.Vector3();

  const rover = new THREE.Group();
  rover.visible = false;
  rover.position.set(ENTRY_X, -0.75, ENTRY_Z);
  rover.rotation.y = Math.PI / 2;
  scene.add(rover);
  const shell = box(rover, materials.action, 0, 0.49, -0.04, 1, 1, 1, true);
  shell.geometry = bevelChip(0.98, 0.41, 1.19, 0.065);
  box(rover, materials.trim, 0, 0.245, 0.07, 0.82, 0.16, 1.07, true);
  batch(boxGeometry, cyanLight, [-1, 1].map(side => [side * 0.28, 0.32, 0.64, 0.19, 0.067, 0.055]), false, rover);
  const roverGlow = print(rover, printTexture(128, 128, ctx => {
    const glow = ctx.createRadialGradient(64, 64, 8, 64, 64, 63);
    glow.addColorStop(0, 'rgba(110,216,255,.62)');
    glow.addColorStop(0.57, 'rgba(59,130,246,.23)');
    glow.addColorStop(1, 'rgba(59,130,246,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 128, 128);
  }), 0, 0.052, 0.04, 2.35, 2.55);
  roverGlow.material.blending = THREE.AdditiveBlending;
  box(rover, materials.trim, 0, 0.719, 0.08, 0.24, 0.07, 0.25);
  box(rover, materials.steel, 0, 0.822, 0.08, 0.115, 0.2, 0.12);
  box(rover, materials.edge, 0, 0.701, -0.34, 0.58, 0.024, 0.11);
  const cameraHead = new THREE.Group();
  cameraHead.position.set(0, 0.953, 0.08);
  rover.add(cameraHead);
  box(cameraHead, materials.trim, 0, 0, 0, 0.59, 0.225, 0.39, true);
  box(cameraHead, materials.action, 0, 0.121, -0.007, 0.57, 0.049, 0.36);
  const forwardCylinder = new THREE.CylinderGeometry(0.5, 0.5, 1, 16).rotateX(Math.PI / 2);
  batch(forwardCylinder, materials.steel, [[-0.11, 0.018, 0.205, 0.194, 0.194, 0.048]], false, cameraHead);
  batch(forwardCylinder, materials.lens, [[-0.11, 0.018, 0.234, 0.145, 0.145, 0.023]], false, cameraHead);
  box(cameraHead, materials.headlight, 0.147, 0.017, 0.205, 0.125, 0.092, 0.029);

  const trackHalfRun = 0.468;
  const trackRadius = 0.229;
  const trackY = 0.263;
  const trackSides = [-0.54, 0.54];
  const trackProfile = capsuleOutline(new THREE.Shape(), trackHalfRun, trackRadius);
  const rubberGeometry = new THREE.ExtrudeGeometry(trackProfile, {
    depth: 0.27, bevelEnabled: false, curveSegments: 9,
  }).translate(0, 0, -0.135).rotateY(-Math.PI / 2);
  batch(rubberGeometry, materials.rubber, trackSides.map(x => [x, trackY, 0, 1, 1, 1]), true, rover);
  const wheelFace = new THREE.CylinderGeometry(0.5, 0.5, 1, 12).rotateZ(Math.PI / 2);
  const hubs = trackSides.flatMap(x => [-trackHalfRun, 0, trackHalfRun].map(z =>
    [x + Math.sign(x) * 0.139, trackY, z, 0.02, 0.279, 0.279]));
  batch(wheelFace, materials.trim, hubs, false, rover);
  batch(wheelFace, materials.steel, hubs.map(([x, y, z]) =>
    [x + Math.sign(x) * 0.011, y, z, 0.021, 0.108, 0.108]), false, rover);

  const trackLoop = 4 * trackHalfRun + 2 * Math.PI * trackRadius;
  const linkCount = 26;
  const linkPhase = [0, 0];
  const links = new THREE.InstancedMesh(boxGeometry, materials.tread, linkCount * trackSides.length);
  links.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  links.frustumCulled = false;
  rover.add(links);
  const link = new THREE.Object3D();
  link.scale.set(0.329, 0.037, 0.081);

  function rollTracks(travel, turn) {
    trackSides.forEach((x, side) => {
      linkPhase[side] = THREE.MathUtils.euclideanModulo(linkPhase[side] + travel - x * turn, trackLoop);
      for (let i = 0; i < linkCount; i++) {
        let distance = (linkPhase[side] + i * trackLoop / linkCount) % trackLoop;
        let z;
        let angle;
        const straight = 2 * trackHalfRun;
        const bend = Math.PI * trackRadius;
        if (distance < straight) {
          z = distance - trackHalfRun;
          angle = 0;
        } else if ((distance -= straight) < bend) {
          angle = distance / trackRadius;
          z = trackHalfRun + trackRadius * Math.sin(angle);
        } else if ((distance -= bend) < straight) {
          z = trackHalfRun - distance;
          angle = Math.PI;
        } else {
          angle = Math.PI + (distance - straight) / trackRadius;
          z = -trackHalfRun + trackRadius * Math.sin(angle);
        }
        link.position.set(x, trackY + trackRadius * Math.cos(angle), z);
        link.rotation.x = angle;
        link.updateMatrix();
        links.setMatrixAt(side * linkCount + i, link.matrix);
      }
    });
    links.instanceMatrix.needsUpdate = true;
  }
  rollTracks(0, 0);

  const scan = new THREE.Mesh(planeGeometry, new THREE.MeshBasicMaterial({
    color: 0xdce4f0, transparent: true, opacity: 0, depthWrite: false,
  }));
  scan.rotation.x = -Math.PI / 2;
  scan.renderOrder = 1;
  scan.visible = false;
  scene.add(scan);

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
  const down = (letter, arrow) => keys.has(letter) || keys.has(arrow);
  const joystick = { x: 0, y: 0 };
  const aim = new THREE.Vector3();
  const nextAim = new THREE.Vector3();
  const cameraOffset = new THREE.Vector3();
  const overviewOffset = new THREE.Vector3();
  const overviewUp = new THREE.Vector3();
  const viewOffset = new THREE.Vector3();
  const macroAim = new THREE.Vector3();
  const macroOffset = new THREE.Vector3();
  const cameraRight = new THREE.Vector3();
  const cameraUp = new THREE.Vector3();
  const driveUp = new THREE.Vector3();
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
  let mastBounds = null;
  let headerBounds = null;
  let headerBottom = FRAME_MARGIN;
  let captionReserve = 34;
  let panelWidth = 0;
  let sheetHeight = 0;
  let viewHeight = 42;
  let frame = 0;
  let lastTime = 0;
  let firstFrame = true;
  let pointer = null;
  let phase = 'intro';
  let phaseStartedAt = 0;
  let revealProgress = 0;
  let headLead = 0;
  let scanAt = null;
  let sweepX = false;
  let sweepFrom = 1;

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
    const onPlaza = Math.hypot(rover.position.x - CITADEL.x, rover.position.z - CITADEL.z) <= PLAZA_RADIUS;
    if (onPlaza) {
      closest = CITADEL;
      distance = 0;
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
    scanAt = null;
    if (!motion.matches && station !== CITADEL && distance <= OPEN_DISTANCE) {
      const { group, face, w, d } = packages[STATIONS.indexOf(station)];
      const dx = rover.position.x - station.x;
      const dz = rover.position.z - station.z;
      sweepX = Math.abs(dx / w) > Math.abs(dz / d);
      sweepFrom = Math.sign(sweepX ? dx : dz) || 1;
      scanAt = performance.now();
      group.add(scan);
      scan.position.set(face.position.x, face.position.y + 0.008, face.position.z);
      scan.scale.set(sweepX ? 0.045 : w * 0.89, sweepX ? d * 0.89 : 0.045, 1);
    }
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
    jumpToStation(station, source);
  }

  function jumpToStation(station, source) {
    cancelTravel();
    const { x, z } = dock(station);
    rover.position.set(x, 0, z);
    rover.rotation.y = Math.atan2(station.x - x, station.z - z);
    renderer.shadowMap.needsUpdate = true;
    inspect(station, source);
    updateCamera(0, true);
  }

  function travelTo(id, source = 'tap') {
    if (phase !== 'ready') return false;
    const station = STATIONS.find(entry => entry.id === id);
    if (!station) return false;
    return travelToStation(station, source);
  }

  function travelToStation(station, source) {
    if (motion.matches) {
      jumpToStation(station, source);
      return true;
    }
    const dockX = station.dock[0];
    const dockZ = station.dock[1];
    if (Math.hypot(rover.position.x - dockX, rover.position.z - dockZ) < 0.06) {
      cancelTravel();
      inspect(station, source);
      return true;
    }
    const to = STATIONS.indexOf(station);
    const from = STATIONS.findIndex(({ dock: [x, z] }) =>
      Math.hypot(rover.position.x - x, rover.position.z - z) < 0.06);
    const leg = to < 0 ? null : from === to - 1 && from >= 0 ? ROAD_LEGS[from]
      : from === to + 1 ? [...ROAD_LEGS[to]].reverse() : null;
    const targetPath = leg ? leg.slice(1).map(([x, z]) => ({ x, z })) : routeTo(rover.position, dock(station), obstacles);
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

  function clearCity(x, z) {
    return cityObstacles.every(part => distanceToPackage(x, z, part) >= ROVER_RADIUS - 1e-6);
  }

  function updateRover(dt) {
    headLead = 0;
    const x = Number(down('d', 'arrowright')) - Number(down('a', 'arrowleft')) + joystick.x + (pointer?.driveX ?? 0);
    const y = Number(down('w', 'arrowup')) - Number(down('s', 'arrowdown')) - joystick.y - (pointer?.driveY ?? 0);
    const input = Math.min(1, Math.hypot(x, y));
    const driving = input > 0.04;
    if (driving) {
      setOverview(false);
      if (destination) cancelTravel();
      // Invert the board's screen projection. Compensate for foreshortening
      // along screen-up so an input diagonal remains diagonal on screen.
      driveUp.crossVectors(viewOffset, cameraRight).normalize();
      const up = y / (driveUp.x ** 2 + driveUp.z ** 2);
      driveDirection.set(cameraRight.x * x + driveUp.x * up, 0,
        cameraRight.z * x + driveUp.z * up).normalize();
    }
    if (destination) {
      const next = path[0];
      const dx = next.x - rover.position.x;
      const dz = next.z - rover.position.z;
      const distance = Math.hypot(dx, dz);
      const targetAngle = Math.atan2(dx, dz);
      if (distance > 0.035) {
        const turn = angleBetween(rover.rotation.y, targetAngle);
        headLead = THREE.MathUtils.clamp(turn * 0.48, -0.36, 0.36);
        rover.rotation.y += turn * Math.min(1, dt * 11);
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
          rover.rotation.y = Math.atan2(station.x - next.x, station.z - next.z);
          inspect(station, travelSource);
        }
      }
      positionRover();
      return;
    }

    const targetSpeed = driving ? input * 8.8 : 0;
    speed += THREE.MathUtils.clamp(targetSpeed - speed, -52 * dt, 28 * dt);
    if (speed > 0) {
      const turn = angleBetween(rover.rotation.y, Math.atan2(driveDirection.x, driveDirection.z));
      headLead = THREE.MathUtils.clamp(turn * 0.48, -0.36, 0.36);
      rover.rotation.y += turn * (1 - Math.exp(-20 * dt));
      const { x: fromX, z: fromZ } = rover.position;
      const toX = fromX + driveDirection.x * speed * dt;
      const toZ = fromZ + driveDirection.z * speed * dt;
      rover.position.set(toX, 0, toZ);
      positionRover();
      if (!clearCity(rover.position.x, rover.position.z)) {
        // Slide along the footprint when a diagonal input meets a building.
        rover.position.set(toX, 0, fromZ);
        positionRover();
        if (!clearCity(rover.position.x, rover.position.z)) {
          rover.position.set(fromX, 0, toZ);
          positionRover();
          if (!clearCity(rover.position.x, rover.position.z)) rover.position.set(fromX, 0, fromZ);
        }
      }
    }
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
    const roverHalfHeight = 0.56;
    const roverRight = cameraRight.dot(rover.position);
    const roverUp = cameraUp.dot(rover.position) + roverHalfHeight * cameraUp.y;
    const chipRight = cameraRight.x * active.x + cameraRight.z * active.z;
    const chipHalfHeight = active === CITADEL ? 3.34 : active.id === 'golfmigo' ? 0.68 : 0.56;
    const chipUp = cameraUp.x * active.x + cameraUp.z * active.z + chipHalfHeight * cameraUp.y;
    const chipHalfWidth = active.w / 2 + 0.05;
    const chipHalfDepth = active.d / 2 + 0.43;
    const chipRightRadius = Math.abs(cameraRight.x) * chipHalfWidth + Math.abs(cameraRight.z) * chipHalfDepth;
    const chipUpRadius = Math.abs(cameraUp.x) * chipHalfWidth + Math.abs(cameraUp.z) * chipHalfDepth + chipHalfHeight * cameraUp.y;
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
    const topReserve = portrait ? overviewTop : headerBottom + 12;
    const bottomReserve = portrait ? 34 : captionReserve;
    const availableHeight = Math.max(1, height - topReserve - bottomReserve);
    const widthHeight = boardWidth / (portrait ? Math.max(1, width - 2 * FRAME_MARGIN) / height : projectionAspect * 0.9);
    overviewOffset.copy(cameraOffset);
    if (!portrait) {
      // Use a lower elevation on wider displays to keep the board inside the header
      // and caption while maintaining the same screen-relative driving axes.
      const horizontal = Math.hypot(cameraOffset.x, cameraOffset.z);
      const flatDepth = 2 * (HALF_WIDTH * Math.abs(cameraRight.z) + HALF_DEPTH * Math.abs(cameraRight.x));
      const elevationSine = THREE.MathUtils.clamp((widthHeight * availableHeight / height - 1.1) / flatDepth,
        0.41, cameraOffset.y / cameraOffset.length());
      overviewOffset.y = horizontal * elevationSine / Math.sqrt(1 - elevationSine ** 2);
    }
    overviewUp.crossVectors(overviewOffset, cameraRight).normalize();
    const boardHeight = 2 * (HALF_WIDTH * Math.abs(overviewUp.x) + HALF_DEPTH * Math.abs(overviewUp.z)) -
      BOARD_BOTTOM * overviewUp.y;
    const overviewHeight = Math.max(
      widthHeight, (boardHeight + (portrait ? 0 : 0.36)) * height / availableHeight);
    const following = portrait ? Math.max(25, 18 / projectionAspect) : Math.max(24, 25 / projectionAspect);
    let targetHeight = overview ? overviewHeight : following;
    nextAim.set(overview ? 0 : rover.position.x * 0.81, overview ? BOARD_BOTTOM / 2 : 0,
      overview ? 0 : rover.position.z * 0.78);
    if (overview) {
      nextAim.addScaledVector(overviewUp, (topReserve - bottomReserve) * overviewHeight / (2 * height));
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
      viewOffset.copy(macroOffset).lerp(overviewOffset, pullback);
    } else {
      const blend = cut || phase === 'arrive' || motion.matches ? 1 : 1 - Math.exp(-dt * (phoneSheet ? 18 : 5.2));
      viewHeight = THREE.MathUtils.lerp(viewHeight, targetHeight, blend);
      aim.lerp(nextAim, blend);
      viewOffset.lerp(overview ? overviewOffset : cameraOffset, blend);
    }
    camera.position.copy(aim).add(viewOffset);
    camera.left = -viewHeight * projectionAspect / 2;
    camera.right = -camera.left;
    camera.top = viewHeight / 2;
    camera.bottom = -camera.top;
    camera.lookAt(aim);
    camera.updateProjectionMatrix();
    if (overview && !overviewVisible && Math.abs(viewHeight - overviewHeight) < 0.12 &&
        aim.distanceToSquared(nextAim) < 0.015 && viewOffset.distanceToSquared(overviewOffset) < 0.015) {
      overviewVisible = true;
      onOverviewChange(true);
    }
  }

  function measureOverlays() {
    const { left: canvasLeft, top: canvasTop } = canvas.getBoundingClientRect();
    const bounds = element => {
      if (!element) return null;
      const { left, right, top, bottom } = element.getBoundingClientRect();
      return [left - canvasLeft, top - canvasTop, right - canvasLeft, bottom - canvasTop];
    };
    mastBounds = bounds(mast);
    headerBounds = bounds(header);
    const mastBottom = mastBounds?.[3] ?? 0;
    overviewTop = THREE.MathUtils.clamp(mastBottom + 12, FRAME_MARGIN, Math.max(FRAME_MARGIN, height * 0.4));
    headerBottom = header?.offsetHeight ?? FRAME_MARGIN;
    const captionTop = caption ? caption.getBoundingClientRect().top - canvasTop : height - 28;
    captionReserve = Math.max(24, height - captionTop + 7);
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
    for (const label of switchableLabels) {
      const [x, z] = portrait ? label.portrait : label.landscape;
      label.face.position.x = x;
      label.face.position.z = z;
      label.face.rotation.z = portrait ? -Math.PI / 2 : 0;
    }
    for (const { face, textures, poses } of silkscreens) {
      const index = Number(portrait);
      const [x, z, w, h] = poses[index];
      face.position.x = x;
      face.position.z = z;
      face.scale.set(w, h, 1);
      face.rotation.z = portrait ? -Math.PI / 2 : 0;
      face.material.map = textures[language][index];
    }
    for (const { face, textures } of holograms) {
      face.material.map = textures[language][Number(portrait)];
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
    if (!pulsing) dockedAt = 0;
    const lit = active?.id === 'contact';
    const flash = pulsing ? Math.sin(Math.PI * Math.max(0, elapsed) / PULSE_SECONDS) : 0;
    connector.emissiveIntensity = lit ? 0.1 + flash * 0.32 : flash * 0.32;
    contactLight.color.copy(edgeIdle).lerp(edgeLit, Math.max(lit ? 0.62 : 0, flash));
  }

  function updateRobotDetail(time, dt, travel, turn) {
    const reduced = motion.matches;
    if (!reduced && (travel > 0.0001 || Math.abs(turn) > 0.0001)) rollTracks(travel, turn);
    const inspecting = active && distanceToPackage(rover.position.x, rover.position.z, active) <= RELEASE_DISTANCE;
    const targetYaw = inspecting
      ? Math.atan2(active.x - rover.position.x, active.z - rover.position.z) - rover.rotation.y
      : reduced ? 0 : headLead;
    const yawStep = angleBetween(cameraHead.rotation.y, targetYaw) * (reduced ? 1 : 1 - Math.exp(-dt * 16));
    if (Math.abs(yawStep) > 0.0001) {
      cameraHead.rotation.y += yawStep;
      renderer.shadowMap.needsUpdate = true;
    }
    const progress = scanAt === null ? 1 : Math.max(0, (time - scanAt) / (SCAN_SECONDS * 1000));
    scan.visible = Boolean(inspecting && !reduced && progress < 1);
    if (!scan.visible) {
      scanAt = null;
      return;
    }
    const axis = sweepX ? 'x' : 'z';
    const surfaceSize = sweepX ? active.w : active.d;
    const center = !sweepX && active.id === 'contact' ? 0.19 : 0;
    scan.position[axis] = center + sweepFrom * surfaceSize * (0.42 - 0.84 * progress);
    scan.material.opacity = 0.76 * Math.min(1, progress * 10, (1 - progress) * 10);
  }

  function updateBoardActivity(time) {
    vehicles.visible = vehicleLights.visible = !motion.matches;
    if (!vehicles.visible) return;
    const count = dockedAt ? trafficPaths.length : 3;
    vehicles.count = vehicleLights.count = count;
    for (let i = 0; i < count; i++) {
      const curve = trafficPaths[i];
      const t = i < 3
        ? (time * 0.0021 / curve.getLength() + 0.25 * i + 0.08) % 1
        : Math.max(0, (time - dockedAt) / (PULSE_SECONDS * 1000));
      const envelope = Math.max(0.001, Math.min(1, t * 18, (1 - t) * 18));
      curve.getPoint(t, vehiclePose.position);
      curve.getPoint(Math.min(1, t + 0.002), vehicleAhead);
      const yaw = Math.atan2(vehicleAhead.x - vehiclePose.position.x, vehicleAhead.z - vehiclePose.position.z);
      vehiclePose.position.y = 0.075;
      vehiclePose.rotation.y = yaw;
      vehiclePose.scale.set(0.13 * envelope, 0.078, 0.36 * envelope);
      vehiclePose.updateMatrix();
      vehicles.setMatrixAt(i, vehiclePose.matrix);
      vehiclePose.position.x += Math.sin(yaw) * 0.16 * envelope;
      vehiclePose.position.z += Math.cos(yaw) * 0.16 * envelope;
      vehiclePose.position.y = 0.103;
      vehiclePose.scale.set(0.096 * envelope, 0.034, 0.054 * envelope);
      vehiclePose.updateMatrix();
      vehicleLights.setMatrixAt(i, vehiclePose.matrix);
    }
    vehicles.instanceMatrix.needsUpdate = vehicleLights.instanceMatrix.needsUpdate = true;
  }

  function projectInk(face) {
    face.updateWorldMatrix(true, false);
    return face.material.map.userData.ink.map(([left, top, right, bottom]) =>
      [[left, top], [right, top], [right, bottom], [left, bottom]].map(([x, y]) => {
        projected.set(x, y, 0).applyMatrix4(face.matrixWorld).project(camera);
        return [(projected.x + 1) * width / 2, (1 - projected.y) * height / 2];
      }));
  }

  // Find the part of a projected text quad in the banner's vertical column.
  function inkSpan(quad, left, right) {
    let top = Infinity;
    let bottom = -Infinity;
    for (let i = 0; i < quad.length; i++) {
      const [x, y] = quad[i];
      const [nextX, nextY] = quad[(i + 1) % quad.length];
      if (x >= left && x <= right) {
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
      for (const edge of [left, right]) {
        if ((x < edge && nextX > edge) || (x > edge && nextX < edge)) {
          const intersection = y + (nextY - y) * (edge - x) / (nextX - x);
          top = Math.min(top, intersection);
          bottom = Math.max(bottom, intersection);
        }
      }
    }
    return top <= bottom ? [top, bottom] : null;
  }

  const signUp = new THREE.Vector3();
  function updateHolograms() {
    const overviewSigns = overview && (phase === 'ready' || phase === 'arrive' || revealProgress > 0.76);
    const following = !overview && phase === 'ready' && !panelOpen;
    for (const { face } of holograms) face.visible = false;
    const candidates = overviewSigns ? holograms : following ? holograms.filter(({ anchor, follow }) =>
      follow && Math.hypot(anchor.x - rover.position.x, anchor.z - rover.position.z) <= 6) : [];
    if (!candidates.length) return;

    camera.updateMatrixWorld();
    signUp.setFromMatrixColumn(camera.matrixWorld, 1);
    const pixels = height / viewHeight;
    const risePixels = pixels * signUp.y;
    const groundUp = signUp.x ** 2 + signUp.z ** 2;
    const ink = packages.flatMap(({ face }) => projectInk(face));
    const occupied = [headerBounds, overviewVisible ? mastBounds : null].filter(Boolean);
    const clearance = 0.75;
    for (const { face, sizes, anchor } of candidates) {
      const { x, z, halfWidth, halfDepth, slope } = anchor;
      const y = anchor.y + (anchor.group?.position.y ?? 0);
      projected.set(x, y, z).project(camera);
      const centerX = (projected.x + 1) * width / 2;
      const baseY = (1 - projected.y) * height / 2;
      // A vertical lift moves the projected centre towards the back of the package.
      // Stop inside that footprint or, for Chronicle, inside the slanted row.
      const maxLift = 0.98 * groundUp / signUp.y * Math.min(
        halfWidth / Math.abs(signUp.x), halfDepth / Math.abs(signUp.z + slope * signUp.x));
      const [signWidth, signHeight] = sizes[Number(portrait)];
      for (const scale of [0.6, 0.52, 0.44, 0.38]) {
        // The texture has a transparent margin outside its border.
        const halfW = (signWidth / 2 - 0.065) * scale * pixels;
        const halfH = (signHeight / 2 - 0.075) * scale * pixels;
        const left = centerX - halfW;
        const right = centerX + halfW;
        if (left < 0 || right > width) continue;
        const spans = ink.map(quad => inkSpan(quad, left - clearance, right + clearance)).filter(Boolean);
        for (const [l, top, r, bottom] of occupied) {
          if (r + clearance >= left && l - clearance <= right) spans.push([top, bottom]);
        }
        // Start just above the chip, then lift only as far as needed to clear the ink.
        let centerY = Math.min(height - halfH, baseY - risePixels * (signHeight * scale * signUp.y / 2 + 0.06));
        spans.sort((a, b) => b[1] - a[1]);
        for (const [top, bottom] of spans) {
          if (centerY + halfH + clearance > top && centerY - halfH - clearance < bottom) {
            centerY = top - halfH - clearance;
          }
        }
        if (centerY < halfH || baseY - centerY > risePixels * maxLift) continue;
        face.position.set(x, y + (baseY - centerY) / risePixels, z);
        face.quaternion.copy(camera.quaternion);
        face.scale.set(signWidth * scale, signHeight * scale, 1);
        face.visible = true;
        occupied.push([left, centerY - halfH, right, centerY + halfH]);
        break;
      }
    }
  }

  let beaconsAnimated = false;
  function updateKingdom(time) {
    const reduced = motion.matches;
    crown.quaternion.copy(camera.quaternion);
    if (!reduced) crown.rotateY(Math.sin(time * 0.00046) * 0.46);
    updateHolograms();
    if (!reduced || beaconsAnimated) {
      for (let i = 0; i < roofLamps.length; i++) {
        const intensity = reduced ? 0.36 : 0.31 + 0.25 * Math.sin(time * 0.00105 + i * 1.37);
        roofBeacons.setColorAt(i, beaconColor.copy(beaconIdle).lerp(beaconPeak, intensity));
      }
      roofBeacons.instanceColor.needsUpdate = true;
      beaconsAnimated = !reduced;
    }
    packets.visible = shuttles.visible = !reduced && (phase === 'ready' || phase === 'arrive');
    if (!packets.visible) return;

    flightPose.rotation.set(0, 0, 0);
    for (let i = 0; i < arcs.length; i++) {
      for (let j = 0; j < 2; j++) {
        const t = (time * (0.00023 + i * 0.000013) + i * 0.144 + j * 0.49) % 1;
        const size = Math.max(0.001, Math.min(1, t * 14, (1 - t) * 14));
        arcs[i].getPoint(t, flightPose.position);
        flightPose.scale.setScalar(size);
        flightPose.updateMatrix();
        packets.setMatrixAt(i * 2 + j, flightPose.matrix);
      }
    }
    for (let i = 0; i < flightLanes.length; i++) {
      const curve = flightLanes[i];
      const t = (time * (0.000097 + i * 0.000008) + 0.19 + i * 0.29) % 1;
      curve.getPoint(t, flightPose.position);
      curve.getPoint(t + 0.005, flightAhead);
      flightPose.rotation.y = Math.atan2(flightAhead.x - flightPose.position.x, flightAhead.z - flightPose.position.z);
      flightPose.position.y += 0.58 + 0.35 * Math.sin(Math.PI * t);
      flightPose.scale.setScalar(Math.max(0.001, Math.min(1, t * 12, (1 - t) * 12)));
      flightPose.updateMatrix();
      shuttles.setMatrixAt(i, flightPose.matrix);
    }
    packets.instanceMatrix.needsUpdate = shuttles.instanceMatrix.needsUpdate = true;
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
    const travel = Math.hypot(rover.position.x - beforeX, rover.position.z - beforeZ);
    const turn = angleBetween(beforeYaw, rover.rotation.y);
    updateRobotDetail(time, dt, travel * (phase === 'arrive' && rover.position.x < beforeX ? -1 : 1),
      THREE.MathUtils.clamp(turn, -0.5, 0.5));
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
      if (!isContact) body.material = selected ? materials.action : materials.chip;
    }
    updateClosingBeat(time);
    updateBoardActivity(time);
    updateCamera(dt);
    updateKingdom(time);
    renderer.render(scene, camera);
    if (firstFrame) {
      canvas.dataset.firstFrameDrawCalls = String(renderer.info.render.calls);
      firstFrame = false;
    }
    if (phase === 'ready' && overview && overviewVisible) {
      const calls = String(renderer.info.render.calls);
      if (canvas.dataset.overviewDrawCalls !== calls) canvas.dataset.overviewDrawCalls = calls;
    }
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

  const pickTargets = [...bodies, ...capitalHits];
  function pickStation(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    tapPoint.set((clientX - rect.left) / rect.width * 2 - 1, 1 - (clientY - rect.top) / rect.height * 2);
    ray.setFromCamera(tapPoint, camera);
    const hit = ray.intersectObjects(phase === 'intro' ? bodies : pickTargets, false)[0];
    if (!hit) return null;
    if (capitalHits.includes(hit.object)) return CITADEL;
    return STATIONS[bodies.indexOf(hit.object)];
  }

  function stationAt(clientX, clientY) {
    return pickStation(clientX, clientY)?.id ?? null;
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
    let station = pickStation(event.clientX, event.clientY);
    if (!station && event.pointerType !== 'mouse') {
      let closest = 23;
      for (const candidate of STATIONS) {
        projected.set(candidate.x, 0.6, candidate.z).project(camera);
        const distance = Math.hypot(x - (projected.x + 1) * rect.width / 2,
          y - (1 - projected.y) * rect.height / 2);
        if (distance < closest) {
          closest = distance;
          station = candidate;
        }
      }
    }
    if (station) {
      onManualInput('tap');
      travelToStation(station, 'tap');
    }
  }

  const signal = { signal: listeners.signal };
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    if (phase === 'reveal' || phase === 'arrive') finishIntro(false, true);
    if (destination) jumpToStation(destination, travelSource);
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
  if (caption) overlayObserver.observe(caption);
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
      for (const { textures } of [...silkscreens, ...holograms]) {
        Object.values(textures).flat().forEach(texture => resources.add(texture));
      }
      resources.forEach(resource => resource.dispose());
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
