import { DataTable, Photo } from '../../components/ArticleParts';
import { type Post } from '../../types';
export const post: Post = {
  id: 'product-photography-in-ahmedabad-guide',
  im: 'blog_photo',
  c: 'photo',
  grp: 'Shoots and films',
  sv: ['product-photography', 'photoshoot'],
  cat: 'Product photography',
  svc: ['/services/product-photography', 'See product photography'],
  t: 'Product photography in Ahmedabad: plan a shoot that sells jewellery, skincare, food and clothes',
  mt: 'Product Photography in Ahmedabad: Shoot Planning Guide',
  md: 'Plan a product or model photoshoot in Ahmedabad: shot list, light, props, jewellery tips and the exact photo sizes for your website and marketplaces.',
  alt: 'Gold necklace and earrings set shot on black velvet with wine silk',
  s: 'A good product shoot starts with a shot list, not a camera. For each product plan one plain photo, one close-up, one in use and one that shows size. Good light and a clean background do more than expensive props.',
  b: [
    {
      title: 'The five photos every product needs',
      body: (
        <>
          <ol>
            <li>Plain background, straight view</li>
            <li>Close-up of the detail people pay for</li>
            <li>In use: on a hand, a shelf, a plate</li>
            <li>Size: beside something everyone knows</li>
            <li>What comes in the box</li>
          </ol>
        </>
      ),
    },
    {
      title: 'Different products, different light',
      body: (
        <>
          <>
            <DataTable
              head={['Product', 'Light and surface', 'Watch for']}
              rows={[
                ['Jewellery', 'Soft light, dark velvet or skin', 'Your own reflection in the metal'],
                ['Skincare', 'Bright, clean, a little shadow', 'Labels that look crooked'],
                ['Food', 'Side light, real steam if you can', 'Oil that dries under lights'],
                ['Clothes', 'Even light, model or flat lay', 'Colour that looks different on screen'],
                ['Glass and perfume', 'Light from behind', 'Fingerprints'],
              ]}
            />
            <Photo
              image="c_vaama4"
              alt="Diamond ring on a hand, photographed at an office desk"
              caption="Vaama Jewels: a real hand gives the size at once."
            />
          </>
        </>
      ),
    },
    {
      title: 'Model photoshoot or product only?',
      body: (
        <>
          <p>
            Use a model when fit, size or mood decides the sale: clothes, bridal sets, kidswear. Use
            product-only photos when the buyer compares details. Most stores need both. Get written consent
            from every model, and from parents for children.
          </p>
        </>
      ),
    },
    {
      title: 'Prepare the day before',
      body: (
        <>
          <ul>
            <li>Two clean pieces of each product</li>
            <li>Steamed clothes, polished metal</li>
            <li>Shot list printed, with one person ticking</li>
            <li>Props that match your brand colours</li>
            <li>Sizes needed for website, marketplace and reels</li>
          </ul>
        </>
      ),
    },
    {
      title: 'One shoot, one month of content',
      body: (
        <>
          <p>
            While the light is set, record ten short clips: turning, opening, wearing, pouring. The same day
            can fill your store, your ads and your Instagram.
          </p>
        </>
      ),
    },
  ],
  q: [
    {
      title: 'Which photo size do I need for my store?',
      body: (
        <>
          Square photos of about 2000 by 2000 pixels work for most stores. Keep a tall version for reels and
          stories.
        </>
      ),
    },
    {
      title: 'Can jewellery be shot at our showroom?',
      body: (
        <>Yes. A quiet corner, a table and controlled light are enough, and your pieces stay safe with you.</>
      ),
    },
    {
      title: 'How many products can be shot in a day?',
      body: (
        <>
          It depends on size, props and models. Plain photos go quickly. Styled photos need time for each
          frame.
        </>
      ),
    },
  ],
  src: [],
  min: 2,
};
