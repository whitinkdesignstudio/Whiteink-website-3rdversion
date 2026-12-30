import { DataTable } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'whatsapp-automation-for-business',
  im: 'blog_whap-auto',
  c: 'wa',
  grp: 'Websites and technology',
  sv: ['whatsapp-automation', 'crm-development'],
  cat: 'WhatsApp automation',
  svc: ['/services/whatsapp-automation', 'See WhatsApp automation'],
  trend: 1,
  t: 'WhatsApp automation for Gujarat businesses: what to automate and what to keep human',
  mt: 'WhatsApp Automation Company in Ahmedabad: A Guide',
  md: 'How WhatsApp automation works for clinics, stores and events in Ahmedabad: welcome replies, lead questions, reminders, and when a person must take over.',
  alt: 'A mobile store with a WhatsApp button',
  s: 'WhatsApp automation replies to common questions at once, asks a new lead two or three things and then hands the chat to a person. Use it for speed. Keep people for advice, complaints and anything about health or money.',
  b: [
    {
      title: 'Why it matters here',
      body: (
        <>
          <p>
            In Gujarat, many buyers send “Hi” before they fill any form. If the answer comes the next morning,
            someone else has already replied. A good first reply takes one second and asks one useful
            question.
          </p>
        </>
      ),
    },
    {
      title: 'What to automate first',
      body: (
        <>
          <>
            <DataTable
              head={['Business', 'First message', 'Then']}
              rows={[
                ['Clinic', 'Which problem, and which day suits you?', 'Reception confirms the time'],
                ['Online store', 'Order status or product help?', 'Tracking link or a person'],
                ['Garba or event', 'Which date and how many passes?', 'Payment link and venue map'],
                ['School or academy', 'Which course and which city?', 'Brochure and a call'],
                ['B2B maker', 'Product, quantity, country?', 'Sales team gets the lead'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'A simple flow',
      body: (
        <>
          <ol>
            <li>Welcome in the customer’s language.</li>
            <li>Two questions, with buttons.</li>
            <li>One helpful answer: address, brochure or link.</li>
            <li>A clear line: “A person from our team will reply next.”</li>
            <li>The chat and the answers go into your CRM.</li>
          </ol>
        </>
      ),
    },
    {
      title: 'Keep these human',
      body: (
        <>
          <ul>
            <li>Medical questions</li>
            <li>Refunds and complaints</li>
            <li>Bargaining and custom orders</li>
            <li>Anyone who types “call me”</li>
          </ul>
        </>
      ),
    },
    {
      title: 'Stay on the right side of WhatsApp',
      body: (
        <>
          <p>
            Message people who agreed to hear from you. Let them stop with one word. Send updates that help,
            not a poster every day. Numbers that annoy people get reported, and a blocked number is hard to
            win back.
          </p>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Is WhatsApp automation the same as a chatbot?',
      body: (
        <>
          A chatbot is one part. Automation also covers reminders, order updates and sending leads to your
          CRM.
        </>
      ),
    },
    {
      title: 'Can it reply in Gujarati and Hindi?',
      body: <>Yes. Write the messages in the language your customers use. Have a person check them.</>,
    },
    {
      title: 'Will customers know it is automatic?',
      body: <>Tell them. People do not mind a quick automatic reply when a person follows.</>,
    },
  ],
  src: [],
  min: 2,
};
