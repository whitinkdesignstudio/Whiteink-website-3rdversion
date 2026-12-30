import { type Pair } from '../types';
export function Faq({ items }: { items: Pair[] }) {
  return (
    <>
      {items.map((x, i) => (
        <details className="[break-inside:avoid]" key={i} open={!i}>
          <summary>{x[0]}</summary>
          <p>{x[1]}</p>
        </details>
      ))}
    </>
  );
}
