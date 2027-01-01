import { ContactForm } from '../components/ContactForm';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { SwipeRow } from '../components/SwipeRow';
import { A, img } from '../lib/links';

export function Contact() {
  return (
    <Page view="contact">
      <section className="px-gutter phone:px-gutter grid grid-cols-[1fr_1.1fr] gap-11 pt-6.5 pb-10 max-[860px]:grid-cols-[1fr] phone:grid-cols-[1fr] phone:gap-5 phone:pt-4 phone:pb-7">
        <div>
          <Heading as="h1" t="Let's *ink it!*" />
          <p className="lead text-mut mt-3.5 max-w-[56ch] phone:mt-2.5">
            Tell us about your brand. Call a founder, or send a message, and we will call you within 24 hours,
            Monday to Saturday.
          </p>
          <SwipeRow className="ppl max-w-[380px] grid-cols-[1fr]">
            <div className="person bg-soft grid grid-cols-[1fr_120px] overflow-hidden rounded-[20px]">
              <div className="flex flex-col justify-center gap-1.5 px-4 py-4">
                <h3 className="m-0 leading-snug">Forum Shah</h3>
                <p className="mut m-0 leading-snug">Founder</p>
                <A className="block leading-snug font-semibold" href="tel:+918160511477">
                  +91 81605 11477
                </A>
              </div>
              <img
                className="aspect-[auto] h-full w-full object-cover object-[top]"
                loading="lazy"
                src={img('contact_forum.webp')}
                alt="Forum Shah"
              />
            </div>
            <div className="person bg-soft grid grid-cols-[120px_1fr] overflow-hidden rounded-[20px]">
              <img
                className="aspect-[auto] h-full w-full origin-top scale-125 object-cover object-[50%_10%]"
                loading="lazy"
                src={img('contact_sarthak.webp')}
                alt="Sarthak Shah"
              />
              <div className="flex flex-col justify-center gap-1.5 px-4 py-4 text-right">
                <h3 className="m-0 leading-snug">Sarthak Shah</h3>
                <p className="mut m-0 leading-snug">Co-founder</p>
                <A className="block leading-snug font-semibold" href="tel:+918000212112">
                  +91 80002 12112
                </A>
              </div>
            </div>
          </SwipeRow>
        </div>
        <ContactForm />
      </section>
      <section className="band cream">
        <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
          <Heading as="h2" t="Visit *the studio*" />
          <A className="btn" href="https://maps.app.goo.gl/9tMpm26Q1EoHEjXQ7">
            Open in Google Maps
          </A>
        </div>
        <ul className="vis grid grid-cols-[1.2fr_1fr_1.75fr_1.2fr_0.85fr] gap-4 max-[1100px]:grid-cols-3 phone:grid-cols-2 phone:gap-3.5">
          <li className="border-t-gold border-t-[2px] border-solid pt-3.5">
            <svg
              className="mb-2 block h-8.5 w-8.5 [fill:none] [stroke:var(--color-gt)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z" />
            </svg>
            <b className="block">Address:</b>
            <span className="text-mut [overflow-wrap:anywhere]">
              302, 6th Avenue, Maharashtra Society, Mithakhali, Ahmedabad 380009.
            </span>
          </li>
          <li className="border-t-gold border-t-[2px] border-solid pt-3.5">
            <svg
              className="mb-2 block h-8.5 w-8.5 [fill:none] [stroke:var(--color-gt)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2" />
            </svg>
            <b className="block">Hours:</b>
            <span className="text-mut [overflow-wrap:anywhere]">Monday to Saturday, 10 am to 7 pm.</span>
          </li>
          <li className="border-t-gold border-t-[2px] border-solid pt-3.5">
            <svg
              className="mb-2 block h-8.5 w-8.5 [fill:none] [stroke:var(--color-gt)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M3 6h18v12H3zM3 7l9 6 9-6" />
            </svg>
            <b className="block">Email:</b>
            <span className="text-mut [overflow-wrap:anywhere]">
              <A className="text-gt font-semibold" href="mailto:connect@whiteinkdesignstudio.com">
                connect@whiteinkdesignstudio.com
              </A>
            </span>
          </li>
          <li className="border-t-gold border-t-[2px] border-solid pt-3.5">
            <svg
              className="mb-2 block h-8.5 w-8.5 [fill:none] [stroke:var(--color-gt)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
            </svg>
            <b className="block">Branches:</b>
            <span className="text-mut [overflow-wrap:anywhere]">UK &amp; US</span>
          </li>
          <li className="border-t-gold border-t-[2px] border-solid pt-3.5">
            <div className="mb-2 flex items-center gap-2.5">
              <svg
                className="block h-8.5 w-8.5 [fill:none] [stroke:var(--color-gt)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7h.01" />
              </svg>
              <svg
                className="block h-8.5 w-8.5 [fill:none] [stroke:var(--color-gt)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </div>
            <b className="block">Follow us:</b>
            <span className="text-mut [overflow-wrap:anywhere]">
              <A className="text-gt font-semibold" href="https://www.instagram.com/whiteinkdesignstudio/">
                Instagram
              </A>{' '}
              and{' '}
              <A
                className="text-gt font-semibold"
                href="https://www.linkedin.com/company/the-white-ink-design-studio"
              >
                LinkedIn
              </A>
            </span>
          </li>
        </ul>
        <p className="mut mt-5">
          Easy to reach from SG Highway, Navrangpura, CG Road, Satellite, Bopal, Prahlad Nagar, Bodakdev,
          Vastrapur, Thaltej, Science City, Maninagar and Gandhinagar.
        </p>
      </section>
    </Page>
  );
}
