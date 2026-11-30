/* Maquette 3D « maison de poupée » générée à partir d'une description du plan (LISTING).
   Le plan de l'annonce fait 1456×819 px ; toutes les cotes ci-dessous sont en pixels de ce plan.
   Pour un autre logement, on ne change que LISTING : le moteur reste le même. */
(function () {
const DEFAULT_LISTING = {
  planSize: [1460, 830],
  pxToM: 0.009,              // 72 m² ≈ 1 100 × 800 px sur le plan
  wallH: 1.45,           // murs coupés à mi-hauteur, comme une maquette d'architecte
  floor: [[-35, 15, 1115, 455], [110, 455, 1115, 805]],
  exterior: 22, interior: 12,
  walls: [
    // [x1, y1, x2, y2, épaisseur ('ext'|'int'), ouvertures [début, fin, 'door'|'window'|'bay'] le long du mur]
    [-35, 15, 1115, 15, "ext", [[420, 560, "window"], [760, 980, "window"]]],
    [1115, 15, 1115, 805, "ext", [[45, 285, "bay"], [345, 520, "bay"], [585, 735, "window"]]],
    [110, 805, 1115, 805, "ext", [[820, 960, "window"]]],
    [-35, 15, -35, 455, "ext", [[290, 410, "window"]]],   // mur ouest reculé de 45 cm
    [-35, 455, 110, 455, "ext", []],
    [110, 455, 110, 805, "ext", [[495, 575, "door"]]],
    [-35, 265, 460, 265, "int", []],
    [460, 265, 460, 450, "int", [[272, 352, "slide"]]],   // cabine élargie, couloir plus étroit
    [110, 585, 325, 585, "int", [[195, 305, "door"]]],
    [325, 585, 325, 660, "int", []],
    [110, 660, 325, 660, "int", []],
    [325, 640, 480, 640, "int", [[345, 455, "door"]]],
    [480, 640, 480, 805, "int", []],
    [480, 640, 640, 640, "int", []],
    [640, 315, 640, 805, "int", [[460, 530, "door"], [545, 615, "door"], [650, 715, "door"]]],
    [640, 315, 1115, 315, "int", []],   // couloir ouvert sur le séjour (plus de placard)
    [640, 537, 1115, 537, "int", []],
  ],
  tiles: [[110, 585, 325, 660], [110, 660, 480, 805], [480, 640, 640, 805]],
  rooms: [
    { name: "Séjour & cuisine", scene: "sejour", rects: [[460, 15, 1115, 315], [-35, 15, 460, 265], [460, 315, 555, 445]], label: [760, 300] },
    { name: "Entrée", scene: "entree", rects: [[110, 445, 640, 585], [325, 585, 640, 640], [555, 315, 640, 445]], label: [470, 520] },
    { name: "Cabine montagne", scene: "cabine", rects: [[-35, 265, 460, 445]], label: [260, 355] },
    { name: "Chambre 1", scene: null, rects: [[640, 315, 1115, 537]], label: [880, 430] },
    { name: "Chambre parentale", scene: "chambre", rects: [[640, 537, 1115, 805]], label: [880, 650] },
    { name: "Salle de bain", scene: "sdb", rects: [[110, 660, 480, 805]], label: [300, 735] },
    { name: "Salle d'eau", scene: "chambre", rects: [[480, 640, 640, 805]], label: [560, 720] },
    { name: "WC", scene: null, rects: [[110, 585, 325, 660]], label: [215, 622] },
    { name: "Terrasse", scene: "terrasse", rects: [[1137, 15, 1430, 480]], label: [1285, 250] },
  ],
  balcony: { rect: [1137, 15, 1430, 480], parapet: 1.0 },
  panels: [[560, 15, 1110, 15, 1], [-35, 30, -35, 255, 1]],   // lambris bois : segment de mur + côté (1 = vers l'intérieur)
  furniture: [
    ["kitchen", -35, 15, 55, 265, 55, 210, 380, 265],
    // cuisine : hotte + 2 placards muraux au-dessus de la plaque, évier + placards muraux face à l'entrée de la cuisine
    ["model", "hoodModern", 242, 248, 180, .62, 1.0], ["wallCabinet", 120, 235, 205, 265], ["wallCabinet", 280, 235, 365, 265],
    ["sink", 10, 150, 90], ["wallCabinet", -35, 105, -5, 215],
    ["table", 340, 80, 540, 160, 3, "right"], ["sofa", 740, 25, 1005, 100, 0], ["rug", 760, 110, 1000, 250],
    ["coffeeTable", 870, 165, 48], ["armchair", 710, 245, 40], ["armchair", 1000, 235, -40],
    ["sideboard", 1040, 300, 1100, 312],
    ["rotated", 90, 80, 395, ["bunk", 30, 285, 130, 505]], ["dresser", 400, 362, 454, 442], ["closet", 130, 450, 460, 497], ["skiBench", 597, 328, 636, 437],
    ["bed", 780, 320, 970, 468, 0], ["bed", 780, 543, 970, 692, 0], ["closet", 650, 745, 790, 800],
    ["nightstand", 745, 322], ["nightstand", 985, 322], ["nightstand", 745, 545], ["nightstand", 985, 545],
    ["bath", 135, 672, 285, 800], ["model", "toilet", 305, 775, 180, .42], ["vanity", 330, 660, 460, 690],
    ["model", "toilet", 250, 605, 0, .42], ["shower", 490, 715, 635, 800], ["vanity", 560, 645, 635, 672],
    ["adirondack", 1220, 120, 200], ["adirondack", 1330, 120, 160], ["model", "pottedPlant", 1395, 440, 0, .55],
    ["model", "pottedPlant", 1080, 45, 0, .45], ["model", "lampRoundFloor", 1070, 225, 0, .38],
    ["model", "books", 1070, 306, 0, .32, .56], ["model", "kitchenCoffeeMachine", 12, 235, 90, .28, .9],
    ["model", "lampRoundTable", 745, 344, 0, .26, .45], ["model", "lampRoundTable", 985, 344, 0, .26, .45],
    ["model", "lampRoundTable", 745, 567, 0, .26, .45], ["model", "lampRoundTable", 985, 567, 0, .26, .45],
    ["model", "plantSmall2", 600, 660, 0, .22, .85],
  ],
};

let renderer, scene, camera, raycaster, pointer, roomMeshes = [], labels = [], built = false, running = false;
let az = -0.55, pol = 0.78, dist = 19, tAz = az, tPol = pol, tDist = dist, auto = true, dragging = false, lastX = 0, lastY = 0, moved = 0;
const target = new THREE.Vector3(0, 0, 0);
let LISTING = DEFAULT_LISTING, M = .009, CX = 720, CY = 410, EXTENT = 12, root = null;
const X = px => (px - CX) * M, Z = py => (py - CY) * M;
function setFrame() {
  M = LISTING.pxToM;
  const xs = [], ys = [];
  for (const [x1, y1, x2, y2] of LISTING.walls) xs.push(x1, x2), ys.push(y1, y2);
  if (LISTING.balcony) { const b = LISTING.balcony.rect; xs.push(b[0], b[2]); ys.push(b[1], b[3]); }
  if (!xs.length) { xs.push(0, LISTING.planSize[0]); ys.push(0, LISTING.planSize[1]); }
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  CX = (x0 + x1) / 2; CY = (y0 + y1) / 2; EXTENT = Math.max(4, Math.max(x1 - x0, y1 - y0) * M);
}

/* ---------- procedural textures ---------- */
function canvasTex(w, h, draw, rep) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]);
  t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t;
}
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const oak = canvasTex(512, 512, (g, w, h) => {
  const r = rnd(7), rows = 8;
  for (let i = 0; i < rows; i++) {
    let x = -r() * 200;
    while (x < w) {
      const len = 180 + r() * 160, l = 58 + r() * 10;
      g.fillStyle = `hsl(${30 + r() * 4}, ${40 + r() * 10}%, ${l}%)`; g.fillRect(x, i * h / rows, len, h / rows);
      g.strokeStyle = "rgba(90,60,30,.10)"; for (let k = 0; k < 6; k++) { g.beginPath(); const yy = i * h / rows + r() * h / rows; g.moveTo(x, yy); g.bezierCurveTo(x + len / 3, yy + 3, x + 2 * len / 3, yy - 3, x + len, yy); g.stroke(); }
      g.fillStyle = "rgba(70,45,20,.35)"; g.fillRect(x, i * h / rows, 2, h / rows);
      x += len;
    }
    g.fillStyle = "rgba(70,45,20,.3)"; g.fillRect(0, i * h / rows, w, 2);
  }
}, [6, 6]);
const slate = canvasTex(256, 256, (g, w, h) => {
  const r = rnd(3); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = `hsl(200, 4%, ${22 + r() * 5}%)`; g.fillRect(i * w / 2, j * h / 2, w / 2, h / 2); }
  g.strokeStyle = "rgba(255,255,255,.12)"; g.lineWidth = 2; g.strokeRect(1, 1, w / 2 - 2, h / 2 - 2); g.strokeRect(w / 2 + 1, 1, w / 2 - 2, h / 2 - 2); g.strokeRect(1, h / 2 + 1, w / 2 - 2, h / 2 - 2); g.strokeRect(w / 2 + 1, h / 2 + 1, w / 2 - 2, h / 2 - 2);
}, [5, 5]);
const larch = canvasTex(256, 512, (g, w, h) => {
  const r = rnd(11); for (let x = 0; x < w; x += 32) { g.fillStyle = `hsl(33, ${45 + r() * 10}%, ${68 + r() * 6}%)`; g.fillRect(x, 0, 32, h); g.fillStyle = "rgba(110,70,30,.25)"; g.fillRect(x, 0, 1.5, h);
    for (let k = 0; k < 4; k++) { g.fillStyle = "rgba(120,75,35,.35)"; g.beginPath(); g.ellipse(x + 8 + r() * 16, r() * h, 2.5, 4, 0, 0, 7); g.fill(); } }
}, [1, 1]);
const decking = canvasTex(256, 256, (g, w, h) => { const r = rnd(5); for (let y = 0; y < h; y += 32) { g.fillStyle = `hsl(28, 30%, ${44 + r() * 8}%)`; g.fillRect(0, y, w, 28); } }, [6, 6]);
const stone = canvasTex(256, 256, (g, w, h) => { const r = rnd(9); g.fillStyle = "#7d8186"; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { g.fillStyle = `hsl(210, 5%, ${42 + r() * 25}%)`; g.beginPath(); g.ellipse(r() * w, r() * h, 10 + r() * 22, 6 + r() * 12, r() * 3, 0, 7); g.fill(); } }, [3, 1]);

