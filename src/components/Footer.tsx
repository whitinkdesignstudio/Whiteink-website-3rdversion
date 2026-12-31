import { A, img } from '../lib/links';

const iconClass = 'text-gt h-4 w-4 shrink-0';

export function Footer() {
  return (
    <footer className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-[#b8962e] to-transparent"
      />
      <div className="grid grid-cols-[1.4fr_1fr_1fr_1.4fr] gap-7 max-[800px]:grid-cols-2 phone:grid-cols-[1fr] phone:gap-3.5">
        <div>
          <img
            className="mb-4 w-24 phone:mb-1.5 phone:w-16"
            loading="lazy"
            src={img('logo')}
            alt="White Ink"
          />
          <p className="mut" style={{ maxWidth: '32ch' }}>
            Creative and performance marketing agency in Ahmedabad. Inking brands since 2018.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <A
              href="https://www.instagram.com/whiteinkdesignstudio/"
              aria-label="White Ink on Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition-transform hover:scale-105"
            >
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
                    <stop offset="0%" stopColor="#fdf497" />
                    <stop offset="5%" stopColor="#fdf497" />
                    <stop offset="45%" stopColor="#fd5949" />
                    <stop offset="60%" stopColor="#d6249f" />
                    <stop offset="90%" stopColor="#285AEB" />
                  </radialGradient>
                </defs>
                <rect width="32" height="32" rx="8" fill="url(#ig-grad)" />
                <rect x="7" y="7" width="18" height="18" rx="5" stroke="#fff" strokeWidth="2.1" />
                <circle cx="16" cy="16" r="4.2" stroke="#fff" strokeWidth="2.1" />
                <circle cx="21.5" cy="10.5" r="1.3" fill="#fff" />
              </svg>
            </A>
            <A
              href="https://www.linkedin.com/company/the-white-ink-design-studio"
              aria-label="White Ink on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition-transform hover:scale-105"
            >
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="7" fill="#0A66C2" />
                <path
                  d="M10.7 13.4v10.2H7.3V13.4h3.4zm-1.7-5.4c1.1 0 1.9.8 1.9 1.9 0 1-.8 1.9-1.9 1.9s-1.9-.8-1.9-1.9c0-1.1.8-1.9 1.9-1.9zm4.4 5.4h3.3v1.4h.1c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.2 2.3 4.2 5.3v5.3h-3.4v-4.7c0-1.1 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5v4.8h-3.4V13.4z"
                  fill="#fff"
                />
              </svg>
            </A>
          </div>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            <li>
              <A href="/services">All services</A>
            </li>
            <li>
              <A href="/services/performance-marketing">Performance marketing</A>
            </li>
            <li>
              <A href="/services/d2c-marketing">D2C marketing</A>
            </li>
            <li>
              <A href="/services/healthcare-marketing">Healthcare marketing</A>
            </li>
            <li>
              <A href="/services/website-design">Website design</A>
            </li>
            <li>
              <A href="/services/logo-design">Logo design</A>
            </li>
            <li>
              <A href="/services/seo">SEO</A>
            </li>
            <li>
              <A href="/services/packaging-design">Packaging design</A>
            </li>
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li>
              <A href="/work">Work</A>
            </li>
            <li>
              <A href="/clients">Clients</A>
            </li>
            <li>
              <A href="/about">About</A>
            </li>
            <li>
              <A href="/blog">Blog</A>
            </li>
            <li>
              <A href="/contact">Contact</A>
            </li>
            <li>
              <A href="https://www.instagram.com/whiteinkdesignstudio/">Instagram</A>
            </li>
            <li>
              <A href="https://www.linkedin.com/company/the-white-ink-design-studio">LinkedIn</A>
            </li>
          </ul>
        </div>
        <div>
          <h3>Talk to us</h3>
          <ul className="space-y-2.5">
            <li className="flex items-center gap-2.5">
              <svg
                className={iconClass}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <a href="tel:+918160511477">+91 81605 11477</a>
            </li>
            <li className="flex items-center gap-2.5">
              <svg
                className={iconClass}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <a href="tel:+918000212112">+91 80002 12112</a>
            </li>
            <li className="flex items-center gap-2.5">
              <svg
                className={iconClass}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <a href="mailto:connect@whiteinkdesignstudio.com">connect@whiteinkdesignstudio.com</a>
            </li>
            <li className="flex items-center gap-2.5">
              <svg
                className={iconClass}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>302, 6th Avenue, Mithakhali, Ahmedabad 380009</span>
            </li>
            <li className="flex items-center gap-2.5">
              <svg
                className={iconClass}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>Monday to Saturday, 10 am to 7 pm</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="big" aria-hidden="true">
        Let's ink it!
      </div>
      <p className="mut">
        © 2026 White Ink Design Studio. <A href="/privacy-policy">Privacy</A>{' '}
        <A href="/terms-and-conditions">Terms</A>
      </p>
    </footer>
  );
}
