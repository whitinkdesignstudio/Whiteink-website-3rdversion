import { BarChart, DataTable, Photo } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'brand-development-process',
  c: 'brand',
  im: 'blog_brand',
  grp: 'Branding and design',
  sv: ['brand-development', 'brand-marketing'],
  trend: 0,
  cat: 'Brand development',
  svc: ['/services/brand-development', 'See our branding service'],
  t: 'Brand development process: 7 steps and a guide for Ahmedabad founders',
  mt: 'Brand Development Process in 7 Steps | Branding Ahmedabad',
  md: 'The brand development process in 7 steps, with a real timeline, a name check, a launch checklist and ten lines to brief a branding agency in Ahmedabad.',
  alt: 'Dishant Ayurvedic Suppliers exhibition stall with the brand on every wall, counter and bag',
  s: 'Brand development is the work of deciding what your business stands for, then making its name, look and words show it everywhere. It has 7 steps: discover, study the market, choose a position, name it, design it, write the rules and launch.',
  b: [
    {
      title: 'Brand development is more than a logo',
      body: (
        <>
          <>
            <p>
              A logo is a signature. A brand is the reason people trust the letter. When a founder says “our
              branding is not working”, the logo is often fine. What is missing is a clear answer to one
              question: why should someone pick you?
            </p>
            <DataTable
              head={['Term', 'What it means']}
              rows={[
                ['Logo', 'The mark people recognise'],
                ['Brand identity', 'Logo, colours, fonts, photos and voice together'],
                ['Brand development', 'The full process of building and growing all of it'],
                ['Brand marketing', 'Telling people about it'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'The 7 steps',
      body: (
        <>
          <ol className="big">
            <li>
              <b>Discover.</b> Sit with the founder. Why did you start? Who buys today? What do they say when
              they thank you?
            </li>
            <li>
              <b>Study the market.</b> Put five rivals side by side. If all five use green leaves and the word
              “pure”, you know what to avoid.
            </li>
            <li>
              <b>Choose a position.</b> Write one line: “For [buyer], we are the [type of business] that [one
              promise].” If a rival could sign the same line, write it again.
            </li>
            <li>
              <b>Name and tagline.</b> Say it on a phone call. Can people spell it? Is the web address free?
              Is the trademark free?
            </li>
            <li>
              <b>Design the identity.</b> Logo, colours, fonts and photo style, tested on a shop board, a box
              and a WhatsApp photo.
            </li>
            <li>
              <b>Write the rules.</b> A brand book tells your printer, your designer and your next employee
              what to do.
            </li>
            <li>
              <b>Launch and look after it.</b> Change every place on the same day: website, Google profile,
              Instagram, packs and signboard.
            </li>
          </ol>
        </>
      ),
    },
    {
      title: 'See it on one stall',
      body: (
        <>
          <>
            <Photo
              image="r_stall"
              alt="Exhibition stall of Dishant Ayurvedic Suppliers with logo, wall pattern, shelves and bags"
              caption="The stall of Dishant Ayurvedic Suppliers, one of our clients."
            />
            <p>
              Look at this photo for five seconds and close your eyes. You will probably remember three
              things: the name, the blue-violet wall and the round emblem. That is what brand development is
              for. The same emblem sits on the front, the wall pattern repeats behind the shelves, and the
              green carry bags take the name out of the hall.
            </p>
            <p>
              Try the same test with your own shop. Take one photo from across the road. If you cannot tell
              what you sell and who you are, start there.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'How long does it take? A real timeline',
      body: (
        <>
          <>
            <p>
              Here is one pharmacy brand we worked on in October 2026, from the first set of logo ideas to the
              final files.
            </p>
            <BarChart
              title="One logo and brand book, day by day"
              rows={[
                ['Client picks two ideas', 0, 6, 'Day 1'],
                ['Colour options', 39, 50, 'Day 8 to 9'],
                ['Tagline chosen', 72, 78, 'Day 14'],
                ['Brand book and files', 94, 100, 'Day 19'],
              ]}
              note="White Ink project, 8 to 26 October 2026. Research before the first ideas is not counted."
            />
            <p>
              Part of that time was design, and part was feedback and choosing. Brands that name one final
              decision maker finish faster than brands where the whole family votes.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Check the name before you print anything',
      body: (
        <>
          <>
            <p>
              Search your name on the IP India trademark website before you order boxes or a signboard. A
              trademark lawyer can tell you which class you need.
            </p>
            <Photo
              image="b_d2c"
              alt="Gold ring on a white Vaama Jewellery box with a foil star mark"
              caption="Vaama Jewellery’s box, seen close. Test the mark on a real pack early. A thin line that looks lovely on a laptop can vanish in print."
            />
          </>
        </>
      ),
    },
    {
      title: 'Which level of branding do you need?',
      body: (
        <>
          <>
            <DataTable
              head={['What you buy', 'What you usually receive', 'Right for']}
              rows={[
                ['Logo only', 'One mark, few options, image files', 'A side business or a test'],
                [
                  'Logo with basics',
                  'Mark, colours, fonts, visiting card, letterhead',
                  'A new shop or clinic',
                ],
                [
                  'Brand identity',
                  'All of the above, plus brand book, social templates, signboard',
                  'A business planning to grow',
                ],
                [
                  'Full brand development',
                  'Research, position, name, identity, packaging, launch',
                  'A product brand or a serious rebrand',
                ],
              ]}
              note="Ask every agency which row their work belongs to."
            />
            <p>
              Before you pay, check that you will get the <b>editable vector files</b> (AI, EPS or SVG) and
              that the design belongs to you in writing. Without those, your signboard maker will redraw the
              logo, and it will never look the same again.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'How to brief a branding agency',
      body: (
        <>
          <>
            <p>A clear brief saves weeks. Copy these ten lines and fill them in. Short answers are fine.</p>
            <ol className="mt-3.5">
              <li>What do you sell, in one sentence a child can understand?</li>
              <li>Who buys it today? Who do you want next?</li>
              <li>Which three rivals do customers compare you with?</li>
              <li>Why do people choose you now?</li>
              <li>What do they complain about?</li>
              <li>Three brands you like, from any field, and why</li>
              <li>One thing you never want to look like</li>
              <li>Where will the brand appear first: shop board, box, app, stall?</li>
              <li>Which languages: English, Gujarati, Hindi?</li>
              <li>Who takes the final decision, and by which date?</li>
            </ol>
            <p>
              Question nine matters in Gujarat. A name that looks smart in English can read badly in Gujarati
              script. Test both on the same day.
            </p>
            <Photo
              image="r_box"
              alt="Vaama Jewellery ring box opened to show a line printed inside the lid"
              caption="Vaama Jewellery’s ring box. A line inside the lid is seen only by the person who opens it, which is why it feels personal."
            />
          </>
        </>
      ),
    },
    {
      title: 'Brand checklist before launch',
      body: (
        <>
          <ul>
            <li>Name searched on the IP India trademark site</li>
            <li>Web address and Instagram name booked</li>
            <li>Logo works in one colour and at the size of a fingernail</li>
            <li>Colours written as codes for print and screen</li>
            <li>One box, one card and one post printed and checked in daylight</li>
            <li>Google Business Profile, website and Instagram changed on the same day</li>
            <li>Staff can say what the brand does in one line</li>
          </ul>
        </>
      ),
    },
    {
      title: 'Four brand development strategies',
      body: (
        <>
          <>
            <ul>
              <li>
                <b>New product, same name.</b> A soap brand adds a shampoo.
              </li>
              <li>
                <b>New name, new buyer.</b> A wholesale maker starts a separate brand for homes.
              </li>
              <li>
                <b>Refresh.</b> Same name, cleaner look. Good when people still like you but you look old.
              </li>
              <li>
                <b>Rebrand.</b> New name or new promise. Only when the old one is holding you back.
              </li>
            </ul>
            <p>
              Most small businesses that ask for a rebrand need a refresh. It is quicker and keeps the memory
              you have already built.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Mistakes to avoid',
      body: (
        <>
          <ul>
            <li>Choosing a logo by vote in the family group</li>
            <li>Copying the leader’s colours, so buyers remember the leader</li>
            <li>Printing 10,000 boxes before testing one</li>
            <li>Five fonts in one brochure</li>
            <li>A new logo on Instagram and the old one on the bill book</li>
          </ul>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Which is the best branding agency in Ahmedabad?',
      body: (
        <>
          The one that can show a brand from first sketch to finished box, and explain each choice. Meet the
          designer, not only the salesperson.
        </>
      ),
    },
    {
      title: 'How do I choose a branding agency in Ahmedabad?',
      body: (
        <>
          Ask to see one brand they built from name to finished box or signboard. Then ask why they made each
          choice. Good teams explain the reason before the colour.
        </>
      ),
    },
    {
      title: 'What are the 5 steps of brand building?',
      body: (
        <>
          A short version is: know your buyer, choose one promise, design the identity, use it everywhere and
          keep checking it. The 7 steps above split these into smaller jobs.
        </>
      ),
    },
    {
      title: 'What is the difference between branding and brand development?',
      body: (
        <>
          People use both words for the same thing. Branding often means the design work. Brand development
          also covers research, position, launch and care.
        </>
      ),
    },
    {
      title: 'How long does brand development take?',
      body: (
        <>
          A logo and a short brand book can take a few weeks. Naming, packaging and a launch need longer. One
          final decision maker saves the most time.
        </>
      ),
    },
    {
      title: 'Can a small business do this alone?',
      body: <>Yes, steps 1 to 3 need honesty more than money. Get help for the design and the trademark.</>,
    },
  ],
  src: [],
  min: 7,
};
