import { askLine } from '../data/blog';
import { A } from '../lib/links';
import { type Post } from '../types';
export function AskBox({ p }: { p: Post }) {
  return (
    <aside className="ask bg-soft mx-0 my-7 rounded-[20px] px-6 py-5">
      <h3>{askLine(p)}</h3>
      <p className="mt-1">Talk to White Ink in Mithakhali, Ahmedabad. Monday to Saturday, 10 am to 7 pm.</p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <A className="btn text-f4 px-5.5 py-0" href="tel:+918160511477">
          Call 81605 11477
        </A>
        <A
          className="btn o text-f4 px-5.5 py-0"
          href={`https://wa.me/918160511477?text=${encodeURIComponent('Hello White Ink, I read your article "' + p.t + '". I need help with: ')}`}
        >
          WhatsApp us
        </A>
      </div>
    </aside>
  );
}
