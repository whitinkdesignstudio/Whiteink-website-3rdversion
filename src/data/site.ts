import {
  type GoogleReview,
  type Industry,
  type Pair,
  type Person,
  type Reel,
  type ServiceGroup,
  type ServiceLink,
  type Site,
  type Story,
  type VideoReview,
  type WorkGroup,
  type Year,
} from '../types';
// All words and lists of the site. Change them here, not in the pages.
// Words between *stars* in a heading turn gold. Every image name is a .webp file in public/img.

export const GROUPS: ServiceGroup[] = [
  {
    t: 'Branding',
    id: 'g-branding',
    i: 'brand',
    a: 'logo-design',
    s: 'Logo design, brand book, naming, stationery',
    l: 'Logo design|Logo redesign|Brand naming|Tagline writing|Brand strategy|Brand book|Brand guidelines|Rebranding|Visiting cards|Letterheads and stationery|Brand story|Company profile|Pitch deck design',
  },
  {
    t: 'Websites',
    id: 'g-websites',
    i: 'website',
    a: 'website-design',
    s: 'Shopify, WordPress, landing pages, speed fixes',
    l: 'Shopify stores|WordPress websites|Wix websites|Custom coded websites|Landing pages|Website redesign|UI and UX design|Website copywriting|Speed fixes|Website migration|Payment and shipping setup|Booking and form setup|Website care plans|Product page design',
  },
  {
    t: 'Performance marketing',
    id: 'g-performance',
    i: 'performance',
    a: 'performance-marketing',
    s: 'Meta ads, Google ads, tracking, reports',
    l: 'Meta ads|Instagram ads|Google Search ads|Google Shopping ads|YouTube ads|Performance Max|Lead generation ads|WhatsApp click ads|Retargeting|Ad creatives|Pixel and conversion tracking|Ad account audit|Weekly ad reports',
  },
  {
    t: 'Social media',
    id: 'g-social',
    i: 'social',
    a: 'social-media-marketing',
    s: 'Reels, calendars, influencers, community',
    l: 'Instagram management|Facebook management|LinkedIn management|Content calendars|Reels scripting|Reels editing|Carousel design|Festival posts|Influencer campaigns|Community replies|Personal branding|YouTube channel care|WhatsApp broadcasts',
  },
  {
    t: 'SEO and AI search',
    id: 'g-seo',
    i: 'seo',
    a: 'seo',
    s: 'Google, Maps and AI answers',
    l: 'SEO audit|Local SEO|Google Business Profile|Keyword research|On-page SEO|Technical SEO|Shopify SEO|Blog writing|Link building|AI search visibility|Schema markup|Review growth plan|Monthly SEO report',
  },
  {
    t: 'Packaging and print',
    id: 'g-packaging',
    i: 'packaging',
    a: 'packaging-design',
    s: 'Boxes, labels, catalogues, hoardings',
    l: 'Box packaging|Label design|Pouch design|Perfume packaging|Pharma packaging|Food packaging|Catalogues|Brochures|Flyers|Hoardings|Standees and banners|Menu design|Print file checks',
  },
  {
    t: 'Shoots and films',
    id: 'g-production',
    i: 'production',
    a: 'video-production',
    s: 'Product photos, reels, ad films',
    l: 'Product photography|Model shoots|Jewellery shoots|Food shoots|Catalogue shoots|Reel shoots|Ad films|AI video ads|Podcast shoots|Doctor videos|Testimonial films|Video editing|Motion graphics',
  },
  {
    t: 'Events and growth',
    id: 'g-events',
    i: 'events',
    a: 'event-management',
    s: 'Garba, launches, exhibitions, stalls',
    l: 'Garba event marketing|Brand launches|Exhibition stall design|Ticket sale campaigns|Event branding|Live event coverage|Artist promotions|Email marketing|WhatsApp automation|Quick commerce listing|Marketplace listing|Shopify email flows|Loyalty offers',
  },
];

export const CL: Industry[] = [
  [
    'Healthcare and pharma',
    'Hospitals, doctors, clinics and remedy brands.',
    'Zydus Hospitals:zydus:zydus-hospitals|Dr. Reckeweg India:reckeweg-india:dr-reckeweg-india|Hevert India:hevert:hevert-india|Dishant Ayurvedic:dishant:dishant-ayurvedic|Felke Remedies:felkeremedies:felke-remedies|Dr. Harshil Shah:Dr-Harshil-shah:dr-harshil-shah|Speciality Homeopathy:special-homeopathy:speciality-homeopathy|Womanhood Hospital:womanhood:womanhood-hospital|Setu Child Development:setucdc:setu-child-development|Happy Homeopathy:happy:happy-homeopathy|Ivotic Healthcare:ivotic:ivotic-healthcare|Nuvva Life:nuvva-life:nuvva-life|Niddan:niddan:niddan|Thekadi Homoeopathy:thekadi:thekadi-homoeopathy',
  ],
  [
    'Jewellery',
    'Fine, bridal and everyday jewellery.',
    'House of Pushpam:pushpam:house-of-pushpam|Ananta Jewels:ananta:ananta-jewels|Sriyaa Jewels:sriyaajewel:sriyaa-jewels|PM Aura Jewels:pmaurajewels:pm-aura-jewels|MISA Jewels:misajewels:misa-jewels|Anjalee Jewels::anjalee-jewels|Mangalsutra Bangles::mangalsutra-bangles|Inayat Jewels::inayat-jewels|Vaama Jewels:vaama:vaama-jewels',
  ],
  [
    'D2C beauty and wellness',
    'Brands that sell straight to the buyer.',
    'Wand Fragrance:wandfragrance:wand-fragrance|Vioniq:vioniq:vioniq|WellScience:wellscience:wellscience|Gut Too Good:guttoogood:gut-too-good|Dravyaveda:dravyaveda:dravyaveda',
  ],
  [
    'Fashion and kids',
    'Clothes, uniforms and kids stores.',
    'Devikrupa Kidswear:devikrupakidswear:devikrupa-kidswear|Mandap Ethnics:mandapethnics:mandap-ethnics|Goldden Mason:goldden-mason:goldden-mason|Arihant Uniform:arihant-uniform:arihant-uniform|Orange Idea:orangeidea:orange-idea',
  ],
  ['Food and gifting', 'Ready meals, flowers and cakes.', 'Unfold:unfold:unfold|Floson:floson:floson'],
  [
    'Travel',
    'Tours and holidays.',
    'Jainam Tours and Travels:jainam:jainam-tours|Bright Holidays:bright:bright-holidays',
  ],
  [
    'Events',
    'Garba nights, launches and play parks.',
    'Genzatri:genzatri:genzatri|G Plus Events:gplusevents:g-plus-events|HCCT:hcct:hcct|Premium Mandli:premium-mandli:premium-mandli|Astha Events:astha:astha-events|JumpX Vadodara:jumpx-vadodara:jumpx-vadodara',
  ],
  [
    'B2B and industry',
    'Engineers, makers and exporters.',
    'Airvion Engineers:airvionengineers:airvion-engineers|Celvion:celvion:celvion|SNG Eco India:sngecoindia:sng-eco-india|Sealwell Packaging:sealwellpackaging:sealwell-packaging|Kothari Impex:kothari:kothari-impex',
  ],
  [
    'Education and community',
    'Academies, schools and platforms.',
    'Kore Exim Academy:koreeximacademy:kore-exim-academy|Learn & Turn:learnandturn:learn-and-turn|Mystery Mentor:mystery-mentor:mystery-mentor|Samyak Pair:samyak:samyak-pair',
  ],
];

