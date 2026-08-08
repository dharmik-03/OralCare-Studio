const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

export const blogPosts = [
  {
    slug: 'how-often-should-you-visit-a-dentist',
    title: 'How Often Should You Visit a Dentist?',
    category: 'General Dentistry',
    readTime: '4 min read',
    date: 'July 2026',
    excerpt:
      'Twice a year is the usual answer, but your ideal schedule depends on your personal risk. Here is how to decide what is right for you.',
    image: 'https://i.pinimg.com/1200x/11/57/21/11572193e93c00ff885a5ebe79470edc.jpg',
    content: [
      { h: 'The short answer', p: 'For most healthy adults and children, a dental check-up every six months is a sensible baseline. It keeps small issues small, and gives you a professional clean that brushing cannot match.' },
      { h: 'Why the interval varies', p: 'If you have gum disease, diabetes, a history of many cavities or heavy build-up, your dentist may see you every three or four months. People with very stable oral health might stretch that to a year.' },
      { h: 'Signs you should come sooner', p: 'Do not wait for the six-month mark if you notice toothache, bleeding gums, bad breath, sensitivity or a new chip. Catching these early almost always means simpler and cheaper care.' },
    ],
  },
  {
    slug: '5-habits-that-protect-your-teeth',
    title: '5 Simple Habits That Protect Your Teeth',
    category: 'Oral Hygiene',
    read: '5 min read',
    date: 'June 2026',
    excerpt:
      'You do not need elaborate routines. A few consistent habits do more for your teeth than any fancy product.',

    image: img('photo-1588776814546-1ffcf47267a5'),
    content: [
      { h: '1. Brush twice a day without rushing', p: 'Two minutes, morning and night, with a soft brush and fluoride toothpaste. Add or electric or manual — what matters is consistent and thorough technique, especially at the gum line.' },
      { h: '2. Floss before bed', p: 'Floss removes what the brush leaves between teeth. Interdental brushes are a great alternative if floss feels awkward.' },
      { h: '3. Drink water, rinse after meals', p: 'Water washes away sugars and acids and keeps your saliva flowing, which is your mouth own natural defence.' },
      { h: '4. Make dairy and fibre your friends', p: 'Cheese, milk and crunchy fruit and vegetables encourage saliva, which neutralises acids and protects enamel.' },
      { h: '5. Keep sugar to mealtimes, not all day', p: 'Sipping sugary drinks continuously gives bacteria a constant food supply. Save those moments for mealtimes.' },
    ],
  },
  {
    slug: 'root-canal-treatment-what-to-expect',
    title: 'Root Canal Treatment: What to Expect',
    category: 'Treatments',
    read: '6 min read',
    date: 'June 2026',
    excerpt:
      'The thought of a root canal is scarier than the procedure itself. Here is a plain-language walkthrough of the appointment.',

    image: 'https://i.pinimg.com/736x/3c/11/d4/3c11d47b3b4f27d7943f8510dae6990a.jpg',
    content: [
      { h: 'Why the tooth needs treatment', p: 'Deep decay can reach the pulp inside the tooth, where the nerve and blood vessels live. It becomes painful and can form an abscess. Root canal treatment removes those infected contents and saves the tooth.' },
      { h: 'The appointment itself', p: 'We numb the area thoroughly, isolate the tooth and work in a clean, quiet zone. You will feel pressure but typically no pain. Many patients are surprised how straightforward it feels.' },
      { h: 'After the treatment', p: 'A crown is placed later to protect the treated tooth. You will bite normally after, and the tooth, with the crown, works just like a natural tooth.' },
    ],
  },
  {
    slug: 'are-dental-implants-worth-it',
    title: 'Are Dental Implants Worth It?',
    category: 'Treatments',
    read: '6 min read',
    date: 'May 2026',
    excerpt:
      'Implants cost more upfront than other options. What you actually get for that cost — and when they are genuinely the right choice.',

    image: 'https://i.pinimg.com/736x/0a/8b/c4/0a8bc4409a58be558c29f1950fd8d068.jpg',
    content: [
      { h: 'What you are paying for', p: 'An implant is the only option that replaces the root as well as the crown. That preserves bone, protects your remaining teeth and behaves like a natural tooth when you chew.' },
      { h: 'How it compares', p: 'Bridges require preparing adjacent healthy teeth. Dentures are removable and can feel loose over time. Implants stand alone but cost more per tooth, upfront.' },
      { h: 'Who it is best for', p: 'If you are in stable health, have enough bone and want the most permanent solution, worth the investment. A consultation and CT scan will tell you if you are a candidate.' },
    ],
  },
  {
    slug: 'how-professional-teeth-whitening-works',
    title: 'How Professional Teeth Whitening Works',
    category: 'Cosmetic',
    read: '4 min read',
    date: 'April 2026',
    excerpt:
      'A safe, professional whitening is more than just bleach. Heres what happens in the chair and why the clinic-setting approach is best.',

    image: 'https://i.pinimg.com/736x/e7/cd/9d/e7cd9d1824c9b52aa43ecd19b700c00b.jpg',
    content: [
      { h: 'What causes staining', p: 'Coffee, tea, tobacco and other everyday foods build a thin film. Deep internal stains can also come from age and some medicines.' },
      { h: 'How the gel works', p: 'A peroxide-based gel is put on the teeth and, in our clinic, carefully controlled. It breaks down the colour molecules that cause the tea, gently lifting your natural shade.' },
      { h: 'Why professional is different', p: 'We protect your gums, use enamel-safe protocols and adjust the strength to your sensitivity. The result is predictable and far gentler than DIY kits.' },
      { h: 'Caring for the results', p: 'Results last months to a year with regular hygiene. Cutting back on the dark drinks and brushing well keeps them bright longer.' },
    ],
  },
  {
    slug: 'braces-vs-clear-aligners',
    title: 'Braces vs Clear Aligners: Which Is Right?',
    category: 'Orthodontics',
    read: '6 min read',
    date: 'March 2026',
    excerpt:
      'Both straighten the same smile, but they trade off in visibility, comfort and which cases they truly handle. The honest comparison.',
      image:'https://i.pinimg.com/736x/a1/3f/ae/a13faeaf21373d3e97b25005da88dd15.jpg',

    content: [
      { h: 'Moving the teeth matters most', p: 'The teeth decide, not the appliance. Braces are best at controlling complex movement but the choice between them should be made with your specific bite in mind.' },
      { h: 'Braces pros and cons', p: 'Fixed, and never lost — ideal for kids and complex cases. The trade-off: brushes around brackets and a few short-lived moments of tenderness after each adjustment.' },
      { h: 'Aligners pros and cons', p: 'Barely visible and removable, so no food restrictions. They rely on wearing them 22 hours a day — a middle-school and motivated high teens are usually excellent at that.' },
      { h: 'A decision, together', p: 'Come and see us. After a quick look, either either option — or a hybrid of both — becomes perfectly clear for your situation.' },
    ],
  },
]

export const getPost = (slug) => blogPosts.find((p) => p.slug === slug)