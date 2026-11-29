const P = require("./core/pixel.js");

const inputPng = process.argv[2] || "hero_clean_codixel.png";
const outputSheet = process.argv[3] || "protagonista_codixel_sheet.png";

const sp = P.load(inputPng);

// Rig de huesos limpio (flip: true convierte el sprite para mirar a la DERECHA)
// IMPORTANTE con flip: true -> body.a NEGATIVO inclina hacia ADELANTE (derecha);
// body.a POSITIVO inclina hacia ATRÁS (izquierda).
const rig = new P.Rig(sp)
  .bone("body", null, 24, 58, 24, 34, 0)
  .bone("case", "body", 38, 48, 44, 17, -2)
  .bone("legL", "body", 19, 61, 16, 97, -1)
  .bone("legR", "body", 29, 61, 32, 98, 1)
  .bone("armL", "body", 14, 39, 10, 62, 2)
  .bone("armR", "body", 34, 39, 38, 62, -1)
  .bone("head", "body", 24, 33, 23, 8, 3)
  .bind({
    joint: 2,
    paint: {
      head: [[2, 2], [39, 2], [39, 34], [31, 34], [24, 32], [16, 34], [2, 34]],
      case: [[37, 13], [52, 13], [52, 66], [39, 66], [39, 36]],
      armL: [[5, 36], [15, 36], [15, 66], [5, 66]],
      armR: [[33, 36], [42, 36], [42, 66], [33, 66]],
      body: [[15, 33], [33, 33], [33, 58], [15, 58]],
      legL: [[5, 58], [24, 58], [24, 105], [5, 105]],
      legR: [[24, 58], [44, 58], [44, 105], [24, 105]]
    }
  });

const CELL = 128;
function renderPose(pose, extraY = 0) {
  const buf = new P.Buf(CELL, CELL);
  rig.draw(buf, Math.round(64 - 24), Math.round(124 - 104 + extraY), pose, { flip: true });
  return buf;
}

// Fila 0: IDLE (6 cuadros de respiración tranquila)
const idlePoses = [0, 1, 2, 3, 4, 5].map((i) => {
  const s = Math.sin((i / 6) * Math.PI * 2);
  return {
    body: { a: 0, dy: s * 0.7 },
    head: { a: s * 0.015, dy: s * 0.3 },
    armL: { a: 0.02 + s * 0.025 },
    armR: { a: -0.02 - s * 0.025 },
    case: { a: s * 0.015 },
    legL: { a: 0 },
    legR: { a: 0 }
  };
});

// Fila 1: CAMINAR (6 cuadros inclinados suavemente hacia ADELANTE / derecha)
const walkPoses = [0, 1, 2, 3, 4, 5].map((i) => {
  const ph = (i / 6) * Math.PI * 2;
  const swing = Math.sin(ph);
  const bob = Math.abs(Math.cos(ph)) * 2.5;
  return {
    body: { a: -0.06 + Math.cos(ph * 2) * 0.02, dy: -bob },
    head: { a: 0.05 + Math.sin(ph) * 0.02 },
    case: { a: -0.04 + swing * 0.04 },
    legL: { a: swing * 0.34, dy: swing > 0 ? -1.5 : 0.5 },
    legR: { a: -swing * 0.34, dy: swing < 0 ? -1.5 : 0.5 },
    armL: { a: -swing * 0.32 },
    armR: { a: swing * 0.32 }
  };
});

// Fila 2: CORRER (6 cuadros inclinados claramente hacia ADELANTE / derecha!)
const runPoses = [0, 1, 2, 3, 4, 5].map((i) => {
  const ph = (i / 6) * Math.PI * 2;
  const swing = Math.sin(ph);
  const lift = Math.abs(Math.cos(ph)) * 5.0;
  return {
    body: { a: -0.24 + Math.cos(ph * 2) * 0.03, dy: -lift },
    head: { a: 0.16 },
    case: { a: -0.16 + swing * 0.07 },
    legL: { a: swing * 0.56, dy: swing > 0 ? -3 : 0 },
    legR: { a: -swing * 0.56, dy: swing < 0 ? -3 : 0 },
    armL: { a: -swing * 0.55 - 0.12 },
    armR: { a: swing * 0.55 - 0.12 }
  };
});

