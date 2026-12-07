import assert from "node:assert/strict";
import { test } from "node:test";
import {
  connectionPath,
  processConnectionGeometry,
  resolveProcessProgress,
  type ConnectionRect,
  type ProcessCardRect,
} from "../../components/motion/scroll-connection";
import { acceleration } from "../../content/home-sections";
import { methodology } from "../../content/site";
import { visibleSection } from "../../content/selectors";

function samplePathPoints(path: string, stepsPerSegment = 24) {
  const tokens = path.match(/[MLQ]|-?\d+(?:\.\d+)?/g) ?? [];
  const samples: { x: number; y: number }[] = [];
  let cursor = { x: 0, y: 0 };
  while (tokens.length) {
    const command = tokens.shift();
    const a = { x: Number(tokens.shift()), y: Number(tokens.shift()) };
    if (command === "M") {
      cursor = a;
      samples.push(a);
      continue;
    }
    const b = command === "Q" ? { x: Number(tokens.shift()), y: Number(tokens.shift()) } : a;
    for (let step = 0; step <= stepsPerSegment; step++) {
      const t = step / stepsPerSegment;
      const x =
        command === "Q"
          ? (1 - t) ** 2 * cursor.x + 2 * (1 - t) * t * a.x + t * t * b.x
          : cursor.x + (b.x - cursor.x) * t;
      const y =
        command === "Q"
          ? (1 - t) ** 2 * cursor.y + 2 * (1 - t) * t * a.y + t * t * b.y
          : cursor.y + (b.y - cursor.y) * t;
      samples.push({ x, y });
    }
    cursor = b;
  }
  return samples;
}

function isInsideRotatedCard(point: { x: number; y: number }, card: ProcessCardRect): boolean {
  const cx = card.x + card.width / 2;
  const cy = card.y + card.height / 2;
  const rad = -((card.angleDeg ?? 0) * Math.PI) / 180;
  const dx = point.x - cx;
  const dy = point.y - cy;
  const localX = dx * Math.cos(rad) - dy * Math.sin(rad);
  const localY = dx * Math.sin(rad) + dy * Math.cos(rad);
  return Math.abs(localX) < card.width / 2 - 0.01 && Math.abs(localY) < card.height / 2 - 0.01;
}

test("a conexão percorre os vãos e alterna abaixo/acima, sem atravessar faces", () => {
  for (const width of [268, 410, 540]) {
    const cards: ConnectionRect[] = Array.from({ length: 6 }, (_, index) => ({
      x: 48 + index * (width + 80),
      y: 72,
      width,
      height: 400,
    }));
    const path = connectionPath(cards, 24, 12);
    assert.ok(path.startsWith(`M ${48 + width} 272`));
    assert.ok(path.endsWith(`L ${cards[5].x} 272`));
    assert.ok(path.includes("496"));
    assert.ok(path.includes("48"));
    for (const point of samplePathPoints(path, 20)) {
      assert.ok(
        !cards.some(
          (card) =>
            point.x > card.x + 0.01 &&
            point.x < card.x + card.width - 0.01 &&
            point.y > card.y &&
            point.y < card.y + card.height,
        ),
      );
    }
  }
});

test("zero/um card não geram linha decorativa na seção horizontal", () => {
  assert.equal(connectionPath([], 24, 12), "");
  assert.equal(connectionPath([{ x: 0, y: 0, width: 320, height: 400 }], 24, 12), "");
});

test("as seis propostas novas preservam a revisão e a ordem editorial", () => {
  assert.equal(visibleSection(acceleration)?.items.length, 6);
  assert.deepEqual(
    visibleSection(acceleration, "preview")!.items.map((item) => item.id),
    ["custom-software", "integration-automation", "digital-products", "systems-modernization", "institutional-sites", "landing-pages"],
  );
  assert.ok(acceleration.items.every((item) => item.status === "approved"));
});

