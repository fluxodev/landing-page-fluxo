export interface ConnectionRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ProcessCardRect extends ConnectionRect {
  side?: "left" | "right";
  angleDeg?: number;
}

export interface ProcessProgressAnchor {
  y: number;
  progress: number;
}

export interface ProcessConnectionGeometry {
  path: string;
  thresholds: number[];
  exitThresholds: number[];
  anchors: ProcessProgressAnchor[];
}

export interface ProcessConnectionOptions {
  clearance?: number;
  radius?: number;
  leadIn?: number;
  tailOut?: number;
}

interface Point {
  x: number;
  y: number;
}

const fmt = (value: number) => Number(value.toFixed(2));

function lerpPoint(a: Point, b: Point, t: number): Point {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

function pointOnSegmentByX(a: Point, b: Point, targetX: number, minT: number, maxT: number): Point {
  const span = b.x - a.x;
  const raw = Math.abs(span) > 0.001 ? (targetX - a.x) / span : 0.5;
  return lerpPoint(a, b, Math.min(maxT, Math.max(minT, raw)));
}

function quadBezierLength(p0: Point, p1: Point, p2: Point, steps = 12): number {
  let length = 0;
  let prev = p0;
  for (let index = 1; index <= steps; index++) {
    const t = index / steps;
    const inv = 1 - t;
    const next = {
      x: inv * inv * p0.x + 2 * inv * t * p1.x + t * t * p2.x,
      y: inv * inv * p0.y + 2 * inv * t * p1.y + t * t * p2.y,
    };
    length += Math.hypot(next.x - prev.x, next.y - prev.y);
    prev = next;
  }
  return length;
}

function roundPolylineWithArcLengths(points: readonly Point[], radius: number) {
  if (points.length < 2) return { path: "", vertexLengths: [] as number[], totalLength: 0 };
  const vertexLengths = new Array<number>(points.length).fill(0);
  let path = `M ${fmt(points[0].x)} ${fmt(points[0].y)}`;
  let cursor = points[0];
  let totalLength = 0;

  for (let index = 1; index < points.length - 1; index++) {
    const a = points[index - 1];
    const b = points[index];
    const c = points[index + 1];
    const before = Math.hypot(b.x - a.x, b.y - a.y);
    const after = Math.hypot(c.x - b.x, c.y - b.y);
    if (!before || !after) {
      vertexLengths[index] = totalLength;
      continue;
    }
    const r = Math.min(radius, before / 2, after / 2);
    const pIn = { x: b.x + ((a.x - b.x) * r) / before, y: b.y + ((a.y - b.y) * r) / before };
    const pOut = { x: b.x + ((c.x - b.x) * r) / after, y: b.y + ((c.y - b.y) * r) / after };
    totalLength += Math.hypot(pIn.x - cursor.x, pIn.y - cursor.y);
    const cornerArc = quadBezierLength(pIn, b, pOut);
    vertexLengths[index] = totalLength + cornerArc * 0.5;
    totalLength += cornerArc;
    path += ` L ${fmt(pIn.x)} ${fmt(pIn.y)} Q ${fmt(b.x)} ${fmt(b.y)} ${fmt(pOut.x)} ${fmt(pOut.y)}`;
    cursor = pOut;
  }

  const end = points[points.length - 1];
  totalLength += Math.hypot(end.x - cursor.x, end.y - cursor.y);
  vertexLengths[points.length - 1] = totalLength;
  path += ` L ${fmt(end.x)} ${fmt(end.y)}`;

  return { path, vertexLengths, totalLength };
}

/** An orthogonal route outside card faces, alternating below / above each next card. */
export function connectionPath(cards: readonly ConnectionRect[], clearance: number, radius: number) {
  if (cards.length < 2) return "";
  const first = cards[0], last = cards[cards.length - 1];
  const points = [{ x: first.x + first.width, y: first.y + first.height / 2 }];
  let previousY = points[0].y;
  for (let index = 0; index < cards.length - 1; index++) {
    const card = cards[index], next = cards[index + 1];
    const x = (card.x + card.width + next.x) / 2;
    const y = index === cards.length - 2 ? last.y + last.height / 2
      : index % 2 === 0 ? Math.max(card.y + card.height, next.y + next.height) + clearance
      : Math.min(card.y, next.y) - clearance;
    points.push({ x, y: previousY }, { x, y });
    previousY = y;
  }
  points.push({ x: last.x, y: last.y + last.height / 2 });
  // Round each turn without changing the clear corridor between cards.
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let index = 1; index < points.length - 1; index++) {
    const a = points[index - 1], b = points[index], c = points[index + 1];
    const before = Math.hypot(b.x - a.x, b.y - a.y), after = Math.hypot(c.x - b.x, c.y - b.y);
    if (!before || !after) continue;
    const r = Math.min(radius, before / 2, after / 2);
    path += ` L ${b.x + (a.x - b.x) * r / before} ${b.y + (a.y - b.y) * r / before}`;
    path += ` Q ${b.x} ${b.y} ${b.x + (c.x - b.x) * r / after} ${b.y + (c.y - b.y) * r / after}`;
  }
  return `${path} L ${points.at(-1)!.x} ${points.at(-1)!.y}`;
}

/**
 * Continuous vertical serpentine path that hugs the outer contour of each card
 * (accounting for subtle card inclinations) and connects any number of steps.
 */