export const RING: Site[] = [
  ['s_vioniq', 'Vioniq', 'Skincare store', 'vioniq'],
  ['s_pmaura', 'PM Aura Jewels', 'Jewellery store', 'pm-aura-jewels'],
  ['s_felke', 'Felke Remedies', 'German remedies store', 'felke-remedies'],
  ['s_devi', 'Devikrupa Kidswear', 'Kidswear store', 'devikrupa-kidswear'],
  ['s_well', 'WellScience', 'Wellness store', 'wellscience'],
  ['s_harshil', 'Dr. Harshil Shah', 'Knee and hip surgeon website', 'dr-harshil-shah'],
];

export const REVS: VideoReview[] = [
  [
    'f_aakash',
    'Aakash Panchal',
    'Founder, Jainam Tours and Travels',
    'https://www.instagram.com/whiteinkdesignstudio/reel/DZFdNrwMrcS/',
  ],
  [
    'f_spec',
    'Dr. Ketan Patel',
    'Speciality Homeopathy',
    'https://www.instagram.com/whiteinkdesignstudio/reel/DZXc_ejMhMX/',
  ],
  [
    'f_kaushal',
    'Kaushal Shah',
    'Business developer',
    'https://www.instagram.com/whiteinkdesignstudio/reel/DYzbrAmpkSo/',
  ],
];

export const FAQ: Pair[] = [
  [
    'How do I choose the best marketing agency in Ahmedabad?',
    'Ask for live work in your own industry, who will work on your account, how results are tracked and what the fee includes. Then speak to two of their clients.',
  ],
  [
    'Are you a creative agency or a performance marketing agency?',
    'Both. The same team makes the idea, the design and the video, and then runs the Meta and Google ads.',
  ],
  [
    'Do you work with D2C brands?',
    'Yes. We handle packaging, shoots, Shopify stores and ads for D2C brands in beauty, perfume, wellness and fashion.',
  ],
  [
    'Which services does White Ink offer in Ahmedabad?',
    'Branding, logo and packaging design, website and Shopify design, SEO, social media, performance marketing, product shoots, video production and event marketing.',
  ],
  [
    'Do you work with clients outside Ahmedabad?',
    'Yes. We work with clients across India on calls and WhatsApp.',
  ],
];

export const SV: ServiceLink[] = [
  ['logo-design', 'Logo design', 'Brand', 'brand'],
  ['brand-development', 'Brand development', 'Brand', 'brand'],
  ['brand-marketing', 'Brand marketing', 'Brand', 'brand'],
  ['online-reputation-management', 'Online reputation management', 'Brand', 'seo'],
  ['performance-marketing', 'Performance marketing', 'Digital marketing', 'performance'],
  ['social-media-marketing', 'Social media marketing', 'Digital marketing', 'social'],
  ['seo', 'SEO', 'Digital marketing', 'seo'],
  ['influencer-marketing', 'Influencer marketing', 'Digital marketing', 'social'],
  ['d2c-marketing', 'D2C marketing', 'Digital marketing', 'packaging'],
  ['healthcare-marketing', 'Healthcare marketing', 'Digital marketing', 'seo'],
  ['quick-commerce-marketing', 'Quick commerce and marketplace', 'Digital marketing', 'performance'],
  ['packaging-design', 'Packaging design', 'Design and print', 'packaging'],
  ['stationery-design', 'Stationery design', 'Design and print', 'packaging'],
  ['printing-services', 'Printing services', 'Design and print', 'packaging'],
  ['website-design', 'Website design', 'Technology', 'website'],
  ['shopify-store-design', 'Shopify store design', 'Technology', 'website'],
  ['app-development', 'App development', 'Technology', 'website'],
  ['ui-ux-design', 'UI and UX design', 'Technology', 'website'],
  ['custom-portal-development', 'Custom portal development', 'Technology', 'website'],
  ['crm-development', 'CRM development', 'Technology', 'website'],
  ['whatsapp-automation', 'WhatsApp automation', 'Technology', 'social'],
  ['video-production', 'Video production', 'Production', 'production'],
  ['photoshoot', 'Photoshoot', 'Production', 'production'],
  ['product-photography', 'Product photography', 'Production', 'production'],
  ['ai-video-ads', 'AI video ads', 'Production', 'production'],
  ['podcast-shoot', 'Podcast shoot', 'Production', 'production'],
  ['event-management', 'Event management', 'Events', 'events'],
];