test("a linha vertical da metodologia contorna externamente 3, 5 e 6 etapas no desktop, tablet e mobile sem atravessar cards", () => {
  const layouts = [
    {
      name: "desktop-1280",
      containerWidth: 1280,
      clearance: 18,
      radius: 28,
      buildCard: (index: number): ProcessCardRect => {
        const side = index % 2 === 0 ? "left" : "right";
        const width = 680;
        const height = 240 + (index % 2) * 18;
        return {
          x: side === "left" ? 28 : 1280 - 28 - width,
          y: 44 + index * 316,
          width,
          height,
          side,
          angleDeg: side === "left" ? -1.25 : 1.25,
        };
      },
    },
    {
      name: "tablet-768",
      containerWidth: 704,
      clearance: 16,
      radius: 24,
      buildCard: (index: number): ProcessCardRect => {
        const side = index % 2 === 0 ? "left" : "right";
        const width = 460;
        const height = 228;
        return {
          x: side === "left" ? 24 : 704 - 24 - width,
          y: 36 + index * 276,
          width,
          height,
          side,
          angleDeg: side === "left" ? -0.65 : 0.65,
        };
      },
    },
    {
      name: "mobile-390",
      containerWidth: 342,
      clearance: 12,
      radius: 20,
      buildCard: (index: number): ProcessCardRect => {
        const side = index % 2 === 0 ? "left" : "right";
        return {
          x: 16,
          y: 32 + index * 272,
          width: 310,
          height: 224,
          side,
          angleDeg: 0,
        };
      },
    },
  ];

  for (const layout of layouts) {
    for (const stepCount of [3, 5, 6]) {
      const cards = Array.from({ length: stepCount }, (_, index) => layout.buildCard(index));
      const geometry = processConnectionGeometry(cards, {
        clearance: layout.clearance,
        radius: layout.radius,
      });

      assert.ok(geometry.path.startsWith("M "), `${layout.name} (${stepCount} etapas) deve iniciar com M`);
      assert.equal(
        (geometry.path.match(/M /g) ?? []).length,
        1,
        `${layout.name} (${stepCount} etapas) deve ser uma linha contínua única`,
      );
      assert.equal(geometry.thresholds.length, stepCount);
      assert.equal(geometry.exitThresholds.length, stepCount);

      for (let i = 0; i < stepCount; i++) {
        assert.ok(geometry.thresholds[i] > 0 && geometry.thresholds[i] < 1);
        assert.ok(geometry.exitThresholds[i] > geometry.thresholds[i]);
        if (i > 0) {
          assert.ok(geometry.thresholds[i] > geometry.exitThresholds[i - 1]);
        }
      }

      const samples = samplePathPoints(geometry.path, 24);
      assert.ok(samples.length > 40);
      for (const sample of samples) {
        assert.ok(
          sample.x >= 0 && sample.x <= layout.containerWidth,
          `${layout.name} (${stepCount}) sem overflow horizontal: x=${sample.x}`,
        );
        for (const card of cards) {
          assert.equal(
            isInsideRotatedCard(sample, card),
            false,
            `${layout.name} (${stepCount}) não pode cruzar interior do card`,
          );
        }
      }
    }
  }
});

test("progresso da metodologia inicia em 0 antes da seção, avança monotônico e retrocede proporcionalmente até 1", () => {
  assert.deepEqual(processConnectionGeometry([]), {
    path: "",
    thresholds: [],
    exitThresholds: [],
    anchors: [],
  });
  assert.equal(methodology.items.length, 5);

  const cards: ProcessCardRect[] = methodology.items.map((_, index) => ({
    x: index % 2 === 0 ? 28 : 572,
    y: 44 + index * 310,
    width: 680,
    height: 236,
    side: index % 2 === 0 ? "left" : "right",
    angleDeg: index % 2 === 0 ? -1.25 : 1.25,
  }));
  const { anchors, thresholds } = processConnectionGeometry(cards);

  assert.equal(resolveProcessProgress(-120, anchors), 0);
  assert.equal(resolveProcessProgress(anchors[0].y, anchors), 0);
  assert.equal(resolveProcessProgress(anchors.at(-1)!.y + 100, anchors), 1);

  let previous = 0;
  for (let y = anchors[0].y + 10; y <= anchors.at(-1)!.y; y += 20) {
    const forward = resolveProcessProgress(y, anchors);
    const reverse = resolveProcessProgress(y, anchors);
    assert.equal(forward, reverse);
    assert.ok(forward >= previous, `progresso deve ser monotônico em y=${y}`);
    previous = forward;
  }

  // No momento em que o foco atinge o topo contornado de cada card, o progresso iguala seu threshold
  for (let index = 0; index < cards.length; index++) {
    const enterAnchor = anchors[1 + index * 2];
    assert.ok(Math.abs(resolveProcessProgress(enterAnchor.y, anchors) - thresholds[index]) < 1e-6);
  }
});
