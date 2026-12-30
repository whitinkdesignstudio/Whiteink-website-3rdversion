/** Shows the first sentence. The rest opens with "Read the full story" and stays in the page for Google. */
export function Cut({ text: t }: { text: string }) {
  const p = t.match(/(?:Dr\.|C\.G\.|[^.?!])+[.?!]+(?:\s+|$)/g) ?? [t];
  let n = 1;
  while (n < p.length && p.slice(0, n).join('').length < 62) n++;
  if (n >= p.length || p.join('') !== t) return t;
  return (
    <>
      {p.slice(0, n).join('').trim()}
      <span className="rest"> {p.slice(n).join('')}</span>
    </>
  );
}