export const FOUNDERS: Person[] = [
  [
    'Forum Shah',
    'Co-founder and Creative Director',
    'team_mam.webp',
    'founder',
    'https://www.linkedin.com/in/forum-shah-a0615020b/',
  ],
  [
    'Sarthak Shah',
    'Co-founder, Performance Marketing',
    'team_sir.webp',
    'founder',
    'https://in.linkedin.com/in/sarthakscalingstrategist',
  ],
  [
    'Akshat Shah',
    'Co-founder and Tech Lead',
    'team_akshat.webp',
    'founder',
    'https://in.linkedin.com/in/akshat-shah-b8263b1ab',
  ],
];

export const TEAM: Person[] = [
  ['Abhishek', 'Website developer', 'team_abhishek.webp', 'dev'],
  ['Dev', 'Website developer', 'team_dev.webp', 'dev'],
  ['Dhruvik', 'Website developer', 'team_dhruvik.webp', 'dev'],
  ['Sapna', 'Figma designer', 'team_sapna.webp', 'figma'],
  ['Rakesh', 'Graphic designer', 'team_rakesh.webp', 'graphic'],
  ['Kashish Jain', 'Graphic designer', 'team_kashish_jain.webp', 'graphic'],
  ['Kashish Patel', 'Graphic designer', 'team_kashish_patel.webp', 'graphic'],
  ['Akhil', 'Video editor', 'team_akhil.webp', 'video'],
  ['Aditya', 'Video editor', '', 'video'],
  ['Aakash', 'Social media manager', 'team_aakash.webp', 'social'],
  ['Jiya', 'Social media manager', 'team_jiya.webp', 'social'],
  ['Kewal', 'SEO specialist', 'team_kewal.webp', 'seo'],
  ['Nikita', 'Performance marketing', 'team_nikita.webp', 'perf'],
];

export const TIMELINE: Year[] = [
  ['2018', 'Surat', 'We begin with two or three clients.', 0],
  ['2020', 'Covid', 'We almost shut down. Instead, we built two new sides to the business.', 0],
  ['2022', 'Ahmedabad', 'A new city and one coworking desk.', 2],
  ['2024', 'Our own office', 'We rent our first office.', 6],
  ['2025', 'A bigger office', 'More desks, more brands.', 10],
  ['Now', '6th Avenue', 'Design, code, films, SEO and ads at one table.', 16],
];

export const RULES: Pair[] = [
  ['The buyer first', 'We start with what the customer needs, not with what looks trendy.'],
  ['The right people', 'Every design speaks to one clear audience.'],
  ['Clean', 'If a thing does not help, it goes.'],
  ['A reason behind it', 'Each choice has a purpose you can ask us about.'],
];

export const SAY: string[] = [
  'We took the right decision.',
  'They always know what to deliver.',
  'They give more than they promise.',
  'They are open to new ideas.',
  'They know the trends, the policies and the rules.',
  'We learnt so much from them.',
];

export const NUMS: Pair[] = [
  ['200+', 'brands and clients'],
  ['8+', 'years of work'],
  ['50+', 'websites made'],
  ['50+', 'logos made'],
  ['40+', 'brands built'],
  ['70+', 'healthcare brands'],
  ['15+', 'D2C brands grown'],
  ['70+', 'social pages handled'],
  ['500+', 'product shoots'],
  ['30+', 'industries'],
  ['2', 'countries'],
  ['100+', 'services'],
];

export const GOOGLE: Pair = ['4.1', '18 Google reviews'];

export const BIGQ: Pair = [
  'White Ink understood our healthcare positioning from day one.',
  'Dr. Harshil Shah',
];

export const GREV: GoogleReview[] = [
  [
    'They successfully evolved our brand from a traditional B2B manufacturer into a vibrant B2C presence with fresh, innovative ideas.',
    'Hiral Master',
    'Dishant Ayurvedic',
  ],
  [
    'The final result exceeded my expectations, perfectly showcasing my strengths.',
    'Himani Ghiya',
    'Logo and cards',
  ],
  [
    'Pehle hamare page par engagement kam tha lekin ab gradually interaction increase hua hai.',
    'Harsh Patel',
    'Social media',
  ],
  [
    'Great service and right advice for any branding related projects. Highly recommend Mr Sarthak and his team.',
    'B M Paper Packaging',
    'Branding',
  ],
  [
    'Team ka response fast tha and ideas bhi creative the. Thoda timeline late hua tha but final work was very good.',
    'Heet Javiya',
    'Logo and social media',
  ],
  [
    'Team ka approach kaafi professional hai aur wo properly guide bhi karte hai ki business ke liye kya better rahega.',
    'Vivek Naliyadhara',
    'Digital marketing',
  ],
  ['Great quality, quick response, amazing designs and best service.', 'Riya Mangal', 'Visiting cards'],
  [
    'All the team members are very co-operative, humble & superb work quality they deliver.',
    'Saloni Shah',
    '',
  ],
  ['Best team to work with for your business growth very supportive', 'Harsh Pamecha', ''],
];