const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .8, metalness: 0 }, o));
const MAT = {
  wall: mat(0xe9e5df, { roughness: .9 }), wallTop: mat(0x2b2f33), floor: mat(0xffffff, { map: oak, roughness: .7 }), tile: mat(0xffffff, { map: slate, roughness: .55 }),
  larch: mat(0xffffff, { map: larch }), wood: mat(0xcfa572), darkWood: mat(0x6b4a2e), white: mat(0xfafafa, { roughness: .4 }),
  sofa: mat(0x4a4d52, { roughness: .95 }), black: mat(0x1f2124, { roughness: .6 }), throwA: mat(0xe9e7e2), cream: mat(0xf1ebdf, { roughness: 1 }),
  glass: mat(0xbfe3f2, { transparent: true, opacity: .35, roughness: .05, metalness: .1 }), metal: mat(0x9aa1a7, { metalness: .6, roughness: .35 }),
  deck: mat(0xffffff, { map: decking }), plinth: mat(0x2a3238), stone: mat(0xffffff, { map: stone, roughness: .95 }), plant: mat(0x4f7a46), pot: mat(0x3d3f42), duvet: mat(0xfbfbfa, { roughness: .9 }),
  pillow: mat(0xe8dcc5), throwB: mat(0x2c2f33), ground: mat(0xe9edf0, { roughness: 1 }),
};

