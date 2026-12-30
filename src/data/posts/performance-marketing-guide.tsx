import { DataTable, Photo } from '../../components/ArticleParts';
import { A } from '../../lib/links';
import { type Post } from '../../types';
export const post: Post = {
  id: 'performance-marketing-guide',
  c: 'perf',
  im: 'blog_perf',
  grp: 'Digital marketing',
  sv: ['performance-marketing'],
  trend: 1,
  cat: 'Performance marketing',
  svc: ['/services/performance-marketing', 'See how we run ads'],
  t: 'Performance marketing in Ahmedabad: meaning, examples and how to choose an agency',
  mt: 'Performance Marketing Agency in Ahmedabad: Meaning & Examples',
  md: 'What performance marketing means, how to know if your ads make profit, examples for Ahmedabad businesses and a 90-day plan for Google and Meta ads.',
  alt: 'Diamond ring on a hand, photographed for a jewellery post',
  s: 'Performance marketing is online advertising where you judge every rupee by a result, such as a lead, a booking or a sale. Google Ads and Meta Ads are the two most common places to run it. If you cannot count the result, it is not performance marketing.',
  b: [
    {
      title: 'Performance marketing with an example',
      body: (
        <>
          <>
            <p>
              Say you sell a perfume online. Think of the selling price as 100 parts. This is a made-up
              example, but the sums work the same way for a real brand.
            </p>
            <DataTable
              head={['Where it goes', 'Parts out of 100']}
              rows={[
                ['Product and packing', '33'],
                ['Delivery and payment fees', '10'],
                ['Left before ads', '57'],
                ['Ads to win the order', '42'],
                ['Left for you', '15'],
              ]}
              note="Example only. Put your own numbers in the same table."
            />
            <p>
              The one number to remember is <b>57</b>. If ads take less than that, they make money. If they
              take more, you lose on every order, even when the sales chart looks good.
            </p>
            <p>
              In ad language, spending 42 to sell 100 is a ROAS of about 2.4. This brand breaks even near
              1.75. The same “2x ROAS” can be good news for one brand and bad news for another with thin
              margins.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Performance marketing vs digital marketing',
      body: (
        <>
          <>
            <p>
              Digital marketing is the whole house: website, SEO, social media, email and ads. Performance
              marketing is one room in it, the paid part that is tied to a result.
            </p>
            <DataTable
              head={['Question', 'Performance marketing', 'SEO']}
              rows={[
                ['How soon can it bring enquiries?', 'Within days of going live', 'Usually months'],
                ['What do you pay for?', 'Clicks, views or actions', 'Work on pages, content and links'],
                ['What if you stop?', 'Enquiries stop too', 'Good pages can keep bringing visits'],
                [
                  'Best use',
                  'Launch, offer, season, quick test',
                  'Steady demand, trust, lower cost over time',
                ],
              ]}
            />
            <p>
              So which is better? For most young brands, both. Ads show which words and offers people respond
              to. SEO then builds pages around the ones that worked.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Why the cheapest lead is not always the best lead',
      body: (
        <>
          <>
            <p>
              Your city, offer and follow-up speed all change what a lead costs, so compare your own months,
              not someone else’s screenshot.{' '}
              <A
                className="text-gt font-semibold underline [text-underline-offset:3px]"
                href="https://www.exchange4media.com/marketing-news/2026inreview-why-an-indian-advertiser-would-pay-rs56-for-a-rs30-lead-161633.html"
              >
                Exchange4media wrote about one immigration account
              </A>{' '}
              where a form built to find likely customers cost almost twice as much per lead as a simple one.
            </p>
            <p>
              That can still be the better buy. If the simple form gives 10 customers from 100 leads, the
              other form only has to give about 19 to match it. That is why you should track paying customers,
              not only leads.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'How agencies work with you',
      body: (
        <>
          <>
            <DataTable
              head={['Way of working', 'Good to know']}
              rows={[
                ['Fixed monthly fee', 'Easy to plan. Ask what happens when your ad budget changes'],
                [
                  'Share of ad spend',
                  'The fee grows when you spend more. Ask how your interest is protected',
                ],
                ['Pay per lead', 'Sounds safe. Agree in writing what counts as a real lead'],
              ]}
            />
            <p>
              There are always two parts: what goes to Google or Meta for the ads, and what goes to the agency
              for planning, making and managing them. When you work out the result, count both. Many reports
              leave the second part out, and the number looks better than it is.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Google Ads or Meta Ads: where to start',
      body: (
        <>
          <>
            <ul>
              <li>
                <b>Start with Google Search</b> when people already look for you: “dentist near me”, “packers
                and movers”, “AC repair”.
              </li>
              <li>
                <b>Start with Meta</b> when people do not know they want it yet: a new perfume, a kids’ dress,
                a travel deal. A good photo or reel creates the wish.
              </li>
              <li>
                <b>Use both</b> when Meta brings attention and your brand name starts getting searched on
                Google.
              </li>
            </ul>
            <Photo
              image="s_vioniq"
              alt="Vioniq skincare website home page"
              caption="Vioniq, our own skincare brand. The page people land on must show the same product and promise as the ad."
            />
          </>
        </>
      ),
    },
    {
      title: 'Examples for Ahmedabad businesses',
      body: (
        <>
          <>
            <p>
              These are planning examples, not results. They show how the same idea changes from one business
              to the next.
            </p>
            <DataTable
              head={['Business', 'Best first ad', 'What to count']}
              rows={[
                [
                  'Knee surgeon',
                  'Google Search for the problem and the area',
                  'Booked visits, not form fills',
                ],
                [
                  'Jewellery showroom',
                  'Meta video of three pieces, before Dhanteras and wedding season',
                  'Store visits and WhatsApp chats',
                ],
                ['Dome garba', 'Meta and Instagram, heavier in the last three weeks', 'Passes sold a day'],
                ['Kidswear store', 'Meta catalogue ads to parents', 'Orders, then second orders'],
                ['Machine maker', 'Google Search in English, for product names and codes', 'Quotes sent'],
                [
                  'Travel agency',
                  'Meta for ideas, Google for “package from Ahmedabad”',
                  'Bookings and deposit paid',
                ],
              ]}
            />
            <p>
              Two local habits are worth planning for. First, many people send a WhatsApp message instead of
              filling a form, so count chats. Second, demand moves with the calendar: Uttarayan, wedding
              dates, Navratri, Diwali. Start your ads three to four weeks early, when fewer brands are
              shouting.
            </p>
            <Photo
              image="r_neck"
              alt="Gold and diamond necklace with matching earrings on a wooden table"
              caption="For jewellery, begin with the piece itself. Clear light and one plain background beat a busy poster."
            />
          </>
        </>
      ),
    },
    {
      title: 'A simple 90-day plan',
      body: (
        <>
          <>
            <DataTable
              head={['Days', 'What to do', 'What you should know at the end']}
              rows={[
                [
                  '1 to 15',
                  'Set up tracking, write the offer, make 6 to 10 ads',
                  'Every lead and chat is being counted',
                ],
                [
                  '16 to 45',
                  'Run small tests on two audiences and two messages',
                  'Which message brings the cheapest real enquiry',
                ],
                [
                  '46 to 75',
                  'Stop the weak ads, make new versions of the best one',
                  'Your steady cost per customer',
                ],
                [
                  '76 to 90',
                  'Raise the budget slowly, add people who visited before',
                  'Whether more money still brings the same quality',
                ],
              ]}
            />
            <p>
              Ninety days is long enough to learn and short enough to stop. If nobody can tell you the cost
              per customer on day 90, change something big: the offer, the page or the team.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Why ads fail, even good ones',
      body: (
        <>
          <ul>
            <li>
              <b>Slow follow-up.</b> The lead came at 11 am and the call went at 6 pm. By then three others
              had called.
            </li>
            <li>
              <b>The page does not match the ad.</b> The ad says “free check-up”, the page talks about the
              hospital’s history.
            </li>
            <li>
              <b>One creative for two months.</b> People stop seeing it.
            </li>
            <li>
              <b>Changing things every day.</b> The system never gets time to learn.
            </li>
            <li>
              <b>Counting likes.</b> Likes do not pay rent.
            </li>
            <li>
              <b>Health claims.</b> Words such as “cure” or “guaranteed” can get an ad stopped, and can break
              medical advertising rules.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: 'Seven steps before you spend',
      body: (
        <>
          <ol>
            <li>Work out your “left before ads” number, like 57 above.</li>
            <li>Set up tracking: Meta Pixel, GA4 and call or WhatsApp tracking.</li>
            <li>Test the page on a phone. Fill the form yourself.</li>
            <li>Write five to ten different opening lines for one product.</li>
            <li>Start small and change one thing at a time.</li>
            <li>Give the ads a couple of weeks to settle before you judge them.</li>
            <li>Call new leads quickly. A slow call can waste a good ad.</li>
          </ol>
        </>
      ),
    },
    {
      title: 'How to choose a performance marketing agency',
      body: (
        <>
          <>
            <p>Ask these five questions, and listen for plain answers:</p>
            <ul className="mt-3.5">
              <li>Whose name is the ad account in? It should be yours.</li>
              <li>Do I pay Google and Meta directly?</li>
              <li>What do you need to know about my margin?</li>
              <li>Who makes the photos and videos?</li>
              <li>Can I see a report that shows a bad month?</li>
            </ul>
            <p>Be careful with anyone who promises a fixed return before seeing your product.</p>
          </>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Which is the best performance marketing agency in Ahmedabad?',
      body: (
        <>
          There is no single best one. Pick the team that asks about your profit per order, keeps the ad
          account in your name and shows cost per customer, not only clicks. Speak to two or three before you
          decide.
        </>
      ),
    },
    {
      title: 'How much should I spend on Google Ads in Ahmedabad?',
      body: (
        <>
          Work backwards. Decide how many new customers you want, multiply by what you can afford to pay for
          each one, and start with a part of that as a test. A budget too small to bring 20 or 30 leads will
          not teach you much.
        </>
      ),
    },
    {
      title: 'What is an example of performance marketing?',
      body: (
        <>
          A clinic runs a Google ad for knee pain and pays per click. It then counts how many people booked a
          visit. The cost per booking tells it whether to spend more or stop.
        </>
      ),
    },
    {
      title: 'Which is better, SEO or performance marketing?',
      body: (
        <>
          Ads are faster and SEO lasts longer. If you need enquiries this month, start with ads. If you can
          wait, begin SEO alongside.
        </>
      ),
    },
    {
      title: 'Is performance marketing ATL or BTL?',
      body: (
        <>
          It is closer to BTL, because it targets chosen people and measures the response. TV and newspaper
          ads are ATL.
        </>
      ),
    },
    {
      title: 'What is the 3-3-3 rule in marketing?',
      body: (
        <>
          It is not one fixed rule. People use the name for different things, such as three messages for three
          audiences on three channels. Treat it as a planning trick, not a law.
        </>
      ),
    },
  ],
  src: [
    [
      'https://www.exchange4media.com/marketing-news/2026inreview-why-an-indian-advertiser-would-pay-rs56-for-a-rs30-lead-161633.html',
      'exchange4media: why the cheaper lead is not always better',
    ],
  ],
  min: 7,
};
