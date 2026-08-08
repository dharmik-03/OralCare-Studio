import { ScanLine, Scan, Box, Zap, Palette, ShieldCheck } from 'lucide-react'

export const technologies = [
  {
    name: 'Digital X-Ray',
    icon: ScanLine,
    short: 'Instant, low-dose imaging for precise diagnosis.',
    description:
      'Our digital X-rays expose you to a fraction of the radiation of film X-rays and appear on screen in seconds, so we can explain what is happening in your mouth clearly, chairside.',
  },
  {
    name: 'Intraoral Scanner',
    icon: Scan,
    short: 'Smooth digital impressions without messy putties.',
    description:
      'A small handheld scanner maps your teeth with thousands of images, replacing uncomfortable impression material and making crowns, aligners and implants far more comfortable and precise.',
  },
  {
    name: '3D Dental Imaging',
    icon: Box,
    short: 'Cone-beam CT for accurate implant and root-canal planning.',
    description:
      'For complex cases we use low-dose 3D imaging to plan dental implants, root canals and orthodontics down to fractions of a millimetre — better outcomes with less guesswork.',
  },
  {
    name: 'Dental Laser',
    icon: Zap,
    short: 'Gentler, often suture-free soft tissue treatments.',
    description:
      'Lasers allow many periodontal and gum contouring procedures to be done more comfortably, with less bleeding, less swelling and faster healing than traditional methods.',
  },
  {
    name: 'Digital Smile Design',
    icon: Palette,
    short: 'Preview your future smile before we start.',
    description:
      'Before any cosmetic work, we photograph your face and simulate your smile digitally. What you approve on screen is what we aim for in the chair, so the final result is agreed on beforehand.',
  },
  {
    name: 'Advanced Sterilization',
    icon: ShieldCheck,
    short: 'Hospital-grade protocols you can see.',
    description:
      'Every instrument is cleaned, sealed and steam-sterilised in class-B autoclaves between patients. Disposables, barrier films and clinic air quality follow the same modern hygiene standards.',
  },
]