export const WORK: WorkGroup[] = [
  [
    'Our projects',
    'g3',
    '',
    [
      ['proj_vioniq', 'Vioniq', 'Our own skincare brand', '', '/clients/vioniq'],
      ['proj_dishant', 'Dishant Ayurvedic', 'From maker to consumer brand', '', '/clients/dishant-ayurvedic'],
      ['proj_genzatri', 'Genzatri', 'Garba event website', '', '/clients/genzatri'],
      ['proj_jainam', 'Jainam Tours and Travels', 'Bali brochure', '', '/clients/jainam-tours'],
      ['proj_harshil', 'Dr. Harshil Shah', 'Doctor website', '', '/clients/dr-harshil-shah'],
      ['proj_mandap', 'Mandap Ethnics', 'Menswear, from logo to store', '', '/clients/mandap-ethnics'],
      ['proj_devikrupa', 'Devikrupa Kidswear', 'Kidswear store', '', '/clients/devikrupa-kidswear'],
      ['proj_pmaura', 'PM Aura Jewels', 'Logo and jewellery store', '', '/clients/pm-aura-jewels'],
      ['Hevert Remedies Healthcare Still Life.webp', 'Felke Remedies', 'Online store', '', '/clients/felke-remedies'],
      ['proj_celvion', 'Celvion', 'Brand and website for exporters', '', '/clients/celvion'],
      ['WellScience GutReset Supplement Bottle.webp', 'WellScience', 'Wellness store', '', '/clients/wellscience'],
      ['proj_sealwell', 'Sealwell Packaging', 'A website in 96 hours', '', '/clients/sealwell-packaging'],
    ],
  ],
  [
    'Posts and ads',
    'reels',
    'One idea in every frame.',
    [
      ['c_reck1', 'Dr. Reckeweg India', 'First teeth', '', '/clients/dr-reckeweg-india'],
      ['c_setu1', 'Setu Child Development', 'Autistic Pride Day', '', '/clients/setu-child-development'],
      ['c_kore2', 'Kore Exim Academy', 'A post that teaches', '', '/clients/kore-exim-academy'],
      ['c_pushpam', 'House of Pushpam', 'Raksha Bandhan', '', '/clients/house-of-pushpam'],
      [
        'c_spec2',
        'Speciality Homeopathy',
        'A genetic report, made simple',
        '',
        '/clients/speciality-homeopathy',
      ],
      ['c_thekadi', 'Thekadi Homoeopathy', 'Night cream', '', '/clients/thekadi-homoeopathy'],
      ['c_mandap', 'Mandap Ethnics', 'Brother’s Day', '', '/clients/mandap-ethnics'],
      [
        'c_setu2',
        'Setu Child Development',
        'Learning Disability Week',
        '',
        '/clients/setu-child-development',
      ],
      ['c_spec1', 'Speciality Homeopathy', 'For parents', '', '/clients/speciality-homeopathy'],
      ['c_jainam', 'Jainam Tours and Travels', 'Brother’s Day', '', '/clients/jainam-tours'],
    ],
  ],
  [
    'Before and after',
    'g3',
    'The old look beside the new one.',
    [
      ['', 'Logo', 'Before and after', 'brand'],
      ['', 'Pack', 'Before and after', 'packaging'],
      ['', 'Website', 'Before and after', 'website'],
    ],
  ],
  [
    'From sketch to brand book',
    'g4',
    'Every logo starts on paper.',
    [
      ['sketch_1_first.webp', 'First sketch', 'Pencil on paper', 'brand'],
      ['sketch_2_versions.webp', 'Many versions', 'Variations, side by side', ''],
      ['sketch_3_final.webp', 'Final logo', 'White Ink', ''],
      ['sketch_4_card.webp', 'On a visiting card', 'White Ink', ''],
    ],
  ],
  [
    'Packaging and print',
    'g3',
    'On the shelf and in the hand.',
    [
      ['c_unfold', 'Unfold', 'Ready to eat pack', '', '/clients/unfold'],
      ['c_vioniq2', 'Vioniq', 'A colour for every step', '', '/clients/vioniq'],
      ['c_kore3', 'Kore Exim Academy', 'Brochure', '', '/clients/kore-exim-academy'],
    ],
  ],
  [
    'Photo shoots',
    'g4',
    'Real pieces, real light.',
    [
      ['c_vaama4', 'Vaama Jewels', 'Ring, on hand', '', '/clients/vaama-jewels'],
      ['c_pmaura3', 'PM Aura Jewels', 'Mangalsutra', '', '/clients/pm-aura-jewels'],
      ['c_pmaura2', 'PM Aura Jewels', 'Earrings', '', '/clients/pm-aura-jewels'],
      ['r_neck', 'Necklace and earrings', 'Jewellery'],
      ['b_social', 'Green stone bracelet', 'Jewellery'],
      ['r_flower', 'Flower ring', 'Jewellery'],
      ['r_sun', 'Sunflower ring', 'Jewellery'],
      ['', 'Behind the camera', 'On the shoot day', 'production'],
    ],
  ],
  [
    'Reel covers',
    'reels',
    'One thin headline, one short line.',
    [
      ['c_vaama1', 'Vaama Jewels', 'We bring the sparkle', '', '/clients/vaama-jewels'],
      ['c_vaama2', 'Vaama Jewels', 'Lab grown, made daily', '', '/clients/vaama-jewels'],
      ['c_vaama3', 'Vaama Jewels', 'Wear the ring', '', '/clients/vaama-jewels'],
      ['c_vaama5', 'Vaama Jewels', 'Power in work', '', '/clients/vaama-jewels'],
      ['c_vaama6', 'Vaama Jewels', 'Girls’ night', '', '/clients/vaama-jewels'],
    ],
  ],
  [
    'Client results',
    'g4',
    'Screens from the apps, with client names hidden.',
    [
      ['', 'Instagram reach', 'Insights screen', 'social'],
      ['', 'Instagram followers', 'Insights screen', 'social'],
      ['', 'Meta ads', 'Ad account screen', 'performance'],
      ['', 'Google ads', 'Ad account screen', 'performance'],
    ],
  ],
  [
    'Events and stalls',
    'g3',
    'Lights, passes and full grounds.',
    [
      ['c_dishant2', 'Dishant Ayurvedic', 'Exhibition stall', '', '/clients/dishant-ayurvedic'],
      ['v_mandli2', 'Premium Mandli', 'Garba, from above', '', '/clients/premium-mandli'],
      ['v_jumpx', 'JumpX', 'Inflatable park', '', '/clients/jumpx-vadodara'],
    ],
  ],
];

