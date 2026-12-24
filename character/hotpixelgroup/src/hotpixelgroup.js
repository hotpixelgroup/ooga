(() => {
  "use strict";
  const BL = window.BL;
  const { makeVox, voxelGeometry, bevelBox, merge, moved, turnedZ, geometry } = BL.models;
  const { hexToRgb } = BL.math;
  const { createNode, addChild } = BL.scene;
  const GREEN = "#1bcd6e", CHARCOAL = "#191919";
  const CLUB_PALETTE = ["#262a29", "#555d58", "#a5b3ae"].map(hexToRgb);

  const GRAPHITE = "#292c33";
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
    const brows = paint("#37241f"), dark = paint("#23191b"), stubble = paint("#5a3d31"), fleck = paint("#523629"), light = paint("#7b553f");
    const black = paint("#0c1719"), rim = paint("#0c6a5c", 0.2), green = paint("#1aa586", 0.32), mint = paint("#4ad4a8", 0.42), white = paint("#f1fff4", 0.89);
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
    const masked = false, power = false;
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
    for (let y = 0; y <= 14; y++)
      for (let x = 0; x < 28; x++) {
        const a = Math.min(x, 27 - x);
        const line = a < 2 ? 8 : a < 4 ? 7 : a < 6 ? 6 : a < 8 ? 5 : a < 10 ? 4 : 3;
        for (let z = 14; z <= 24; z++) {
          const i = offset(x, y, z);
          const burn = a < 3 && z > 14 && z < 18;
          if (!grid.cells[i] || (y > line && !burn) || z < 17 - y || (grid.cells[i + 1] && grid.cells[i + stride] && grid.cells[i - stride])) continue;
          const grain = (x * 13 + y * 17 + z * 7 + x * x * 2 + y * y * 3 + x * y) % 31;
          grid.cells[i] = 1 + (y === line || y > 11 ? light : grain < 6 ? fleck : stubble);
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
      eyeColor: "#1aa586",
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
        const H = BL.heroBody, u = k.u, skin = k.traits.skin, front = H.FRONT, rear = [0, 0, -1];
        const navy = "#1b2947", deep = "#121c33", lapel = "#24355a", seam = "#0c1427", trouser = "#192642", crease = "#22325a";
        const shirt = "#f3f5f8", fold = "#cfd6e2", silk = "#f07818", weave = "#c4560c", black = "#14151b", shine = "#343846";
        const horn = "#0d1328", steel = "#c3ccd6", steelDark = "#7d8896", brass = "#f0bd63", bronze = "#a8793c";
        const T = H.trunk(false);
        const body = H.build(k, {
          skin: trouser, hands: [skin, skin], legs: trouser,
          torso: T.heights.slice(1).map((y) => (y > T.top ? skin : y < 2 ? trouser : navy))
        });
        // The jacket: its own rings, a little off the trunk, wide and square at the shoulder and drawn in at the waist.
        const J = [[1.9, 3.68, 2.32, 0.75], [3, 3.58, 2.3, 0.75], [4.2, 3.72, 2.36, 0.8, 0, 0.03], [5.5, 4.08, 2.5, 1, 0, 0.15], [6.9, 4.5, 2.6, 1.1, 0, 0.19],
          [7.85, 4.56, 2.5, 0.95, 0, 0.09], [8.3, 4.2, 2.3, 0.85], [8.72, 2.35, 2, 0.7]];
        const ring = (y, i) => {
          let n = 1;
          while (n < J.length - 1 && J[n][0] < y) n++;
          const a = J[n - 1], b = J[n], t = Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0])));
          return (a[i] || 0) + ((b[i] || 0) - (a[i] || 0)) * t;
        };
        const on = (x, y, off = 0) => [x, y, ring(y, 5) + ring(y, 2) - Math.max(0, Math.abs(x) - ring(y, 1) + ring(y, 3)) + off];
        const g = geometry();
        H.loft(g, J, navy);
        // Heights where the chest bends, so cloth laid on it bends there too.
        const rows = (y0, y1, more = []) => [y0, ...[...J.map((r) => r[0]), ...more].filter((y) => y > y0 + 0.02 && y < y1 - 0.02), y1].sort((a, b) => a - b);
        const curve = (points) => (y) => {
          let n = 1;
          while (n < points.length - 1 && points[n][0] < y) n++;
          const [a, b] = [points[n - 1], points[n]];
          return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0])));
        };
        // A strip of cloth between two edges, standing `off` the jacket, with its outer edge turned down to it.
        const strip = (ys, inner, outer, off, color, side = 0, edge = null) => {
          for (let i = 1; i < ys.length; i++) {
            const a = ys[i - 1], b = ys[i], s = side || 1, l = side ? inner : (y) => -outer(y);
            H.poly(g, [on(s * l(a), a, off), on(s * outer(a), a, off), on(s * outer(b), b, off), on(s * l(b), b, off)], color, front);
            if (edge) for (const line of [inner, outer]) {
              const way = line === outer ? s : -s;
              H.poly(g, [on(s * line(a), a, off), on(s * line(b), b, off), on(s * line(b), b, -0.02), on(s * line(a), a, -0.02)], edge, [way, 0, 0]);
            }
          }
        };
        const CLOSE = 3.35, open = curve([[CLOSE, 0], [5.5, 0.92], [7.2, 1.42], [8.72, 1.72]]);
        const out = curve([[CLOSE, 0.34], [4.2, 1.12], [5.5, 2.1], [6.9, 2.92]]);
        strip(rows(CLOSE, 8.72, [7.2]), open, open, 0.03, shirt);
        // The tie, with a woven stripe, then its knot and dimple.
        const tie = curve([[CLOSE, 0.42], [4.4, 0.62], [7.8, 0.36]]), tieRows = rows(CLOSE - 0.02, 7.8, [4.4]);
        strip(tieRows, tie, (y) => Math.min(tie(y), open(y) + 0.02), 0.16, silk, 0, weave);
        for (let y = 4.15; y < 7.4; y += 0.66) {
          const w = Math.min(tie(y), open(y)) - 0.03, lift = w * 0.55, p = (x, a) => on(x, a, 0.19);
          H.poly(g, [p(-w, y - lift), p(w, y + lift), p(w, y + lift + 0.17), p(-w, y - lift + 0.17)], "#b8480a", front);
        }
        H.slab(g, [[-0.36, 7.68], [0.36, 7.68], [0.56, 8.42], [-0.56, 8.42]].map(([x, y]) => [x, y, 2.42]), front, 0.42, 0.82, silk, weave);
        for (const s of [-1, 1]) {
          // Peak lapels: a broad blade up to a point, and the collar above it round to the nape.
          strip(rows(CLOSE, 6.9), open, out, 0.3, lapel, s, seam);
          const peak = [[open(6.9), 6.9], [out(6.9), 6.9], [3.42, 7.62], [2.2, 7.22], [open(7.22), 7.22]].map(([x, y]) => on(s * x, y, 0.3));
          H.poly(g, peak, lapel, front);
          for (let i = 1; i < 4; i++) H.poly(g, [peak[i], peak[i + 1], ...[peak[i + 1], peak[i]].map(([x, y]) => on(x, y, -0.02))], seam, i === 1 ? [s, -1, 0] : [0, 1, 0]);
          strip(rows(7.3, 8.72), open, curve([[7.3, 2.18], [7.85, 2.62], [8.72, 2.5]]), 0.33, navy, s, seam);
          // The shirt's collar points, either side of the knot.
          const tip = [[0.2, 9.12], [1.62, 9.2], [1.78, 8.5], [1.2, 7.72], [0.62, 8.36]].map(([x, y]) => [s * x, y, 2.36 - (y - 7.7) * 0.2]);
          H.slab(g, tip, front, 0.24, 0.96, shirt, fold);
        }
        // Stand collars: the shirt's, then the jacket's lower behind it and open at the front.
        H.loft(g, [[8.5, 2.2, 1.9, 0.65], [9.28, 2.16, 1.86, 0.65]], shirt, [false, true]);
        const nape = [[1.75, 2.24], [2.44, 1.5], [2.5, -1.45], [1.75, -2.24], [-1.75, -2.24], [-2.5, -1.45], [-2.44, 1.5], [-1.75, 2.24]];
        for (let i = 1; i < nape.length; i++) {
          const [a, b] = [nape[i - 1], nape[i]], up = (i > 1 && i < 7) ? 9 : 8.86;
          H.both(g, [[a[0] * 1.06, 8.3, a[1] * 1.06], [b[0] * 1.06, 8.3, b[1] * 1.06], [b[0], up, b[1]], [a[0], up, a[1]]], navy, deep);
        }
        // The jacket's skirt: cut away under the button at the front, vented at the back.
        const hem = [[2.35, 3.66, 2.34], [0.9, 3.95, 2.46], [-0.6, 4.08, 2.54], [-1.95, 4.12, 2.6]];
        const cutaway = [0.02, 0.2, 0.55, 1.35], c = 0.75;
        for (const s of [-1, 1]) for (let r = 1; r < hem.length; r++) {
          const at = (i) => {
            const [y, x, z] = hem[i], low = i === 3 ? 0.4 : 0;
            return [[s * cutaway[i], y + low, z], [s * 2.1, y + low * 0.1, z], [s * (x - c), y, z], [s * x, y, z - c], [s * x, y, c - z], [s * (x - c), y, -z], [s * [0, 0.03, 0.08, 0.16][i], y, -z]];
          };
          const a = at(r - 1), b = at(r);
          for (let i = 1; i < a.length; i++) H.both(g, s > 0 ? [a[i], a[i - 1], b[i - 1], b[i]] : [a[i - 1], a[i], b[i], b[i - 1]], navy, seam);
          H.both(g, [a[0], b[0], [b[0][0], b[0][1], b[0][2] - 0.22], [a[0][0], a[0][1], a[0][2] - 0.22]], seam);
        }
        // Buttons, flap pockets, and a folded square in the breast pocket over the heart.
        const button = (x, y, z) => H.slab(g, H.rect(x - 0.2, x + 0.2, y - 0.2, y + 0.2, z, 0.12), front, 0.12, 0.8, steelDark, horn);
        button(0.12, 3.02, on(0, 3.02)[2]);
        button(0.42, 1.55, 2.4);
        for (const s of [-1, 1]) H.slab(g, H.rect(s * 2.3 - 0.8, s * 2.3 + 0.8, 0.42, 0.94, 2.46, 0.08), front, 0.14, 0.95, lapel, seam);
        const pocket = (pts, off, color, edge) => H.slab(g, pts.map(([x, y]) => [x, y, on(0, y, off)[2]]), front, 0.1, 0.96, color, edge);
        pocket([[2.62, 5.75], [3.44, 5.8], [3.44, 6.22], [2.62, 6.17]], 0.04, shirt, fold);
        pocket([[2.46, 5.52], [3.58, 5.58], [3.58, 5.9], [2.46, 5.84]], 0.07, lapel, seam);
        // The block of the old brooch, now a pin on the lapel.
        const [px, py, pz] = on(2.02, 6.35, 0.46), r = 0.36;
        const hex = Array.from({ length: 6 }, (_, i) => [px + Math.sin((i * Math.PI) / 3) * r, py + Math.cos((i * Math.PI) / 3) * r, pz]);
        H.slab(g, hex.map(([a, b]) => [px + 1.35 * (a - px), py + 1.35 * (b - py), pz - 0.17]), front, 0.14, 0.92, brass, bronze);
        for (const i of [1, 3, 5]) H.poly(g, [[px, py, pz], hex[i], hex[(i + 1) % 6], hex[(i + 2) % 6]], [JADE, DEEP_JADE, "#65ffa7"][i >> 1], front, 0.2);
        // Back seam.
        for (let i = 1; i < J.length - 1; i++) {
          const line = (y) => ring(y, 5) - ring(y, 2) - 0.012, [a, b] = [J[i - 1][0], J[i][0]];
          H.poly(g, [[-0.04, a, line(a)], [0.04, a, line(a)], [0.04, b, line(b)], [-0.04, b, line(b)]], deep, rear);
        }
        body.torso = merge(body.torso, H.scaled(g, u));
        body.back += 0.15 * u;

        // Straight sleeves with a roped shoulder, then a shirt cuff with its link.
        const tilt = Math.tan(0.2), arm = geometry();
        H.loft(arm, [[0.02, 0.9, 1, 0.4, 0, 0, null, tilt], [-0.3, 1.45, 1.5, 0.55, 0, -0.05, null, tilt], [-1.1, 1.7, 1.75, 0.6, 0, -0.1, null, tilt], [-2.6, 1.62, 1.7, 0.55, 0, -0.35, null, tilt],
          [-4.2, 1.5, 1.58, 0.5, 0, -0.68], [-5, 1.32, 1.42, 0.45, 0, -0.9], [-5.55, 1.05, 1.15, 0.4, 0, -1]], navy);
        body.arm = body.armL = H.scaled(arm, u);
        const sleeve = (side) => {
          const f = geometry();
          H.loft(f, [[1.25, 0.98, 1.05, 0.45], [0.8, 1.36, 1.44, 0.5], [-1.2, 1.5, 1.56, 0.5], [-4.02, 1.52, 1.56, 0.48]], navy);
          H.loft(f, [[-3.95, 1.42, 1.46, 0.45], [-4.62, 1.44, 1.48, 0.45]], shirt);
          for (let i = 0; i < 3; i++) H.slab(f, [[side * 1.51, -2.62 - i * 0.44, -0.98], [side * 1.51, -2.62 - i * 0.44, -0.7], [side * 1.51, -2.9 - i * 0.44, -0.7], [side * 1.51, -2.9 - i * 0.44, -0.98]], [side, 0, 0], 0.07, 0.8, steelDark, horn);
          H.slab(f, [[side * 1.42, -4.16, -0.95], [side * 1.42, -4.16, -0.6], [side * 1.42, -4.5, -0.6], [side * 1.42, -4.5, -0.95]], [side, 0, 0], 0.1, 0.8, brass, bronze);
          if (side > 0) {
            // A steel watch with a green dial, worn on the left over the cuff's edge.
            H.loft(f, [[-4.5, 1.5, 1.54, 0.48], [-4.98, 1.5, 1.54, 0.48]], steelDark);
            const dial = (r, x) => Array.from({ length: 8 }, (_, i) => [x, -4.72 + Math.cos((i + 0.5) * Math.PI / 4) * r, 0.1 + Math.sin((i + 0.5) * Math.PI / 4) * r]);
            H.slab(f, dial(0.62, 1.48), [1, 0, 0], 0.22, 0.92, steel, steelDark);
            H.poly(f, dial(0.42, 1.712), DEEP_JADE, [1, 0, 0]);
            H.poly(f, [[1.722, -4.74, 0.06], [1.722, -4.74, 0.14], [1.722, -4.4, 0.14], [1.722, -4.4, 0.06]], shirt, [1, 0, 0]);
            H.poly(f, [[1.722, -4.76, 0.08], [1.722, -4.68, 0.08], [1.722, -4.68, 0.36], [1.722, -4.76, 0.36]], shirt, [1, 0, 0]);
          }
          return H.scaled(f, u);
        };
        body.forearm = sleeve(-1);
        body.forearmL = sleeve(1);

        // Pressed trousers over polished cap-toe shoes.
        const leg = (side) => {
          const l = geometry(), cx = -side * 0.045;
          const cloth = [[0, 1.705, 1.9, 0.5, cx], [-1.6, 1.74, 1.98, 0.52, 0, 0.03], [-3.8, 1.6, 1.84, 0.48, 0, 0.03], [-6.1, 1.5, 1.74, 0.45], [-7.02, 1.53, 1.82, 0.45, 0, 0.06]];
          H.loft(l, cloth, trouser);
          for (let i = 1; i < cloth.length; i++) {
            const [a, b] = [cloth[i - 1], cloth[i]], z = (q) => (q[5] || 0) + q[2] + 0.015;
            H.poly(l, [[-0.05, a[0], z(a)], [0.05, a[0], z(a)], [0.05, b[0], z(b)], [-0.05, b[0], z(b)]], crease, front);
          }
          H.loft(l, [[-7.9, 1.6, 2.78, 0.5, 0, 0.92], [-7.68, 1.6, 2.78, 0.5, 0, 0.92]], "#07080b");
          H.loft(l, [[-7.68, 1.5, 2.68, 0.55, 0, 0.92], [-7.2, 1.46, 2.6, 0.6, 0, 0.88], [-6.86, 1.32, 1.7, 0.5, 0, 0.12]], [black, black]);
          H.loft(l, [[-7.66, 1.54, 0.62, 0.5, 0, 3.02], [-7.17, 1.47, 0.58, 0.55, 0, 2.94]], shine);
          for (const y of [0, 1, 2]) H.slab(l, H.rect(-0.42, 0.42, -0.045, 0.045, 0).map(([x, t]) => [x, -7.12 + y * 0.085 + t * 0.5, 2.36 - y * 0.24 - t]), [0, 0.9, 0.42], 0.05, 0.9, shine);
          return H.scaled(l, u);
        };
        body.leg = leg(-1);
        body.legL = leg(1);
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
      }
    }
  });
})();
