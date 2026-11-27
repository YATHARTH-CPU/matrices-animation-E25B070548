// Reusable mathematical drawing primitives for 1080p Canvas animation

export const PALETTE = {
  bg: "#0b1120",
  bgGradTop: "#0f172a",
  bgGradBot: "#070b14",
  panel: "rgba(15, 23, 42, 0.88)",
  panelBorder: "rgba(148, 163, 184, 0.25)",
  text: "#f8fafc",
  muted: "#94a3b8",
  dim: "#475569",
  cyan: "#38bdf8",
  cyanSoft: "rgba(56, 189, 248, 0.20)",
  amber: "#fbbf24",
  amberSoft: "rgba(251, 191, 36, 0.22)",
  emerald: "#34d399",
  emeraldSoft: "rgba(52, 211, 153, 0.20)",
  rose: "#fb7185",
  roseSoft: "rgba(251, 113, 133, 0.20)",
  violet: "#a78bfa",
  violetSoft: "rgba(167, 139, 250, 0.20)",
};

export const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
export const FONT_MONO = '"SF Mono", Menlo, Consolas, monospace';
export const FONT_MATH = 'Georgia, "Times New Roman", serif';

export function drawRoundedRect(ctx, x, y, w, h, r = 14) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function drawBackground(ctx, W, H, t) {
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, PALETTE.bgGradTop);
  grad.addColorStop(1, PALETTE.bgGradBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient radial glow
  const glow1 = ctx.createRadialGradient(W * 0.22, H * 0.25, 20, W * 0.22, H * 0.25, 580);
  glow1.addColorStop(0, "rgba(56, 189, 248, 0.07)");
  glow1.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(W * 0.78, H * 0.72, 20, W * 0.78, H * 0.72, 560);
  glow2.addColorStop(0, "rgba(167, 139, 250, 0.06)");
  glow2.addColorStop(1, "rgba(167, 139, 250, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // Faint mathematical grid
  ctx.save();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.045)";
  ctx.lineWidth = 1;
  const step = 60;
  const shift = (t * 6) % step;
  for (let x = -step + shift; x < W + step; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y < H; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawSceneHeader(ctx, W, sectionTag, title, t, totalDuration = 245) {
  ctx.save();
  // Top bar
  ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
  ctx.fillRect(0, 0, W, 92);
  ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 92);
  ctx.lineTo(W, 92);
  ctx.stroke();

  // Section badge
  ctx.font = `700 18px ${FONT_SANS}`;
  const tagText = sectionTag.toUpperCase();
  const tagW = ctx.measureText(tagText).width + 32;
  drawRoundedRect(ctx, 56, 26, tagW, 38, 19);
  ctx.fillStyle = "rgba(56, 189, 248, 0.15)";
  ctx.fill();
  ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = PALETTE.cyan;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(tagText, 72, 46);

  // Title
  ctx.font = `700 34px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.text;
  ctx.fillText(title, 56 + tagW + 24, 47);

  // Right student badge
  ctx.font = `500 18px ${FONT_SANS}`;
  ctx.fillStyle = PALETTE.muted;
  ctx.textAlign = "right";
  ctx.fillText("M3 Linear Algebra  •  Yatharth Jaiswal (E25B070548)", W - 56, 46);

  // Bottom progress bar
  const barH = 5;
  ctx.fillStyle = "rgba(148, 163, 184, 0.14)";
  ctx.fillRect(0, 1080 - barH, W, barH);
  const p = Math.max(0, Math.min(1, t / totalDuration));
  const barGrad = ctx.createLinearGradient(0, 0, W * p, 0);
  barGrad.addColorStop(0, PALETTE.cyan);
  barGrad.addColorStop(1, PALETTE.emerald);
  ctx.fillStyle = barGrad;
  ctx.fillRect(0, 1080 - barH, W * p, barH);

  ctx.restore();
}

export function drawPanel(ctx, x, y, w, h, { borderColor = PALETTE.panelBorder, bgColor = PALETTE.panel, radius = 18 } = {}) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.fillStyle = bgColor;
  ctx.fill();
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

/**
 * Draw a formatted matrix centered at (cx, cy).
 * Returns { box, cells: [[{x, y}, ...], ...] } for downstream arrows/highlights.
 */
export function drawMatrix(ctx, data, cx, cy, opts = {}) {
  const {
    cellW = 86,
    cellH = 74,
    fontSize = 38,
    bracketColor = PALETTE.text,
    textColor = PALETTE.text,
    label = null,
    labelColor = PALETTE.text,
    dimLabel = null,
    dimColor = PALETTE.muted,
    highlightRow = -1,
    highlightRowColor = PALETTE.cyanSoft,
    highlightRowBorder = PALETTE.cyan,
    highlightCol = -1,
    highlightColColor = PALETTE.amberSoft,
    highlightColBorder = PALETTE.amber,
    cellOverrides = {}, // key "r,c" -> { bg, border, color, text, alpha }
    alpha = 1,
    scale = 1,
  } = opts;

  const rows = data.length;
  const cols = data[0].length;
  const padX = 22;
  const padY = 14;
  const innerW = cols * cellW;
  const innerH = rows * cellH;
  const totalW = innerW + padX * 2;
  const totalH = innerH + padY * 2;

  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const left = -totalW / 2;
  const top = -totalH / 2;
  const right = totalW / 2;
  const bottom = totalH / 2;

  // Optional label on the left (e.g., "A =")
  if (label) {
    ctx.font = `italic 700 ${Math.round(fontSize * 1.05)}px ${FONT_MATH}`;
    ctx.fillStyle = labelColor;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(label, left - 22, 0);
  }

  // Row highlight band
  if (highlightRow >= 0 && highlightRow < rows) {
    const ry = -innerH / 2 + highlightRow * cellH + 4;
    drawRoundedRect(ctx, -innerW / 2 - 6, ry, innerW + 12, cellH - 8, 10);
    ctx.fillStyle = highlightRowColor;
    ctx.fill();
    ctx.strokeStyle = highlightRowBorder;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  // Column highlight band
  if (highlightCol >= 0 && highlightCol < cols) {
    const rx = -innerW / 2 + highlightCol * cellW + 4;
    drawRoundedRect(ctx, rx, -innerH / 2 - 6, cellW - 8, innerH + 12, 10);
    ctx.fillStyle = highlightColColor;
    ctx.fill();
    ctx.strokeStyle = highlightColBorder;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  // Cell overrides & text
  const cells = [];
  for (let r = 0; r < rows; r++) {
    const rowArr = [];
    for (let c = 0; c < cols; c++) {
      const x = -innerW / 2 + c * cellW + cellW / 2;
      const y = -innerH / 2 + r * cellH + cellH / 2;
      rowArr.push({ x: cx + x * scale, y: cy + y * scale });

      const ov = cellOverrides[`${r},${c}`] || {};
      if (ov.bg || ov.border) {
        drawRoundedRect(ctx, x - cellW / 2 + 5, y - cellH / 2 + 5, cellW - 10, cellH - 10, 10);
        if (ov.bg) {
          ctx.fillStyle = ov.bg;
          ctx.fill();
        }
        if (ov.border) {
          ctx.strokeStyle = ov.border;
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      }

      const val = ov.text !== undefined ? ov.text : String(data[r][c]);
      const cAlpha = ov.alpha !== undefined ? ov.alpha : 1;
      ctx.save();
      ctx.globalAlpha *= cAlpha;
      ctx.font = `600 ${ov.fontSize || fontSize}px ${FONT_SANS}`;
      ctx.fillStyle = ov.color || textColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(val, x, y + 1);
      ctx.restore();
    }
    cells.push(rowArr);
  }

  // Crisp square brackets
  const cap = 16;
  ctx.strokeStyle = bracketColor;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Left bracket
  ctx.beginPath();
  ctx.moveTo(left + cap, top);
  ctx.lineTo(left, top);
  ctx.lineTo(left, bottom);
  ctx.lineTo(left + cap, bottom);
  ctx.stroke();

  // Right bracket
  ctx.beginPath();
  ctx.moveTo(right - cap, top);
  ctx.lineTo(right, top);
  ctx.lineTo(right, bottom);
  ctx.lineTo(right - cap, bottom);
  ctx.stroke();

  // Optional dimension caption underneath
  if (dimLabel) {
    ctx.font = `600 22px ${FONT_MONO}`;
    ctx.fillStyle = dimColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(dimLabel, 0, bottom + 14);
  }

  ctx.restore();
  return {
    left: cx + left * scale,
    right: cx + right * scale,
    top: cy + top * scale,
    bottom: cy + bottom * scale,
    width: totalW * scale,
    height: totalH * scale,
    cells,
  };
}

export function drawVectorArrow(ctx, x1, y1, x2, y2, color, lineWidth = 4, label = null, labelOffset = { x: 10, y: -12 }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;

  const angle = Math.atan2(dy, dx);
  const headLen = Math.min(18, Math.max(10, len * 0.25));

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";

  // Shaft
  const ex = x2 - Math.cos(angle) * (headLen * 0.65);
  const ey = y2 - Math.sin(angle) * (headLen * 0.65);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(ex, ey);
  ctx.stroke();

  // Arrowhead
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6.5), y2 - headLen * Math.sin(angle - Math.PI / 6.5));
  ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6.5), y2 - headLen * Math.sin(angle + Math.PI / 6.5));
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = `700 20px ${FONT_SANS}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    // Subtle dark halo behind text
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(11, 17, 32, 0.9)";
    ctx.strokeText(label, x2 + labelOffset.x, y2 + labelOffset.y);
    ctx.fillStyle = color;
    ctx.fillText(label, x2 + labelOffset.x, y2 + labelOffset.y);
  }
  ctx.restore();
}