export const REELS: Reel[] = [
  ['v_wand', '2.9M', 'Wand Fragrance', 'wand-fragrance', 'A creator tries it in his car', 'DVdhP1jkkK4'],
  ['v_ananta', '2.4M', 'Ananta Jewels', 'ananta-jewels', 'The exhibition invite', 'DaxMlf_BBrT'],
  [
    'v_dishant',
    '1.2M',
    'Dishant Ayurvedic',
    'dishant-ayurvedic',
    'Satvik Food Fest, by a food creator',
    'DhXTVCjg-iX',
  ],
  ['v_jumpx', '1.2M', 'JumpX', 'jumpx-vadodara', 'One look from above', 'DgpedBQMNaN'],
  ['v_ananta2', '1.2M', 'Ananta Jewels', 'ananta-jewels', 'Bridal pieces, up close', 'DbDinUDB2aA'],
  [
    'v_harshil',
    '558K',
    'Dr. Harshil Shah',
    'dr-harshil-shah',
    'Knee pain, with Curis Hospitals',
    'Dd3vjTqsUEx',
  ],
  ['v_genz', '266K', 'Genzatri', 'genzatri', 'Why garba till sunrise?', 'DeYmDZDMKAX'],
  ['v_jainam', '227K', 'Jainam Tours', 'jainam-tours', 'Welcome to Kashmir', 'DNnISvIRaud'],
  ['v_mandap', '209K', 'Mandap Ethnics', 'mandap-ethnics', 'Is this price a scam?', 'Dg1eeHyutyl'],
  ['v_ivotic', '188K', 'Ivotic Healthcare', 'ivotic-healthcare', 'A new chapter begins', 'DWNrZA2knzT'],
  ['v_ketan', '172K', 'Dr. Ketan Patel', 'speciality-homeopathy', 'Autism, in simple Hindi', 'DeSA4MGMBKA'],
  ['v_jumpx2', '498K', 'JumpX', 'jumpx-vadodara', 'A family day out', 'DgiHx1SNKt8'],
  ['v_jumpx3', '331K', 'JumpX', 'jumpx-vadodara', 'Vadodara, are you ready?', 'DhcCrNWoXZp'],
  ['v_ananta3', '439K', 'Ananta Jewels', 'ananta-jewels', 'Thinking of 24K gold?', 'DZukjaUImQr'],
  ['v_genz2', '237K', 'Genzatri', 'genzatri', 'The AC dome news', 'Dd4MSwKgsED'],
  ['v_genz3', '105K', 'Genzatri', 'genzatri', 'A song that never stops', 'DeluEm3tTES'],
  ['v_jainam2', '140K', 'Jainam Tours', 'jainam-tours', 'Luxury stays, smaller budget', 'DbxO6vpgdhz'],
  ['v_ketan2', '112K', 'Dr. Ketan Patel', 'speciality-homeopathy', 'Why 120 days matter', 'Dbf0Bp_q3tJ'],
  ['v_ketan3', '72.8K', 'Dr. Ketan Patel', 'speciality-homeopathy', 'Food and behaviour', 'DX_7w_WjqIV'],
  ['v_ivotic2', '50.6K', 'Ivotic Healthcare', 'ivotic-healthcare', 'Three days to the expo', 'DXyEdMIoseq'],
  ['v_mandap2', '29K', 'Mandap Ethnics', 'mandap-ethnics', 'Navratri kurta', 'DdoOSt5Ig0a'],
  ['v_dishant2', '21.8K', 'Dishant Ayurvedic', 'dishant-ayurvedic', 'Last two days', 'DhfZjlpAgaP'],
  ['v_mandli', '49.4K', 'Premium Mandli', 'premium-mandli', 'When Vichudo plays', 'DeJmWVNjCbM'],
  ['v_mandli2', '', 'Premium Mandli', 'premium-mandli', 'The ninth night, from above', 'DPRY3C0iHBk'],
  ['v_vioniq2', '49.1K', 'Vioniq', 'vioniq', 'For oily skin', 'DfcMbF8Txhg'],
  ['v_vioniq', '15.6K', 'Vioniq', 'vioniq', 'Traffic in the bathroom', 'DfMmV08isqL'],
  ['v_bright', '43.7K', 'Bright Holidays', 'bright-holidays', 'Japan in bloom', 'DZ8MmoEkaeH'],
  ['v_nuvva', '', 'Nuvva Life', 'nuvva-life', 'Food you already have', 'DbDhNE3MjSb'],
  ['v_nuvva2', '', 'Nuvva Life', 'nuvva-life', 'What to eat first', 'DbQap-Kis_B'],
];

export const STACK: Story[] = [
  [
    'vioniq',
    'Vioniq',
    'vioniq',
    '#b4475f',
    'story_vioniq.webp',
    'Our own skincare brand. A colour for every step.',
    'Packaging|Store|Creators',
  ],
  [
    'zydus-hospitals',
    'Zydus Hospitals',
    'zydus',
    '#0a8a7c',
    'story_zydus.webp',
    'A hospital website that speaks like a calm doctor.',
    'Website|SEO|Ads',
  ],
  [
    'dr-reckeweg-india',
    'Dr. Reckeweg India',
    'reckeweg-india',
    '#c8161d',
    'story_reckeweg.webp',
    'German drops, explained in an Indian home.',
    'Google and Meta ads|Marketplaces|Print',
  ],
  [
    'jainam-tours',
    'Jainam Tours',
    'jainam',
    '#c08a2b',
    'story_jainam.webp',
    'A brochure that feels like a postcard.',
    'Website|AI films|Brochure',
  ],
  [
    'ananta-jewels',
    'Ananta Jewels',
    'ananta',
    '#a8792c',
    'story_ananta.webp',
    'Half sketch, half gold. The making is the story.',
    'Concept shoot|Influencers|Ads',
  ],
  [
    'hevert-india',
    'Hevert India',
    'hevert',
    '#1c5fa8',
    'story_hevert.webp',
    'A German name, introduced to India again.',
    'Brand book|Two stores|Doctor pitch',
  ],
  [
    'dishant-ayurvedic',
    'Dishant Ayurvedic',
    'dishant',
    '#5a7d1a',
    'story_dishant.webp',
    'From behind the label to the front of the shelf.',
    'Packaging|Stall|Podcasts',
  ],
  [
    'ivotic-healthcare',
    'Ivotic Healthcare',
    'ivotic',
    '#e2562c',
    'story_ivotic.webp',
    'The factory behind other people’s brands.',
    'Founder reels|Catalogue|Ads',
  ],
];

