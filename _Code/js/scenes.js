import { clamp, lerp, easeOutCubic, easeInOutCubic, easeOutBack, seg, fadeWindow } from "./easing.js";
import {
  PALETTE,
  FONT_SANS,
  FONT_MONO,
  FONT_MATH,
  drawRoundedRect,
  drawBackground,
  drawSceneHeader,
  drawPanel,
  drawMatrix,
  drawVectorArrow,
  drawLinearGrid2D,
} from "./math_render.js";

export const TOTAL_DURATION = 245.0;

export const SCENES = [
  { id: 0, name: "Opening", start: 0, end: 15.5 },
  { id: 1, name: "1. Hook & Context", start: 15.5, end: 34.5 },
  { id: 2, name: "2. Concept Intro", start: 34.5, end: 64.8 },
  { id: 3, name: "3. Visual Intuition", start: 64.8, end: 130.0 },
  { id: 4, name: "4. Worked Example", start: 130.0, end: 195.8 },
  { id: 5, name: "5. Interpretation", start: 195.8, end: 226.0 },
  { id: 6, name: "6. Summary & Credits", start: 226.0, end: 245.0 },
];

export const CUES = [
  { start: 0, end: 15.5, text: "Hello, my name is Yatharth Jaiswal and my ID is E25B070548. Today let's understand matrices and matrix operations visually." },
  { start: 15.5, end: 34.5, text: "A matrix is used everywhere from organizing store sales in a table to rotating and scaling shapes in 2D graphics." },
  { start: 34.5, end: 64.8, text: "A matrix A has m rows and n columns. Entry a_ij means row i first, column j second (a_12 = -1, a_23 = 3)." },
  { start: 64.8, end: 130.0, text: "Addition works entry-by-entry; scalar multiplication stretches vectors; a 2x2 matrix maps î and ĵ via columns 1 & 2." },
  { start: 130.0, end: 195.8, text: "Check (m×n)(n×p) = m×p. Multiply rows of A by columns of B to get AB = [[4,2],[6,12]], while BA = [[2,-2],[4,14]] ≠ AB." },
  { start: 195.8, end: 226.0, text: "Geometrically, apply B first (î→(1,2), ĵ→(-1,4)), then apply A (landing at (4,6) and (2,12)) — the exact columns of AB!" },
  { start: 226.0, end: 245.0, text: "Recap: a_ij indexing, entry-wise addition/scaling, and multiplication as composition (AB ≠ BA). Thank you for watching!" },
];

function drawBadge(ctx, text, cx, cy, bg, border, textColor, fontSize = 24) {
  ctx.save();
  ctx.font = `700 ${fontSize}px ${FONT_SANS}`;
  const w = ctx.measureText(text).width + 44;
  const h = fontSize + 24;
  drawRoundedRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, cx, cy + 1);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 0: OPENING FRAME (0:00 - 0:15.5)
