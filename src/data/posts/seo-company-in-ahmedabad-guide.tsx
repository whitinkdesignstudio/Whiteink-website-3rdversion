import { DataTable } from '../../components/ArticleParts';
import { A } from '../../lib/links';
import { type Post } from '../../types';
export const post: Post = {
  id: 'seo-company-in-ahmedabad-guide',
  im: 'blog_seo',
  c: 'seo',
  grp: 'Digital marketing',
  sv: ['seo', 'online-reputation-management'],
  cat: 'SEO, AEO and GEO',
  svc: ['/services/seo', 'See our SEO service'],
  trend: 1,
  t: 'SEO company in Ahmedabad: how to rank on Google, Maps and in AI answers',
  mt: 'SEO Company in Ahmedabad: Google, Maps and AI Answers | White Ink',
  md: 'What an SEO company in Ahmedabad should do each month, how local SEO, AEO and GEO work, and how reviews change what people see when they search your name.',
  alt: 'Hevert India website, built for search and for doctors',
  s: 'An SEO company helps people find you when they search, on Google, on Maps and in AI answers. The base is the same for all three: clear pages about one topic each, a complete Google Business Profile, a fast site and honest reviews.',
  b: [
    {
      title: 'SEO, AEO and GEO in one table',
      body: (
        <>
          <>
            <DataTable
              head={['Word', 'Where it shows', 'What helps']}
              rows={[
                ['SEO', 'Google results', 'One useful page for each service, clear titles, speed'],
                ['Local SEO', 'Google Maps', 'Right category, same address everywhere, reviews, photos'],
                ['AEO', 'Direct answers', 'A question as the heading, a two-line answer below it'],
                [
                  'GEO',
                  'ChatGPT, Gemini and other AI tools',
                  'Facts others can quote, and a clear business identity',
                ],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'What a month of SEO looks like',
      body: (
        <>
          <ol>
            <li>Fix what stops Google from reading the site.</li>
            <li>Match each keyword to one page, so pages do not fight each other.</li>
            <li>Write or improve two to four pages.</li>
            <li>Update the Google Business Profile with photos and answers.</li>
            <li>Earn a few honest links and reviews.</li>
            <li>Report: which searches grew, which pages brought calls.</li>
          </ol>
        </>
      ),
    },
    {
      title: 'How to pick keywords for Ahmedabad',
      body: (
        <>
          <>
            <p>
              Start with how people speak. “SEO company in Ahmedabad” is a search from someone comparing. “How
              to come first on Google Maps” is a search from someone learning. You need a page for the first
              and an article for the second.
            </p>
            <p>
              Areas matter too. A clinic in Bopal should say Bopal in its title and first line. A factory in
              Vatva should say what it makes and which countries it ships to.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Your name is also a keyword',
      body: (
        <>
          <p>
            Search your own business name today. What shows up is what every new customer sees before calling.
            Online reputation management means replying to each review, asking happy customers to write one,
            fixing wrong listings and publishing good pages that rank for your name. It never means buying
            reviews.
          </p>
        </>
      ),
    },
    {
      title: 'Warning signs',
      body: (
        <>
          <ul>
            <li>
              “First place, guaranteed.” Google says{' '}
              <A href="https://support.google.com/business/answer/7091?hl=en">
                nobody can pay for a better local ranking
              </A>
              .
            </li>
            <li>Hundreds of links in a week.</li>
            <li>The same page copied for twenty areas.</li>
            <li>No access to Search Console for you.</li>
          </ul>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'How long does SEO take?',
      body: <>Usually some months. Small fixes show early, new pages need time to be found and trusted.</>,
    },
    {
      title: 'How do I choose the best SEO company in Ahmedabad?',
      body: (
        <>
          Ask which pages they would change first on your site, and why. A clear answer tells you more than a
          ranking screenshot.
        </>
      ),
    },
    {
      title: 'How do I show up in ChatGPT answers?',
      body: (
        <>Nobody can promise it. Clear pages, real facts, reviews and mentions on other sites all help.</>
      ),
    },
    {
      title: 'Can bad reviews be removed?',
      body: (
        <>
          Only if they break Google’s rules. For the rest, a calm, helpful reply does more good than a fight.
        </>
      ),
    },
  ],
  src: [['https://support.google.com/business/answer/7091?hl=en', 'Google: improve your local ranking']],
  min: 3,
};
