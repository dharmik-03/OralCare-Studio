import {
  Stethoscope,
  Sparkles,
  Brush,
  Droplets,
  Layers,
  MoveHorizontal,
  Ticket,
  Smile,
  Baby,
  Crown,
  ShieldCheck,
  Palette,
} from 'lucide-react'

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`

const dental = img('photo-1606811841689-23dfddce3e95')
const implant = img('photo-1588776814546-1ffcf47267a5')
const ortho = img('photo-1571772996211-2f02c9727629')

export const services = [
  {
    slug: 'general-dentistry',
    name: 'General Dentistry',
    icon: Stethoscope,
    short: 'Routine exams, cleanings and preventive care that keep your mouth healthy.',
    description:
      'General dentistry covers the everyday care your teeth and gums need to stay strong: check-ups, digital X-rays, professional cleanings, simple fillings and preventive treatment. It is the foundation of everything we do at OralCare Studio.',
    what: 'Nearly every treatment begins with a careful examination. We look at your teeth and gums, take digital X-rays when needed, clean professionally and clearly explain what we find so that problems are caught while they are still small.',
    who: 'Anyone who wants to keep their natural teeth healthy, for the long term.',
    process: [
      'Full examination of teeth and gums',
      'Digital X-rays to see below the surface',
      'Professional cleaning and polishing',
      'Personalised plan and home-care advice',
    ],
    benefits: [
      'Catch issues when treatment is still simple',
      'Prevent cavities and gum disease',
      'Keep your natural teeth for longer',
      'Clearly understand your own oral health',
    ],
    faqs: [
      { q: 'How often should I visit the dentist?', a: 'Most patients benefit from a visit every six months. Some conditions, such as gum disease, need more frequent follow-ups.' },
      { q: 'Do I need X-rays every time?', a: 'No. Digital X-rays are only taken when there is a clinical reason, typically every one to two years unless there are active concerns.' },
    ],
    image: 'https://i.pinimg.com/1200x/c4/0f/50/c40f50e26ad1c0c2fce5bb6598f5a4a6.jpg',
  },
  {
    slug: 'dental-cleaning',
    name: 'Dental Cleaning',
    icon: Brush,
    short: 'Scaling and polishing that removes plaque, tartar and surface stains.',
    description:
      'A professional cleaning removes the hardened plaque and tartar that brushing alone cannot reach. Your teeth feel smooth again, your gums look healthier and your smile appears brighter in just one visit.',
    what: 'Scaling gently removes plaque and tartar above and below the gum line. Polishing then smooths the teeth and lifts everyday surface stains.',
    who: 'Everyone — especially patients who notice bleeding gums, bad breath or heavy build-up along the gum line.',
    process: [
      'Gum and build-up assessment',
      'Gentle scaling and ultrasonic cleaning',
      'Polishing and flossing',
      'Fluoride application and advice',
    ],
    benefits: [
      'Removes what brushing alone cannot',
      'Prevents gum disease and bad breath',
      'Lifts surface stains for a brighter smile',
      'Quick and comfortable in a single visit',
    ],
    faqs: [
      { q: 'Does dental cleaning hurt?', a: 'Most patients feel no more than mild pressure. If your gums are sensitive we adapt our technique and work at your pace.' },
      { q: 'How often is a professional clean needed?', a: 'Usually every six months alongside your check-up. Patients with gum issues may benefit from more frequent visits.' },
    ],
    image: 'https://i.pinimg.com/736x/77/47/20/774720d39d01c1bbb6347ce73f45149f.jpg',
  },
  {
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    icon: Sparkles,
    short: 'Professional whitening tailored to your smile and sensitivity.',
    description:
      'Our whitening treatment lifts years of stains from coffee, tea and everyday foods. We use professional-grade gel and adjust the protocol to your teeth and sensitivity so the result looks natural, never chalky.',
    what: 'A thin layer of whitening gel is applied to the teeth and activated in the clinic. The gel breaks down the stain molecules, gradually lightening the shade of your teeth.',
    who: 'People with healthy teeth who feel their smile has lost its brightness. We recommend a quick check-up first.',
    process: [
      'Shade assessment and photos',
      'Gums isolated and protected',
      'Whitening gel applied in short sessions',
      'Shade check and aftercare plan',
    ],
    benefits: [
      'Noticeably whiter teeth the same day',
      'Professionally controlled and comfortable',
      'Natural brightness with no chalky look',
      'Great before a special occasion',
    ],
    faqs: [
      { q: 'How long do whitening results last?', a: 'Usually six to twelve months. Limiting stain-causing drinks and occasional touch-ups help results last longer.' },
      { q: 'Will my teeth feel sensitive?', a: 'Some patients feel temporary sensitivity to temperature that settles in a day or two. We can adjust the formula if you are prone.' },
    ],
    image: 'https://i.pinimg.com/1200x/41/a2/59/41a259051d93d8d4a18997d1c65c498b.jpg',
  },
  {
    slug: 'root-canal',
    name: 'Root Canal Treatment',
    icon: Droplets,
    short: 'A modern, comfortable way to save a tooth with deep decay.',
    description:
      'A root canal is a routine and gentle treatment that saves a tooth when the pulp inside has become infected. With modern anaesthesia and tools, most people find it very similar to having a filling.',
    what: 'We remove the infected pulp, then clean and shape the space inside the root canal before sealing it. A crown is then placed over the tooth to protect it.',
    who: 'Patients with a persistent toothache, sensitivity to hot or cold, pain on biting or swelling around a tooth.',
    process: [
      'Imaging and local anaesthesia',
      'Careful access to the infected pulp',
      'Cleaning, shaping and sealing the canal',
      'A strong crown for full protection',
    ],
    benefits: [
      'Removes the source of the pain',
      'Saves the natural tooth',
      'Stops the infection spreading',
      'Most patients resume normal life the same day',
    ],
    faqs: [
      { q: 'Are root canals painful?', a: 'No. With modern techniques they feel much like getting a filling. The pain patients fear is usually the infection itself, which the treatment removes.' },
      { q: 'Why not just remove the tooth?', a: 'A natural tooth preserves chewing function and the surrounding bone. Saving it avoids a gap and the cost of replacing the tooth.' },
    ],
    image: 'https://i.pinimg.com/1200x/85/e8/0c/85e80cacdb54443eac4283626bee4802.jpg',
  },
  {
    slug: 'dental-implants',
    name: 'Dental Implants',
    icon: Layers,
    short: 'The long-term, natural way to replace one or more missing teeth.',
    description:
      'A dental implant is a titanium root that is placed in the jawbone, topped with a natural-looking crown. It restores both function and appearance, and is the most permanent option for replacing a missing tooth.',
    what: 'Implants are biocompatible posts that fusing with bone over a healing period, giving a stable foundation for a new crown. Once healed, the restored tooth feels like your own.',
    who: 'Adults with one or more missing teeth, or with uncomfortable, who want a fixed, comfortable replacement.',
    process: [
      'Consultation and 3D planning of the site',
      'Precise surgical placement in a short visit',
      'Healing period while the bone bonds',
      'Fit of a custom permanent crown',
    ],
    benefits: [
      'Look, feel and function like natural teeth',
      'Prevent jawbone loss in the area',
      'Leave neighbouring teeth untouched',
      'Built to last with good daily care',
    ],
    faqs: [
      { q: 'How long do implants last?', a: 'With good care, the implant itself can last a lifetime and the crown around ten to fifteen years. Each phase usually needs only a few visits.' },
      { q: 'Does the placement hurt?', a: 'The procedure is done under local anaesthesia. Most people describe it as being similar to having a tooth removed — manageable and short.' },
    ],
    image: 'https://i.pinimg.com/736x/0a/8b/c4/0a8bc4409a58be558c29f1950fd8d068.jpg',
  },
  {
    slug: 'braces-orthodontics',
    name: 'Braces & Orthodontics',
    icon: MoveHorizontal,
    short: 'Gentle, gradual straightening for a correctly aligned smile.',
    description:
      'Braces apply gentle, constant force to move teeth into their ideal position over time. Whether classic or ceramic brackets, we build a personal plan and regular milestones on the way to a smile you will keep for life.',
    what: 'Brackets and wires transmit a steady, controlled force that moves the teeth along a planned path. Small, regular adjustments refine the position at each visit.',
    who: 'Teens and adults with crowded, gapped or crooked teeth, as well as bite problems that fixed appliances correct.',
    process: [
      'Imaging, photos and treatment planning',
      'Bonding of brackets and the first wire',
      'Adjustments every four to six weeks',
      'Retention phase to hold the smile',
    ],
    benefits: [
      'Corrects alignment and bite',
      'Improves hygiene and function',
      'Long-lasting results with a retainer',
      'A confident, straight smile',
    ],
    faqs: [
      { q: 'How long does braces treatment take?', a: 'It typically ranges from twelve to twenty-four months depending on the case. We give you an estimated timeline at the first visit.' },
      { q: 'Do braces hurt?', a: 'You may feel mild tenderness for a few days after each adjustment while the teeth are moving — nothing painful day to day.' },
    ],
    image: 'https://i.pinimg.com/736x/83/a2/a1/83a2a10e654b81a1be444d70fba254af.jpg',
  },
  {
    slug: 'clear-aligners',
    name: 'Clear Aligners',
    icon: Ticket,
    short: 'A barely-visible path to a straighter smile.',
    description:
      'Clear aligners are thin, transparent, removable trays that move the teeth step by step. Since they can come out for eating and brushing, they fit naturally into a busy life.',
    what: 'You wear a series of custom trays for about two weeks each. Every tray continues the movement from the last one until the teeth reach the planned position.',
    who: 'Mostly adults with mild to moderate crowding or spacing, and cases of relapse after earlier orthodontic work.',
    process: [
      'Digital scan or impressions of the teeth',
      'A 3D preview of the end result',
      'Fitting of the first set of aligners',
      'Ocasional own progress check-ins',
    ],
    benefits: [
      'Almost invisible to others',
      'Removable, so no food restrictions',
      'Easy to keep clean',
      'Digital planning keeps the result predictable',
    ],
    faqs: [
      { q: 'How long does aligner treatment take?', a: 'Mild cases three to seven months, moderate cases twelve to eighteen. Your progress gives you an exact tray count and timeline.' },
      { q: 'What happens after the treatment?', a: 'You will wear a clear retainer to hold the teeth and stop them from slowly moving back.' },
    ],
    image: 'https://i.pinimg.com/736x/55/26/c9/5526c9194844eb5875d50e643ee59381.jpg',
  },
  {
    slug: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    icon: Smile,
    short: 'Bonding and refinement that improve the look of your smile.',
    description:
      'Cosmetic dentistry perfects the presentation of your smile — chips, old fillings, small gaps and shading. In most cases the change is conservative and happens in just a few visits.',
    what: 'Chipped edges, gaps, dark fillings or short teeth are often improved with tooth-coloured materials bonded directly to the tooth, then shaped and polished to match the rest of your smile.',
    who: 'Patients who are conscious of the shape, colour or finish of particular teeth and want a fast, conservative improvement.',
    process: [
      'Smile analysis and a chat about goals',
      'In-clinic bonding, or porcelain when indicated',
      'Final shaping, shading and polish',
      'Simple aftercare and follow-up',
    ],
    benefits: [
      'Visible improvement in one to two visits',
      'Very little natural tooth is removed',
      'Natural finish that ages well',
      'Designed around how you already smile',
    ],
    faqs: [
      { q: 'What is the difference between veneers and bonding?', a: 'Bonding is built in the mouth in a single visit and is great for small repairs. Veneers are made in the lab and cover the full tooth for a longer-term result.' },
      { q: 'Are cosmetic treatments painful?', a: 'No. Most need no anaesthesia or only a little, and there is no meaningful recovery time.' },
    ],
    image: 'https://i.pinimg.com/736x/fa/b9/e4/fab9e4ce4572d5e59820392c6030b0e3.jpg',
  },
  {
    slug: 'pediatric-dentistry',
    name: 'Pediatric Dentistry',
    icon: Baby,
    short: 'Gentle, positive care that helps children keep a smile for life.',
    description:
      'We create dental visits that children are comfortable with, so they grow up feeling calm and positive about dentists. Good habits formed early carry through a whole lifetime.',
    what: 'Paediatric care covers gentle check-ups, fluoride application, protective sealants and simple treatment, and clear education for the child and the parent.',
    who: 'Children and teenagers, from their first visit onward.',
    process: [
      'Friendly, at-their-pace introduction',
      'A gentle tell, show and do check-up',
      'Fluoride and protective sealants where helpful',
      'Advice for parents on diet and brushing',
    ],
    benefits: [
      'Happy dental memories from the start',
      'Preventive habits that last a lifetime',
      'Sealants and fluoride help stop cavities',
      'Monitoring as the smile develops',
    ],
    faqs: [
      { q: 'When should my child first visit a dentist?', a: 'By the first birthday, or within six months of a first tooth, is a good time to start building routines and catch issues early.' },
      { q: 'How do you help an anxious child?', a: 'We move at the child pace, use simple language and plenty of praise. Patience and play replace any need for pressure or force.' },
    ],
    image: 'https://i.pinimg.com/1200x/f1/3c/56/f13c5601213f09f5ac0d202d23dd421b.jpg',
  },
  {
    slug: 'crowns-bridges',
    name: 'Crowns & Bridges',
    icon: Crown,
    short: 'Strong, natural restorations for weakened or missing teeth.',
    description:
      'A crown is a custom porcelain shell that fully covers and strengthens a heavily restored or root-treated tooth. A bridge fixes a replacement for one or more missing teeth by anchoring to the teeth beside the gap.',
    what: 'Crowns make the whole tooth strong and whole again. Bridges remove the need for a removable denture or a clamp when a single tooth is missing.',
    who: 'Patients with cracked, fractured or heavily filled teeth, or a single missing tooth, who prefer a fixed and natural-looking result.',
    process: [
      'Gentle preparation of the supporting tooth',
      'Precise impressions or digital scan',
      'A ceramic crown or bridge made to match',
      'Careful fitting, shade check and adjustment',
    ],
    benefits: [
      'Strong and stable for everyday use',
      'Natural porcelain appearance',
      'Protects the weakened natural tooth',
      'Bridges avoid putting pressure on other teeth',
    ],
    faqs: [
      { q: 'How long do crowns take?', a: 'The process generally takes two visits over around three weeks, with a temporary crown in between so there is never a visible gap.' },
      { q: 'Will anyone notice the crown?', a: 'Not if we do our job well. We match the shade and shape to your neighbouring teeth so it sits naturally within your smile.' },
    ],
    image: 'https://i.pinimg.com/1200x/ab/e7/52/abe752bf30d78757e4ea249578ff2609.jpg',
  },
  {
    slug: 'wisdom-tooth',
    name: 'Wisdom Tooth Removal',
    icon: ShieldCheck,
    short: 'Safe, smooth removal of painful or troublesome wisdom teeth.',
    description:
      'When wisdom teeth do not have enough room, they can cause pain, pressure, swelling and recurring infection. Removing them is the common and safe route back to comfort.',
    what: 'We take an X-ray to see the position, and remove the tooth (or teeth) under local anaesthesia, with clear aftercare planned for a smooth recovery.',
    who: 'Patients with pain, swelling, pressure or repeated inflammation near the back of the mouth or a wisdom tooth that is affected or damaged.',
    process: [
      'X-ray and evaluation of the teeth',
      'Gentle removal under local anaesthesia',
      'Clear home-care instructions',
      'A smooth recovery and follow-up',
    ],
    benefits: [
      'Relief from pain and repeated infections',
      'Stops damage to the neighbouring tooth ',
      'Prevents future crowding',
      'The whole process is straightforward',
    ],
    faqs: [
      { q: 'Do all wisdom teeth need removal?', a: 'No. We only remove them when there is a reason such as pain, infection, decay or damage — healthy, well-positioned ones can stay.' },
      { q: 'How soon is the recovery?', a: 'Most patients feel fine within a few hours and are back to their routine by the next day. Any swelling is usually peaking at 48 hours.' },
    ],
    image: 'https://i.pinimg.com/736x/61/67/57/616757feb183a9fdf430d1fc7182a596.jpg',
  },
  {
    slug: 'smile-makeover',
    name: 'Smile Makeover',
    icon: Palette,
    short: 'A planned combination of treatments for a harmonised smile.',
    description:
      'A smile makeover draws on whitening, shaping, veneers and sometimes minimal alignment, coordinated into one plan that suits your face, lips and natural balance.',
    what: 'We start with a digital preview of where your smile could go, then combine treatments in the right order for a consistent, natural result. The plan is always staged and clearly explained.',
    who: 'Patients who want several aspects of their smile improved — colour, shape, spacing, gum line — treated as one harmonious project.',
    process: [
      'Full smile analysis and goals',
      'Digital preview of the proposed result',
      'Treatment carried out in the planned order',
      'Final polish and a long-term care plan',
    ],
    benefits: [
      'One coordinated plan rather than disconnected work',
      'A natural, balanced outcome',
      'Designed around your features, not a template',
      'Every step discussed and agreed with you',
    ],
    faqs: [
      { q: 'How long does a makeover take?', a: 'Every smile has its own timeline. Simple cosmetic work can take two visits; a plan that involves alignment takes a few months. We plan it together before starting.' },
      { q: 'Is treatment invasive?', a: 'No. Modern smile design is minimal by design. We aim to keep your natural teeth, and the durability comes from the quality of our materials and techniques.' },
    ],
    image: 'https://i.pinimg.com/1200x/cf/7e/52/cf7e52beb9738492e0e041086869c4c6.jpg',
  },
]

const featuredSlugs = ['general-dentistry', 'dental-cleaning', 'teeth-whitening', 'dental-implants']

export const featuredServices = featuredSlugs
  .map((slug) => services.find((s) => s.slug === slug))
  .filter(Boolean)
export const getService = (slug) => services.find((s) => s.slug === slug)