export const CI: Record<string, [image: string, line: string, colour: string]> = {
  'zydus-hospitals': ['c_zydus', 'A hospital website that speaks like a calm doctor', '#0a8a7c'],
  'dr-reckeweg-india': ['c_reck1', 'German drops, explained in an Indian home', '#c8161d'],
  'hevert-india': ['w_hevert', 'Bringing a German name back to India', '#1c5fa8'],
  'dishant-ayurvedic': ['c_dishant4', 'From behind the label to the front of the shelf', '#5a7d1a'],
  'felke-remedies': ['s_felke', 'Sell the relief, not a health lecture', '#2f7f4f'],
  'dr-harshil-shah': ['s_harshil', 'A surgeon people recognise before they need him', '#2b5c8a'],
  'speciality-homeopathy': ['c_spec1', 'For the parent who is still searching for answers', '#1f3f9c'],
  'womanhood-hospital': ['w_woman', 'From the first scan to the first cry', '#b8245f'],
  'setu-child-development': ['c_setu1', 'Setu means bridge. So we built one.', '#e07a00'],
  'happy-homeopathy': ['', 'A clinic website as clean as the clinic', '#3f9a6b'],
  'ivotic-healthcare': ['w_ivotic', 'The factory behind other people’s brands', '#e2562c'],
  'nuvva-life': ['v_nuvva', 'Good food advice, without the guilt', '#6b8e23'],
  niddan: ['', 'A place where doctors learn and families find them', '#1684d8'],
  'thekadi-homoeopathy': ['c_thekadi', 'Since 1987, now in a pump bottle', '#6d2b7a'],
  'house-of-pushpam': ['Burgundy Velvet Teardrop Earrings.webp', 'Fifty years of gold, ready for a Tuesday', '#7b1c2a'],
  'ananta-jewels': ['v_ananta', 'Half sketch, half gold', '#a8792c'],
  'sriyaa-jewels': ['w_sriyaa', 'Let the diamond do the talking', '#8a6d3b'],
  'pm-aura-jewels': ['c_pmaura1', 'A signature that turned into jewellery', '#a8587f'],
  'misa-jewels': ['w_misa', 'Hook them before the second bangle', '#5d1d4c'],
  'anjalee-jewels': ['', 'One festival, one big voice', '#b0702a'],
  'mangalsutra-bangles': ['', 'The jewellery a woman never takes off', '#8c2f1b'],
  'inayat-jewels': ['', 'A gift needs a story', '#9a7b2f'],
  'vaama-jewels': ['c_vaama4', 'Lab grown diamonds, but make them daily', '#2b355c'],
  'wand-fragrance': ['w_wand', 'Sell the smell, not the bottle', '#8a5a16'],
  vioniq: ['c_vioniq1', 'Our own brand, our own money on the line', '#b4475f'],
  wellscience: ['s_well', 'A supplement label you can actually read', '#24806b'],
  'gut-too-good': ['w_gut', 'An old remedy with a sense of humour', '#6f9a1f'],
  dravyaveda: ['', 'A leaf that grows out of a letter', '#2f5426'],
  'devikrupa-kidswear': ['s_devi', 'Clothes small enough to hold in one hand', '#c2417c'],
  'mandap-ethnics': ['w_mandap', 'An M that wears a safa', '#9a7d0a'],
  'goldden-mason': ['', 'Two Ds, on purpose', '#b58a1e'],
  'arihant-uniform': ['', 'Nobody posts about uniforms. We did.', '#2d4f86'],
  'orange-idea': ['w_orange', 'Big ideas for little people', '#ee6a1f'],
  unfold: ['c_unfold', 'Feeling dal makhani-ficent today', '#d9542b'],
  floson: ['w_floson', 'Flowers have a deadline', '#3f8f78'],
  'jainam-tours': ['c_bali', 'By travellers, for travellers', '#c08a2b'],
  'bright-holidays': ['w_bright', 'The place your friends have not posted yet', '#e8871e'],
  genzatri: ['w_genz', 'Navratri with the AC on', '#8a1f57'],
  'g-plus-events': ['w_gplus', 'What if finding an event felt like choosing a film?', '#d81f2a'],
  hcct: ['', 'When the hall is full before the lights go down', '#3a6ea5'],
  'premium-mandli': ['v_mandli', '62 days to fill one circle', '#9c2a1c'],
  'astha-events': ['w_astha', 'Three Navratris together', '#2f3f78'],
  'jumpx-vadodara': ['v_jumpx', 'You cannot explain a bounce. You have to show it.', '#6a1fb0'],
  'airvion-engineers': ['w_airvion', 'Making air visible in 45 seconds', '#1487b4'],
  celvion: ['w_celvion', 'A plate that began as sugarcane', '#5f7d3a'],
  'sng-eco-india': ['', 'Wood without the tree', '#3c8a3f'],
  'sealwell-packaging': ['w_sealwell', 'A pharma website in 96 hours', '#17496b'],
  'kothari-impex': ['w_kothari', 'Two companies, one stall, one flyer', '#3f56a6'],
  'kore-exim-academy': ['c_kore1', 'A visiting card shaped like a container', '#2f7d1c'],
  'learn-and-turn': ['', 'Jain values, played with both hands', '#d98a12'],
  'mystery-mentor': ['w_mystery', 'The customer who was never a customer', '#1f4fd0'],
  'samyak-pair': ['w_samyak', 'Because marriage needs less noise', '#b01e6b'],
};

