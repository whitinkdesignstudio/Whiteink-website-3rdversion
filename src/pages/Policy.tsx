import { Page } from '../components/Page';
import { POLICIES } from '../data/policies';
import { Gold, gild } from '../lib/text';
export function Policy({ name, title }: { name: string; title: string }) {
  return (
    <Page view={name}>
      <section className="band pol">
        <h1>
          <Gold t={title} />
        </h1>
        {POLICIES[name].map((x) =>
          /^(What we do|How we use|Controlling)/.test(x) ? (
            <h2 className="mt-7" key={x}>
              <Gold t={gild(x)} />
            </h2>
          ) : (
            <p className="text-mut mt-3.5 max-w-[78ch]" key={x}>
              {x}
            </p>
          ),
        )}
      </section>
    </Page>
  );
}
