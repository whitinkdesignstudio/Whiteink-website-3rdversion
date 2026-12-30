import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { A } from '../lib/links';
export function NotFound() {
  return (
    <Page view="missing">
      <section className="band">
        <Heading as="h1" t="This page *has moved*" />
        <div className="mt-5 flex flex-wrap gap-3.5">
          <A className="btn" href="/">
            Go to the home page
          </A>
        </div>
      </section>
    </Page>
  );
}