export const SI: Record<string, string> = {
  'logo-design': 'spc_logo-design_01-main-logo-and-a-small-version spc_logo-design_02-black-white-and-one-colour-versions spc_logo-design_03-colours-and-fonts spc_logo-design_04-brand-book spc_logo-design_05-ai-pdf-svg-png-and-jpg-files',
  'brand-development': 'spc_brand-development_01-positioning-line spc_brand-development_02-brand-voice-guide spc_brand-development_03-logo-suite spc_brand-development_04-colours-and-fonts spc_brand-development_05-brand-book spc_brand-development_06-launch-templates',
  'brand-marketing': 'spc_brand-marketing_01-campaign-idea spc_brand-marketing_02-yearly-brand-calendar spc_brand-marketing_03-launch-films-and-creatives spc_brand-marketing_04-influencer-and-pr-list spc_brand-marketing_05-brand-search-report',
  'online-reputation-management': 'spc_online-reputation-management_01-reputation-audit spc_online-reputation-management_02-reply-templates spc_online-reputation-management_03-review-request-system spc_online-reputation-management_04-monthly-report',
  'performance-marketing': 'perf_meta_google perf_ad_creatives perf_landing_pages perf_tracking_reports b_web a_well',
  'social-media-marketing': 'spc_social-media-marketing_01-monthly-calendar spc_social-media-marketing_02-reels spc_social-media-marketing_03-carousels spc_social-media-marketing_04-statics spc_social-media-marketing_05-captions spc_social-media-marketing_06-stories spc_social-media-marketing_07-monthly-report',
  seo: 'seo_01_seo.webp seo_02_aeo.webp seo_03_geo.webp seo_04_sxo.webp seo_05_gmc.webp seo_06_gbp.webp',
  'influencer-marketing': 'spc_influencer-marketing_01-creator-list-by-city-and-topic spc_influencer-marketing_02-outreach-and-terms spc_influencer-marketing_03-briefs spc_influencer-marketing_04-posting-calendar spc_influencer-marketing_05-content-rights spc_influencer-marketing_06-report',
  'd2c-marketing': 'd2c_brand_pack d2c_product_shoot d2c_shopify_store d2c_launch_ads d2c_social_media d2c_influencers',
  'healthcare-marketing': 'spc_healthcare-marketing_01-doctor-branding spc_healthcare-marketing_02-hospital-campaigns spc_healthcare-marketing_03-safe-ad-copy spc_healthcare-marketing_04-google-maps spc_healthcare-marketing_05-remedy-brands spc_healthcare-marketing_06-patient-films',
  'quick-commerce-marketing': 'spc_quick-commerce-marketing_01-listing-titles-and-points spc_quick-commerce-marketing_02-photo-and-a-content spc_quick-commerce-marketing_03-category-and-keywords spc_quick-commerce-marketing_04-offer-planning spc_quick-commerce-marketing_05-marketplace-ads spc_quick-commerce-marketing_06-monthly-check',
  'packaging-design': 'spc_packaging-design_01-die-line-artwork spc_packaging-design_02-front-and-back-design spc_packaging-design_03-3d-mockups spc_packaging-design_04-all-sizes spc_packaging-design_05-print-ready-files',
  'stationery-design': 'spc_stationery-design_01-visiting-cards spc_stationery-design_02-letterhead spc_stationery-design_03-envelope spc_stationery-design_04-bill-book spc_stationery-design_05-prescription-pad spc_stationery-design_06-id-card spc_stationery-design_07-email-signature',
  'printing-services': 'spc_printing-services_01-printed-items spc_printing-services_02-proof spc_printing-services_03-delivery',
  'website-design': 'spc_website-design_01-sitemap spc_website-design_02-page-content spc_website-design_03-design spc_website-design_04-mobile-version spc_website-design_05-built-site spc_website-design_06-website-migration spc_website-design_07-seo-basics spc_website-design_08-training',
  'shopify-store-design': 'spc_shopify-store-design_01-theme-or-custom-design spc_shopify-store-design_02-product-pages spc_shopify-store-design_03-combos-and-offers spc_shopify-store-design_04-payments-and-shipping-setup spc_shopify-store-design_05-tracking spc_shopify-store-design_06-training-video',
  'app-development': 'spc_app-development_01-user-flow spc_app-development_02-app-design spc_app-development_03-android-and-iphone-app spc_app-development_04-admin-panel spc_app-development_05-store-listing',
  'ui-ux-design': 'spc_ui-ux-design_01-user-flow spc_ui-ux-design_02-wireframes spc_ui-ux-design_03-final-screens spc_ui-ux-design_04-components spc_ui-ux-design_05-clickable-prototype spc_ui-ux-design_06-developer-notes',
  'custom-portal-development': 'spc_custom-portal-development_01-portal-with-logins-and-roles spc_custom-portal-development_02-dashboard spc_custom-portal-development_03-reports spc_custom-portal-development_04-training spc_custom-portal-development_05-support',
  'crm-development': 'spc_crm-development_01-crm-setup spc_crm-development_02-lead-sources-joined spc_crm-development_03-follow-up-reminders spc_crm-development_04-whatsapp-and-email spc_crm-development_05-reports',
  'whatsapp-automation': 'spc_whatsapp-automation_01-welcome-and-faq-replies spc_whatsapp-automation_02-lead-questions spc_whatsapp-automation_03-appointment-or-order-updates spc_whatsapp-automation_04-follow-up-reminders spc_whatsapp-automation_05-handover-to-your-team spc_whatsapp-automation_06-simple-report',
  'video-production': 'spc_video-production_01-script spc_video-production_02-storyboard spc_video-production_03-shoot spc_video-production_04-edit spc_video-production_05-versions-for-reel-youtube-and-tv spc_video-production_06-subtitles',
  photoshoot: 'spc_photoshoot_01-mood-board spc_photoshoot_02-shot-list spc_photoshoot_03-edited-photos spc_photoshoot_04-sizes-for-web-and-print',
  'product-photography': 'spc_product-photography_01-white-background-set spc_product-photography_02-lifestyle-photos spc_product-photography_03-detail-shots spc_product-photography_04-info-images spc_product-photography_05-marketplace-sizes',
  'ai-video-ads': 'spc_ai-video-ads_01-script spc_ai-video-ads_02-storyboard spc_ai-video-ads_03-ai-shots spc_ai-video-ads_04-voice-and-music spc_ai-video-ads_05-edit-with-text-in-sync spc_ai-video-ads_06-sizes-for-each-platform',
  'podcast-shoot': 'spc_podcast-shoot_01-topic-and-question-list spc_podcast-shoot_02-two-or-three-camera-shoot spc_podcast-shoot_03-clean-sound spc_podcast-shoot_04-full-episode spc_podcast-shoot_05-short-clips spc_podcast-shoot_06-cover-images',
  'event-management': 'spc_event-management_01-event-plan spc_event-management_02-branding spc_event-management_03-tickets-or-invites spc_event-management_04-stage-and-stall-design spc_event-management_05-vendor-handling spc_event-management_06-live-coverage',
};

