/** Words between *stars* turn gold. */
export const splitGold = (t: string) =>
  t.split('*').flatMap((text, i) => (text ? [{ text, gold: i % 2 === 1 }] : []));

/** Puts stars around the last words of a heading, so they turn gold. */
export const gild = (t: string) => {
  const words = t.split(' ');
  const n = Math.max(1, Math.round(words.length * 0.4));
  return `${words.slice(0, -n).join(' ')} *${words.slice(-n).join(' ')}*`;
};

export function Gold({ t }: { t: string }) {
  return splitGold(t).map((p, i) =>
    p.gold ? (
      <em key={i} className="g not-italic">
        {p.text}
      </em>
    ) : (
      p.text
    ),
  );
}
