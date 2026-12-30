import { DataTable, Photo } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'quick-commerce-and-marketplace-guide',
  im: 'c_unfold',
  c: 'qc',
  grp: 'D2C and commerce',
  sv: ['quick-commerce-marketing', 'd2c-marketing'],
  cat: 'Quick commerce',
  svc: ['/services/quick-commerce-marketing', 'See quick commerce marketing'],
  t: 'Quick commerce and marketplaces: how a Gujarat brand gets listed and gets picked',
  mt: 'Quick Commerce Marketing in Ahmedabad: Listing Guide',
  md: 'How to sell on quick commerce apps and marketplaces: which products fit, the photo that gets the tap, listing text, stock and ads.',
  alt: 'Unfold ready to eat dal makhani pack',
  s: 'Quick commerce works for things people need now or buy on a whim: food, care, gifts and refills. Getting listed is only half the work. The first photo, the title and steady stock decide if anyone picks you.',
  b: [
    {
      title: 'Is your product a fit?',
      body: (
        <>
          <>
            <DataTable
              head={['Good fit', 'Difficult fit']}
              rows={[
                ['Snacks, ready meals, drinks', 'Large furniture'],
                ['Face wash, baby care, supplements', 'Items that need long advice'],
                ['Festival gifts and pooja items', 'Made to order pieces'],
                ['Small packs people finish quickly', 'Products with very thin margins'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'The first photo does the selling',
      body: (
        <>
          <>
            <p>
              On a phone the pack is as big as a stamp. Show it straight, large and on a plain background. The
              name and flavour must be readable without zooming. Keep the lifestyle photo for the second
              place.
            </p>
            <Photo
              image="a_well"
              alt="WellScience supplement bottle with leaves and a glass of water"
              caption="A second photo can show use and feeling. The first one must show the pack."
            />
          </>
        </>
      ),
    },
    {
      title: 'Write the title for a hurried person',
      body: (
        <>
          <p>
            Brand, product, main benefit or flavour, size. In that order. Then five short points: what it is,
            who it is for, how to use it, what is inside and how to store it.
          </p>
        </>
      ),
    },
    {
      title: 'Stock is marketing',
      body: (
        <>
          <p>
            When you run out, the listing slips and your ad money is wasted. Start with a few areas of
            Ahmedabad and two or three products. Grow when you can refill on time.
          </p>
        </>
      ),
    },
    {
      title: 'Do not leave your own store',
      body: (
        <>
          <p>
            Apps bring speed, but you rarely learn who the buyer is. Keep your own website for combos, gifts
            and repeat orders, and put a small card in the pack that invites people there, where the
            platform’s rules allow it.
          </p>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Which is better, a marketplace or my own store?',
      body: (
        <>
          Use both for different jobs. Marketplaces bring reach. Your own store brings repeat buyers and data.
        </>
      ),
    },
    {
      title: 'Do quick commerce apps take new brands?',
      body: <>Many do, category by category. They look at your margin, documents, packaging and supply.</>,
    },
    {
      title: 'What does a quick commerce marketing agency do?',
      body: (
        <>Listings, photos, keywords, offers, ads inside the app and a monthly check of price and stock.</>
      ),
    },
  ],
  src: [],
  min: 2,
};