const SOFT = new Set();
[MAT.sofa, MAT.duvet, MAT.pillow, MAT.throwA, MAT.cream].forEach(m => SOFT.add(m));
Object.values(MAT).forEach(m => m.envMapIntensity = .4);
MAT.wall.color.set(0xe2ddd5);
function box(w, h, d, m, x, y, z, parent, ry) {
  const r = Math.min(w, h, d) / 2.2;
  const geo = SOFT.has(m) && THREE.RoundedBoxGeometry ? new THREE.RoundedBoxGeometry(w, h, d, 3, Math.min(.07, r)) : (m !== MAT.wall && m !== MAT.glass && THREE.RoundedBoxGeometry && Math.min(w, h, d) > .03 && w < 3 && d < 3 ? new THREE.RoundedBoxGeometry(w, h, d, 2, Math.min(.012, r)) : new THREE.BoxGeometry(w, h, d));
  const g = new THREE.Mesh(geo, m); g.position.set(x, y, z); if (ry) g.rotation.y = ry;
  g.castShadow = true; g.receiveShadow = true; (parent || root).add(g); return g;
}
function cyl(r, h, m, x, y, z, seg) { const g = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg || 24), m); g.position.set(x, y, z); g.castShadow = g.receiveShadow = true; root.add(g); return g; }

function b64buf(b64) { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; }

/* ---------- walls with openings ---------- */
function buildWall([x1, y1, x2, y2, kind, holes]) {
  const t = (kind === "ext" ? LISTING.exterior : LISTING.interior) * M, H = LISTING.wallH;
  const horiz = y1 === y2, a0 = horiz ? Math.min(x1, x2) : Math.min(y1, y2), a1 = horiz ? Math.max(x1, x2) : Math.max(y1, y2);
  const seg = (s, e, y0, y1h, m) => {
    if (e - s <= 0.5) return;
    const len = (e - s) * M, mid = (s + e) / 2, h = y1h - y0;
    const g = horiz ? box(len + (kind === "ext" ? t : 0), h, t, m || MAT.wall, X(mid), y0 + h / 2, Z(y1)) : box(t, h, len, m || MAT.wall, X(x1), y0 + h / 2, Z(mid));
    if (y1h >= H) { if (horiz) box(len + (kind === "ext" ? t : 0), .012, t + .002, MAT.wallTop, X(mid), H + .006, Z(y1)); else box(t + .002, .012, len, MAT.wallTop, X(x1), H + .006, Z(mid)); }
    return g;
  };
  let cur = a0;
  const hs = (holes || []).slice().sort((p, q) => p[0] - q[0]);
  for (const [s, e, type] of hs) {
    seg(cur, s, 0, H);
    if (type === "door") { addDoor(horiz, s, e, horiz ? y1 : x1); }
    else if (type === "slide") { addSlide(horiz, s, e, horiz ? y1 : x1, t); }
    else if (type === "bay") { addGlass(horiz, s, e, horiz ? y1 : x1, 0.02, H); }
    else { seg(s, e, 0, 0.9); addGlass(horiz, s, e, horiz ? y1 : x1, 0.9, H); }
    cur = e;
  }
  seg(cur, a1, 0, H);
}
function addGlass(horiz, s, e, at, y0, y1) {
  const len = (e - s) * M, mid = (s + e) / 2, h = y1 - y0;
  if (horiz) { box(len, h, 0.02, MAT.glass, X(mid), y0 + h / 2, Z(at)).castShadow = false; box(len, 0.05, 0.08, MAT.wood, X(mid), y0, Z(at)); }
  else { box(0.02, h, len, MAT.glass, X(at), y0 + h / 2, Z(mid)).castShadow = false; box(0.08, 0.05, len, MAT.wood, X(at), y0, Z(mid)); }
}
/* porte coulissante : vantail ouvert, glissé le long du mur côté x/y positif, avec son rail */
function addSlide(horiz, s, e, at, t) {
  const len = (e - s) * M, h = LISTING.wallH - .02, off = t / 2 + .03, c0 = (e + (e - s) * .45);
  if (horiz) { box(len * 1.05, h, .035, MAT.wood, X(c0), h / 2, Z(at) + off); box(len * 2.1, .04, .05, MAT.metal, X(e), h - .02, Z(at) + off); }
  else { box(.035, h, len * 1.05, MAT.wood, X(at) + off, h / 2, Z(c0)); box(.05, .04, len * 2.1, MAT.metal, X(at) + off, h - .02, Z(e)); }
}
function addDoor(horiz, s, e, at) {
  const len = (e - s) * M * .95, pivot = new THREE.Group();
  if (horiz) pivot.position.set(X(s), 0, Z(at)); else pivot.position.set(X(at), 0, Z(s));
  root.add(pivot);
  const leaf = box(len, LISTING.wallH - .02, 0.04, MAT.wood, len / 2, (LISTING.wallH - .02) / 2, 0, pivot);
  box(0.03, 0.03, 0.12, MAT.black, len * .85, 1.0, 0, pivot);
  pivot.rotation.y = horiz ? -1.15 : (-Math.PI / 2 + 1.15);
}

