import { DataTable } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'healthcare-marketing-guide-for-doctors',
  im: 'blog_healthcare',
  c: 'health',
  grp: 'Healthcare',
  sv: ['healthcare-marketing'],
  cat: 'Healthcare marketing',
  svc: ['/services/healthcare-marketing', 'See healthcare marketing'],
  trend: 1,
  t: 'Healthcare marketing in Ahmedabad: a guide for doctors, clinics, hospitals and pharma brands',
  mt: 'Healthcare Marketing in Ahmedabad for Doctors | White Ink',
  md: 'Healthcare marketing for doctors, hospitals, homeopathy clinics and pharma brands in Ahmedabad: website, reels, OPD ads, Google profile and what not to say.',
  alt: 'Dr. Reckeweg India campaign with a mother and a sleeping child',
  s: 'Healthcare marketing helps patients find the right doctor and feel safe before the first visit. Start with a clear website and Google profile, then short videos where the doctor explains one problem, then ads for a few treatments. Never promise a cure.',
  b: [
    {
      title: 'Patients search in a certain order',
      body: (
        <>
          <p>
            First the problem: “knee pain while climbing stairs”. Then the solution: “knee replacement”. Then
            the person: “knee surgeon near me”. Last, the name. A good plan has something useful at each of
            these four steps.
          </p>
        </>
      ),
    },
    {
      title: 'What works for each kind of practice',
      body: (
        <>
          <>
            <DataTable
              head={['You are', 'Start with', 'Then add']}
              rows={[
                [
                  'Surgeon',
                  'Website with one page per operation',
                  'Google Search ads and patient-friendly reels',
                ],
                [
                  'Child therapy centre',
                  'Videos that answer parents’ questions',
                  'Google profile and WhatsApp booking',
                ],
                ['Homeopathy clinic', 'Doctor on camera, one topic at a time', 'Articles and local SEO'],
                ['Hospital', 'Department pages and doctor profiles', 'OPD campaigns and health camps'],
                ['Pharma or remedy brand', 'Product education and store', 'Marketplaces and doctor material'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'Reels with a doctor: a simple format',
      body: (
        <>
          <>
            <ol>
              <li>Open with the patient’s question, in the patient’s words.</li>
              <li>Answer in one line.</li>
              <li>Explain with a hand, a model or a drawing.</li>
              <li>Say when to see a doctor.</li>
            </ol>
            <p>Forty seconds is enough. Hindi or Gujarati often feels closer than English.</p>
          </>
        </>
      ),
    },
    {
      title: 'What not to say',
      body: (
        <>
          <>
            <ul>
              <li>“Cure”, “guaranteed”, “100% safe”</li>
              <li>Before and after photos of patients without written consent</li>
              <li>Comparing yourself with another doctor</li>
              <li>Fear as a hook</li>
            </ul>
            <p>
              Medical advertising rules and ad platforms are both strict. Ask your council or a lawyer when
              you are unsure.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'Fix these before any campaign',
      body: (
        <>
          <p>
            The quiet things win. A phone number that can be tapped. A page that says the consulting hours. A
            quick reply on WhatsApp. Get these right first, then spend on ads.
          </p>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Which is the best healthcare marketing agency in Ahmedabad?',
      body: (
        <>
          Choose one with live work for doctors and hospitals, that knows medical ad rules and asks about
          patient privacy in the first meeting.
        </>
      ),
    },
    {
      title: 'Can doctors advertise in India?',
      body: (
        <>
          Doctors can share education and practice details, but there are limits on claims and promotion.
          Check the current rules of your medical council.
        </>
      ),
    },
    {
      title: 'Does a doctor need Instagram?',
      body: (
        <>
          It helps when parents or patients want to see how you explain things. If time is short, do the
          website and Google profile first.
        </>
      ),
    },
    {
      title: 'How do hospitals get more OPD visits online?',
      body: (
        <>
          Clear department pages, a fast way to book, a complete Google profile and ads for a few chosen
          problems.
        </>
      ),
    },
  ],
  src: [],
  min: 2,
};