// Fila 3: SALTAR (6 cuadros: impulso, despegue, subida, pico, caída, aterrizaje)
const jumpPoses = [
  { body: { a: -0.12, dy: 12 }, head: { a: 0.08 }, armL: { a: -0.45 }, armR: { a: 0.45 }, legL: { a: 0.28, dy: -9 }, legR: { a: -0.25, dy: -9 }, case: { a: -0.08 } },
  { body: { a: -0.05, dy: -5 }, head: { a: 0.04 }, armL: { a: 0.75 }, armR: { a: -0.75 }, legL: { a: -0.15 }, legR: { a: 0.15 }, case: { a: -0.04 } },
  { body: { a: -0.06, dy: -7 }, head: { a: 0.04 }, armL: { a: 0.85 }, armR: { a: -0.85 }, legL: { a: 0.25, dy: -3 }, legR: { a: -0.22, dy: -2 }, case: { a: -0.05 } },
  { body: { a: -0.08, dy: -8 }, head: { a: 0.06 }, armL: { a: 0.55 }, armR: { a: -0.55 }, legL: { a: 0.30, dy: -4 }, legR: { a: -0.16, dy: -3 }, case: { a: -0.06 } },
  { body: { a: -0.06, dy: -4 }, head: { a: 0.04 }, armL: { a: 0.3 }, armR: { a: -0.3 }, legL: { a: 0.14, dy: -2 }, legR: { a: -0.12, dy: -1 }, case: { a: -0.04 } },
  { body: { a: -0.14, dy: 10 }, head: { a: 0.09 }, armL: { a: -0.35 }, armR: { a: 0.35 }, legL: { a: 0.24, dy: -7 }, legR: { a: -0.22, dy: -7 }, case: { a: -0.09 } }
];

// Fila 4: SALTO HACIA ATRÁS (6 cuadros inclinado en retroceso hacia la izquierda)
const backJumpPoses = [
  { body: { a: 0.08, dy: 8 }, head: { a: -0.05 }, armL: { a: 0.25 }, armR: { a: -0.25 }, legL: { a: -0.18, dy: -5 }, legR: { a: 0.18, dy: -5 }, case: { a: 0.05 } },
  { body: { a: 0.20, dy: -5 }, head: { a: -0.12 }, armL: { a: 0.65 }, armR: { a: -0.55 }, legL: { a: -0.32, dy: -2 }, legR: { a: 0.34, dy: -4 }, case: { a: 0.12 } },
  { body: { a: 0.24, dy: -7 }, head: { a: -0.15 }, armL: { a: 0.72 }, armR: { a: -0.62 }, legL: { a: -0.36, dy: -3 }, legR: { a: 0.38, dy: -5 }, case: { a: 0.14 } },
  { body: { a: 0.16, dy: -5 }, head: { a: -0.10 }, armL: { a: 0.48 }, armR: { a: -0.45 }, legL: { a: -0.24, dy: -2 }, legR: { a: 0.28, dy: -3 }, case: { a: 0.08 } },
  { body: { a: 0.08, dy: -2 }, head: { a: -0.05 }, armL: { a: 0.24 }, armR: { a: -0.24 }, legL: { a: -0.12 }, legR: { a: 0.14 }, case: { a: 0.04 } },
  { body: { a: -0.10, dy: 8 }, head: { a: 0.06 }, armL: { a: -0.28 }, armR: { a: 0.28 }, legL: { a: 0.18, dy: -5 }, legR: { a: -0.18, dy: -5 }, case: { a: -0.06 } }
];

// Fila 5: AGACHARSE PROFUNDO Y CLARO (baja ~26px en cuclillas compactas sin cambiar cabeza!)
const crouchPoses = [0.28, 0.62, 0.90, 1.0, 0.96, 1.0].map((t) => ({
  body: { a: -0.22 * t, dy: 26 * t },
  head: { a: 0.18 * t, dy: 1 * t },
  armL: { a: -0.55 * t, dy: 2 * t },
  armR: { a: 0.45 * t, dy: 2 * t },
  legL: { a: 0.58 * t, dy: -21 * t },
  legR: { a: -0.52 * t, dy: -21 * t },
  case: { a: -0.16 * t }
}));

const allRows = [idlePoses, walkPoses, runPoses, jumpPoses, backJumpPoses, crouchPoses];
const frames = [];
for (const row of allRows) {
  for (const pose of row) frames.push(renderPose(pose));
}

const packed = P.pack(frames, { cols: 6, pad: 0 });
P.save(packed, outputSheet);
console.log("Generated fixed rigged sheet:", outputSheet, packed.w + "x" + packed.h);