/* ---------- furniture ---------- */
const F = {
  /* a piece turned around its centre: ["rotated", degrees, cx, cy, [piece...]] (studio output) */
  rotated(deg, cx, cy, inner) {
    const outer = new THREE.Group(); outer.position.set(X(cx), 0, Z(cy)); outer.rotation.y = -deg * Math.PI / 180;
    const inn = new THREE.Group(); inn.position.set(-X(cx), 0, -Z(cy)); outer.add(inn); root.add(outer);
    const keep = root; root = inn; try { const [k, ...a] = inner; if (F[k]) F[k](...a); } finally { root = keep; }
  },
  counter(x1, y1, x2, y2) { const w = (x2 - x1) * M, d = (y2 - y1) * M; box(w, .86, d, MAT.larch, X((x1 + x2) / 2), .43, Z((y1 + y2) / 2)); box(w + .02, .04, d + .02, MAT.white, X((x1 + x2) / 2), .88, Z((y1 + y2) / 2)); },
  kitchen(x1, y1, x2, y2, bx1, by1, bx2, by2) {
    // tall run on the left wall, L returning along the bottom; larch fronts, white worktop, upper cabinets
    const run = (ax, ay, bx, by) => { const w = (bx - ax) * M, d = (by - ay) * M; box(w, .86, d, MAT.larch, X((ax + bx) / 2), .43, Z((ay + by) / 2)); box(w + .02, .04, d + .02, MAT.white, X((ax + bx) / 2), .88, Z((ay + by) / 2)); };
    run(x1, y1 + 10, x2, y2); run(bx1, by1, bx2, by2);
    box((x2 - x1) * M, LISTING.wallH - .03, 0.62, MAT.larch, X((x1 + x2) / 2), (LISTING.wallH - .03) / 2, Z(y1 + 45));
    box(.5, .02, .4, MAT.black, X((bx1 + bx2) / 2), .91, Z((by1 + by2) / 2));
  },
  // perSide : chaises sur chaque grand côté ; ends : "both" | "left" | "right" | "none" (chaises en bout)
  table(x1, y1, x2, y2, perSide = 4, ends = "both") {
    const w = (x2 - x1) * M, d = (y2 - y1) * M, cx = X((x1 + x2) / 2), cz = Z((y1 + y2) / 2);
    box(w, .05, d, MAT.wood, cx, .75, cz);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .73, .05, MAT.black, cx + sx * (w / 2 - .08), .365, cz + sz * (d / 2 - .08));
    for (let i = 0; i < perSide; i++) for (const sz of [-1, 1]) chair(cx - w / 2 + w * (i + .5) / perSide, cz + sz * (d / 2 + .2), sz > 0 ? Math.PI : 0);
    if (ends === "both" || ends === "left") chair(cx - w / 2 - .3, cz, Math.PI / 2);
    if (ends === "both" || ends === "right") chair(cx + w / 2 + .3, cz, -Math.PI / 2);
  },
  // placards muraux : rectangle au sol, posés de elev à elev + h (coupés à la hauteur des murs de la maquette)
  wallCabinet(x1, y1, x2, y2, elev = 1.1, h = .7) {
    const top = Math.min(elev + h, LISTING.wallH - .02), hh = top - elev; if (hh <= .02) return;
    const w = (x2 - x1) * M, d = (y2 - y1) * M, cx = X((x1 + x2) / 2), cz = Z((y1 + y2) / 2);
    box(w, hh, d, MAT.larch, cx, elev + hh / 2, cz);
    const vert = d > w, n = Math.max(1, Math.round((vert ? d : w) / .4));
    for (let i = 1; i < n; i++) { const f = -.5 + i / n; if (vert) box(w + .006, hh * .96, .006, MAT.darkWood, cx, elev + hh / 2, cz + f * d); else box(.006, hh * .96, d + .006, MAT.darkWood, cx + f * w, elev + hh / 2, cz); }
  },
  // évier encastré : cuve inox + mitigeur ; rot = sens de la façade (0 = vers +y)
  sink(x, y, rot = 0, wm = .8) {
    const g = new THREE.Group(); g.position.set(X(x), 0, Z(y)); g.rotation.y = -rot * Math.PI / 180; root.add(g);
    box(wm, .03, .45, MAT.metal, 0, .905, 0, g); box(wm * .42, .02, .36, MAT.black, -wm * .2, .918, 0, g); box(wm * .42, .02, .36, MAT.black, wm * .2, .918, 0, g);
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .28, 12), MAT.metal); tap.position.set(0, 1.05, -.2); g.add(tap);
    const spout = box(.025, .025, .18, MAT.metal, 0, 1.18, -.12, g);
  },
  sofa(x1, y1, x2, y2) {
    const w = (x2 - x1) * M, d = (y2 - y1) * M, cx = X((x1 + x2) / 2), cz = Z((y1 + y2) / 2);
    box(w, .42, d, MAT.sofa, cx, .21, cz); box(w, .45, .2, MAT.sofa, cx, .62, cz - d / 2 + .1);
    box(.18, .58, d, MAT.sofa, cx - w / 2 + .09, .29, cz); box(.18, .58, d, MAT.sofa, cx + w / 2 - .09, .29, cz);
    box(.5, .02, d * .8, MAT.throwA, cx - w / 4, .44, cz); box(.45, .28, .12, MAT.pillow, cx + w / 5, .58, cz - d / 2 + .28, null, .2);
  },
  rug(x1, y1, x2, y2) { box((x2 - x1) * M, .015, (y2 - y1) * M, MAT.cream, X((x1 + x2) / 2), .008, Z((y1 + y2) / 2)).castShadow = false; },
  coffeeTable(x, y, r) { cyl(r * M, .04, MAT.black, X(x), .42, Z(y), 32); cyl(.04, .4, MAT.black, X(x), .2, Z(y)); },
  armchair(x, y, rot) {
    const g = new THREE.Group(); g.position.set(X(x), 0, Z(y)); g.rotation.y = rot * Math.PI / 180; root.add(g);
    box(.75, .4, .75, MAT.sofa, 0, .25, 0, g); box(.75, .45, .15, MAT.sofa, 0, .62, -.3, g); box(.12, .25, .7, MAT.sofa, -.33, .55, 0, g); box(.12, .25, .7, MAT.sofa, .33, .55, 0, g);
  },
  sideboard(x1, y1, x2, y2) { box((x2 - x1) * M, .55, (y2 - y1) * M + .3, MAT.darkWood, X((x1 + x2) / 2), .28, Z(y1)); box(.3, .06, .3, MAT.black, X((x1 + x2) / 2), .6, Z(y1)); },
  bunk(x1, y1, x2, y2) {
    const w = (x2 - x1) * M, d = (y2 - y1) * M, cx = X((x1 + x2) / 2), cz = Z((y1 + y2) / 2);
    for (const y of [.3, 1.05]) { box(w, .12, d, MAT.wood, cx, y, cz); box(w * .92, .14, d * .95, MAT.duvet, cx, y + .13, cz); box(w * .6, .1, .3, MAT.pillow, cx, y + .25, cz - d / 2 + .25); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.07, 1.42, .07, MAT.wood, cx + sx * w / 2, .875, cz + sz * d / 2);
  },
  // banc d'entrée avec chaussures de ski rangées dessous ; l'assise suit le grand côté, les pointes partent du mur
  skiBench(x1, y1, x2, y2) {
    const vert = (y2 - y1) > (x2 - x1), L = (vert ? y2 - y1 : x2 - x1) * M, D = (vert ? x2 - x1 : y2 - y1) * M;
    const g = new THREE.Group(); g.position.set(X((x1 + x2) / 2), 0, Z((y1 + y2) / 2)); g.rotation.y = vert ? -Math.PI / 2 : 0; root.add(g);
    // repère local : x = longueur du banc, z = profondeur (+z = côté pièce, -z = mur)
    box(L, .05, D, MAT.larch, 0, .44, 0, g);
    for (const s of [-1, 1]) box(.05, .42, D * .92, MAT.larch, s * (L / 2 - .05), .21, 0, g);
    box(L - .12, .03, D * .85, MAT.larch, 0, .07, 0, g);
    box(L * .45, .07, D * .8, MAT.cream, -L * .18, .5, 0, g);
    const shells = [0xb3262d, 0x22262b, 0xf2f2f0, 0x2f5fa8, 0xe0a321], n = Math.max(1, Math.floor((L - .15) / .26));
    for (let i = 0; i < n; i++) {
      const col = mat(shells[i % shells.length], { roughness: .35 }), cx = -L / 2 + .1 + (i + .5) * (L - .2) / n;
      for (const s of [-1, 1]) {
        const bx = cx + s * .065;
        box(.11, .1, .3, col, bx, .135, .02, g);                 // coque
        box(.12, .2, .15, col, bx, .28, -.05, g);                // tige
        box(.115, .02, .3, MAT.black, bx, .095, .02, g);         // semelle
        for (const h of [.2, .27, .34]) box(.125, .015, .02, MAT.metal, bx, h, .03, g);   // boucles
      }
    }
  },
  // placard bas à tiroirs (commode), façade vers la pièce ; s'oriente sur son grand côté
  dresser(x1, y1, x2, y2) {
    const vert = (y2 - y1) > (x2 - x1), L = (vert ? y2 - y1 : x2 - x1) * M, D = (vert ? x2 - x1 : y2 - y1) * M, h = .95;
    const g = new THREE.Group(); g.position.set(X((x1 + x2) / 2), 0, Z((y1 + y2) / 2)); g.rotation.y = vert ? -Math.PI / 2 : 0; root.add(g);
    box(L, h, D, MAT.larch, 0, h / 2, 0, g);
    for (let i = 0; i < 4; i++) { const y = .12 + i * .21; box(L - .06, .17, .012, MAT.larch, 0, y + .085, D / 2 + .006, g); box(.14, .02, .02, MAT.black, 0, y + .12, D / 2 + .02, g); }
    box(L + .02, .025, D + .02, MAT.darkWood, 0, h + .012, 0, g);
  },
  closet(x1, y1, x2, y2) { const h = LISTING.wallH - .03; box((x2 - x1) * M, h, (y2 - y1) * M, MAT.larch, X((x1 + x2) / 2), h / 2, Z((y1 + y2) / 2)); },
  bed(x1, y1, x2, y2) {
    const w = (x2 - x1) * M, d = (y2 - y1) * M, cx = X((x1 + x2) / 2), cz = Z((y1 + y2) / 2);
    box(w, .3, d, MAT.wood, cx, .15, cz); box(w * .98, .22, d * .9, MAT.duvet, cx, .4, cz + d * .04);
    box(w, .85, .08, MAT.larch, cx, .45, cz - d / 2 + .04);
    box(w * .4, .14, .32, MAT.pillow, cx - w * .24, .56, cz - d / 2 + .3); box(w * .4, .14, .32, MAT.pillow, cx + w * .24, .56, cz - d / 2 + .3);
    box(w * 1.0, .03, d * .3, MAT.throwB, cx, .52, cz + d * .3);
  },
  nightstand(x, y) { box(.4, .45, .35, MAT.wood, X(x), .225, Z(y) + .2); },
  model(name, x, y, rot, width, elev) {
    if (!THREE.GLTFLoader) return;
    const b64 = window.DH_ASSETS && DH_ASSETS.models[name]; if (!b64) return;
    new THREE.GLTFLoader().parse(b64buf(b64), "", gltf => {
      const o = gltf.scene, bb = new THREE.Box3().setFromObject(o), size = bb.getSize(new THREE.Vector3());
      const k = width / Math.max(size.x, size.z); o.scale.setScalar(k);
      const g = new THREE.Group(); g.add(o); const host = root;
      o.position.set(-(bb.min.x + size.x / 2) * k, -bb.min.y * k, -(bb.min.z + size.z / 2) * k);
      g.position.set(X(x), elev || 0, Z(y)); g.rotation.y = rot * Math.PI / 180;
      o.traverse(n => { if (n.isMesh) { n.castShadow = n.receiveShadow = true; if (n.material) { n.material.envMapIntensity = .4; if (n.material.color) { const hsl = {}; n.material.color.getHSL(hsl); n.material.color.setHSL(hsl.h, hsl.s * .7, hsl.l); } } } });
      host.add(g);
    }, () => {});
  },
  bath(x1, y1, x2, y2) { const w = (x2 - x1) * M, d = (y2 - y1) * M; box(w, .55, d, MAT.white, X((x1 + x2) / 2), .275, Z((y1 + y2) / 2)); box(w * .85, .05, d * .85, mat(0xd9eef5), X((x1 + x2) / 2), .54, Z((y1 + y2) / 2)); },
  toilet(x, y, rot) { const g = new THREE.Group(); g.position.set(X(x), 0, Z(y)); g.rotation.y = rot * Math.PI / 180; root.add(g); box(.38, .4, .55, MAT.white, 0, .2, .1, g); box(.4, .45, .15, MAT.white, 0, .55, -.15, g); },
  vanity(x1, y1, x2, y2) { const w = (x2 - x1) * M, d = (y2 - y1) * M; box(w, .5, d + .15, MAT.wood, X((x1 + x2) / 2), .55, Z(y1) + (d + .15) / 2); box(w * .8, .1, d, MAT.white, X((x1 + x2) / 2), .85, Z(y1) + d / 2 + .05); },
  shower(x1, y1, x2, y2) { const w = (x2 - x1) * M, d = (y2 - y1) * M; box(w, .05, d, MAT.white, X((x1 + x2) / 2), .03, Z((y1 + y2) / 2)); box(w, LISTING.wallH - .05, .02, MAT.glass, X((x1 + x2) / 2), (LISTING.wallH - .05) / 2, Z(y1)).castShadow = false; cyl(.04, LISTING.wallH - .1, MAT.metal, X(x2) - .15, (LISTING.wallH - .1) / 2, Z(y2) - .15); },
  adirondack(x, y, rot) {
    const g = new THREE.Group(); g.position.set(X(x), 0, Z(y)); g.rotation.y = rot * Math.PI / 180; root.add(g);
    box(.62, .08, .6, MAT.wood, 0, .35, 0, g); const back = box(.62, .8, .06, MAT.wood, 0, .7, -.32, g); back.rotation.x = -.35;
    box(.1, .05, .7, MAT.wood, -.36, .6, .05, g); box(.1, .05, .7, MAT.wood, .36, .6, .05, g);
    box(.45, .2, .35, MAT.duvet, 0, .5, -.15, g);
  },
  plant(x, y) { cyl(.2, .4, MAT.pot, X(x), .2, Z(y)); const s = new THREE.Mesh(new THREE.ConeGeometry(.35, 1.3, 8), mat(0x37613a)); s.position.set(X(x), 1.05, Z(y)); s.castShadow = true; root.add(s); },
};
function chair(x, z, ry) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g); box(.38, .045, .38, MAT.black, 0, .45, 0, g); box(.38, .38, .045, MAT.black, 0, .66, -.18, g); for (const a of [-1, 1]) for (const b of [-1, 1]) box(.03, .45, .03, MAT.wood, a * .155, .225, b * .155, g); }

