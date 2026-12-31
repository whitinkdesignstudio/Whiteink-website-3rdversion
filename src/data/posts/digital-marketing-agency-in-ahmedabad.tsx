import { DataTable, Photo } from '../../components/ArticleParts';
import { A } from '../../lib/links';
import { type Post } from '../../types';
export const post: Post = {
  id: 'digital-marketing-agency-in-ahmedabad',
  c: 'guide',
  im: 'blog_guide',
  grp: 'Digital marketing',
  sv: ['performance-marketing', 'social-media-marketing', 'seo'],
  trend: 1,
  cat: 'Ahmedabad guide',
  svc: ['/services', 'See what we do'],
  t: 'How to choose a digital marketing agency in Ahmedabad: questions, red flags and a scorecard',
  mt: 'Digital Marketing Agency in Ahmedabad: How to Choose (2027)',
  md: 'How to choose a digital marketing agency in Ahmedabad: what it should do in the first 90 days, 12 questions to ask, red flags and how to show up in Google and AI answers.',
  alt: 'White Ink team at work around a shared table in the Mithakhali office, Ahmedabad',
  s: 'To choose a digital marketing agency in Ahmedabad, fix one goal, shortlist three agencies, open their live work on your phone, and ask who will do your work and what they will count. Choose the team that asks the best questions about your buyers.',
  b: [
    {
      title: 'What does a digital marketing agency do?',
      body: (
        <>
          <>
            <p>
              A digital marketing company in Ahmedabad may do one of these jobs or all of them. Know which
              ones you need before you compare.
            </p>
            <DataTable
              head={['Service', 'What it does for you', 'You need it when']}
              rows={[
                [
                  <A href="/services/brand-development">Branding</A>,
                  'Gives you one clear look and voice',
                  'People confuse you with others',
                ],
                [
                  <A href="/services/website-design">Website design</A>,
                  'Answers doubts and brings calls',
                  'You send people a PDF or an Instagram page',
                ],
                [
                  <A href="/services/seo">SEO</A>,
                  'Helps people find you on Google and Maps',
                  'Buyers already search for what you sell',
                ],
                [
                  <A href="/services/social-media-marketing">Social media</A>,
                  'Keeps you in mind',
                  'People need to see your work often',
                ],
                [
                  <A href="/services/performance-marketing">Performance marketing</A>,
                  'Brings leads or orders you can count',
                  'You are ready to answer them quickly',
                ],
                [
                  <A href="/services/photoshoot">Shoots</A>,
                  'Gives all of the above something true to show',
                  'Your photos are from three years ago',
                ],
              ]}
            />
            <p>
              A creative marketing agency makes the idea. A performance marketing agency puts it in front of
              buyers and counts what happens. When both sit at one table, the ad and the page say the same
              thing.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Do you need an agency, a freelancer or your own team?',
      body: (
        <>
          <>
            <DataTable
              head={['Choice', 'Works well when', 'Weak point']}
              rows={[
                [
                  'Freelancer',
                  'You need one skill for a short time',
                  'No backup, and you must manage the plan',
                ],
                [
                  'Agency',
                  'You need design, content, ads and website to match',
                  'You share the team with other clients',
                ],
                [
                  'Own team',
                  'Marketing is daily work and you can train people',
                  'Salaries, leave and tools need a real plan',
                ],
                ['Mix', 'One person in your office, one agency outside', 'Needs one clear owner'],
              ]}
            />
            <p>
              Here is a useful rule. If you can explain the task in one line, hire a freelancer. If you can
              only explain the result you want, talk to an agency.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Match the agency to your business',
      body: (
        <>
          <>
            <p>
              Ahmedabad is not one market. A hospital, a textile exporter and a garba organiser need different
              skills, so ask for work close to yours.
            </p>
            <DataTable
              head={['Your field', 'Ask the agency about', 'Why']}
              rows={[
                [
                  'Doctors and hospitals',
                  'Medical advertising rules and patient privacy',
                  'One careless claim can get an ad stopped',
                ],
                [
                  'Jewellery',
                  'Close-up shoots and festival plans',
                  'People buy with their eyes, then with trust',
                ],
                [
                  'Pharma, chemicals, engineering',
                  'English product pages and export enquiries',
                  'The buyer may never visit Gujarat',
                ],
                ['Real estate', 'Lead quality and site visits', 'Cheap leads fill a sheet, not a flat'],
                [
                  'Clothing and D2C',
                  'Store, returns and repeat orders',
                  'First orders alone rarely make profit',
                ],
                ['Events and garba', 'Last three weeks before the date', 'That is when passes move'],
              ]}
            />
            <Photo
              image="r_stall"
              alt="Dishant Ayurvedic Suppliers stall at an exhibition"
              caption="A client of ours, Dishant Ayurvedic Suppliers, at an exhibition. For a supplier, the stall, the catalogue and the website should all say the same thing."
            />
          </>
        </>
      ),
    },
    {
      title: '12 questions to ask before you sign',
      body: (
        <>
          <>
            <ol>
              <li>Who will work on my account, by name?</li>
              <li>Can I see three live projects, and open them on my phone?</li>
              <li>Which one number will you improve first?</li>
              <li>What do you need from me every week?</li>
              <li>Whose name are the domain, ad account and page in?</li>
              <li>What is not included?</li>
              <li>How many changes do I get?</li>
              <li>What will the monthly report show?</li>
              <li>What did you do when a campaign went badly?</li>
              <li>Do you work with a direct rival of mine?</li>
              <li>How long is the contract, and how do I leave?</li>
              <li>
                What would you <em>not</em> spend my money on?
              </li>
            </ol>
            <p>
              The last question is the best one. A team that says yes to everything is selling. A team that
              tells you to wait on something is thinking.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Red flags',
      body: (
        <>
          <ul>
            <li>
              <b>“Number 1 on Google, guaranteed.”</b> Google’s own help page says you{' '}
              <A href="https://support.google.com/business/answer/7091?hl=en">
                cannot ask or pay for a better local ranking
              </A>
              .
            </li>
            <li>
              <b>No access.</b> They will not share the ad account or Search Console.
            </li>
            <li>
              <b>Only screenshots,</b> never a live link.
            </li>
            <li>
              <b>A plan before a question.</b> Nobody can plan for you without asking about your profit and
              your customers.
            </li>
            <li>
              <b>Thousands of new followers in a week.</b> Ask where they live.
            </li>
            <li>
              <b>One year, full payment, today only.</b> Good work does not expire tonight.
            </li>
          </ul>
        </>
      ),
    },
    {
      title: 'What should happen in the first 90 days?',
      body: (
        <>
          <>
            <DataTable
              head={['Time', 'The agency should', 'You should']}
              rows={[
                [
                  'Week 1 to 2',
                  'Study your numbers, rivals and customers. Fix tracking',
                  'Share access, photos and honest past results',
                ],
                [
                  'Week 3 to 4',
                  'Show one plan with dates and one main goal',
                  'Approve quickly, with one decision maker',
                ],
                [
                  'Month 2',
                  'Launch, test two or three messages, share early numbers',
                  'Answer leads fast and tell them which were good',
                ],
                ['Month 3', 'Stop what is weak, grow what works', 'Decide on facts, not on mood'],
              ]}
            />
            <p>
              Ads can bring enquiries in this period. SEO usually needs longer, because Google has to find,
              read and trust new pages.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'How local customers find you on Google Maps',
      body: (
        <>
          <>
            <p>
              For searches like “dentist near me”, Google mainly looks at three things: how well your profile
              matches the search, how far you are, and how well known you are. More good reviews can help with
              the last one. You cannot move your shop, so work on the other two:
            </p>
            <ol className="mt-3.5">
              <li>Pick the right main category in your Google Business Profile.</li>
              <li>Fill in every field: hours, services, area, photos.</li>
              <li>Keep your name, address and phone number the same everywhere.</li>
              <li>Ask happy customers for a review, and reply to each one.</li>
              <li>Add new photos every month.</li>
              <li>Give each main service its own page on your website.</li>
            </ol>
            <Photo
              image="o_out"
              alt="6th Avenue building in Mithakhali, Ahmedabad, where White Ink has its office"
              caption="6th Avenue, Mithakhali. A real photo of your building helps visitors find the door."
            />
          </>
        </>
      ),
    },
    {
      title: 'SEO, AEO and GEO in simple words',
      body: (
        <>
          <>
            <DataTable
              head={['Word', 'Meaning', 'What to do']}
              rows={[
                ['SEO', 'Being found in Google search', 'Useful pages, clear titles, fast site'],
                [
                  'AEO',
                  'Being the direct answer to a question',
                  'Ask the question as a heading, answer it in two lines, then explain',
                ],
                [
                  'GEO',
                  'Being named by AI tools such as ChatGPT or Google’s AI answers',
                  'Real facts, photos and a clear business identity',
                ],
              ]}
              note="AEO is answer engine optimisation. GEO is generative engine optimisation."
            />
            <p>
              Do not pay extra for magic files.{' '}
              <A
                className="text-gt font-semibold underline [text-underline-offset:3px]"
                href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
              >
                Google’s guide on AI search
              </A>{' '}
              says normal SEO is still the base, that it does not use special files such as llms.txt, and that
              original, up to date content matters. It also suggests keeping your Google Business Profile
              complete.
            </p>
            <p>
              A quick test: ask an AI tool “Which [your service] is good in [your area]?” If you are missing,
              check whether your website clearly says what you do, where, for whom and what makes you
              different.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'A scorecard to compare three agencies',
      body: (
        <>
          <>
            <p>
              Give each agency 0, 1 or 2 points for every line. Fill it in on the same day, while the meetings
              are fresh.
            </p>
            <DataTable
              head={['Check', '2 points if']}
              rows={[
                ['Understood my business', 'They repeated my problem better than I did'],
                ['Live work', 'I opened three real links and liked two'],
                ['People', 'I met the person who will do the work'],
                ['Numbers', 'They named one goal and how to count it'],
                ['Ownership', 'Accounts and files stay in my name'],
                ['Honesty', 'They told me what will not work'],
                ['Exit', 'I can leave with one month’s notice'],
              ]}
              note="14 is the best score. Below 8, keep looking."
            />
          </>
        </>
      ),
    },
    {
      title: 'Where White Ink fits',
      body: (
        <>
          <>
            <p>
              We should be open: we are an agency in Ahmedabad too, so read this guide with that in mind.
              White Ink started in 2018 and works from Mithakhali. We are a team of 16 who do branding,
              websites, social media, shoots and ads. We have worked with 70+ healthcare brands and also run
              our own skincare brand, Vioniq.
            </p>
            <p>
              We may not be right for you if you need only one poster, the cheapest option in the city or a
              promise of first place on Google. If you want a second opinion on a quote you already have, send
              it to us on WhatsApp. We will tell you which questions to ask.
            </p>
          </>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Which is the best digital marketing agency in Ahmedabad?',
      body: (
        <>
          There is no single best agency for everyone. The best one for you has live work in your field, names
          the people on your account, keeps everything in your name and tells you what it will count. Compare
          three with the scorecard above.
        </>
      ),
    },
    {
      title: 'What decides the size of a digital marketing plan?',
      body: (
        <>
          The number of services, how many reels and shoots you need, how many cities you sell in and how fast
          you want to grow. Share your goal and ask for a written scope.
        </>
      ),
    },
    {
      title: 'How long does digital marketing take to work?',
      body: (
        <>
          Ads can bring enquiries within days or weeks. SEO usually takes months. Judge ads after about 90
          days and SEO after six months or more.
        </>
      ),
    },
    {
      title: 'Is it better to hire an agency near me?',
      body: (
        <>
          Being near helps with shoots, shop visits and quick meetings. For ads and websites, skill matters
          more than distance.
        </>
      ),
    },
    {
      title: 'What does a digital marketing agency do?',
      body: (
        <>
          It helps people find you and contact you online, through a website, search, social media, ads,
          content and reports. Not every agency does all of these, so ask.
        </>
      ),
    },
    {
      title: 'How do I appear in ChatGPT or Google AI answers?',
      body: (
        <>
          Nobody can promise it. Publish clear pages with real facts, location and photos, keep your Google
          profile complete, and earn honest mentions and reviews.
        </>
      ),
    },
  ],
  src: [
    ['https://support.google.com/business/answer/7091?hl=en', 'Google: improve your local ranking'],
    [
      'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide',
      'Google: optimising for AI features in Search',
    ],
  ],
  min: 8,
};