// ---------------------------------------------------------------------------
function renderScene0(ctx, t, W, H) {
  const alpha = fadeWindow(t, 0.0, 0.8, 14.5, 15.5);
  ctx.save();
  ctx.globalAlpha = alpha;

  // Decorative gently morphing grid in background
  const angle = t * 0.14;
  const c = Math.cos(angle) * 0.95;
  const s = Math.sin(angle) * 0.35;
  ctx.save();
  ctx.globalAlpha *= 0.18;
  drawLinearGrid2D(ctx, 180, 140, 1560, 800, W / 2, H / 2, 70, [c, -s, s, c], {
    showOriginalGrid: false,
    showUnitSquare: false,
    showBasis: false,
  });
  ctx.restore();

  // Course pill
  const p0 = easeOutCubic(seg(t, 0.2, 1.2));
  ctx.save();
  ctx.globalAlpha *= p0;
  drawBadge(
    ctx,
    "LINEAR ALGEBRA AND CALCULUS (M3)  •  INTERNAL ASSESSMENT",
    W / 2,
    255,
    "rgba(56, 189, 248, 0.14)",
    "rgba(56, 189, 248, 0.5)",
    PALETTE.cyan,
    20
  );
  ctx.restore();

  // Title
  const p1 = easeOutCubic(seg(t, 0.6, 1.8));
  ctx.save();
  ctx.globalAlpha *= p1;
  ctx.translate(0, lerp(28, 0, p1));
  ctx.font = `800 84px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.text;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Matrices & Matrix Operations", W / 2, 385);

  ctx.font = `500 34px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.cyan;
  ctx.fillText("From Grids of Numbers to Geometric Transformations", W / 2, 465);
  ctx.restore();

  // Central mini visual accent: [A] × [B]
  const p2 = easeOutCubic(seg(t, 1.4, 2.6));
  ctx.save();
  ctx.globalAlpha *= p2;
  drawMatrix(ctx, [[2, 1], [0, 3]], W / 2 - 210, 620, { cellW: 72, cellH: 62, fontSize: 32, bracketColor: PALETTE.cyan });
  ctx.font = `700 42px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.muted;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("×", W / 2 - 80, 620);
  drawMatrix(ctx, [[1, -1], [2, 4]], W / 2 + 50, 620, { cellW: 72, cellH: 62, fontSize: 32, bracketColor: PALETTE.amber });
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText("=", W / 2 + 180, 620);
  drawMatrix(ctx, [[4, 2], [6, 12]], W / 2 + 315, 620, { cellW: 72, cellH: 62, fontSize: 32, bracketColor: PALETTE.emerald });
  ctx.restore();

  // Student card
  const p3 = easeOutCubic(seg(t, 1.8, 3.0));
  ctx.save();
  ctx.globalAlpha *= p3;
  drawPanel(ctx, W / 2 - 360, 775, 720, 124, {
    borderColor: "rgba(56, 189, 248, 0.45)",
    bgColor: "rgba(15, 23, 42, 0.92)",
    radius: 20,
  });
  ctx.font = `700 32px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.text;
  ctx.textAlign = "center";
  ctx.fillText("Yatharth Jaiswal", W / 2, 822);
  ctx.font = `600 24px ${FONT_MONO}`;
  ctx.fillStyle = PALETTE.amber;
  ctx.fillText("Student ID: E25B070548", W / 2, 864);
  ctx.restore();

  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 1: HOOK / CONTEXT (0:15.5 - 0:34.5)
// ---------------------------------------------------------------------------
function renderScene1(ctx, t, W, H) {
  const alpha = fadeWindow(t, 15.5, 16.3, 33.6, 34.5);
  ctx.save();
  ctx.globalAlpha = alpha;
  drawSceneHeader(ctx, W, "Scene 1 • Hook", "Why Do Matrices Matter?", t, 245);

  // Left card: Structured Data -> Matrix
  const pLeft = easeOutCubic(seg(t, 16.0, 17.5));
  const tableFade = easeInOutCubic(seg(t, 19.5, 22.0));
  ctx.save();
  ctx.globalAlpha *= pLeft;
  drawPanel(ctx, 72, 132, 850, 635, { borderColor: "rgba(56, 189, 248, 0.4)" });

  ctx.font = `700 30px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.cyan;
  ctx.textAlign = "center";
  ctx.fillText("1. Organizing Real-World Data", 497, 185);

  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText("Weekly Sales Table  →  2 × 3 Matrix", 497, 224);

  // Column headers (fade out as it becomes a pure matrix)
  ctx.save();
  ctx.globalAlpha *= 1 - tableFade * 0.75;
  ctx.font = `700 22px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.amber;
  ["Coffee", "Tea", "Muffin"].forEach((lbl, idx) => {
    ctx.fillText(lbl, 385 + idx * 165, 315);
  });
  ctx.textAlign = "right";
  ctx.fillStyle = PALETTE.cyan;
  ctx.fillText("Store 1", 275, 420);
  ctx.fillText("Store 2", 275, 535);
  ctx.restore();

  // Matrix data
  drawMatrix(
    ctx,
    [
      [120, 85, 40],
      [95, 110, 62],
    ],
    550,
    475,
    {
      cellW: 165,
      cellH: 115,
      fontSize: 44,
      bracketColor: lerp(0.3, 1, tableFade) > 0.5 ? PALETTE.cyan : PALETTE.text,
      dimLabel: tableFade > 0.3 ? "2 rows × 3 columns" : null,
      dimColor: PALETTE.cyan,
    }
  );

  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.muted;
  ctx.textAlign = "center";
  ctx.fillText("Every entry stores one meaningful quantity at (row, col).", 497, 710);
  ctx.restore();

  // Right card: 2D Graphics & Motion
  const pRight = easeOutCubic(seg(t, 21.5, 23.2));
  ctx.save();
  ctx.globalAlpha *= pRight;
  drawPanel(ctx, 998, 132, 850, 635, { borderColor: "rgba(251, 191, 36, 0.4)" });

  ctx.font = `700 30px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.amber;
  ctx.textAlign = "center";
  ctx.fillText("2. Moving & Rotating in 2D Space", 1423, 185);

  const theta = Math.max(0, t - 22.0) * 0.55;
  const scaleFactor = 1.0 + 0.25 * Math.sin(Math.max(0, t - 22.0) * 0.9);
  const c = Math.cos(theta) * scaleFactor;
  const s = Math.sin(theta) * scaleFactor;

  // Mini coordinate grid
  drawLinearGrid2D(ctx, 1048, 250, 440, 420, 1268, 460, 58, [c, -s, s, c], {
    showOriginalGrid: true,
    showTransformedGrid: true,
    showUnitSquare: true,
    showBasis: true,
    iLabel: "î",
    jLabel: "ĵ",
    xRange: [-4, 4],
    yRange: [-4, 4],
  });

  // Live rotation matrix readout next to grid
  ctx.font = `600 24px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.muted;
  ctx.textAlign = "center";
  ctx.fillText("Rotation + Scale Matrix", 1670, 325);

  drawMatrix(
    ctx,
    [
      [c.toFixed(2), (-s).toFixed(2)],
      [s.toFixed(2), c.toFixed(2)],
    ],
    1670,
    440,
    {
      cellW: 118,
      cellH: 84,
      fontSize: 30,
      bracketColor: PALETTE.amber,
    }
  );

  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText("4 numbers reshape every pixel!", 1670, 560);
  ctx.restore();

  // Guiding question banner (0:27 - 0:34.5)
  const pBanner = easeOutCubic(seg(t, 26.8, 28.2));
  ctx.save();
  ctx.globalAlpha *= pBanner;
  drawPanel(ctx, 140, 808, 1640, 155, {
    borderColor: PALETTE.emerald,
    bgColor: "rgba(15, 23, 42, 0.94)",
    radius: 20,
  });
  ctx.font = `700 22px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.emerald;
  ctx.textAlign = "center";
  ctx.fillText("GUIDING QUESTION", W / 2, 850);

  ctx.font = `700 34px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.text;
  ctx.fillText("How can one rectangular grid of numbers store complex data AND transform space?", W / 2, 908);
  ctx.restore();

  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 2: CONCEPT INTRODUCTION (0:34.5 - 1:04.8)
// ---------------------------------------------------------------------------
function renderScene2(ctx, t, W, H) {
  const alpha = fadeWindow(t, 34.5, 35.3, 63.9, 64.8);
  ctx.save();
  ctx.globalAlpha = alpha;
  drawSceneHeader(ctx, W, "Scene 2 • Concept Introduction", "Anatomy of a Matrix", t, 245);

  // Top formal definition & objective strip
  const pDef = easeOutCubic(seg(t, 35.0, 36.5));
  ctx.save();
  ctx.globalAlpha *= pDef;
  drawPanel(ctx, 72, 122, 1776, 118, { borderColor: "rgba(56, 189, 248, 0.38)" });
  ctx.font = `700 24px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.cyan;
  ctx.textAlign = "left";
  ctx.fillText("FORMAL DEFINITION", 104, 158);
  ctx.font = `500 28px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.text;
  ctx.fillText(
    "A matrix  A ∈ ℝ^(m × n)  is a rectangular array of numbers arranged in  m rows  and  n columns.",
    104,
    202
  );
  ctx.restore();

  // Left main panel: 2x3 Matrix A with animated highlights
  drawPanel(ctx, 72, 268, 1080, 720, { borderColor: "rgba(148, 163, 184, 0.3)" });

  const matA = [
    [2, -1, 4],
    [0, 5, 3],
  ];

  // Determine active highlights based on time
  let hlRow = -1;
  let hlCol = -1;
  let cellOverrides = {};
  let statusBadge = null;

  if (t >= 43 && t < 47.2) {
    hlRow = t < 45.1 ? 0 : 1;
    statusBadge = { text: `Row ${hlRow + 1} (Horizontal)  →  2 Rows total`, color: PALETTE.cyan, bg: PALETTE.cyanSoft };
  } else if (t >= 47.2 && t < 51.8) {
    hlCol = t < 48.7 ? 0 : t < 50.2 ? 1 : 2;
    statusBadge = { text: `Column ${hlCol + 1} (Vertical)  →  3 Columns total`, color: PALETTE.amber, bg: PALETTE.amberSoft };
  } else if (t >= 56.5 && t < 60.3) {
    hlRow = 0;
    hlCol = 1;
    cellOverrides["0,1"] = { bg: PALETTE.emeraldSoft, border: PALETTE.emerald, color: PALETTE.emerald };
    statusBadge = { text: "Entry a₁₂  =  Row 1, Column 2  =  -1", color: PALETTE.emerald, bg: PALETTE.emeraldSoft };
  } else if (t >= 60.3 && t <= 64.8) {
    hlRow = 1;
    hlCol = 2;
    cellOverrides["1,2"] = { bg: PALETTE.emeraldSoft, border: PALETTE.emerald, color: PALETTE.emerald };
    statusBadge = { text: "Entry a₂₃  =  Row 2, Column 3  =  3", color: PALETTE.emerald, bg: PALETTE.emeraldSoft };
  }

  const matAlpha = easeOutCubic(seg(t, 36.5, 38.5));
  drawMatrix(ctx, matA, 635, 570, {
    cellW: 155,
    cellH: 130,
    fontSize: 56,
    label: "A =",
    labelColor: PALETTE.text,
    dimLabel: t >= 42.5 ? "Dimensions: 2 × 3" : null,
    dimColor: PALETTE.cyan,
    highlightRow: hlRow,
    highlightCol: hlCol,
    cellOverrides,
    alpha: matAlpha,
  });

  if (statusBadge) {
    drawBadge(ctx, statusBadge.text, 612, 860, statusBadge.bg, statusBadge.color, statusBadge.color, 26);
  }

  // Right side panel: Notation & Key Rule
  drawPanel(ctx, 1184, 268, 664, 720, { borderColor: "rgba(251, 191, 36, 0.35)" });
  ctx.font = `700 32px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.amber;
  ctx.textAlign = "left";
  ctx.fillText("Key Notation Rules", 1226, 330);

  const rules = [
    {
      t0: 38.0,
      title: "1. Dimensions:  m × n",
      desc: "Always state Rows (m) first, then Columns (n).",
      color: PALETTE.cyan,
    },
    {
      t0: 51.8,
      title: "2. Entry Indexing:  aᵢⱼ",
      desc: "Row index i, Column index j  ('RC' = Row then Column).",
      color: PALETTE.emerald,
    },
    {
      t0: 56.5,
      title: "3. Live Examples",
      desc: "a₁₂ = -1  (Row 1, Col 2)   |   a₂₃ = 3  (Row 2, Col 3)",
      color: PALETTE.amber,
    },
  ];

  rules.forEach((r, idx) => {
    const rp = easeOutCubic(seg(t, r.t0, r.t0 + 1.5));
    ctx.save();
    ctx.globalAlpha *= rp;
    const y = 395 + idx * 178;
    drawPanel(ctx, 1222, y, 588, 145, {
      bgColor: "rgba(30, 41, 59, 0.65)",
      borderColor: r.color,
      radius: 14,
    });
    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.fillStyle = r.color;
    ctx.fillText(r.title, 1250, y + 48);
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.fillText(r.desc, 1250, y + 100);
    ctx.restore();
  });

  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 3: VISUAL INTUITION (1:04.8 - 2:10.0)
// ---------------------------------------------------------------------------
function renderScene3(ctx, t, W, H) {
  const alpha = fadeWindow(t, 64.8, 65.6, 129.0, 130.0);
  ctx.save();
  ctx.globalAlpha = alpha;
  drawSceneHeader(ctx, W, "Scene 3 • Visual Intuition", "Addition, Scaling & Space", t, 245);

  // Part A: Matrix Addition (64.8 - 89.2)
  if (t < 89.2) {
    const aA = fadeWindow(t, 64.8, 65.8, 88.0, 89.2);
    ctx.save();
    ctx.globalAlpha *= aA;

    ctx.font = `700 32px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.cyan;
    ctx.textAlign = "left";
    ctx.fillText("Operation 1: Matrix Addition (Entry-by-Entry)", 82, 155);

    const A = [[1, 3], [2, 0]];
    const B = [[4, -1], [1, 5]];
    const S = [[5, 2], [3, 5]];

    // Sequential cell illumination matching voice "5, 2, 3, 5" around 1:18 - 1:23
    const stepIdx = t < 77.5 ? -1 : Math.min(3, Math.floor((t - 77.5) / 1.4));
    const coords = [[0, 0], [0, 1], [1, 0], [1, 1]];
    const ovA = {};
    const ovB = {};
    const ovS = {};
    coords.forEach(([r, c], i) => {
      if (i === stepIdx) {
        ovA[`${r},${c}`] = { bg: PALETTE.cyanSoft, border: PALETTE.cyan, color: PALETTE.cyan };
        ovB[`${r},${c}`] = { bg: PALETTE.amberSoft, border: PALETTE.amber, color: PALETTE.amber };
        ovS[`${r},${c}`] = { bg: PALETTE.emeraldSoft, border: PALETTE.emerald, color: PALETTE.emerald };
      } else if (i > stepIdx) {
        ovS[`${r},${c}`] = { text: "?", color: PALETTE.dim };
      }
    });

    drawMatrix(ctx, A, 235, 365, { cellW: 105, cellH: 96, fontSize: 44, bracketColor: PALETTE.cyan, cellOverrides: ovA, dimLabel: "2 × 2" });
    ctx.font = `700 24px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.cyan;
    ctx.textAlign = "center";
    ctx.fillText("Matrix A", 235, 222);

    ctx.font = `700 48px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.fillText("+", 405, 365);

    drawMatrix(ctx, B, 575, 365, { cellW: 105, cellH: 96, fontSize: 44, bracketColor: PALETTE.amber, cellOverrides: ovB, dimLabel: "2 × 2" });
    ctx.font = `700 24px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.amber;
    ctx.fillText("Matrix B", 575, 222);

    ctx.font = `700 48px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.fillText("=", 745, 365);

    drawMatrix(ctx, S, 920, 365, { cellW: 105, cellH: 96, fontSize: 44, bracketColor: PALETTE.emerald, cellOverrides: ovS, dimLabel: "2 × 2" });
    ctx.font = `700 24px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.emerald;
    ctx.fillText("A + B", 920, 222);

    // Show intermediate arithmetic card
    if (stepIdx >= 0) {
      const [r, c] = coords[stepIdx];
      const aVal = A[r][c];
      const bVal = B[r][c];
      const sumVal = S[r][c];
      const bStr = bVal < 0 ? `(${bVal})` : `${bVal}`;
      drawBadge(
        ctx,
        `Entry (${r + 1},${c + 1}):   ${aVal}  +  ${bStr}  =  ${sumVal}`,
        580,
        555,
        "rgba(52, 211, 153, 0.14)",
        PALETTE.emerald,
        PALETTE.emerald,
        28
      );
    }

    // Mismatch warning (83.2 - 89.2)
    const pWarn = easeOutCubic(seg(t, 83.2, 84.5));
    ctx.save();
    ctx.globalAlpha *= pWarn;
    drawPanel(ctx, 82, 650, 1020, 290, { borderColor: PALETTE.rose, bgColor: "rgba(251, 113, 133, 0.08)" });
    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.rose;
    ctx.textAlign = "left";
    ctx.fillText("Dimension Requirement: Sizes MUST Match!", 116, 702);

    drawMatrix(ctx, [[1, 3], [2, 0]], 260, 820, { cellW: 78, cellH: 64, fontSize: 32, dimLabel: "2 × 2", dimColor: PALETTE.cyan });
    ctx.font = `700 38px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = "center";
    ctx.fillText("+", 380, 820);
    drawMatrix(ctx, [[4, -1, 2], [1, 5, 0]], 535, 820, { cellW: 78, cellH: 64, fontSize: 32, dimLabel: "2 × 3", dimColor: PALETTE.rose });
    ctx.fillStyle = PALETTE.rose;
    ctx.font = `700 30px ${FONT_SANS}`;
    ctx.fillText("=   ✗  Undefined!", 850, 820);
    ctx.restore();

    // Right side: Geometric Tip-to-Tail Vector Addition for Column 1
    drawPanel(ctx, 1150, 145, 700, 795, { borderColor: "rgba(148, 163, 184, 0.3)" });
    ctx.font = `700 28px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = "center";
    ctx.fillText("Geometric Meaning (Column 1 Vectors)", 1500, 195);

    const gX = 1200, gY = 230, gW = 600, gH = 600;
    const ox = 1275, oy = 740, sc = 78;
    drawLinearGrid2D(ctx, gX, gY, gW, gH, ox, oy, sc, [1, 0, 0, 1], {
      showUnitSquare: false,
      showBasis: false,
    });

    const toS = (vx, vy) => ({ x: ox + vx * sc, y: oy - vy * sc });
    const o = toS(0, 0);
    const u = toS(1, 2);
    const tip = toS(5, 3);
    const pVec1 = easeOutCubic(seg(t, 70.5, 73.0));
    const pVec2 = easeOutCubic(seg(t, 73.5, 76.0));
    const pVec3 = easeOutCubic(seg(t, 76.5, 79.0));

    if (pVec1 > 0) drawVectorArrow(ctx, o.x, o.y, lerp(o.x, u.x, pVec1), lerp(o.y, u.y, pVec1), PALETTE.cyan, 5, "u = (1, 2)");
    if (pVec2 > 0) drawVectorArrow(ctx, u.x, u.y, lerp(u.x, tip.x, pVec2), lerp(u.y, tip.y, pVec2), PALETTE.amber, 5, "v = (4, 1)");
    if (pVec3 > 0) drawVectorArrow(ctx, o.x, o.y, lerp(o.x, tip.x, pVec3), lerp(o.y, tip.y, pVec3), PALETTE.emerald, 5.5, "u + v = (5, 3)", { x: 14, y: 20 });

    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.muted;
    ctx.fillText("Adding columns = Tip-to-tail vector addition", 1500, 885);

    ctx.restore();
  }

  // Part B: Scalar Multiplication (88.5 - 107.8)
  if (t >= 88.5 && t < 107.8) {
    const aB = fadeWindow(t, 88.5, 89.6, 106.5, 107.8);
    ctx.save();
    ctx.globalAlpha *= aB;

    ctx.font = `700 32px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.violet;
    ctx.textAlign = "left";
    ctx.fillText("Operation 2: Scalar Multiplication (Uniform Scaling)", 82, 155);

    drawPanel(ctx, 82, 200, 1020, 740, { borderColor: "rgba(167, 139, 250, 0.4)" });

    const pMult = easeOutCubic(seg(t, 94, 99));
    ctx.font = `800 58px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.violet;
    ctx.textAlign = "center";
    ctx.fillText("2  ·", 170, 440);

    drawMatrix(ctx, [[1, 3], [2, 0]], 350, 440, { cellW: 105, cellH: 96, fontSize: 44, bracketColor: PALETTE.cyan });

    ctx.font = `700 48px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.fillText("=", 520, 440);

    drawMatrix(ctx, [["2·1", "2·3"], ["2·2", "2·0"]], 685, 440, {
      cellW: 112,
      cellH: 96,
      fontSize: 34,
      bracketColor: PALETTE.violet,
      alpha: easeOutCubic(seg(t, 94.0, 96.5)),
    });

    ctx.font = `700 48px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.fillText("=", 845, 440);

    drawMatrix(ctx, [[2, 6], [4, 0]], 985, 440, {
      cellW: 96,
      cellH: 96,
      fontSize: 44,
      bracketColor: PALETTE.emerald,
      alpha: easeOutCubic(seg(t, 97.0, 99.5)),
    });

    drawBadge(ctx, "Multiply EVERY entry inside the matrix by the scalar c = 2", 590, 740, PALETTE.violetSoft, PALETTE.violet, PALETTE.text, 24);

    // Right geometric scaling panel
    drawPanel(ctx, 1150, 145, 700, 795, { borderColor: "rgba(167, 139, 250, 0.35)" });
    ctx.font = `700 28px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = "center";
    ctx.fillText("Geometric Scaling of Vector (1, 2)", 1500, 195);

    const ox = 1280, oy = 740, sc = 96;
    drawLinearGrid2D(ctx, 1200, 230, 600, 600, ox, oy, sc, [1, 0, 0, 1], {
      showUnitSquare: false,
      showBasis: false,
    });
    const k = lerp(1, 2, easeInOutCubic(seg(t, 99.0, 105.0)));
    const o = { x: ox, y: oy };
    const orig = { x: ox + 1 * sc, y: oy - 2 * sc };
    const scaled = { x: ox + k * 1 * sc, y: oy - k * 2 * sc };

    drawVectorArrow(ctx, o.x, o.y, scaled.x, scaled.y, PALETTE.emerald, 6, `2u = (${k.toFixed(1)}, ${(2 * k).toFixed(1)})`);
    drawVectorArrow(ctx, o.x, o.y, orig.x, orig.y, PALETTE.cyan, 4, "u = (1, 2)", { x: 14, y: 12 });

    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.muted;
    ctx.fillText("Same direction, length multiplied by c = 2", 1500, 885);

    ctx.restore();
  }

  // Part C: Bridge to Matrix Multiplication (107.0 - 130.0)
  if (t >= 107.0) {
    const aC = fadeWindow(t, 107.0, 108.2, 129.0, 130.0);
    ctx.save();
    ctx.globalAlpha *= aC;

    ctx.font = `700 32px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.emerald;
    ctx.textAlign = "left";
    ctx.fillText("The Big Idea: A Matrix Encodes Where Basis Vectors Land", 82, 155);

    // Left: 2D Grid morphing smoothly from Identity to B = [[1, -1], [2, 4]] preview
    const morph = easeInOutCubic(seg(t, 112.0, 121.0));
    const m00 = lerp(1, 1, morph);
    const m01 = lerp(0, -1, morph);
    const m10 = lerp(0, 2, morph);
    const m11 = lerp(1, 4, morph);
    drawLinearGrid2D(ctx, 82, 195, 920, 780, 460, 800, 100, [m00, m01, m10, m11], {
      iLabel: morph < 0.2 ? "î = (1,0)" : `T(î) = (${m00.toFixed(1)}, ${m10.toFixed(1)})`,
      jLabel: morph < 0.2 ? "ĵ = (0,1)" : `T(ĵ) = (${m01.toFixed(1)}, ${m11.toFixed(1)})`,
    });

    // Right: Explanation + Matrix Columns color coded
    drawPanel(ctx, 1050, 195, 798, 780, { borderColor: "rgba(52, 211, 153, 0.4)" });
    ctx.font = `700 30px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = "center";
    ctx.fillText("Columns = Destinations of î and ĵ", 1449, 260);

    drawMatrix(
      ctx,
      [
        [m00.toFixed(1), m01.toFixed(1)],
        [m10.toFixed(1), m11.toFixed(1)],
      ],
      1449,
      465,
      {
        cellW: 165,
        cellH: 130,
        fontSize: 44,
        highlightCol: 0,
        highlightColColor: PALETTE.cyanSoft,
        highlightColBorder: PALETTE.cyan,
        cellOverrides: {
          "0,1": { bg: PALETTE.amberSoft, border: PALETTE.amber, color: PALETTE.amber },
          "1,1": { bg: PALETTE.amberSoft, border: PALETTE.amber, color: PALETTE.amber },
        },
      }
    );

    ctx.font = `700 24px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.cyan;
    ctx.fillText("Col 1: Where î lands", 1320, 665);
    ctx.fillStyle = PALETTE.amber;
    ctx.fillText("Col 2: Where ĵ lands", 1580, 665);

    drawBadge(
      ctx,
      "Next: How do we multiply two transformations A · B?",
      1449,
      825,
      PALETTE.emeraldSoft,
      PALETTE.emerald,
      PALETTE.emerald,
      24
    );

    ctx.restore();
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 4: WORKED EXAMPLE — MATRIX MULTIPLICATION (2:10 - 3:15.8 / 130 - 195.8)
// ---------------------------------------------------------------------------
function renderScene4(ctx, t, W, H) {
  const alpha = fadeWindow(t, 130.0, 130.8, 194.8, 195.8);
  ctx.save();
  ctx.globalAlpha = alpha;
  drawSceneHeader(ctx, W, "Scene 4 • Worked Example", "Matrix Multiplication Step-by-Step", t, 245);

  // Part A: Dimension Compatibility (130 - 144.2)
  if (t < 144.2) {
    const aA = fadeWindow(t, 130.0, 131.0, 143.0, 144.2);
    ctx.save();
    ctx.globalAlpha *= aA;

    drawPanel(ctx, 140, 165, 1640, 440, { borderColor: "rgba(56, 189, 248, 0.4)" });
    ctx.font = `700 34px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = "center";
    ctx.fillText("Rule 1: Check Dimension Compatibility First!", W / 2, 225);

    // (m × n) · (n × p) = (m × p)
    const pLock = easeOutCubic(seg(t, 135.5, 138.5));
    ctx.font = `800 72px ${FONT_MONO}`;
    ctx.fillStyle = PALETTE.cyan;
    ctx.fillText("m", 560, 355);
    ctx.fillStyle = PALETTE.muted;
    ctx.fillText("×", 640, 355);
    ctx.fillStyle = PALETTE.emerald;
    ctx.fillText("n", 720 + lerp(-40, 20, pLock), 355);

    ctx.fillStyle = PALETTE.text;
    ctx.fillText("·", 830, 355);

    ctx.fillStyle = PALETTE.emerald;
    ctx.fillText("n", 940 - lerp(-40, 20, pLock), 355);
    ctx.fillStyle = PALETTE.muted;
    ctx.fillText("×", 1020, 355);
    ctx.fillStyle = PALETTE.amber;
    ctx.fillText("p", 1100, 355);

    ctx.fillStyle = PALETTE.text;
    ctx.fillText("=", 1200, 355);
    ctx.fillStyle = PALETTE.cyan;
    ctx.fillText("m", 1290, 355);
    ctx.fillStyle = PALETTE.muted;
    ctx.fillText("×", 1365, 355);
    ctx.fillStyle = PALETTE.amber;
    ctx.fillText("p", 1440, 355);

    drawBadge(ctx, "Inner dimensions MUST match (n = n)", 830, 470, PALETTE.emeraldSoft, PALETTE.emerald, PALETTE.emerald, 24);
    drawBadge(ctx, "Outer dimensions give Output size (m × p)", 1365, 470, PALETTE.cyanSoft, PALETTE.cyan, PALETTE.cyan, 24);

    // Concrete comparison cards
    const pEx = easeOutCubic(seg(t, 139.0, 141.2));
    ctx.save();
    ctx.globalAlpha *= pEx;
    drawPanel(ctx, 200, 650, 720, 250, { borderColor: PALETTE.emerald, bgColor: "rgba(52, 211, 153, 0.08)" });
    ctx.font = `700 38px ${FONT_MONO}`;
    ctx.fillStyle = PALETTE.text;
    ctx.fillText("(2 × 3) · (3 × 2)  =  2 × 2", 560, 745);
    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.emerald;
    ctx.fillText("✓  Valid! Inner 3s match.", 560, 825);

    drawPanel(ctx, 1000, 650, 720, 250, { borderColor: PALETTE.rose, bgColor: "rgba(251, 113, 133, 0.08)" });
    ctx.font = `700 38px ${FONT_MONO}`;
    ctx.fillStyle = PALETTE.text;
    ctx.fillText("(2 × 3) · (2 × 2)  =  ✗", 1360, 745);
    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.rose;
    ctx.fillText("✗  Undefined! 3 ≠ 2.", 1360, 825);
    ctx.restore();

    ctx.restore();
  }

  // Part B: Step-by-Step AB Computation (143.5 - 183.8)
  if (t >= 143.5 && t < 183.8) {
    const aB = fadeWindow(t, 143.5, 144.8, 182.5, 183.8);
    ctx.save();
    ctx.globalAlpha *= aB;

    const A = [[2, 1], [0, 3]];
    const B = [[1, -1], [2, 4]];
    const C = [[4, 2], [6, 12]];

    // Timestamps matched directly to Yatharth's voice:
    // c11: 155.5-162.5, c12: 162.5-168.5, c21: 168.5-174.0, c22: 174.0-183.8
    let step = -1;
    if (t >= 155.5 && t < 162.5) step = 0;
    else if (t >= 162.5 && t < 168.5) step = 1;
    else if (t >= 168.5 && t < 174.0) step = 2;
    else if (t >= 174.0) step = 3;

    const steps = [
      { r: 0, c: 0, tStart: 155.5, expr: "(2)(1)  +  (1)(2)", simp: "2  +  2", res: 4 },
      { r: 0, c: 1, tStart: 162.5, expr: "(2)(-1)  +  (1)(4)", simp: "-2  +  4", res: 2 },
      { r: 1, c: 0, tStart: 168.5, expr: "(0)(1)  +  (3)(2)", simp: "0  +  6", res: 6 },
      { r: 1, c: 1, tStart: 174.0, expr: "(0)(-1)  +  (3)(4)", simp: "0  +  12", res: 12 },
    ];

    const active = step >= 0 ? steps[step] : null;
    const ovC = {};
    steps.forEach((st, idx) => {
      const key = `${st.r},${st.c}`;
      if (idx < step || (idx === step && t >= st.tStart + 4.0)) {
        ovC[key] = {
          text: String(st.res),
          color: idx === step ? PALETTE.emerald : PALETTE.text,
          bg: idx === step ? PALETTE.emeraldSoft : null,
          border: idx === step ? PALETTE.emerald : null,
        };
      } else if (idx === step) {
        ovC[key] = { text: "?", color: PALETTE.emerald, bg: PALETTE.emeraldSoft, border: PALETTE.emerald };
      } else {
        ovC[key] = { text: "?", color: PALETTE.dim };
      }
    });

    // Top row: A × B = AB
    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.cyan;
    ctx.textAlign = "center";
    ctx.fillText("Matrix A", 430, 168);

    drawMatrix(ctx, A, 430, 315, {
      cellW: 120,
      cellH: 105,
      fontSize: 48,
      bracketColor: PALETTE.cyan,
      highlightRow: active ? active.r : -1,
      dimLabel: "Rows of A",
      dimColor: PALETTE.cyan,
    });

    ctx.font = `700 52px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = "center";
    ctx.fillText("×", 645, 315);

    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.amber;
    ctx.fillText("Matrix B", 860, 168);

    drawMatrix(ctx, B, 860, 315, {
      cellW: 120,
      cellH: 105,
      fontSize: 48,
      bracketColor: PALETTE.amber,
      highlightCol: active ? active.c : -1,
      dimLabel: "Columns of B",
      dimColor: PALETTE.amber,
    });

    ctx.font = `700 52px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.fillText("=", 1075, 315);

    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.emerald;
    ctx.fillText("Product AB", 1300, 168);

    drawMatrix(ctx, C, 1300, 315, {
      cellW: 125,
      cellH: 105,
      fontSize: 48,
      bracketColor: PALETTE.emerald,
      cellOverrides: ovC,
      dimLabel: "2 × 2 Product",
      dimColor: PALETTE.emerald,
    });

    // Bottom Dot-Product Stage Card
    drawPanel(ctx, 140, 520, 1640, 445, { borderColor: "rgba(52, 211, 153, 0.4)" });

    if (!active) {
      ctx.font = `700 34px ${FONT_SANS}`;
      ctx.fillStyle = PALETTE.text;
      ctx.textAlign = "center";
      ctx.fillText("Each entry  cᵢⱼ  =  Dot Product of  Row i of A  and  Column j of B", W / 2, 735);
    } else {
      const localT = t - active.tStart;
      const pExpr = easeOutCubic(seg(localT, 0.4, 1.8));
      const pSimp = easeOutCubic(seg(localT, 2.0, 3.3));
      const pRes = easeOutCubic(seg(localT, 3.6, 4.6));

      ctx.font = `700 28px ${FONT_SANS}`;
      ctx.fillStyle = PALETTE.muted;
      ctx.textAlign = "center";
      ctx.fillText(
        `Computing  c${active.r + 1}${active.c + 1}  =  Row ${active.r + 1} of A  •  Column ${active.c + 1} of B`,
        W / 2,
        585
      );

      // Show row vector · col vector visually
      const rowVec = A[active.r];
      const colVec = [B[0][active.c], B[1][active.c]];
      ctx.font = `700 44px ${FONT_SANS}`;
      ctx.fillStyle = PALETTE.cyan;
      ctx.fillText(`[ ${rowVec[0]} ,  ${rowVec[1]} ]`, 560, 680);
      ctx.fillStyle = PALETTE.text;
      ctx.fillText("•", 790, 680);
      ctx.fillStyle = PALETTE.amber;
      ctx.fillText(`[ ${colVec[0]} ,  ${colVec[1]} ]ᵀ`, 1020, 680);

      // Step-by-step arithmetic line
      ctx.save();
      ctx.globalAlpha *= pExpr;
      ctx.font = `600 46px ${FONT_SANS}`;
      ctx.fillStyle = PALETTE.text;
      ctx.fillText(`=   ${active.expr}`, 650, 815);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha *= pSimp;
      ctx.font = `600 46px ${FONT_SANS}`;
      ctx.fillStyle = PALETTE.violet;
      ctx.fillText(`=   ${active.simp}`, 1120, 815);
      ctx.restore();

      ctx.save();
      ctx.globalAlpha *= pRes;
      drawBadge(ctx, `=  ${active.res}`, 1445, 815, PALETTE.emeraldSoft, PALETTE.emerald, PALETTE.emerald, 42);
      ctx.restore();
    }

    ctx.restore();
  }

  // Part C: Non-Commutativity AB ≠ BA (183.0 - 195.8)
  if (t >= 183.0) {
    const aC = fadeWindow(t, 183.0, 184.2, 194.8, 195.8);
    ctx.save();
    ctx.globalAlpha *= aC;

    ctx.font = `700 36px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.rose;
    ctx.textAlign = "center";
    ctx.fillText("Watch Out: Order Matters!   (AB ≠ BA)", W / 2, 165);

    drawPanel(ctx, 110, 230, 740, 520, { borderColor: PALETTE.emerald });
    ctx.font = `700 30px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.emerald;
    ctx.fillText("A × B", 480, 295);
    drawMatrix(ctx, [[4, 2], [6, 12]], 480, 500, {
      cellW: 150,
      cellH: 120,
      fontSize: 52,
      label: "AB =",
      bracketColor: PALETTE.emerald,
    });

    ctx.font = `900 96px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.rose;
    ctx.fillText("≠", W / 2, 500);

    drawPanel(ctx, 1070, 230, 740, 520, { borderColor: PALETTE.rose });
    ctx.font = `700 30px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.rose;
    ctx.fillText("B × A  (Reversed Order)", 1440, 295);
    drawMatrix(ctx, [[2, -2], [4, 14]], 1440, 500, {
      cellW: 150,
      cellH: 120,
      fontSize: 52,
      label: "BA =",
      bracketColor: PALETTE.rose,
    });

    drawBadge(
      ctx,
      "Matrix multiplication is NOT commutative — flipping order changes the transformation!",
      W / 2,
      860,
      PALETTE.roseSoft,
      PALETTE.rose,
      PALETTE.text,
      26
    );

    ctx.restore();
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 5: GEOMETRIC INTERPRETATION (3:15.8 - 3:46.0 / 195.8 - 226.0)
// ---------------------------------------------------------------------------
function renderScene5(ctx, t, W, H) {
  const alpha = fadeWindow(t, 195.8, 196.6, 225.0, 226.0);
  ctx.save();
  ctx.globalAlpha = alpha;
  drawSceneHeader(ctx, W, "Scene 5 • Interpretation", "Composing Geometric Transformations", t, 245);

  // Interpolate transformation matrix matched to Yatharth's voice:
  // 195.8-203.5: Identity I = [1, 0, 0, 1] ("Start with the unit square")
  // 203.5-210.5: Apply B = [1, -1, 2, 4] ("First apply B...")
  // 210.5-217.5: Apply A onto B -> AB = [4, 2, 6, 12] ("Next apply A...")
  // 217.5-226.0: Hold & compare columns of AB!
  const pB = easeInOutCubic(seg(t, 203.5, 209.5));
  const pA = easeInOutCubic(seg(t, 211.0, 216.5));

  let m00, m01, m10, m11;
  if (t < 210.5) {
    m00 = lerp(1, 1, pB);
    m01 = lerp(0, -1, pB);
    m10 = lerp(0, 2, pB);
    m11 = lerp(1, 4, pB);
  } else {
    m00 = lerp(1, 4, pA);
    m01 = lerp(-1, 2, pA);
    m10 = lerp(2, 6, pA);
    m11 = lerp(4, 12, pA);
  }

  // Left big 2D coordinate grid: scale 52 px/unit, origin (440, 840)
  // Coordinates up to y=12 reach 840 - 12*52 = 216 (comfortably inside y: 126..1006!)
  drawLinearGrid2D(ctx, 72, 126, 1020, 880, 440, 840, 52, [m00, m01, m10, m11], {
    iLabel: `(${m00.toFixed(1)}, ${m10.toFixed(1)})`,
    jLabel: `(${m01.toFixed(1)}, ${m11.toFixed(1)})`,
    xRange: [-6, 8],
    yRange: [-3, 14],
  });

  // Right explanation panel
  drawPanel(ctx, 1126, 126, 722, 880, { borderColor: "rgba(56, 189, 248, 0.35)" });

  ctx.font = `700 30px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.text;
  ctx.textAlign = "center";
  ctx.fillText("Why AB = [[4, 2], [6, 12]]", 1487, 182);

  // Stage 1: Start
  const s1Active = t < 203.5;
  drawPanel(ctx, 1164, 224, 646, 145, {
    bgColor: s1Active ? "rgba(56, 189, 248, 0.14)" : "rgba(30, 41, 59, 0.55)",
    borderColor: s1Active ? PALETTE.cyan : PALETTE.panelBorder,
    radius: 14,
  });
  ctx.font = `700 24px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.cyan;
  ctx.textAlign = "left";
  ctx.fillText("Start: Unit Square (Identity)", 1192, 268);
  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.text;
  ctx.fillText("î = (1, 0)   and   ĵ = (0, 1)", 1192, 320);

  // Stage 2: Apply B
  const s2Active = t >= 203.5 && t < 210.5;
  drawPanel(ctx, 1164, 392, 646, 175, {
    bgColor: s2Active ? "rgba(251, 191, 36, 0.14)" : "rgba(30, 41, 59, 0.55)",
    borderColor: s2Active ? PALETTE.amber : PALETTE.panelBorder,
    radius: 14,
  });
  ctx.font = `700 24px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.amber;
  ctx.fillText("Step 1: Apply B first  (Right → Left)", 1192, 434);
  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.text;
  ctx.fillText("î → (1, 2)   and   ĵ → (-1, 4)", 1192, 484);
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText("Area scales by |det(B)| = 6", 1192, 528);

  // Stage 3: Apply A
  const s3Active = t >= 210.5;
  drawPanel(ctx, 1164, 590, 646, 255, {
    bgColor: s3Active ? "rgba(52, 211, 153, 0.14)" : "rgba(30, 41, 59, 0.55)",
    borderColor: s3Active ? PALETTE.emerald : PALETTE.panelBorder,
    radius: 14,
  });
  ctx.font = `700 24px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.emerald;
  ctx.fillText("Step 2: Apply A to the warped grid", 1192, 634);
  ctx.font = `500 22px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.text;
  ctx.fillText("(1, 2) → (4, 6)    |    (-1, 4) → (2, 12)", 1192, 684);

  drawMatrix(ctx, [[4, 2], [6, 12]], 1490, 765, {
    cellW: 92,
    cellH: 58,
    fontSize: 32,
    label: "AB =",
    bracketColor: PALETTE.emerald,
    highlightCol: t >= 217.5 && t < 221.5 ? 0 : t >= 221.5 ? 1 : -1,
  });

  // Final insight badge
  const pInsight = easeOutCubic(seg(t, 217.5, 219.2));
  ctx.save();
  ctx.globalAlpha *= pInsight;
  drawBadge(
    ctx,
    "Columns of AB = Final landing spots of î & ĵ!",
    1487,
    928,
    PALETTE.emeraldSoft,
    PALETTE.emerald,
    PALETTE.emerald,
    24
  );
  ctx.restore();

  ctx.restore();
}

// ---------------------------------------------------------------------------
// SCENE 6: SUMMARY & CREDITS (3:46 - 4:05 / 226 - 245)
// ---------------------------------------------------------------------------
function renderScene6(ctx, t, W, H) {
  const alpha = fadeWindow(t, 226.0, 226.8, 243.5, 245.0);
  ctx.save();
  ctx.globalAlpha = alpha;

  // 226 - 239.5: 3 Core Takeaways
  if (t < 239.5) {
    const aTake = fadeWindow(t, 226.0, 226.8, 238.2, 239.5);
    ctx.save();
    ctx.globalAlpha *= aTake;
    drawSceneHeader(ctx, W, "Scene 6 • Summary", "3 Core Takeaways", t, 245);

    const cards = [
      {
        t0: 228.0,
        num: "1",
        title: "Structure & Entry Indexing",
        body: "An m × n matrix organizes m rows and n columns. Entry aᵢⱼ always means Row i first, Column j second.",
        color: PALETTE.cyan,
      },
      {
        t0: 231.0,
        num: "2",
        title: "Addition & Scalar Multiplication",
        body: "A + B adds matching entries (sizes must match). Scalar cA multiplies every entry, scaling vectors uniformly.",
        color: PALETTE.amber,
      },
      {
        t0: 234.5,
        num: "3",
        title: "Multiplication = Composition",
        body: "AB computes dot products of rows of A with columns of B — applying B first, then A. Order matters: AB ≠ BA!",
        color: PALETTE.emerald,
      },
    ];

    cards.forEach((c, idx) => {
      const p = easeOutCubic(seg(t, c.t0, c.t0 + 1.2));
      const y = 165 + idx * 270;
      ctx.save();
      ctx.globalAlpha *= p;
      ctx.translate(lerp(40, 0, p), 0);
      drawPanel(ctx, 130, y, 1660, 225, { borderColor: c.color });

      drawRoundedRect(ctx, 175, y + 62, 100, 100, 24);
      ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
      ctx.fill();
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.font = `800 50px ${FONT_SANS}`;
      ctx.fillStyle = c.color;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(c.num, 225, y + 114);

      ctx.textAlign = "left";
      ctx.font = `700 34px ${FONT_SANS}`;
      ctx.fillStyle = c.color;
      ctx.fillText(c.title, 320, y + 76);

      ctx.font = `500 28px ${FONT_SANS}`;
      ctx.fillStyle = PALETTE.text;
      ctx.fillText(c.body, 320, y + 146);

      ctx.restore();
    });

    ctx.restore();
  }

  // 238.8 - 245.0: Closing Frame (Credits, References, Music & AI Disclosure)
  if (t >= 238.8) {
    const aCred = fadeWindow(t, 238.8, 239.8, 243.5, 245.0);
    ctx.save();
    ctx.globalAlpha *= aCred;

    ctx.font = `800 56px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = "center";
    ctx.fillText("Thank You for Watching", W / 2, 165);

    ctx.font = `600 28px ${FONT_SANS}`;
    ctx.fillStyle = PALETTE.cyan;
    ctx.fillText("Yatharth Jaiswal  •  Student ID: E25B070548  •  Linear Algebra & Calculus (M3)", W / 2, 232);

    drawPanel(ctx, 180, 300, 1560, 620, { borderColor: "rgba(148, 163, 184, 0.35)" });

    const credits = [
      {
        label: "MATHEMATICAL REFERENCES",
        lines: ["Gilbert Strang — Introduction to Linear Algebra (5th Ed.)   •   3Blue1Brown — Essence of Linear Algebra"],
        color: PALETTE.cyan,
      },
      {
        label: "ANIMATION & SOURCE CODE",
        lines: ["Custom HTML5 Canvas Motion Graphics & Python/FFmpeg Pipeline (Available in Public GitHub Repository)"],
        color: PALETTE.amber,
      },
      {
        label: "BACKGROUND MUSIC CREDIT",
        lines: ["Original Procedural Ambient Track (soft_ambient_4min.wav) — Synthesized in Python"],
        color: PALETTE.emerald,
      },
      {
        label: "AI TOOLS DISCLOSURE",
        lines: [
          "Antigravity (Gemini) assisted with storyboard structuring, narration script drafting, and animation/audio code.",
          "All mathematical derivations, calculations, and final verification were performed independently.",
        ],
        color: PALETTE.violet,
      },
    ];

    credits.forEach((cr, idx) => {
      const y = 362 + idx * 126;
      ctx.font = `700 20px ${FONT_MONO}`;
      ctx.fillStyle = cr.color;
      ctx.textAlign = "left";
      ctx.fillText(cr.label, 240, y);

      ctx.font = `500 23px ${FONT_SANS}`;
      ctx.fillStyle = PALETTE.text;
      cr.lines.forEach((ln, li) => {
        ctx.fillText(ln, 240, y + 36 + li * 32);
      });
    });

    ctx.restore();
  }

  ctx.restore();
}

export function renderFrame(ctx, t, W = 1920, H = 1080) {
  drawBackground(ctx, W, H, t);

  if (t < 15.5) {
    renderScene0(ctx, t, W, H);
  }
  if (t >= 15.5 && t < 34.5) {
    renderScene1(ctx, t, W, H);
  }
  if (t >= 34.5 && t < 64.8) {
    renderScene2(ctx, t, W, H);
  }
  if (t >= 64.8 && t < 130.0) {
    renderScene3(ctx, t, W, H);
  }
  if (t >= 130.0 && t < 195.8) {
    renderScene4(ctx, t, W, H);
  }
  if (t >= 195.8 && t < 226.0) {
    renderScene5(ctx, t, W, H);
  }
  if (t >= 226.0) {
    renderScene6(ctx, t, W, H);
  }
}