/* ---------- baked contact shadows: darken the floor along walls and under furniture ---------- */
function bakeAO() {
  const [W, Hh] = LISTING.planSize, c = document.createElement("canvas"); c.width = W / 2; c.height = Hh / 2;
  const g = c.getContext("2d"); g.scale(.5, .5); g.fillStyle = "#000"; g.fillRect(0, 0, W, Hh);
  const soft = (blur, alpha, draw) => { g.save(); g.shadowColor = `rgba(255,255,255,${alpha})`; g.shadowBlur = blur; g.shadowOffsetX = 2000; /* device px: the canvas is drawn at half scale */ g.translate(-4000, 0); g.fillStyle = g.strokeStyle = "#fff"; draw(); g.restore(); };
  soft(26, .55, () => { g.lineWidth = 16; for (const [x1, y1, x2, y2] of LISTING.walls) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); } });
  soft(18, .45, () => { for (const f of LISTING.furniture) { const [k, a, b, c2, d] = f; if (["kitchen", "table", "sofa", "bunk", "closet", "skiBench", "dresser", "bed", "bath", "vanity", "sideboard"].includes(k)) g.fillRect(a, b, c2 - a, d - b); else if (k === "armchair") g.fillRect(a - 40, b - 40, 80, 80); } });
  const t = new THREE.CanvasTexture(c);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(W * M, Hh * M), new THREE.MeshBasicMaterial({ color: 0x1a1208, alphaMap: t, transparent: true, opacity: .75, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(X(W / 2), .03, Z(Hh / 2)); root.add(m);
}

/* ---------- scene ---------- */
function build(canvas) {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene = new THREE.Scene(); scene.background = new THREE.Color(0x10171c);
  camera = new THREE.PerspectiveCamera(32, 1, .1, 100);
  scene.add(new THREE.HemisphereLight(0xeef3fa, 0x4a3a2a, .22));
  if (THREE.EXRLoader) {
    const pm = new THREE.PMREMGenerator(renderer);
    if (window.DH_ASSETS) {
      const L = new THREE.EXRLoader().setDataType(THREE.HalfFloatType), d = L.parse(b64buf(DH_ASSETS.env));
      const t = new THREE.DataTexture(d.data, d.width, d.height, d.format, d.type); t.encoding = THREE.LinearEncoding; t.minFilter = t.magFilter = THREE.LinearFilter; t.flipY = d.flipY !== undefined ? d.flipY : true; t.needsUpdate = true;
      scene.environment = pm.fromEquirectangular(t).texture; t.dispose(); pm.dispose();
    }
  }
  const sun = new THREE.DirectionalLight(0xffeccc, 1.5); sun.position.set(7, 11, -6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; sc.near = 1; sc.far = 60; sun.shadow.bias = -0.0004; sun.shadow.radius = 4;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xcfe6ff, .35); fill.position.set(-8, 6, 8); scene.add(fill);
  const gp = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: .35 })); gp.rotation.x = -Math.PI / 2; gp.position.y = -.2; gp.receiveShadow = true; scene.add(gp);
  raycaster = new THREE.Raycaster(); pointer = new THREE.Vector2();
  built = true;
  buildModel();
}

