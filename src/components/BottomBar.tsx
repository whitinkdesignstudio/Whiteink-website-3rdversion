import { A } from '../lib/links';
/** Call, WhatsApp and contact buttons at the bottom of a phone screen. */
export function BottomBar() {
  return (
    <div
      className="hidden phone:fixed phone:top-auto phone:right-0 phone:bottom-0 phone:left-0 phone:z-[45] phone:grid phone:grid-cols-[1fr_1fr_1.3fr] phone:gap-2 phone:bg-[#fffffff5] phone:px-3 phone:pt-2 phone:pb-[calc(8px_+_env(safe-area-inset-bottom))] phone:[box-shadow:0_-10px_30px_-18px_#5a410466]"
      id="bb"
    >
      <A
        className="phone:grid phone:min-h-11.5 phone:place-items-center phone:rounded-full phone:font-semibold phone:[box-shadow:inset_0_0_0_1.5px_var(--color-gold)]"
        href="tel:+918160511477"
      >
        Call
      </A>
      <A
        className="phone:grid phone:min-h-11.5 phone:place-items-center phone:rounded-full phone:font-semibold phone:[box-shadow:inset_0_0_0_1.5px_var(--color-gold)]"
        href="https://wa.me/918160511477"
      >
        WhatsApp
      </A>
      <A
        className="phone:bg-btn phone:grid phone:min-h-11.5 phone:place-items-center phone:rounded-full phone:font-semibold phone:shadow-none"
        href="/contact"
      >
        Let's ink it
      </A>
    </div>
  );
}
