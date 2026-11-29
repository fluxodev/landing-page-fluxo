export interface ConnectionRect { x: number; y: number; width: number; height: number }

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
