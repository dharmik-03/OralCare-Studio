const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

export const galleryCategories = ['All', 'Clinic', 'Treatment', 'Team']

export const galleryItems = [
  { src: img('photo-1629909613654-28e377c37b09'), category: 'Clinic', caption: 'Treatment room' },
  { src: 'https://i.pinimg.com/1200x/2f/24/6f/2f246f88172aca4f4aa12e3385cbad76.jpg', category: 'Clinic', caption: 'Dental chair' },
  { src: 'https://i.pinimg.com/736x/e1/c4/53/e1c4535cb24ce468c5042367832e7792.jpg', category: 'Treatment', caption: 'Examination in progress' },
  { src: 'https://i.pinimg.com/736x/91/0c/8a/910c8a333c9766cc6719e540c96af8b0.jpg', category: 'Team', caption: 'Dr. Aarav Mehta' },
  { src: 'https://i.pinimg.com/1200x/cd/4f/00/cd4f00da8cc336c08ad87cc501bb6fad.jpg', category: 'Treatment', caption: 'Aligners in the studio' },
  { src: img('photo-1588776814546-1ffcf47267a5'), category: 'Treatment', caption: 'Precise restoration work' },
  { src: 'https://i.pinimg.com/736x/f8/ca/b0/f8cab05055f835f4f1acceb1b714c147.jpg', category: 'Clinic', caption: 'Modern equipment' },
  { src: 'https://i.pinimg.com/736x/9a/95/97/9a9597753d652d55b330e72ee17f9ca2.jpg', category: 'Clinic', caption: 'Clean, calm space' },
  { src: 'https://i.pinimg.com/736x/52/0e/7d/520e7db57dcd31d682fea74270b0d768.jpg', category: 'Team', caption: 'At the clinic' },
]