/* everything that depends on the listing lives under one group, so the studio can rebuild it */
function buildModel() {
  if (root) { scene.remove(root); root.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  root = new THREE.Group(); scene.add(root); roomMeshes = [];
  setFrame();
  const sun = scene.children.find(o => o.isDirectionalLight && o.castShadow);
  if (sun) { const r = EXTENT * .75; Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r }); sun.shadow.camera.updateProjectionMatrix(); }
  // plinth under each floor zone
  for (const [x1, y1, x2, y2] of [...(LISTING.floor || []), ...(LISTING.balcony ? [LISTING.balcony.rect] : [])]) box((x2 - x1) * M + .3, .2, (y2 - y1) * M + .3, MAT.plinth, X((x1 + x2) / 2), -.1, Z((y1 + y2) / 2)).castShadow = false;
  for (const [x1, y1, x2, y2] of LISTING.floor) box((x2 - x1) * M, .02, (y2 - y1) * M, MAT.floor, X((x1 + x2) / 2), 0, Z((y1 + y2) / 2)).castShadow = false;
  for (const [x1, y1, x2, y2] of (LISTING.tiles || [])) box((x2 - x1) * M, .022, (y2 - y1) * M, MAT.tile, X((x1 + x2) / 2), .002, Z((y1 + y2) / 2)).castShadow = false;
  if (LISTING.balcony) {
    const [px1, py1, px2, py2] = LISTING.balcony.rect;
    box((px2 - px1) * M, .03, (py2 - py1) * M, MAT.deck, X((px1 + px2) / 2), 0, Z((py1 + py2) / 2)).castShadow = false;
    const ph = LISTING.balcony.parapet || 1, pt = .28;
    box((px2 - px1) * M, ph, pt, MAT.stone, X((px1 + px2) / 2), ph / 2, Z(py1) + pt / 2);
    box((px2 - px1) * M, ph, pt, MAT.stone, X((px1 + px2) / 2), ph / 2, Z(py2) - pt / 2);
    box(pt, ph, (py2 - py1) * M, MAT.stone, X(px2) - pt / 2, ph / 2, Z((py1 + py2) / 2));
  }
  LISTING.walls.forEach(buildWall);
  // wood panelling against walls, as in the photos
  for (const [x1, y1, x2, y2, side] of (LISTING.panels || [])) {
    const h = LISTING.wallH - .02, off = (LISTING.exterior * M / 2 + .012) * (side || 1);
    if (y1 === y2) box(Math.abs(x2 - x1) * M, h, .02, MAT.larch, X((x1 + x2) / 2), h / 2, Z(y1) + off);
    else box(.02, h, Math.abs(y2 - y1) * M, MAT.larch, X(x1) + off, h / 2, Z((y1 + y2) / 2));
  }
  for (const [k, ...a] of LISTING.furniture) if (F[k]) F[k](...a);

  bakeAO();
  // invisible click zones, one per room
  for (const r of LISTING.rooms) for (const [x1, y1, x2, y2] of r.rects) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry((x2 - x1) * M, (y2 - y1) * M), new THREE.MeshBasicMaterial({ visible: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(X((x1 + x2) / 2), .05, Z((y1 + y2) / 2)); m.userData.room = r; root.add(m); roomMeshes.push(m);
  }
  if (labelLayer) makeLabels(labelLayer, pickCb);
}
let labelLayer = null, pickCb = () => {};
const hasPhoto = r => !!(r.scene || r.photo);