/**
 * Draw a 2D coordinate grid inside clip box (boxX, boxY, boxW, boxH)
 * with origin at (ox, oy), uniform pixel scale, and linear transform matrix [m00, m01; m10, m11].
 */
export function drawLinearGrid2D(ctx, boxX, boxY, boxW, boxH, ox, oy, scale, m, opts = {}) {
  const {
    showOriginalGrid = true,
    showTransformedGrid = true,
    showUnitSquare = true,
    showBasis = true,
    iLabel = "î",
    jLabel = "ĵ",
    xRange = [-8, 12],
    yRange = [-4, 15],
  } = opts;

  const [m00, m01, m10, m11] = m;
  const toScreen = (gx, gy) => ({
    x: ox + gx * scale,
    y: oy - gy * scale,
  });
  const mapPoint = (x, y) => {
    const tx = m00 * x + m01 * y;
    const ty = m10 * x + m11 * y;
    return toScreen(tx, ty);
  };

  ctx.save();
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 16);
  ctx.fillStyle = "rgba(7, 11, 20, 0.92)";
  ctx.fill();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.28)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.clip();

  // Original faint reference grid
  if (showOriginalGrid) {
    ctx.strokeStyle = "rgba(148, 163, 184, 0.11)";
    ctx.lineWidth = 1;
    for (let x = -20; x <= 20; x++) {
      const p1 = toScreen(x, -20);
      const p2 = toScreen(x, 20);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    for (let y = -20; y <= 20; y++) {
      const p1 = toScreen(-20, y);
      const p2 = toScreen(20, y);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
  }

  // Transformed grid lines
  if (showTransformedGrid) {
    for (let x = xRange[0]; x <= xRange[1]; x++) {
      const p1 = mapPoint(x, yRange[0]);
      const p2 = mapPoint(x, yRange[1]);
      ctx.strokeStyle = x === 0 ? "rgba(248, 250, 252, 0.45)" : "rgba(56, 189, 248, 0.22)";
      ctx.lineWidth = x === 0 ? 2 : 1.25;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    for (let y = yRange[0]; y <= yRange[1]; y++) {
      const p1 = mapPoint(xRange[0], y);
      const p2 = mapPoint(xRange[1], y);
      ctx.strokeStyle = y === 0 ? "rgba(248, 250, 252, 0.45)" : "rgba(56, 189, 248, 0.22)";
      ctx.lineWidth = y === 0 ? 2 : 1.25;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
  }

  // Fixed coordinate axes ticks
  ctx.strokeStyle = "rgba(248, 250, 252, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(boxX, oy);
  ctx.lineTo(boxX + boxW, oy);
  ctx.moveTo(ox, boxY);
  ctx.lineTo(ox, boxY + boxH);
  ctx.stroke();

  // Transformed unit square [0,1]x[0,1]
  if (showUnitSquare) {
    const p00 = mapPoint(0, 0);
    const p10 = mapPoint(1, 0);
    const p11 = mapPoint(1, 1);
    const p01 = mapPoint(0, 1);
    ctx.beginPath();
    ctx.moveTo(p00.x, p00.y);
    ctx.lineTo(p10.x, p10.y);
    ctx.lineTo(p11.x, p11.y);
    ctx.lineTo(p01.x, p01.y);
    ctx.closePath();
    ctx.fillStyle = "rgba(52, 211, 153, 0.22)";
    ctx.fill();
    ctx.strokeStyle = PALETTE.emerald;
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  // Basis vectors
  if (showBasis) {
    const o = mapPoint(0, 0);
    const iTip = mapPoint(1, 0);
    const jTip = mapPoint(0, 1);
    drawVectorArrow(ctx, o.x, o.y, iTip.x, iTip.y, PALETTE.cyan, 4.5, iLabel, { x: 12, y: 4 });
    drawVectorArrow(ctx, o.x, o.y, jTip.x, jTip.y, PALETTE.amber, 4.5, jLabel, { x: -85, y: -12 });
  }

  ctx.restore();
}