export const KW: Record<string, string> = {
  'logo-design':
    'Looking for a logo design company or logo designer in Ahmedabad? We design logos and brand books for clinics, jewellers, kidswear, food and export businesses across Gujarat.',
  'brand-development':
    'As a branding agency and brand identity company in Ahmedabad, we name, design and launch brands for startups, D2C founders, hospitals and manufacturers.',
  'brand-marketing':
    'A creative marketing agency in Ahmedabad for brands that already look good and now want to be remembered in Gujarat and across India.',
  'online-reputation-management':
    'Online reputation management in Ahmedabad for doctors, hospitals, travel companies and shops that live by their Google reviews.',
  'performance-marketing':
    'White Ink is a performance marketing company in Ahmedabad and a Meta ads and Google ads agency for D2C brands, jewellers, doctors, hospitals and events.',
  'social-media-marketing':
    'A social media management company in Ahmedabad for Instagram, Facebook and LinkedIn, with reels and shoots done by the same team.',
  seo: 'An SEO agency in Ahmedabad for local SEO, Google Maps, Shopify SEO, and for AEO and GEO, so that AI answers can find you too.',
  'influencer-marketing':
    'An influencer marketing agency in Ahmedabad that works with food, fashion, beauty and city creators across Gujarat and India.',
  'd2c-marketing':
    'White Ink is a D2C agency and ecommerce marketing agency in Ahmedabad for skincare, perfume, supplement, jewellery, kidswear and food brands.',
  'healthcare-marketing':
    'A digital marketing agency for doctors, hospitals, clinics, homeopathy, Ayurveda and pharma brands in Ahmedabad.',
  'quick-commerce-marketing':
    'Quick commerce and marketplace marketing for food, beauty, wellness and gifting brands from Ahmedabad and Gujarat.',
  'packaging-design':
    'A packaging design agency in Ahmedabad for skincare, perfume, food, pharma, jewellery and kidswear: box design, label design and pouch design.',
  'stationery-design':
    'Visiting card design, letterhead design and hospital stationery in Ahmedabad, matched to your logo and brand book.',
  'printing-services':
    'Printing services in Ahmedabad for brochures, catalogues, boxes, standees, hoardings and exhibition panels, with proofs checked by the designer.',
  'website-design':
    'A web design agency and website development company in Ahmedabad. 50+ websites made for hospitals, doctors, jewellers, travel, events and exporters.',
  'shopify-store-design':
    'Shopify experts in Ahmedabad for store design, redesign, speed, product pages and checkout, for D2C brands across India.',
  'app-development':
    'An app development company in Ahmedabad for Android and iPhone apps for events, academies, health and service businesses.',
  'ui-ux-design':
    'A UI UX design company in Ahmedabad for websites, apps, dashboards and portals, starting on the phone screen.',
  'custom-portal-development':
    'Custom portal and web application development in Ahmedabad for ticketing, members, vendors, staff and reports.',
  'crm-development':
    'CRM development in Ahmedabad that puts leads from your website, ads and WhatsApp into one list your team will really use.',
  'whatsapp-automation':
    'WhatsApp automation and chatbot setup in Ahmedabad for clinics, online stores, events, schools and B2B sales teams.',
  'video-production':
    'A video production house in Ahmedabad for reels, ad films, doctor videos, testimonials and product films.',
  photoshoot:
    'Model photoshoots, jewellery shoots, catalogue shoots and factory shoots in Ahmedabad, at your place or ours.',
  'product-photography':
    'A product photography studio in Ahmedabad for jewellery, skincare, perfume, food and kidswear, with sizes ready for Shopify and marketplaces.',
  'ai-video-ads':
    'AI video ads made in Ahmedabad for travel, D2C and local brands, with a human script, voice and edit.',
  'podcast-shoot':
    'Podcast shoot and video podcast editing in Ahmedabad for doctors, founders, teachers and exporters.',
  'event-management':
    'An event marketing agency and event branding company in Ahmedabad for garba, launches, exhibitions and stalls.',
};

export const GI: string[] = [
  'svc_branding.webp',
  'svc_websites.webp',
  'svc_performance.webp',
  'svc_social.webp',
  'svc_seo.webp',
  'svc_packaging.webp',
  'svc_production.webp',
  'svc_events.webp',
];

/** Set to false to hide the empty "Coming soon" places on the Work page. */
export const SHOW_EMPTY = true;