/* ---------- labels (HTML chips projected from 3D) ---------- */
function makeLabels(layer, onPick) {
  layer.innerHTML = ""; labels = [];
  for (const r of LISTING.rooms) {
    const b = document.createElement("button"); b.type = "button"; b.className = "rlabel" + (hasPhoto(r) ? "" : " nophoto");
    b.innerHTML = `<span></span>${hasPhoto(r) ? '<i aria-hidden="true">Voir</i>' : ""}`; b.firstChild.textContent = r.name;
    b.setAttribute("aria-label", hasPhoto(r) ? `${r.name} : voir la photo` : `${r.name} (pas de photo)`);
    if (hasPhoto(r)) b.addEventListener("click", () => onPick(r)); else b.disabled = true;
    layer.appendChild(b); labels.push([b, new THREE.Vector3(X(r.label[0]), .6, Z(r.label[1]))]);
  }
}

/* ---------- camera: drag to orbit, wheel / pinch to zoom ---------- */
function bindControls(canvas, onPick) {
  const pts = new Map(); let pinch0 = 0;
  canvas.addEventListener("pointerdown", e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); dragging = true; auto = false; lastX = e.clientX; lastY = e.clientY; moved = 0; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
  canvas.addEventListener("pointermove", e => {
    if (!pts.has(e.pointerId)) { hover(e); return; }
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch0) tDist = Math.min(EXTENT * 4, Math.max(EXTENT * .4, tDist * pinch0 / d)); pinch0 = d; moved += 10; return; }
    const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    tAz -= dx * .006; tPol = Math.min(1.35, Math.max(.35, tPol - dy * .005));
  });
  const up = e => { pts.delete(e.pointerId); if (!pts.size) { dragging = false; pinch0 = 0; if (moved < 6) pick(e, onPick); } };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", e => { pts.delete(e.pointerId); dragging = false; });
  canvas.addEventListener("wheel", e => { e.preventDefault(); auto = false; tDist = Math.min(EXTENT * 4, Math.max(EXTENT * .4, tDist * (1 + Math.sign(e.deltaY) * .08))); }, { passive: false });
}
function ray(e) { const r = renderer.domElement.getBoundingClientRect(); pointer.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); raycaster.setFromCamera(pointer, camera); const hit = raycaster.intersectObjects(roomMeshes)[0]; return hit && hit.object.userData.room; }
let hovered = null;
function hover(e) { const r = ray(e); hovered = r || null; renderer.domElement.style.cursor = r && hasPhoto(r) ? "pointer" : "grab"; }
function pick(e, onPick) { const r = ray(e); if (r && hasPhoto(r)) onPick(r); }

