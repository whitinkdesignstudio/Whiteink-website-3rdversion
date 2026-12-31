import { DataTable, Photo } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'packaging-design-guide',
  im: 'blog_pack',
  c: 'pack',
  grp: 'Branding and design',
  sv: ['packaging-design', 'stationery-design', 'printing-services'],
  cat: 'Packaging and print',
  svc: ['/services/packaging-design', 'See our packaging design service'],
  t: 'Packaging design in Ahmedabad: from the first box to stationery and final print',
  mt: 'Packaging Design Company in Ahmedabad: Box, Label, Print',
  md: 'A packaging design guide for brands in Ahmedabad: what goes on the pack, how to test it, matching stationery and a checklist before printing.',
  alt: 'Vioniq skincare range where each product has its own colour',
  s: 'Good packaging answers three questions in three seconds: what is it, who is it for and why this one. Design the pack for a phone screen first, then for the shelf. Print one sample before you print thousands.',
  b: [
    {
      title: 'Front of pack: keep four things',
      body: (
        <>
          <>
            <ol>
              <li>Brand name</li>
              <li>What the product is, in plain words</li>
              <li>One reason to choose it</li>
              <li>Quantity</li>
            </ol>
            <p>
              Everything else can go to the back. When the front carries ten claims, buyers remember none.
            </p>
          </>
        </>
      ),
    },
    {
      title: 'One colour, one job',
      body: (
        <>
          <>
            <p>
              For Vioniq, our own skincare brand, each step of the routine has its own colour. A buyer can
              find the right bottle with sleepy eyes. The colour is not decoration. It is a label.
            </p>
            <Photo
              image="c_unfold"
              alt="Unfold ready to eat dal makhani pack beside the served dish"
              caption="Unfold: the pack shows the bowl you will eat, not a factory photo."
            />
          </>
        </>
      ),
    },
    {
      title: 'Which pack for which product',
      body: (
        <>
          <>
            <DataTable
              head={['Product', 'Common pack', 'Check']}
              rows={[
                ['Perfume', 'Rigid box with insert', 'Does the bottle move when you shake it?'],
                ['Ready meals', 'Pouch or carton', 'Steam, seal and date panel'],
                ['Jewellery', 'Small box, message inside', 'How it feels when it opens'],
                ['Remedies and pharma', 'Carton with leaflet', 'Mandatory details and readable type'],
                ['Kidswear', 'Tag, pouch, thank you card', 'Size visible without opening'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'Stationery that matches',
      body: (
        <>
          <>
            <p>
              The visiting card, letterhead, bill book, prescription pad and ID card should look like they
              come from the same house as the box. Kore Exim Academy’s card looks like a shipping container.
              It tells you what the academy teaches before you read a word.
            </p>
            <Photo
              image="c_kore1"
              alt="Visiting card of Kore Exim Academy that looks like a shipping container"
              caption="A card that explains the business before anyone reads it."
            />
          </>
        </>
      ),
    },
    {
      title: 'Before you say yes to the printer',
      body: (
        <>
          <ul>
            <li>Die-line checked with a paper dummy</li>
            <li>Colours seen on the real paper, in daylight</li>
            <li>Barcode scanned from the sample</li>
            <li>Small text read by someone above fifty</li>
            <li>Mandatory details checked by the person responsible for them</li>
            <li>One box dropped, wetted and stacked</li>
          </ul>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'What does a packaging design company do?',
      body: (
        <>
          It plans the structure, designs the front and back, prepares print-ready files and checks the first
          sample with the printer.
        </>
      ),
    },
    {
      title: 'Do you also handle printing?',
      body: <>Yes. We can check proofs and work with printers for boxes, labels, brochures and stationery.</>,
    },
    {
      title: 'Can I use the same design for all sizes?',
      body: (
        <>
          The idea stays the same. The layout must change, because a small label cannot hold what a big box
          can.
        </>
      ),
    },
  ],
  src: [],
  min: 2,
};
