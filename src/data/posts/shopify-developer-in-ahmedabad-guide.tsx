import { DataTable, Photo } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'shopify-developer-in-ahmedabad-guide',
  im: 'blog_shop',
  c: 'shop',
  grp: 'Websites and technology',
  sv: ['shopify-store-design'],
  cat: 'Shopify stores',
  svc: ['/services/shopify-store-design', 'See our Shopify service'],
  t: 'Shopify developer in Ahmedabad: how to build a store that people buy from',
  mt: 'Shopify Developer in Ahmedabad: Store Checklist | White Ink',
  md: 'What a Shopify developer in Ahmedabad should set up, the product page that sells, a launch checklist and how to choose between a theme and custom design.',
  alt: 'Felke Remedies online store on Shopify',
  s: 'A Shopify store sells when a buyer can answer five doubts without calling you: is it right for me, is it real, what is the size, when will it come and what if I do not like it. Build the product page around these, then the home page.',
  b: [
    {
      title: 'Start with the product page',
      body: (
        <>
          <p>
            Most ads send people straight to a product, not to your home page. Give that page your best photo,
            the main benefit in one line, size or quantity, delivery time, return rule and two or three real
            reviews.
          </p>
        </>
      ),
    },
    {
      title: 'Theme or custom design?',
      body: (
        <>
          <>
            <DataTable
              head={['Choose', 'When']}
              rows={[
                ['Ready theme', 'You have few products and want to test fast'],
                ['Theme with custom sections', 'You need your own look, with less building time'],
                ['Full custom design', 'Your product needs explaining, or rivals all look the same'],
              ]}
            />
          </>
        </>
      ),
    },
    {
      title: 'Set up before launch',
      body: (
        <>
          <ol>
            <li>Payments, including UPI and cash on delivery rules</li>
            <li>Shipping zones and pin code checks</li>
            <li>Taxes and invoices</li>
            <li>Pixel, Google Analytics and purchase tracking</li>
            <li>Order messages on WhatsApp and email</li>
            <li>Policies: shipping, returns, privacy</li>
            <li>One real order placed by you, from a phone</li>
          </ol>
        </>
      ),
    },
    {
      title: 'Speed on a phone',
      body: (
        <>
          <>
            <p>
              Large photos and too many apps slow a store down. Compress photos, remove apps you do not use
              and test on mobile data in a moving car. That is how your buyer sees it.
            </p>
            <Photo
              image="s_devi"
              alt="Devikrupa Kidswear Shopify store home page"
              caption="Devikrupa Kidswear: big, clear photos first, words second."
            />
          </>
        </>
      ),
    },
    {
      title: 'After launch',
      body: (
        <>
          <p>
            Watch three things every week: which product people open, where they leave and what they ask on
            WhatsApp. Each question is a line missing from your page.
          </p>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Can you redesign my existing Shopify store?',
      body: (
        <>Yes. We can keep your products, orders and addresses and change the design, speed and tracking.</>
      ),
    },
    {
      title: 'Is Shopify good for a small brand?',
      body: (
        <>
          It suits brands that want to sell soon without managing servers. For a store with unusual rules,
          custom code may fit better.
        </>
      ),
    },
    {
      title: 'How many products do I need to launch?',
      body: <>Five strong products with good photos are better than fifty weak ones.</>,
    },
  ],
  src: [],
  min: 2,
};
