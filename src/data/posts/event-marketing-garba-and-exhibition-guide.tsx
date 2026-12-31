import { DataTable, Photo } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'event-marketing-garba-and-exhibition-guide',
  im: 'blog_event',
  c: 'event',
  grp: 'Events',
  sv: ['event-management'],
  cat: 'Event marketing',
  svc: ['/services/event-management', 'See event management'],
  t: 'Event marketing in Ahmedabad: garba nights, launches and exhibition stalls',
  mt: 'Event Management & Marketing in Ahmedabad: Garba to Stalls',
  md: 'Event marketing guide for Ahmedabad: a garba ticket plan, brand launch checklist and how to design an exhibition stall people walk into.',
  alt: 'Garba night at Genzatri inside an AC dome',
  s: 'Start telling people about an event eight weeks before it, and save your biggest push for the last three. Give one clear reason to come, make booking possible in under a minute, and film everything for next year.',
  b: [
    {
      title: 'A plan for a garba or a ticketed event',
      body: (
        <>
          <>
            <DataTable
              head={['When', 'What to do']}
              rows={[
                ['8 weeks before', 'Name, look, venue, date post, page with booking'],
                ['6 weeks', 'Artist news, early group passes'],
                ['3 weeks', 'Daily reels, creators, WhatsApp groups'],
                ['Last week', 'Parking, timing, entry rules, last passes'],
                ['Event days', 'Live reels the same night'],
                ['After', 'Thank you film and a list for next year'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'A stall people walk into',
      body: (
        <>
          <>
            <ol>
              <li>One big thing seen from the end of the hall</li>
              <li>What you sell, in five words, at eye level</li>
              <li>An open corner, with no table blocking the way</li>
              <li>Something to touch, smell or try</li>
              <li>One person whose only job is to say hello</li>
              <li>A quick way to save the visitor’s number, with permission</li>
            </ol>
            <Photo
              image="c_dishant3"
              alt="Dishant Ayurvedic pillar with a glowing round emblem at an exhibition"
              caption="Dishant Ayurvedic: a glowing emblem on a tall pillar works like a lighthouse."
            />
          </>
        </>
      ),
    },
    {
      title: 'Brand launch in one evening',
      body: (
        <>
          <p>
            Decide what guests should tell others on the way home. Build the evening around that one line: the
            invite, the stage, the product table, the photo corner. Everything else is catering.
          </p>
        </>
      ),
    },
    {
      title: 'Common misses',
      body: (
        <>
          <ul>
            <li>The venue map arrives on the last day</li>
            <li>The poster has eleven sponsors and no date</li>
            <li>Nobody is asked to film</li>
            <li>Visitor cards are collected and never called</li>
          </ul>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'When should garba promotion start?',
      body: <>About eight weeks before the first night, with the heaviest push in the last three weeks.</>,
    },
    {
      title: 'Do you design exhibition stalls?',
      body: <>Yes. We plan the look, panels, printing and the film or reel from the stall.</>,
    },
    {
      title: 'What does an event management company do?',
      body: <>Planning, branding, tickets or invites, stage and stall design, vendors and live coverage.</>,
    },
  ],
  src: [],
  min: 2,
};
