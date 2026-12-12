(() => {
  "use strict";
  const BL = window.BL;
  const { makeVox, voxelGeometry, bevelBox, merge, moved, turnedZ, geometry, pushVert, face } = BL.models;
  const { hexToRgb } = BL.math;
  const { createNode, addChild } = BL.scene;
  const GREEN = "#1bcd6e", CHARCOAL = "#191919";
  const CLUB_PALETTE = ["#262a29", "#555d58", "#a5b3ae"].map(hexToRgb);

  const GRAPHITE = "#292c33", CREAM = "#e8debf";
  const JADE = "#16854d", DEEP_JADE = "#124632";

  // A bristling black cat, on the island's four-legged companion rig.
  const cat = (k) => {
    const u = 0.0155;
    const palette = ["#11121a", "#1b1d29", "#292b39", "#080810", "#444050", "#844852", "#c67970", "#ffd252", "#ff7a13",
      "#ffffba", "#fff3d6", "#501a26", "#c3444e", GREEN, "#075a42", "#dea444", "#c5bba9"];
    const [coat, fur, sheen, black, muzzle, ear, nose, gold, ember, glint, tooth, mouth, tongue, jade, shade, brass, claw] = palette.map((_, i) => i);
    const emissive = { [gold]: 0.93, [ember]: 0.84, [glint]: 1, [jade]: 0.36, [tooth]: 0.14 };
    const mesh = (v) => voxelGeometry(v, { unit: u, palette, emissive, origin: { x: -0.5 * u, y: 0, z: -0.5 * u } });
    const body = makeVox();
    const both = (x, X, y, Y, z, Z, c) => {
      body.fill(x, X, y, Y, z, Z, c);
      body.fill(-X, -x, y, Y, z, Z, c);
    };
    // Haunches are high and the shoulder line slopes into the lowered head.
    for (let z = -16; z <= 11; z++) {
      const r = z < -13 ? 5 : z < -6 ? 7 : z < 2 ? 5 : 6;
      const top = z < -14 ? 17 : z < -7 ? 20 : z < 0 ? 19 : z < 8 ? 18 : 17;
      const bottom = z < -13 ? 11 : z < -5 ? 9 : z < 2 ? 10 : 7;
      for (let y = bottom; y <= top; y++) {
        const edge = Math.min(y - bottom, top - y);
        const w = r - (edge === 0 ? 2 : edge === 1 ? 1 : 0);
        body.fill(-w, w, y, y, z, z, y === top ? fur : coat);
      }
    }
    for (const z of [-10, -6, -2, 2, 6]) {
      const y = z < -7 ? 20 : z < 0 ? 19 : 18;
      body.fill(-2, 2, y, y + 1, z - 1, z + 1, fur);
      body.fill(-1, 1, y + 2, y + 2, z - 2, z - 1, sheen);
    }
    both(4, 7, 10, 16, 3, 9, fur);
    both(5, 6, 12, 17, 2, 7, fur);
    // Collar and block tag.
    body.fill(-7, 7, 8, 17, 9, 11, shade);
    body.fill(-7, 7, 8, 16, 10, 11, jade);
    body.fill(-5, 5, 7, 8, 10, 13, jade);
    body.fill(-1, 1, 5, 7, 13, 14, brass);
    body.set(0, 6, 15, jade);
    // Jaw, cheeks, forehead, ruff.
    for (let y = 8; y <= 22; y++) {
      const w = y < 10 ? 4 : y < 12 ? 6 : y < 15 ? 9 : y < 20 ? 8 : y < 22 ? 7 : 5;
      const z = y < 10 ? 20 : y < 21 ? 21 : 19;
      body.fill(-w, w, y, y, 11, z - 2, coat);
      body.fill(-w + 1, w - 1, y, y, 13, z - 1, fur);
      body.fill(-w + 2, w - 2, y, y, 15, z, y >= 20 ? fur : coat);
    }
    both(7, 9, 14, 16, 13, 17, fur);
    both(8, 10, 13, 14, 12, 15, sheen);
    both(8, 9, 11, 12, 14, 16, coat);
    both(6, 7, 10, 12, 16, 19, fur);
    // Triangular ears swept out and back. A thin dark rim frames the inner ear.
    for (let i = 0; i < 10; i++) {
      const inside = 3 + Math.floor(i * 0.91),
        outside = 9 + Math.floor(i * 0.26);
      const z = 17 - Math.floor(i * 0.49);
      both(inside, outside, 19 + i, 19 + i, z - 3, z, coat);
      if (inside + 1 < outside && i > 0) both(inside + 1, outside - 1, 19 + i, 19 + i, z, z, i < 4 ? ear : nose);
      both(outside, outside, 19 + i, 19 + i, z - 2, z - 1, fur);
    }
    // Slanted amber eyes with narrow pupils.
    for (let x = 1; x <= 7; x++) {
      const bottom = x > 5 ? 16 : 15,
        top = x < 3 ? 16 : x < 5 ? 17 : x < 7 ? 18 : 17;
      both(x, x, bottom - 1, top + 1, 20, 21, black);
      both(x, x, bottom, top, 21, 21, x === 4 ? black : x === 1 || x === 7 ? ember : gold);
      both(x, x, top + 1, top + 2, 21, 22, fur);
      both(x, x, top + 2, top + 2, 22, 22, sheen);
    }
    both(5, 5, 17, 17, 21, 21, glint);
    body.fill(-1, 1, 14, 16, 21, 22, fur);
    body.fill(-4, 4, 9, 13, 20, 22, black);
    body.fill(-3, 3, 9, 12, 22, 22, mouth);
    body.fill(-2, 2, 9, 10, 22, 22, tongue);
    body.fill(-3, 3, 8, 8, 19, 22, fur);
    both(1, 4, 13, 14, 21, 23, sheen);
    both(2, 4, 13, 13, 23, 23, muzzle);
    both(3, 4, 12, 12, 23, 23, tooth);
    both(3, 3, 10, 11, 23, 23, tooth);
    both(2, 2, 9, 9, 23, 23, tooth);
    body.fill(-1, 1, 14, 14, 23, 24, nose);
    body.set(0, 13, 24, ear);
    const whiskers = [];
    for (const side of [-1, 1])
      for (const row of [-1, 1]) {
        const w = bevelBox({ w: 7.8 * u, h: 0.24 * u, d: 0.28 * u, color: "#a7a4a4", bevel: 0.04 * u });
        whiskers.push(moved(turnedZ(w, side * row * 0.22), side * 8.25 * u, (13.1 + row * 1.56) * u, 22.8 * u));
      }
    const node = createNode({ position: { x: 0.78 * k.h, y: -k.legH, z: -0.08 * k.h }, geometry: merge(mesh(body), ...whiskers) });
    const leg = (side, front) => {
      const v = makeVox(),
        h = front ? 11 : 13,
        dx = front ? side * 2 : side,
        dz = front ? (side === 1 ? 5 : 2) : -1;
      if (front) {
        v.fill(-2, 2, -4, 2, -2, 2, coat);
        v.fill(dx - 2, dx + 2, -7, -3, 0, 3, fur);
        v.fill(dx - 1, dx + 1, -9, -6, 1, dz + 1, coat);
      } else {
        v.fill(-2, 2, -5, 3, -3, 3, fur);
        v.fill(-2, 2, -6, -3, 1, 4, coat);
        v.fill(-2, 2, -7, -5, -1, 2, coat);
        v.fill(dx - 1, dx + 1, -10, -6, -3, 0, fur);
        v.fill(dx - 1, dx + 1, -11, -9, -2, 0, coat);
      }
      v.fill(dx - 2, dx + 2, -h, -h + 2, dz - 2, dz + 2, coat);
      v.fill(dx - 1, dx + 1, -h + 2, -h + 3, dz - 1, dz + 1, fur);
      for (const x of [dx - 2, dx, dx + 2]) {
        v.fill(x, x, -h, -h + 1, dz + 2, dz + 3, sheen);
        v.fill(x, x, -h, -h, dz + 4, dz + (front ? 5 : 4), claw);
      }
      const part = createNode({ position: { x: side * 5 * u, y: h * u, z: (front ? 7 : -11) * u }, geometry: mesh(v) });
      addChild(node, part);
      return part;
    };
    node.legs = [leg(-1, true), leg(1, true), leg(-1, false), leg(1, false)];
    // The upright, hooked tail hinges at the rump.
    const tail = makeVox();
    for (let i = 0; i <= 40; i++) {
      const t = i / 40,
        x = Math.round(9 * Math.sin(2.8 * t) - 4 * t),
        y = Math.round(21 * t + 3 * Math.sin(2.8 * t)),
        z = Math.round(-15 * Math.sin(2.22 * t));
      const r = i < 10 ? 2 : 1;
      tail.fill(x - r, x + r, y - 1, y + 1, z - r, z + r, i > 35 ? fur : coat);
    }
    node.tail = createNode({ position: { x: 0, y: 16 * u, z: -15 * u }, geometry: mesh(tail) });
    addChild(node, node.tail);
    node.packAt = { y: 21 * u, z: -2 * u, scale: 0.5 };
    return node;
  };

  // Sampled from the Hot Pixel Group website's logo-flame.svg.
  const FLAME = [
    ".................................",
    "................#................",
    "...............##................",
    "...............##................",
    "..............###................",
    "..............####...............",
    "..............#####..............",
    ".........#....######.............",
    ".........#.....#####.............",
    "..........#.....####.............",
    "..........#.....####.............",
    "..........##.....##..............",
    "..........##.....#...............",
    "..........###...##.......##......",
    "..........###...........##.......",
    "..........####.........##........",
    "..........####........###........",
    "..........#####......###......#..",
    ".........######.....####......#..",
    "........#######....#####.....###.",
    "........#######....#####....####.",
    ".......########...######....####.",
    "...#..#########..#######...####..",
    "..##.##########..########..####..",
    "..#############..########...##...",
    ".##############..########....#...",
    ".##############......#####...#...",
    ".#############........#####......",
    ".#############.........####......",
    ".############...........####.....",
    ".############............###.....",
    ".###########............#.###....",
    "###########.............#.###....",
    "##########..............##.##....",
    "#########...............######...",
    "#########...............######...",
    "########...............#######...",
    "#######............#..########...",
    "#######.............#.########...",
    "#######.............##########...",
    "######..............##########...",
    ".#####..............##########...",
    ".#####..............#########....",
    "..#####.............#########....",
    "..#####.............########.....",
    "...#####........#..#########.....",
    "....#####......############......",
    "....######################.......",
    "......###################........",
    ".......#################.........",
    ".........#############...........",
    "...........########.............."
  ];

  // The central upper-back panel is flat, with the ink just above its surface.
  const backTattoo = (u) => {
    const ink = geometry(), color = hexToRgb("#16623c"), pixel = 0.067 * u;
    const halfWidth = FLAME[0].length / 2;
    for (let row = 0; row < FLAME.length; row++) {
      const top = 7.28 * u - row * pixel;
      for (const run of FLAME[row].matchAll(/#+/g)) {
        const x = (halfWidth - run.index) * pixel, end = x - run[0].length * pixel;
        const z = -2.014 * u;
        face(ink, [pushVert(ink, end, top, z), pushVert(ink, x, top, z),
          pushVert(ink, x, top - pixel, z), pushVert(ink, end, top - pixel, z)], color);
      }
    }
    return ink;
  };

  // A white/cyan faceted fist: palm, four folded fingers and a crossing thumb.
  // Opaque facets keep the diamond readable in both renderers without a new material.
  const diamondFist = (u) => {
    const pieces = [];
    const gem = (x, y, z, w, h, d, color) => {
      const geo = bevelBox({
        w: w * u, h: h * u, d: d * u, bevel: Math.min(w, h, d) * u * 0.28,
        color, emissive: 0.15, offset: { x: x * u, y: y * u, z: z * u }
      });
      const [red, green, blue] = hexToRgb(color);
      const cool = [Math.round(red * 0.58), Math.round(green * 0.83), Math.round(blue * 0.96)];
      const facets = [];
      for (const face of geo.faces) {
        if (face.i.length !== 4) { facets.push(face); continue; }
        const [a, b, c, d] = face.i;
        facets.push({ i: [a, b, c], color: face.color, emissive: face.emissive });
        facets.push({ i: [a, c, d], color: cool, emissive: 0.12 });
      }
      geo.faces = facets;
      pieces.push(geo);
    };
    gem(0, 10.6, 0, 2.8, 2.6, 2.8, "#88dfff");
    gem(0, 13, 0, 5.8, 4.2, 3.8, "#e8eaf0");
    for (let i = 0; i < 4; i++) {
      const x = -2.1 + i * 1.4, y = i === 0 || i === 3 ? 14.8 : 15.2;
      gem(x, y, 1, 1.35, 2.4, 2.6, i % 2 ? "#d7f6ff" : "#a4e6ff");
      gem(x, y - 1.5, 2, 1.3, 1.4, 1.7, "#e8eaf0");
    }
    gem(2.5, 12.5, 1.1, 2, 2.6, 2.6, "#00c2ff");
    gem(1.5, 12.5, 2.3, 2.5, 1.6, 1.8, "#d7f6ff");
    return merge(...pieces);
  };

  // Pick one face per published revision. The equipment fitting always gets a bare head.
  const FACE = "masked"; // "masked", "bandana-down" or "block-glow"
  // Four fine voxels to a roster cell. Head pivot, crown and eye line stay in place.
  const sculpt = (k, closed) => {
    const unit = k.u / 4,
      palette = [],
      emissive = {};
    const grid = { x0: -3, y0: -14, z0: -6, nx: 34, ny: 42, nz: 36 };
    grid.cells = new Uint16Array(grid.nx * grid.ny * grid.nz);
    const stride = grid.ny * grid.nz;
    const offset = (x, y, z) => (x - grid.x0) * stride + (y - grid.y0) * grid.nz + z - grid.z0;
    const v = { box: () => grid };
    const paint = (hex, e = 0) => {
      const i = palette.push(hex) - 1;
      if (e) emissive[i] = e;
      return i;
    };
    const skin = paint(k.traits.skin), warm = paint("#b17a55"), mid = paint("#956447"), shade = paint("#794a35"), eyeBag = paint("#633829");
    const brows = paint("#37241f"), dark = paint("#23191b"), stubble = paint("#765344"), fleck = paint("#503d37"), light = paint("#8f644b");
    const black = paint("#0c1719"), rim = paint("#0caa61", 0.42), green = paint("#13dd79", 0.55), mint = paint("#47ff99", 0.78), white = paint("#f1fff4", 0.89);
    const sclera = paint("#dfceb2", 0.12), gold = paint("#dd9a50");
    const cloth = paint("#191b23"), hem = paint("#343641"), fold = paint("#10121b"), edge = paint("#242733"), jade = paint("#11a066", 0.22);
    const box = (x, X, y, Y, z, Z, c) => {
      for (let a = x; a <= X; a++)
        for (let b = y; b <= Y; b++) {
          const off = offset(a, b, 0);
          grid.cells.fill(c + 1, off + z, off + Z + 1);
        }
    };
    const duo = (x, X, y, Y, z, Z, c) => {
      box(x, X, y, Y, z, Z, c);
      box(27 - X, 27 - x, y, Y, z, Z, c);
    };
    const masked = FACE !== "bandana-down" && !k.traits.equipmentBare,
      power = FACE === "block-glow";
    // Skull, jaw and plane changes at the temples.
    for (let y = 0; y <= 27; y++) {
      const lo = y < 1 ? 4 : y < 3 ? 2 : y < 6 ? 1 : y < 23 ? 0 : y < 26 ? 2 : 5;
      const back = y < 4 ? 4 : y < 6 ? 2 : y < 23 ? 0 : y < 25 ? 1 : y < 27 ? 3 : 5;
      const front = y < 2 ? 23 : y < 6 ? 24 : y < 18 ? 23 : y < 23 ? 24 : y < 26 ? 22 : 19;
      for (let x = lo; x <= 27 - lo; x++) {
        const a = Math.min(x, 27 - x) - lo;
        const corner = a < 2 ? 3 : a < 4 ? 1 : 0;
        box(x, x, y, y, back + corner, front - corner, a === 0 || y < 3 ? mid : skin);
      }
    }
    duo(-2, 0, 9, 15, 9, 14, skin);
    duo(-3, -3, 10, 14, 10, 13, mid);
    duo(-2, -1, 11, 13, 15, 15, shade);
    duo(-1, 0, 9, 10, 13, 15, warm);
    // Cheeks, bridge and stepped eyebrows.
    duo(2, 6, 8, 12, 21, 24, skin);
    duo(4, 9, 10, 11, 24, 24, warm);
    duo(5, 10, 8, 9, 24, 24, skin);
    duo(4, 10, 12, 12, 23, 24, mid);
    duo(5, 9, 12, 12, 24, 24, shade);
    duo(3, 11, 13, 17, 22, 23, eyeBag);
    duo(2, 4, 16, 18, 22, 24, mid);
    duo(4, 11, 17, 19, 23, 24, skin);
    duo(11, 12, 16, 18, 23, 24, skin);
    for (const side of [0, 1]) {
      const col = (i, y, Y, z, Z, c) => {
        const x = side ? 27 - i : i;
        box(x, x, y, Y, z, Z, c);
      };
      for (let i = 2; i <= 12; i++) {
        const h = masked ? (i < 4 ? 18 : i < 8 ? 19 : i < 10 ? 18 : i < 12 ? 17 : 16) : i < 4 ? 18 : i < 9 ? 19 : 18;
        const lift = side === 0 && !masked && i < 10 ? 1 : 0;
        const top = h + lift,
          length = i < 4 || i === 12 || (!masked && i > 8) ? 1 : 2;
        col(i, top - length, top, 23, i < 4 ? 24 : 25, brows);
        col(i, top - length, top - length, i < 4 ? 24 : 25, i < 4 ? 24 : 25, dark);
        if (i === 5 && side === 1) col(i, top - length, top, 24, 25, mid);
      }
      for (let i = 3; i <= 11; i++) {
        const top = !masked ? (i === 3 || i === 11 ? 15 : 16) : i === 3 ? 15 : i < 8 ? 16 : i < 10 ? 15 : 14,
          bottom = i < 5 || i > 10 ? 14 : 13;
        col(i, bottom - 1, top + 1, 23, 23, dark);
        if (closed) {
          col(i, bottom, top, 23, 24, mid);
          col(i, bottom, bottom, 24, 24, dark);
          continue;
        }
        for (let y = bottom; y <= top; y++) {
          let c = sclera;
          if (power) c = i < 5 ? rim : i >= 9 ? mint : green;
          else if (i >= 5 && i <= 9) c = i === 5 || i === 9 ? rim : y === 13 ? mint : green;
          if (!power && i >= 7 && i <= 8 && y >= 14) c = black;
          if (!power && i === (side ? 8 : 6) && y === 15) c = white;
          if (power && i >= 7 && y === 14) c = white;
          col(i, y, y, 23, 23, c);
        }
      }
    }
    // A blunt bridge and a slightly crooked smile, with a little shadow at the jaw.
    box(13, 14, 10, 17, 24, 24, skin);
    box(13, 14, 10, 14, 25, 25, skin);
    box(12, 15, 9, 12, 24, 26, warm);
    box(11, 16, 8, 9, 24, 26, mid);
    box(12, 15, 9, 10, 26, 27, warm);
    duo(11, 12, 8, 8, 26, 26, shade);
    box(5, 22, 5, 7, 23, 24, skin);
    box(8, 19, 0, 3, 23, 24, mid);
    // Tint just the surface of the cheeks and jaw. Keep the chin profile bare.
    for (let y = 0; y <= 8; y++)
      for (let x = 0; x < 28; x++) {
        const a = Math.min(x, 27 - x);
        const line = a < 2 ? 8 : a < 4 ? 7 : a < 6 ? 6 : a < 8 ? 5 : a < 10 ? 4 : 3;
        for (let z = 14; z <= 24; z++) {
          const i = offset(x, y, z);
          if (!grid.cells[i] || y > line || (grid.cells[i + 1] && grid.cells[i + stride] && grid.cells[i - stride])) continue;
          const grain = (x * 13 + y * 17 + z * 7 + x * x * 2 + y * y * 3 + x * y) % 31;
          grid.cells[i] = 1 + (grain < 6 ? fleck : y === line || grain > 23 ? light : stubble);
        }
      }
    box(8, 19, 4, 7, 24, 24, mid);
    duo(9, 12, 7, 7, 24, 24, stubble);
    duo(8, 9, 6, 6, 24, 24, light);
    box(9, 18, 5, 5, 24, 24, dark);
    box(17, 19, 6, 6, 24, 24, dark);
    box(11, 16, 5, 5, 24, 24, sclera);
    box(10, 17, 4, 4, 24, 24, dark);
    box(11, 16, 3, 3, 24, 24, shade);
    box(12, 15, 2, 2, 24, 24, stubble);
    if (!k.traits.equipmentBare) {
      // A tied kerchief, folded down around the neck or pulled over the bridge.
      const h = masked ? 0 : -9;
      if (!masked) box(1, 26, -4, 1, 1, 10, fold);
      box(0, 27, h + 6, h + 10, 0, 2, cloth);
      duo(0, 1, h + 6, h + 9, 2, 16, fold);
      duo(0, 1, h + 8, h + 9, 1, 12, edge);
      box(11, 16, h + 6, h + 11, -3, 0, fold);
      box(12, 16, h + 7, h + 10, -4, -3, hem);
      for (let i = 0; i < 10; i++) {
        box(15 + (i >> 1), 18 + (i >> 1), h + 7 - i, h + 7 - i, -4, -2, cloth);
        if (i < 7) box(10 - (i >> 1), 12 - (i >> 1), h + 7 - i, h + 7 - i, -5, -3, edge);
      }
      for (let x = 0; x <= 27; x++) {
        const a = Math.min(x, 27 - x),
          z = a < 2 ? 21 : a < 4 ? 24 : a < 7 ? 26 : a < 10 ? 27 : a < 12 ? 28 : 29;
        const high = masked ? (a < 5 ? 9 : a < 9 ? 10 : a < 12 ? 11 : 12) : a < 3 ? 3 : a < 5 ? 2 : a < 8 ? 0 : -2;
        const low = masked ? Math.max(-6, 5 - Math.floor(0.86 * a)) : Math.max(-7, -2 - Math.floor(0.43 * a));
        for (let y = low; y <= high; y++) {
          const d = high - y,
            line = (y + Math.floor(a * 0.46) + 16) % 6;
          const c = d === 0 ? hem : d === 1 ? edge : y === low ? fold : line === 1 ? edge : line === 0 ? fold : cloth;
          const depth = z - (d > 6 ? 1 : 0) - (line === 0 && d > 2 ? 1 : 0);
          box(x, x, y, y, a < 2 ? 10 : a < 4 ? 17 : 21, depth, c);
        }
      }
      if (masked) {
        // Small stitched glint on the kerchief.
        box(19, 20, 4, 5, 27, 28, jade);
        box(21, 21, 6, 6, 27, 27, gold);
      }
    }
    return voxelGeometry(v, { unit, rects: true, palette, emissive, origin: { x: -14 * unit, y: 0, z: -12 * unit } });
  };

  BL.characters.add({
    handle: "hotpixelgroup",
    joined: 1790600000,
    lastCommit: 1790680000,
    display: "hotpixelgroup",
    github: "hotpixelgroup",
    look: {
      skin: "#a37453",
      hair: "#543b31",
      bald: true,
      noBrow: true,
      noPupils: true,
      fur: CHARCOAL,
      height: 1.08,
      eyeColor: "#1bcd6e",
      eyeGlow: 1,
      face: "nose",
      hatY: 9,
      portrait: { min: [-2, -2, -3], max: [8, 9, 8] }
    },
    voice: {
      poke: "Hot pixels, forged blocks.",
      idle: [
        "Proof of work never sleeps.",
        "The hardest stone yields to patience.",
        "Tick tock, next block.",
        "Stacking sats, pixel by pixel."
      ]
    },
    dress: {
      extras(k) {
        k.parts.dog = cat(k);
        addChild(k.root, k.parts.dog);
      },
      model(k) {
        const H = BL.heroBody,
          S = H.trunk(false), u = k.u;
        const coal = "#1d222b", ink = "#10161c", leather = "#533932", bronze = "#bb7943", brass = "#f5bc63";
        const teal = "#0b694f", pine = "#143a38", steel = "#83939b", frost = "#dce2dc";
        const body = H.build(k, {
          skin: k.traits.skin,
          torso: S.heights.slice(1).map((y) => (y > S.top ? k.traits.skin : y < 4 ? "#303641" : coal)),
          legs: "#272633",
          belt: { color: leather },
          cuffs: { wrap: ink, wrapDark: coal, trim: GREEN },
          boot: {
            color: "#201e25",
            sole: teal,
            detail(g) {
              H.loft(g, [[-4.14, 1.76, 2.18, 0.45], [-4.44, 1.76, 2.18, 0.45], [-4.64, 1.76, 2.18, 0.45]], [leather, bronze]);
            }
          }
        });
        const g = geometry(), front = H.FRONT, rear = [0, 0, -1];
        const panel = (x, y, z, w, h, depth, paint, edge = ink, glow = 0) =>
          H.slab(g, H.rect(x - w / 2, x + w / 2, y - h / 2, y + h / 2, z, Math.min(w, h) * 0.15), front, depth, 0.88, paint, edge, glow);
        const wrap = (row, colors, n) => {
          for (let i = 1; i < row.length; i++)
            for (let j = 0; j < colors.length; j++)
              H.both(g, [row[i - 1][j], row[i - 1][j + 1], row[i][j + 1], row[i][j]], colors[j], n === rear ? colors[j] : ink);
        };
        // A cross-body strap of dark hide with a narrow copper welt.
        wrap(
          [2.12, 2.32, ...S.heights.filter((y) => y > 2.12 && y <= S.top)].map((y) =>
            [-0.76, -0.59, 0.57, 0.72].map((dx) => {
              const x = -2.8 + (y - 2.12) * 0.92 + dx;
              return [x, y, S.face(Math.min(2.47, Math.abs(x)), y, 1) + 0.22 + S.beltOut(y)];
            })
          ),
          [bronze, leather, bronze],
          front
        );
        // Folds running from shoulder to collar.
        wrap(
          [
            [[-3.7, 8, 1.4], [-2.6, 8.3, 2.4], [0.1, 8.5, 2.32], [3.4, 8.7, 1.72], [5.45, 8.15, 0.95]],
            [[-3.96, 7.35, 1.98], [-2.7, 7.21, 2.87], [-0.1, 6.3, 3.12], [3.14, 7.3, 2.86], [5.8, 7.8, 1.2]],
            [[-3.73, 7.15, 2.04], [-2.53, 6.97, 2.96], [-0.12, 6.05, 3.11], [3.14, 7.04, 2.9], [5.7, 7.52, 1.25]]
          ],
          [pine, teal, pine, teal],
          front
        );
        // The cloak hangs clear of the belt, then breaks up into square embers.
        const at = (x, y) => {
          const flare = (8.45 - y) * Math.max(0, Math.abs(x) - 2.5);
          return [x + Math.sign(x) * 0.041 * flare, y, -2.56 - 0.19 * (8.45 - y) + 0.024 * flare - (Math.abs(x) === 3.6 ? 0.46 : 0)];
        };
        H.both(g, [[-4, 8.45, -1.32], [4, 8.45, -1.32], at(4.9, 8.45), at(-4.9, 8.45)], teal);
        const xs = [-4.9, -4.6, -3.6, -2.5, 2.5, 3.6, 4.6, 4.9];
        wrap([8.45, 6, 2, -1.9].map((y) => xs.map((x) => at(x, y))), [GREEN, teal, pine, ink, pine, teal, GREEN], rear);
        H.loft(g, [[8.64, 3.37, 2.59, 0.71], [8.04, 4.7, 2.79, 0.68], [7.6, 4.7, 2.84, 0.65]], [pine, teal]);
        for (let j = 0; j < 14; j++) {
          const x = -4.9 + j * 0.7,
            y = -1.9 - [0.2, 0.9, 0.9, 1.6, 1.6, 2.3, 2.3, 2.3, 1.6, 2.3, 0.9, 1.6, 0.2, 0.2][j];
          const quad = (a, b, c, d, col) => H.both(g, [at(a, c), at(b, c), at(b, d), at(a, d)], col);
          quad(x, x + 0.7, -1.9, y, j < 2 || j > 11 ? teal : j < 4 || j > 9 ? pine : ink);
          quad(x, x + 0.7, y, y - 0.21, GREEN);
          if ([1, 3, 9, 11, 12].includes(j)) quad(x + 0.12, x + 0.58, y - 0.35, y - 0.81, j === 11 ? brass : GREEN);
        }
        const size = 0.119;
        for (let row = 0; row < FLAME.length; row++)
          for (const run of FLAME[row].matchAll(/#+/g)) {
            const x = (16.5 - run.index) * size,
              end = x - run[0].length * size,
              y = 6.65 - row * size;
            const p = (a, b) => [a, b, at(a, b)[2] - 0.035];
            H.poly(g, [p(x, y), p(end, y), p(end, y - size), p(x, y - size)], row < 17 ? "#77ffba" : GREEN, rear, 0.36);
          }
        // A square lantern slung low, with the amber eyes of the cat.
        panel(-0.05, 1.54, 2.24, 1.91, 1.46, 0.4, bronze, leather);
        panel(-0.05, 1.54, 2.64, 1.34, 0.94, 0.1, ink);
        panel(-0.05, 1.54, 2.75, 0.46, 0.46, 0.07, GREEN, pine, 0.65);
        for (const x of [-2.56, 1.78, 2.79]) panel(x, 1.53, 2.21, 0.45, 1.8, 0.23, leather);
        panel(-2.42, 0.6, 2.4, 1.76, 2.36, 0.92, ink, leather);
        panel(-2.42, 0.6, 3.32, 1.33, 1.65, 0.1, "#ff921e", bronze, 0.76);
        panel(-2.42, 0.58, 3.44, 0.51, 0.86, 0.04, "#ffe894", brass, 1);
        for (const y of [-0.44, 1.64]) panel(-2.42, y, 3.24, 1.92, 0.34, 0.27, brass, bronze);
        for (const x of [-2.98, -1.86]) panel(x, 0.6, 3.43, 0.13, 1.9, 0.08, bronze);
        // Pin, cut as an isometric block.
        const block = (x, y, z, r) => {
          const pts = Array.from({ length: 6 }, (_, i) => [x + Math.sin((i * Math.PI) / 3) * r, y + Math.cos((i * Math.PI) / 3) * r, z]);
          H.slab(g, pts.map(([a, b]) => [x + 1.24 * (a - x), y + 1.24 * (b - y), z - 0.48]), front, 0.44, 0.9, brass, bronze);
          for (const i of [1, 3, 5])
            H.poly(g, [[x, y, z], pts[i], pts[(i + 1) % 6], pts[(i + 2) % 6]], [JADE, DEEP_JADE, "#65ffa7"][i >> 1], front, 0.2);
        };
        block(2.42, 6.59, 3.5, 1);
        body.torso = merge(body.torso, H.scaled(g, u));
        // The layered silver mantle, cut from pale wool.
        const shoulder = geometry();
        H.loft(
          shoulder,
          [[0.43, 1.15, 1.25, 0.5], [-0.65, 2.03, 2.08, 0.77], [-1.78, 2.21, 2.22, 0.69], [-2.2, 2.16, 2.23, 0.64], [-2.56, 2.09, 2.17, 0.6]],
          [frost, steel, GREEN, pine]
        );
        for (let i = 0; i < 14; i++) {
          const t = (i * Math.PI) / 7,
            a = Math.sin(t),
            b = Math.cos(t);
          const pt = (r, y, w) => [r * a + b * w, y, r * b - a * w];
          const tip = pt(2.51, -1.32 - (i % 3) * 0.37, 0.25),
            ridge = pt(2.4, -0.66, 0);
          const top = pt(1.11, 0.43, 0);
          for (const side of [-1, 1]) {
            const mid = pt(2.16, -0.41, 0.58 * side);
            H.poly(shoulder, [top, mid, ridge], side > 0 ? frost : "#b2bfc5", [a, 0.6, b]);
            H.poly(shoulder, [mid, ridge, tip], side > 0 ? "#c7d2d4" : steel, [a, 0.32, b]);
          }
        }
        body.armL = merge(body.armL, H.scaled(shoulder, u));
        const band = geometry();
        H.loft(
          band,
          [
            [-3.36, 1.62, 1.71, 0.56, 0, -0.39],
            [-3.58, 1.65, 1.77, 0.56, 0, -0.47],
            [-4.27, 1.6, 1.71, 0.55, 0, -0.63],
            [-4.43, 1.57, 1.68, 0.55, 0, -0.73]
          ],
          [bronze, ink, bronze]
        );
        body.arm = merge(body.arm, H.scaled(band, u));
        body.headOpen = sculpt(k, false);
        body.headClosed = sculpt(k, true);
        return body;
      },
      torso(k, v) {
        const black = k.color(CHARCOAL), seam = k.color(GRAPHITE);
        k.loin = [black, seam];
        v.fill(0, 8, 0, 2, 0, 5, black);
        v.fill(1, 7, 3, 7, 1, 4, black);
        v.fill(0, 8, 2, 2, 0, 5, seam);
        v.fill(2, 6, 4, 7, 1, 1, k.P.skin);
        v.fill(3, 5, 7, 7, 4, 4, k.P.skin);
      },
      club(k) {
        const v = makeVox(), u = k.u;
        v.fill(0, 0, -2, 10, 0, 0, 0);
        for (const y of [0, 4, 9]) {
          v.fill(-1, 1, y, y, -1, 1, 2);
          v.set(0, y + 1, 0, 1);
        }
        const handle = voxelGeometry(v, {
          unit: u, palette: CLUB_PALETTE, origin: { x: -u, y: -u, z: -u }
        });
        for (let i = 0; i < handle.verts.length; i += 3) {
          handle.verts[i] = (handle.verts[i] + 0.5 * u) * 0.48;
          handle.verts[i + 2] = (handle.verts[i + 2] + 0.5 * u) * 0.48;
        }
        const geo = merge(handle, moved(diamondFist(0.78 * u), 0, 2.17 * u, 0));
        // Swag keeps the crystal fist instead of replacing it with a gold club.
        return { voxels: v, default: geo, gold: geo,
          rest: { x: 0.58, z: 0.52 }, carry: { x: 0.55, z: 0.4 } };
      },
      crown(k, v) {
        // Step the bald crown in from the temples on the roster's seven-cell skull.
        for (const x of [0, 6]) for (const z of [0, 5]) v.del(x, 5, z);
        v.fill(1, 5, 6, 6, 1, 4, k.P.skin);
      },
      eyes(k, v) {
        const iris = k.color(k.traits.eyeColor);
        k.headEmissive = { [iris]: 1 };
        k.lid = k.P.skinDk;
        for (const [outer, inner] of [[1, 2], [5, 4]]) {
          for (const x of [outer, inner]) {
            v.set(x, 3, 5, iris);
            k.eyeCells.push([x, 3]);
            v.set(x, 4, 6, k.P.hair);
          }
        }
        return true;
      },
      mark(k, v) {
        const stubble = k.color("#785a45"), shadow = k.color("#684c3d");
        for (const x of [0, 6]) {
          v.fill(x, x, 0, 0, 2, 5, stubble);
          v.set(x, 1, 4, stubble);
        }
        v.fill(1, 5, 0, 0, 6, 6, stubble);
        v.set(2, 0, 6, shadow);
        v.set(4, 0, 6, shadow);
        v.fill(2, 4, 1, 1, 6, 6, k.color("#805842"));

        if (k.traits.equipmentBare) return;
        const cloth = k.color(CHARCOAL), fold = k.color("#101010"), edge = k.color("#343434");
        // The kerchief crests over the nose and drops to a point below the chin.
        v.fill(0, 6, 1, 2, 6, 6, cloth);
        v.fill(1, 5, 0, 0, 6, 6, cloth);
        v.fill(2, 4, -1, -1, 6, 6, edge);
        v.set(3, -2, 6, cloth);
        v.fill(2, 4, 1, 2, 7, 7, cloth);
        v.set(3, 3, 6, edge);
        v.set(3, 2, 7, edge);
        v.set(3, 0, 7, fold);
        for (const x of [0, 6]) {
          v.set(x, 1, 6, edge);
          v.set(x === 0 ? 1 : 5, 0, 6, edge);
          // The tie passes under each ear and rises again at the nape.
          v.fill(x, x, 1, 2, 4, 5, cloth);
          v.fill(x, x, 1, 1, 2, 3, fold);
          v.fill(x, x, 2, 2, 0, 1, cloth);
        }
        v.fill(0, 6, 2, 2, 0, 0, cloth);
        v.fill(2, 3, 2, 3, -1, -1, fold);
        v.fill(2, 3, 2, 2, -2, -2, edge);
        // Two ends emerge from opposite sides of the knot, with one hanging lower.
        v.fill(2, 4, 1, 1, -2, -2, cloth);
        v.fill(4, 5, 0, 0, -2, -2, cloth);
        v.set(5, -1, -2, edge);
        v.fill(1, 2, 1, 1, -3, -3, cloth);
        v.set(1, 0, -3, edge);
      },
      gear(k) {
        if (BL.models.STYLE === "R") return;
        const { u, parts } = k;
        const plate = (x, y, z, w, h, d, color, angle = 0) => {
          const geo = bevelBox({ w: w * u, h: h * u, d: d * u, color });
          if (angle) turnedZ(geo, angle);
          return moved(geo, x * u, y * u, z * u);
        };

        // A single length of folded cloth crosses the chest, turns over the
        // bare left shoulder and trails behind the opposite hip.
        const sash = geometry();
        const folds = [
          [[-4.65, 0.4, 2.45], [-4.18, 1.6, 3.40], [-4.35, 3.4, 2.70]],
          [[-2.20, 1.2, 3.26], [-2.50, 2.8, 3.58], [-3.74, 4.0, 3.16]],
          [[0.35, 3.6, 2.30], [-0.15, 4.8, 2.66], [-1.62, 5.9, 2.26]],
          [[4.38, 7.2, 2.18], [3.68, 7.9, 2.55], [2.00, 8.1, 2.18]],
          [[4.94, 7.8, -1.55], [3.74, 8.40, -1.85], [2.03, 8.18, -1.85]],
          [[4.90, 4.5, -2.63], [3.05, 5.20, -3.43], [1.69, 5.5, -2.60]],
          [[1.85, 0.8, -3.63], [0.38, 1.9, -4.34], [-1.53, 2.3, -3.63]],
          [[-2.0, -3.8, -4.22], [-3.20, -2.55, -5.04], [-4.75, -1.75, -4.32]]
        ].map(row => row.map(([x, y, z]) => pushVert(sash, x * u, y * u, z * u)));
        for (let i = 1; i < folds.length; i++) {
          for (let j = 0; j < 2; j++) {
            const quad = [folds[i - 1][j], folds[i][j], folds[i][j + 1], folds[i - 1][j + 1]];
            face(sash, quad, hexToRgb(j ? JADE : GREEN));
            face(sash, quad.slice().reverse(), hexToRgb(DEEP_JADE));
          }
        }
        parts.torso.geometry = merge(parts.torso.geometry, sash, backTattoo(u),
          plate(2.72, 6.91, 2.66, 1.70, 1.53, 0.36, GREEN, -0.43),
          plate(2.72, 6.91, 2.87, 1.10, 0.88, 0.15, DEEP_JADE, -0.43)
        );

        // Dress the shared voxel limbs at their native shoulder and hip pivots.
        const cuff = plate(0, -7.6, 0, 3.35, 1.18, 3.35, CHARCOAL);
        const trouser = k.color(CHARCOAL), boot = k.color(GRAPHITE), sole = k.color(DEEP_JADE);
        for (const side of [-1, 1]) {
          const right = side < 0;
          const arm = right ? parts.armR : parts.armL;
          arm.geometry = merge(arm.geometry, cuff);
          const v = makeVox();
          v.fill(0, 3, 2, 4, 0, 3, trouser);
          v.fill(0, 3, 1, 1, 0, 5, boot);
          v.fill(0, 3, 0, 0, 0, 5, sole);
          v.fill(0, 3, 1, 1, 4, 5, k.color(JADE));
          v.fill(1, 2, 2, 2, 4, 4, k.color(GREEN));
          const shoe = k.vg(v, { x: -2 * u, y: -5 * u, z: -2.5 * u });
          if (right) parts.legR.geometry = merge(shoe,
            plate(0, -1.0, -0.5, 4.16, 0.83, 4.16, CREAM),
            plate(-1.16, -1.0, 1.65, 0.95, 0.86, 0.24, GRAPHITE));
          else parts.legL.geometry = shoe;
        }
      }
    }
  });
})();
