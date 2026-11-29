import assert from "node:assert/strict";
import { test } from "node:test";
import { connectionPath, type ConnectionRect } from "../../components/motion/scroll-connection";
import { acceleration } from "../../content/home-sections";
import { visibleSection } from "../../content/selectors";

test("a conexão percorre os vãos e alterna abaixo/acima, sem atravessar faces", () => {
  for (const width of [268, 410, 540]) {
    const cards: ConnectionRect[] = Array.from({ length: 6 }, (_, index) => ({ x: 48 + index * (width + 80), y: 72, width, height: 400 }));
    const path = connectionPath(cards, 24, 12);
    assert.ok(path.startsWith(`M ${48 + width} 272`));
    assert.ok(path.endsWith(`L ${cards[5].x} 272`));
    assert.ok(path.includes("496")); assert.ok(path.includes("48"));
    const tokens = path.match(/[MLQ]|-?\d+(?:\.\d+)?/g)!;
    let cursor = { x: 0, y: 0 };
    while (tokens.length) {
      const command = tokens.shift();
      const a = { x: Number(tokens.shift()), y: Number(tokens.shift()) };
      if (command === "M") { cursor = a; continue; }
      const b = command === "Q" ? { x: Number(tokens.shift()), y: Number(tokens.shift()) } : a;
      for (let step = 0; step <= 20; step++) {
        const t = step / 20;
        const x = command === "Q" ? (1-t)**2 * cursor.x + 2*(1-t)*t*a.x + t*t*b.x : cursor.x + (b.x-cursor.x)*t;
        const y = command === "Q" ? (1-t)**2 * cursor.y + 2*(1-t)*t*a.y + t*t*b.y : cursor.y + (b.y-cursor.y)*t;
        assert.ok(!cards.some(card => x > card.x + .01 && x < card.x + card.width - .01 && y > card.y && y < card.y + card.height));
      }
      cursor = b;
    }
  }
});
test("zero/um card não geram linha decorativa", () => {
  assert.equal(connectionPath([], 24, 12), "");
  assert.equal(connectionPath([{ x: 0, y: 0, width: 320, height: 400 }], 24, 12), "");
});
test("as seis propostas novas preservam a revisão e a ordem editorial", () => {
  assert.equal(visibleSection(acceleration), null);
  assert.deepEqual(visibleSection(acceleration, "preview")!.items.map(item => item.id), ["apps", "erp", "ai", "integrations", "modernization", "products"]);
  assert.ok(acceleration.items.every(item => item.status === "proposed"));
});