export function processConnectionGeometry(
  cards: readonly ProcessCardRect[],
  options: ProcessConnectionOptions = {},
): ProcessConnectionGeometry {
  if (cards.length === 0) {
    return { path: "", thresholds: [], exitThresholds: [], anchors: [] };
  }

  const clearance = Math.max(4, options.clearance ?? 18);
  const radius = Math.max(2, options.radius ?? 28);
  const leadIn = Math.max(8, options.leadIn ?? 28);
  const tailOut = Math.max(8, options.tailOut ?? 32);

  const contours = cards.map((card, index) => {
    const side = card.side ?? (index % 2 === 0 ? "left" : "right");
    const rad = ((card.angleDeg ?? 0) * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const cx = card.x + card.width / 2;
    const cy = card.y + card.height / 2;
    const hw = card.width / 2 + clearance;
    const hh = card.height / 2 + clearance;
    const toWorld = (lx: number, ly: number): Point => ({
      x: cx + lx * cos - ly * sin,
      y: cy + lx * sin + ly * cos,
    });
    return {
      side,
      cx,
      cy,
      tl: toWorld(-hw, -hh),
      tr: toWorld(hw, -hh),
      bl: toWorld(-hw, hh),
      br: toWorld(hw, hh),
    };
  });

  const points: Point[] = [];
  const entryIndices: number[] = [];
  const exitIndices: number[] = [];

  const first = contours[0];
  const firstEntry = lerpPoint(first.tl, first.tr, first.side === "left" ? 0.72 : 0.28);
  const startY = Math.min(firstEntry.y - 8, Math.max(0, firstEntry.y - leadIn));
  points.push({ x: firstEntry.x, y: startY });
  points.push(firstEntry);
  entryIndices.push(points.length - 1);

  for (let index = 0; index < contours.length; index++) {
    const current = contours[index];
    if (current.side === "left") {
      points.push(current.tl, current.bl);
    } else {
      points.push(current.tr, current.br);
    }

    if (index < contours.length - 1) {
      const next = contours[index + 1];
      const bridgeX = (current.cx + next.cx) / 2;
      const overlapLeft = Math.max(current.bl.x, next.tl.x);
      const overlapRight = Math.min(current.br.x, next.tr.x);

      if (overlapRight >= overlapLeft) {
        const corridorX = Math.min(overlapRight, Math.max(overlapLeft, bridgeX));
        const exitPoint = pointOnSegmentByX(current.bl, current.br, corridorX, 0.08, 0.92);
        const nextEntry = pointOnSegmentByX(next.tl, next.tr, corridorX, 0.08, 0.92);
        points.push(exitPoint);
        exitIndices.push(points.length - 1);
        points.push(nextEntry);
        entryIndices.push(points.length - 1);
      } else {
        const exitPoint = current.side === "left" ? current.br : current.bl;
        const nextEntry = next.side === "right" ? next.tl : next.tr;
        const corridorY = (Math.max(current.bl.y, current.br.y) + Math.min(next.tl.y, next.tr.y)) / 2;
        points.push(exitPoint);
        exitIndices.push(points.length - 1);
        points.push({ x: exitPoint.x, y: corridorY }, { x: nextEntry.x, y: corridorY });
        points.push(nextEntry);
        entryIndices.push(points.length - 1);
      }
    } else {
      const lastExit = lerpPoint(current.bl, current.br, current.side === "left" ? 0.72 : 0.28);
      points.push(lastExit);
      exitIndices.push(points.length - 1);
      points.push({ x: lastExit.x, y: lastExit.y + tailOut });
    }
  }

  const { path, vertexLengths, totalLength } = roundPolylineWithArcLengths(points, radius);
  if (!totalLength) {
    return { path: "", thresholds: [], exitThresholds: [], anchors: [] };
  }

  const thresholds = entryIndices.map((idx) => vertexLengths[idx] / totalLength);
  const exitThresholds = exitIndices.map((idx) => vertexLengths[idx] / totalLength);

  const anchors: ProcessProgressAnchor[] = [{ y: points[0].y, progress: 0 }];
  for (let index = 0; index < contours.length; index++) {
    const enterY = Math.max(anchors[anchors.length - 1].y + 0.5, points[entryIndices[index]].y);
    anchors.push({ y: enterY, progress: thresholds[index] });
    const exitY = Math.max(anchors[anchors.length - 1].y + 0.5, points[exitIndices[index]].y);
    anchors.push({ y: exitY, progress: exitThresholds[index] });
  }
  const endY = Math.max(anchors[anchors.length - 1].y + 0.5, points[points.length - 1].y);
  anchors.push({ y: endY, progress: 1 });

  return { path, thresholds, exitThresholds, anchors };
}

/** Monotonic mapping from a viewport reading Y coordinate (in timeline space) to path arc progress (0..1). */
export function resolveProcessProgress(
  focusY: number,
  anchors: readonly ProcessProgressAnchor[],
): number {
  if (anchors.length < 2) return 0;
  if (focusY <= anchors[0].y) return 0;
  const last = anchors[anchors.length - 1];
  if (focusY >= last.y) return 1;

  for (let index = 0; index < anchors.length - 1; index++) {
    const start = anchors[index];
    const end = anchors[index + 1];
    if (focusY <= end.y) {
      const span = end.y - start.y;
      const t = span > 0 ? (focusY - start.y) / span : 1;
      return start.progress + (end.progress - start.progress) * t;
    }
  }
  return 1;
}
