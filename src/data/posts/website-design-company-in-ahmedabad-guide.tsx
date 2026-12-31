import { DataTable, Photo } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'website-design-company-in-ahmedabad-guide',
  c: 'web',
  im: 'blog_web',
  grp: 'Websites and technology',
  sv: ['website-design', 'ui-ux-design'],
  trend: 0,
  cat: 'Websites',
  svc: ['/services/website-design', 'See our website design service'],
  t: 'Website design company in Ahmedabad: what to build, what to ask and how to choose',
  mt: 'Website Design Company in Ahmedabad: How to Choose | White Ink',
  md: 'How to choose a website design company in Ahmedabad, which platform fits your business, what makes a local site bring calls and seven questions to ask.',
  alt: 'White Ink team working on laptops at the Mithakhali office in Ahmedabad',
  s: 'To choose a website design company in Ahmedabad, open two or three of their live sites on your own phone, ask who writes the content, and make sure the domain is in your name. Then build the smallest website that makes one action easy: a call, a booking or an order.',
  b: [
    {
      title: 'Which website does your Ahmedabad business need?',
      body: (
        <>
          <>
            <p>
              Start with the job, not the design. Write down the one thing a visitor should do. Then pick the
              smallest website that does it well.
            </p>
            <DataTable
              head={['Your business', 'What visitors want', 'Start with']}
              rows={[
                [
                  'Clinic or hospital',
                  'Doctor, timings, location, booking',
                  '5 to 8 pages with a booking button on every page',
                ],
                [
                  'Jewellery showroom',
                  'Designs, trust, store visit',
                  'Catalogue site with WhatsApp enquiry on each design',
                ],
                [
                  'Manufacturer or exporter',
                  'Product range, certificates, capacity',
                  'Business site with product pages in clear English',
                ],
                ['Clothing or beauty brand', 'Buy now', 'Shopify store with a few strong products'],
                ['Event or garba', 'Date, venue, passes', 'One fast landing page'],
                ['Coaching or classes', 'Fees, results, demo class', 'Landing page plus three course pages'],
              ]}
              note="A starting point. Your own customers may need something different."
            />
            <p>
              A factory in Vatva and a boutique in Satellite need two very different sites. The factory’s
              buyer reads a specification sheet. The boutique’s buyer looks at photos on a phone at 10 pm.
            </p>
            <Photo
              image="s_devi"
              alt="Devikrupa Kidswear website home page"
              caption="Devikrupa Kidswear: a clothing store has to show the product before it explains anything."
            />
          </>
        </>
      ),
    },
    {
      title: 'Six things that decide how big the job is',
      body: (
        <>
          <>
            <ol>
              <li>
                <b>Number of different layouts.</b> Ten pages with one layout are quick. Ten pages with ten
                layouts are not.
              </li>
              <li>
                <b>Ready theme or custom design.</b> A theme saves time. A custom design helps when you must
                look different from five rivals selling the same thing.
              </li>
              <li>
                <b>Who writes the words.</b> Many quotes leave content out. Ask, because a site waiting for
                content is the most common reason for a late launch.
              </li>
              <li>
                <b>Photos and video.</b> Your own photos beat stock photos, so plan a shoot day early.
              </li>
              <li>
                <b>What the site must do.</b> Payment, booking, login, language change and WhatsApp OTP all
                add hours.
              </li>
              <li>
                <b>SEO setup.</b> Page titles, clean addresses, speed and Google Search Console should be done
                before launch, not after.
              </li>
            </ol>
            <Photo
              image="s_felke"
              alt="Felke Remedies online store home page"
              caption="Felke Remedies: a store has product pages, filters, cart and payment, so it takes more hours than a five-page site."
            />
          </>
        </>
      ),
    },
    {
      title: 'Shopify, WordPress or custom code?',
      body: (
        <>
          <>
            <DataTable
              head={['Platform', 'Best for', 'What to know']}
              rows={[
                [
                  'Shopify',
                  'Brands that sell products',
                  'Checkout, security and hosting are handled for you',
                ],
                [
                  'WordPress',
                  'Business sites and blogs',
                  'Very flexible, but updates and security are your job',
                ],
                ['Wix', 'Small sites you edit yourself', 'Easy to change, harder to move away from later'],
                [
                  'Custom code',
                  'Special features or very fast sites',
                  'Needs a developer for bigger changes',
                ],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'What to look after every year',
      body: (
        <>
          <>
            <p>
              A website is not a one-time job. Before you say yes, ask who will look after these five things:
            </p>
            <ul className="mt-3.5">
              <li>Domain name renewal</li>
              <li>Hosting, or the Shopify plan</li>
              <li>Business email</li>
              <li>Paid apps, themes and plugins</li>
              <li>Care and small changes</li>
            </ul>
            <p>
              Also check one more thing: the domain must be in <b>your</b> name and your email. If it is in
              the agency’s account, you do not own your own address.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'What makes a local website bring calls',
      body: (
        <>
          <>
            <p>
              People searching in Ahmedabad are often ready to act. They want to know if you are near, open
              and trusted. Give them these eight things:
            </p>
            <ol className="mt-3.5">
              <li>
                <b>Your area in words.</b> “Dental clinic in Bopal” in the page title and first line, not only
                in the footer.
              </li>
              <li>
                <b>A phone number that can be tapped,</b> at the top, on every page.
              </li>
              <li>
                <b>WhatsApp with a ready message,</b> so nobody has to think what to type.
              </li>
              <li>
                <b>A map and a landmark.</b> “Near Mithakhali Six Roads” helps more than a plot number.
              </li>
              <li>
                <b>Real photos</b> of your shop, team and work.
              </li>
              <li>
                <b>Clear answers.</b> Timing, delivery, documents: whatever people ask on the phone every day.
              </li>
              <li>
                <b>Reviews</b> with a link to your Google profile.
              </li>
              <li>
                <b>Speed.</b> Test the page on mobile data, not on office Wi-Fi.
              </li>
            </ol>
            <p>
              Think about language too. If your customers speak Gujarati at the counter, a Gujarati page can
              feel like home. Have a person write it. Automatic translation often sounds strange.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Freelancer, small studio or big company?',
      body: (
        <>
          <>
            <DataTable
              head={['Who builds it', 'Good when', 'Watch out for']}
              rows={[
                [
                  'Freelancer',
                  'Simple site, and you have the content ready',
                  'One person can fall sick, get busy or stop replying',
                ],
                [
                  'Small studio',
                  'You need design, words and code from one team',
                  'Ask who will be your daily contact',
                ],
                [
                  'Large IT company',
                  'Custom software, many user logins, long contracts',
                  'Small sites can get less attention',
                ],
                ['Do it yourself', 'Testing an idea', 'Your own time goes into it'],
              ]}
            />
            <p>
              Whoever you choose, ask to open two of their live sites on your own phone. It takes three
              minutes and tells you more than a portfolio PDF.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'How to compare two companies',
      body: (
        <>
          <>
            <p>
              Two proposals with the same title are often two different jobs. Put these questions to both:
            </p>
            <ol className="mt-3.5">
              <li>How many different page designs do I get?</li>
              <li>Who writes the content and who gives the photos?</li>
              <li>How many rounds of changes are included?</li>
              <li>Is it tested on a real phone with slow internet?</li>
              <li>Will Google Analytics and Search Console be connected?</li>
              <li>What happens if something breaks after one month?</li>
              <li>Who owns the domain, the files and the login?</li>
            </ol>
            <p>The company that answers all seven without looking away is usually the right one.</p>
            <Photo
              image="s_harshil"
              alt="Website of Dr. Harshil Shah, knee and hip surgeon"
              caption="Dr. Harshil Shah: a doctor’s site has one main job, which is to make booking a visit easy."
            />
          </>
        </>
      ),
    },
    {
      title: 'How long does it take?',
      body: (
        <>
          <p>
            A simple business website often takes a few weeks, and a store takes longer. That clock starts
            when your content, photos and logins are ready. If you want to launch before Diwali or a new
            season, start collecting content two months early.
          </p>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Which is the best website design company in Ahmedabad?',
      body: (
        <>
          The one whose live sites load fast on your phone, whose clients you can call, and who asks about
          your customers before showing you a theme.
        </>
      ),
    },
    {
      title: 'What does website maintenance include?',
      body: (
        <>
          Updates, backups, security, small text and photo changes, and a monthly check that forms and buttons
          still work.
        </>
      ),
    },
    {
      title: 'How do I choose a website design company in Ahmedabad?',
      body: (
        <>
          Open two or three of their live sites on your phone, ask who writes the content, check that the
          domain will be in your name, and get the yearly cost in writing.
        </>
      ),
    },
    {
      title: 'Is a one page website enough?',
      body: (
        <>
          Yes, for an event, one offer or one product. If you have several services, give each its own page so
          people can find it on Google.
        </>
      ),
    },
    {
      title: 'What should a small business website have?',
      body: (
        <>What you do, for whom and where, real photos, reviews, a tap to call number, WhatsApp and a map.</>
      ),
    },
    {
      title: 'Can I get a website for free?',
      body: (
        <>
          Free builders exist, but they usually show the builder’s name in your address or on your page. They
          are fine for a test, not for a business that wants customers from Google.
        </>
      ),
    },
  ],
  src: [],
  min: 6,
};