function resize() {
  const c = renderer.domElement, w = c.clientWidth, h = c.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  // keep the whole model in frame on narrow screens
  camera.fov = w / h < 1 ? 40 : 30; camera.updateProjectionMatrix();
}
function loop(now) {
  if (!running) return;
  if (auto) tAz += .0016;
  az += (tAz - az) * .08; pol += (tPol - pol) * .06; dist += (tDist - dist) * .05;
  camera.position.set(target.x + dist * Math.sin(pol) * Math.sin(az), target.y + dist * Math.cos(pol), target.z + dist * Math.sin(pol) * Math.cos(az));
  camera.lookAt(target);
  renderer.render(scene, camera);
  const c = renderer.domElement, w = c.clientWidth, h = c.clientHeight;
  for (const [b, v] of labels) { const p = v.clone().project(camera); b.style.transform = `translate(${(p.x + 1) / 2 * w}px, ${(1 - p.y) / 2 * h}px) translate(-50%, -50%)`; b.classList.toggle("hot", hovered && b.textContent.startsWith(hovered.name)); }
  requestAnimationFrame(loop);
}

window.Dollhouse = {
  open(canvas, layer, onPick, listing) {
    if (listing) LISTING = listing;
    labelLayer = layer; pickCb = onPick || (() => {});
    if (!built) { build(canvas); bindControls(canvas, r => pickCb(r)); addEventListener("resize", () => built && resize()); }
    else if (listing) buildModel();
    resize();
    const wasRunning = running; running = true;
    // arrival: swoop down from above
    const fit = (camera.aspect < 1 ? 2.75 : 1.55) * EXTENT;
    dist = fit * 1.5; pol = .2; tDist = fit; tPol = .78; auto = true;
    if (!wasRunning) requestAnimationFrame(loop);
  },
  /* studio: swap the listing and rebuild without moving the camera */
  update(listing) { LISTING = listing; if (built) buildModel(); },
  resize() { if (built) resize(); },
  close() { running = false; },
  get listing() { return LISTING; },
  DEFAULT_LISTING,
};
})();
