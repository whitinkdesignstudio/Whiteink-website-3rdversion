import { DataTable } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'logo-design-company-in-ahmedabad',
  im: 'c_vaama_logo',
  c: 'logo',
  grp: 'Branding and design',
  sv: ['logo-design', 'brand-marketing'],
  cat: 'Logo design',
  svc: ['/services/logo-design', 'See our logo design service'],
  t: 'Logo design company in Ahmedabad: how a good logo is made and how to judge one',
  mt: 'Logo Design Company in Ahmedabad: A Simple Guide | White Ink',
  md: 'How a logo design company in Ahmedabad works, five tests for a good logo, the files you must receive and how brand marketing makes people remember it.',
  alt: 'Vaama Jewellery logo shown in six versions, light and dark',
  s: 'A good logo is simple, works at the size of a fingernail and still looks like you in one colour. When you choose a logo design company in Ahmedabad, ask to see the sketches behind a finished logo, and check that the editable files will be yours.',
  b: [
    {
      title: 'What a logo has to do',
      body: (
        <>
          <p>
            A logo does not explain your business. It helps people recognise you the second time. The
            signboard, the WhatsApp photo, the bill and the box all carry it, so it must hold up in all four
            places.
          </p>
        </>
      ),
    },
    {
      title: 'How we make one',
      body: (
        <>
          <ol>
            <li>
              <b>Listen.</b> Who buys, who else sells the same thing, and where the logo will be seen first.
            </li>
            <li>
              <b>Sketch.</b> Many small drawings on paper. Most are thrown away.
            </li>
            <li>
              <b>Choose.</b> Two or three ideas go to the screen in black and white. Colour comes later,
              because colour hides weak shapes.
            </li>
            <li>
              <b>Test.</b> On a shop board, a phone and a stamp.
            </li>
            <li>
              <b>Finish.</b> Colours, fonts and rules in a brand book.
            </li>
          </ol>
        </>
      ),
    },
    {
      title: 'Five tests you can do in five minutes',
      body: (
        <>
          <>
            <DataTable
              head={['Test', 'What to look for']}
              rows={[
                ['Make it tiny', 'Can you still read it at the size of a fingernail?'],
                ['Remove the colour', 'Does it work in plain black?'],
                ['Show it for three seconds', 'Can a friend draw the main shape after that?'],
                ['Put it beside rivals', 'Does it look like a cousin of any of them?'],
                ['Read it in Gujarati', 'Does the name also work in Gujarati script?'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'Files to ask for',
      body: (
        <>
          <>
            <ul>
              <li>Vector files: AI, EPS or SVG</li>
              <li>PDF for the printer</li>
              <li>PNG with a clear background</li>
              <li>One-colour and white versions</li>
              <li>Colour codes and font names</li>
            </ul>
            <p>Without vector files, the signboard maker will redraw your logo by eye.</p>
          </>
        </>
      ),
    },
    {
      title: 'After the logo: brand marketing',
      body: (
        <>
          <p>
            A new logo is a promise that nobody has heard yet. Brand marketing is how they hear it: one
            campaign idea, repeated for months, in the same colours and voice. If you change the look every
            festival, people never get the chance to remember it.
          </p>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'How do I choose a logo design company in Ahmedabad?',
      body: (
        <>
          Look at three finished logos and ask why each one looks the way it does. A good team explains the
          reason before the colour.
        </>
      ),
    },
    {
      title: 'How many logo options should I get?',
      body: <>Two or three strong ideas are better than ten weak ones. Ask for the thinking behind each.</>,
    },
    {
      title: 'Do I need a brand book for a small business?',
      body: <>A short one, yes. Even four pages keep your printer, designer and staff on the same look.</>,
    },
  ],
  src: [],
  min: 3,
};
