import { DataTable, Photo } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'app-portal-and-crm-development-guide',
  im: 'blog_app',
  c: 'app',
  grp: 'Websites and technology',
  sv: ['app-development', 'ui-ux-design', 'custom-portal-development', 'crm-development'],
  cat: 'Apps, portals and CRM',
  svc: ['/services/custom-portal-development', 'See portals and CRM'],
  t: 'App, portal or CRM? How to choose the right software for a growing business in Ahmedabad',
  mt: 'App, Portal and CRM Development in Ahmedabad: A Guide',
  md: 'When to build an app, a custom portal or a CRM, why UI UX design comes first, and the questions to ask an app development company in Ahmedabad.',
  alt: 'G Plus Events portal for garba and event tickets',
  s: 'Build an app when customers will use it every week. Build a portal when people need to log in and see their own work or orders. Build a CRM when leads are getting lost. Whichever you pick, design the screens before anyone writes code.',
  b: [
    {
      title: 'Which one do you need?',
      body: (
        <>
          <>
            <DataTable
              head={['Your problem', 'Build', 'Example']}
              rows={[
                ['Leads sit in five WhatsApp chats', 'CRM', 'Every enquiry in one list, with a reminder'],
                [
                  'Staff, vendors or members need logins',
                  'Custom portal',
                  'Attendance, bookings, documents, approvals',
                ],
                ['Customers come back every week', 'App', 'Classes, orders, health tracking'],
                ['People need to read and contact you', 'Website', 'You do not need software yet'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'UI UX design comes first',
      body: (
        <>
          <>
            <p>
              UI is how a screen looks. UX is how easily a person finishes the job. Draw the main path on
              paper: open, find, do, done. Then make a clickable prototype and give it to three people who
              have never seen it. Watch, and do not help. You will find most problems before a line of code
              exists.
            </p>
            <Photo
              image="m_vioniq"
              alt="Mobile screens of the Vioniq store"
              caption="Designing for the phone first keeps the important things on top."
            />
          </>
        </>
      ),
    },
    {
      title: 'What to write in your brief',
      body: (
        <>
          <ol>
            <li>Who will log in, and what may each person see?</li>
            <li>The three jobs they do every day</li>
            <li>Which tools it must talk to: website, WhatsApp, accounts</li>
            <li>What happens today on paper or in Excel</li>
            <li>Who will look after it after launch</li>
          </ol>
        </>
      ),
    },
    {
      title: 'Start small',
      body: (
        <>
          <p>
            Pick one job and make it work well for one team. A CRM that only catches leads and reminds people
            to call is already useful. Reports, offers and automation can come in the next round, when you
            know what people really use.
          </p>
        </>
      ),
    },
    {
      title: 'Questions for the developer',
      body: (
        <>
          <ul>
            <li>Will the code and the data belong to me?</li>
            <li>Where is the data kept, and who can open it?</li>
            <li>How are backups taken?</li>
            <li>Who fixes a problem on a Sunday?</li>
            <li>Can I add a feature later without starting again?</li>
          </ul>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Do I need an app or a website?',
      body: (
        <>
          If people visit once in a while, a website is enough. If they use it every week, think about an app.
        </>
      ),
    },
    {
      title: 'What is a custom portal?',
      body: <>A private website with logins, where each person sees their own tasks, orders or reports.</>,
    },
    {
      title: 'Can a CRM connect with my website and WhatsApp?',
      body: <>Yes. Website forms, ads and WhatsApp chats can all create a lead in the same list.</>,
    },
    {
      title: 'What does a UI UX design agency deliver?',
      body: (
        <>User flow, wireframes, final screens and a clickable prototype that developers can build from.</>
      ),
    },
  ],
  src: [],
  min: 3,
};
