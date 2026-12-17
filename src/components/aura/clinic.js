import {
  Activity,
  Baby,
  ClipboardList,
  Clock,
  Feather,
  FileText,
  HeartPulse,
  Layers,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Waves,
} from 'lucide-react';

export const CONTACT = {
  name: 'Dental Villa- Orthodontic Center and Speciality Dental Clinic',
  shortName: 'Dental Villa',
  tagline: 'Balkhu, Kuleshwor Road, Kathmandu',
  slogan: 'DENTAL HOME FOR DENTAL EXCELLENCE',
  phoneDisplay: '+977 9860042395',
  phoneHref: 'tel:+9779860042395',
  landlineDisplay: '+977-1-5376659',
  landlineHref: 'tel:+97715376659',
  whatsappNumber: '9779860042395',
  emergencyPhoneDisplay: '+977-1-5376659',
  emergencyPhoneHref: 'tel:+97715376659',
  email: 'dentalvillanepal@gmail.com',
  addressLine1: 'Hanagulu Marg, Balkhu–Kuleshwor Road',
  addressLine2: 'Near Nepal SBI Bank, Kathmandu, Nepal',
  social: {
    facebook: 'https://www.facebook.com/dentalvilla15',
    instagram: 'https://www.instagram.com/den.talvilla/',
    tiktok: 'https://www.tiktok.com/@dentalvillanepal',
    officialWebsite: 'http://www.dentalvilla.com/',
    googleForm: 'https://forms.gle/EQg7LhTLowJykBU38',
  },
};

export const MAPS_HREF = 'https://maps.app.goo.gl/MmVKQtgdWPNNL43b6';

export const MAPS_EMBED_SRC =
  'https://www.google.com/maps?q=Dental+Villa+Orthodontic+Center+Balkhu+Kuleshwor+Road+Kathmandu&output=embed';

export const HOURS = [
  { days: 'Sunday – Friday', time: '8:00 AM – 7:00 PM' },
  { days: 'Saturday', time: '8:00 AM – 1:00 PM' },
];

export const whatsappHref = (
  message = 'Hello Dental Villa, I would like to book a dental consultation.',
) => `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const isOpenNow = (now = new Date()) => {
  const minutes = now.getHours() * 60 + now.getMinutes();
  const day = now.getDay();
  if (day === 6) return minutes >= 8 * 60 && minutes < 13 * 60;
  return minutes >= 8 * 60 && minutes < 19 * 60;
};

export const IMAGES = {
  architecture: '/images/architecture.jpg',
  lounge: '/images/lounge.jpg',
  operatory: '/images/operatory.jpg',
  instrument: '/images/instrument.png',
  clinician: '/images/clinician.jpg',
  teamHero: '/images/team-hero.jpg',
};

export const PROMISES = [
  { title: 'MDS Specialists', note: 'NMC-registered consultants' },
  { title: 'Free Consult', note: 'Walk-in or scheduled checkups' },
  { title: 'Open 7 Days', note: '8 AM – 7 PM Sun–Fri · Sat till 1 PM' },
  { title: 'Open Parking', note: 'Dedicated space & free Wi-Fi' },
];

export const TREATMENTS = [
  {
    icon: Sparkles,
    title: 'Orthodontics & Braces',
    body:
      'Braces and clear aligners delivered exclusively by NMC-registered Consultant Orthodontists (MDS) so complex cases finish on schedule with predictable facial balance.',
    meta: 'Led by Dr. Sanjay P. Gupta (MDS)',
  },
  {
    icon: Layers,
    title: 'Implants, Crowns & Bridges',
    body:
      'Permanent replacement of missing teeth with titanium dental implants, ceramic crowns, bridges, and custom prostheses crafted for natural bite and aesthetics.',
    meta: 'Prosthodontic & implant care',
  },
  {
    icon: Activity,
    title: 'Root Canal & Tooth Fillings',
    body:
      'Gentle endodontic root canal therapy (RCT) and tooth-colored composite fillings performed with modern anaesthesia and quality restorative materials.',
    meta: 'Save natural teeth comfortably',
  },
  {
    icon: ClipboardList,
    title: 'Oral & Maxillofacial Surgery',
    body:
      'Impacted wisdom tooth extractions and specialized oral surgical procedures handled by experienced Consultant Oral & Maxillofacial Surgeons.',
    meta: 'MDS surgical specialists',
  },
  {
    icon: Waves,
    title: 'Scaling, Gum Care & Whitening',
    body:
      'Ultrasonic scaling, polishing, periodontal therapy for bleeding or receding gums, and safe in-clinic teeth whitening (bleaching).',
    meta: 'Periodontist-guided hygiene',
  },
  {
    icon: Baby,
    title: "Children's Dental Care",
    body:
      'Friendly pediatric checkups, preventive sealants, fluoride care, and early orthodontic guidance so children grow up comfortable in the dental chair.',
    meta: 'Gentle care for kids & teens',
  },
  {
    icon: Clock,
    title: 'Same-Day Relief & Dental X-Ray',
    body:
      'Sudden toothache, swelling, or broken filling? Call +977 9860042395 or +977-1-5376659 for same-day evaluation and digital on-site dental X-rays.',
    meta: 'Emergency line · Open 7 days',
  },
];

export const APPROACH = [
  {
    icon: ScanLine,
    title: 'Specialist-led diagnosis',
    body:
      'Every specialty—orthodontics, oral surgery, prosthodontics, and periodontics—is handled by its dedicated NMC-registered MDS consultant.',
  },
  {
    icon: HeartPulse,
    title: 'Gentle, anxiety-free care',
    body:
      'Warm hospitality, painless local anaesthesia, and unhurried explanations in Nepali or English so you always feel heard and comfortable.',
  },
  {
    icon: FileText,
    title: 'Transparent & affordable pricing',
    body:
      'Clear treatment plans with upfront costs and flexible payment options including card swipe, QR scan, international cards, cash, and cheque.',
  },
  {
    icon: ShieldCheck,
    title: 'Strict infection control',
    body:
      'Universal sterilization protocols using modern autoclave equipment and ready medical emergency support for total patient and staff safety.',
  },
  {
    icon: Feather,
    title: 'Built for convenience & dental tourism',
    body:
      'Newly constructed clinic building at Balkhu–Kuleshwor Road with open parking, free Wi-Fi, and international-standard materials for local and overseas patients.',
  },
];

export const JOURNEY = [
  {
    step: '01',
    title: 'Free initial consultation',
    body:
      'Meet our doctors at Balkhu, Kuleshwor Road. We listen to your concerns, check your teeth and gums, and answer every question.',
  },
  {
    step: '02',
    title: 'On-site imaging & assessment',
    body:
      'Digital dental X-rays and clinical records help our specialists map your bite, bone health, or orthodontic timeline accurately.',
  },
  {
    step: '03',
    title: 'Clear plan & flexible payment',
    body:
      'Receive transparent options, timeframes, and affordable fee details upfront before any procedure begins.',
  },
  {
    step: '04',
    title: 'Specialist treatment & follow-up',
    body:
      'Coordinated multi-specialist care under one roof—plus scheduled orthodontic follow-ups and long-term preventive check-ins.',
  },
];

export const TEAM = [
  {
    name: 'Dr. Sanjay P. Gupta',
    role: 'Consultant Orthodontist (Braces Specialist) & Head',
    bio: 'MDS in Orthodontics & Dentofacial Orthopedics from IOM, TU Teaching Hospital. Assistant Professor & Consultant Orthodontist at IOM–TUTH and Grande International Hospital.',
    image: '/images/doctor-sanjay-gupta.jpg',
    education: [
      'MDS (Orthodontics & Dentofacial Orthopedics), IOM – TU Teaching Hospital',
      'Asst. Professor & Consultant Orthodontist, TUTH & Grande Hospital',
      'Editor, Orthodontic Journal of Nepal (OJN) & EJMS',
    ],
    certifications: [
      'World Federation of Orthodontists (WFO) & AAO Member',
      'International Assoc. for Dental Research (IADR) & ACPA',
      'Charles H. Tweed Foundation & Past Executive, ODOAN',
    ],
  },
  {
    name: 'Dr. Shristi Rauniyar (Gupta)',
    role: 'Senior Dental Surgeon & Chief Operating Officer',
    bio: 'Senior dental surgeon with over a decade of clinical experience in painless general dentistry, fillings, preventive care, and patient-first clinic operations.',
    image: '/images/doctor-shristi.jpg',
    education: [
      'BDS, Tribhuvan University (TU)',
      'Master in Health Care Management (MHCM), Pokhara University',
    ],
    certifications: [
      'Nepal Medical Council Registered (NMC #12690)',
      'Chief Operating Officer, Dental Villa',
      'General & Restorative Dental Practice',
    ],
  },
  {
    name: 'Dr. Manoj Sah',
    role: 'Consultant Oral & Maxillofacial Surgeon',
    bio: 'Specialist oral and maxillofacial surgeon handling wisdom tooth surgeries, complex extractions, and minor oral surgical procedures with calm precision.',
    image: '/images/doctor-manoj.jpg',
    education: [
      'MDS (Oral & Maxillofacial Surgery), Vayodha Hospital',
    ],
    certifications: [
      'Nepal Medical Council Registered Specialist',
      'Oral & Maxillofacial Surgical Consultant',
    ],
  },
  {
    name: 'Dr. Krishna K.C.',
    role: 'Consultant Oral & Maxillofacial Surgeon',
    bio: 'TU Teaching Hospital-trained oral and maxillofacial surgeon dedicated to safe surgical extractions, trauma care, and dental implant site preparation.',
    image: '/images/doctor-krishna.jpg',
    education: [
      'MDS (Oral & Maxillofacial Surgery), TU Teaching Hospital (IOM)',
    ],
    certifications: [
      'Nepal Medical Council Registered Specialist',
      'Maxillofacial & Surgical Extraction Specialist',
    ],
  },
  {
    name: 'Dr. Sanjay Sah',
    role: 'Consultant Prosthodontist',
    bio: 'Bir Hospital-trained prosthodontist specializing in lifelike crowns, bridges, complete dentures, and maxillofacial prosthetic rehabilitations.',
    image: '/images/doctor-sanjay-sah.jpg',
    education: [
      'MDS (Prosthodontics & Maxillofacial Prosthetics), Bir Hospital (NAMS)',
    ],
    certifications: [
      'Nepal Medical Council Registered Specialist',
      'Fixed & Removable Prosthodontics Consultant',
    ],
  },
  {
    name: 'Dr. Bhagbat Bhattarai',
    role: 'Consultant Periodontist & Implantologist',
    bio: 'Specialist in gum disease treatment, periodontal microsurgery, and dental implants focused on preserving strong bone and healthy gum support.',
    image: '/images/doctor-bhagbat.jpg',
    education: [
      'MDS (Periodontics & Oral Implantology), Kathmandu Medical College (KMC)',
    ],
    certifications: [
      'Nepal Medical Council Registered Specialist',
      'Periodontal Therapy & Dental Implant Consultant',
    ],
  },
];

export const VOICES = [
  {
    quote:
      'There is always amazing service, very high quality of customer service and fantastic results. One of the only places in Kathmandu that is seriously highly recommended and takes very good care of you. Thank you.',
    name: 'Himesh Panta',
    meta: 'Google Review · Winner, Comedy Champion Season 1',
  },
  {
    quote:
      'I have gone for dental filling and found it satisfactory in terms of service, yet affordable too. The best things are the soothing environment, competent doctors and friendly staff. It has got open parking space too.',
    name: 'Ashma Sapkota',
    meta: 'Google Review · Entrepreneur',
  },
  {
    quote:
      'Highly recommending this place. I had a tooth saved with root canal treatment and crown—excellent finish. My children are having braces fitted by Dr. Gupta using quality European materials, with no suffering and very reasonable pricing.',
    name: 'Katalin Grunwell',
    meta: 'Google Review · Hungary, Europe',
  },
];

export const TECH = {
  backdrop: '/images/tech-backdrop.png',
  cards: [
    {
      icon: ScanLine,
      title: 'On-Site Dental X-Ray & Diagnostics',
      short:
        'Accurate dental radiographs and orthodontic records on site before any treatment starts.',
      benefits: [
        'Immediate root, bone, and cavity visualization',
        'Structured orthodontic case planning for braces & aligners',
        'No external lab trips for routine dental X-rays',
      ],
      safety: [
        { label: 'Diagnosis', value: 'Specialist MDS evaluation' },
        { label: 'Records', value: 'Complete pre-treatment mapping' },
        { label: 'Shielding', value: 'Standard radiation protection' },
      ],
    },
    {
      icon: ShieldCheck,
      title: 'Universal Infection Control & Autoclave',
      short:
        'Hospital-grade sterilization protocols with modern autoclave systems and emergency readiness.',
      benefits: [
        'Sealed, sterilized instruments for every patient',
        'Strict adherence to universal infection control standards',
        'Dedicated medical emergency readiness on site',
      ],
      safety: [
        { label: 'Sterilization', value: 'Modern autoclave cycle' },
        { label: 'Protocols', value: 'Universal clinical safety' },
        { label: 'Environment', value: 'Clean, calm treatment suites' },
      ],
    },
    {
      icon: HeartPulse,
      title: 'Comfort-First Painless Dentistry',
      short:
        'Gentle local anaesthesia and multi-specialist coordination so root canals and braces feel easy.',
      benefits: [
        'Minimal-discomfort numbing for fillings and RCTs',
        'Six MDS & senior dental specialists under one roof',
        'European-grade orthodontic and restorative materials',
      ],
      safety: [
        { label: 'Specialists', value: '6 NMC-registered doctors' },
        { label: 'Materials', value: 'Certified international brands' },
        { label: 'Payments', value: 'Card, QR, Cash & Cheque' },
      ],
    },
  ],
};

export const TRANSFORMATIONS = [
  {
    tab: 'Porcelain Veneers (Full Arch)',
    patient: 'Smile Design Case',
    concern: 'Enamel discoloration & mild spacing',
    solution: 'Minimal-Prep Ceramic Veneers',
    timeframe: 'Completed in 2 appointments',
    before: '/images/veneers-before.png',
    after: '/images/veneers-after.png',
    beforeLabel: 'Before Treatment',
    afterLabel: 'After Treatment',
  },
  {
    tab: 'Orthodontic Braces & Aligners',
    patient: 'Orthodontic Case',
    concern: 'Crowded arch & bite alignment',
    solution: 'Specialist Braces / Clear Aligners + Whitening',
    timeframe: 'Guided by Consultant Orthodontist',
    before: '/images/invisalign-before.png',
    after: '/images/invisalign-after.png',
    beforeLabel: 'Before Treatment',
    afterLabel: 'After Treatment',
  },
  {
    tab: 'Single Implant & Crown',
    patient: 'Implant Restoration Case',
    concern: 'Missing front tooth replacement',
    solution: 'Titanium Implant + Ceramic Crown',
    timeframe: 'Prosthodontist & Periodontist team care',
    before: '/images/implant-before.png',
    after: '/images/implant-after.png',
    beforeLabel: 'Before Treatment',
    afterLabel: 'After Treatment',
  },
];

export const FAQS = [
  {
    q: 'Is my initial consultation at Dental Villa really free?',
    a: 'Yes! Dental Villa offers free initial consultations. Call +977 9860042395 or +977-1-5376659, or message us on WhatsApp to book a time that fits your schedule.',
  },
  {
    q: 'Who performs orthodontic braces and aligner treatments?',
    a: 'All orthodontic treatments at Dental Villa are performed by our NMC-registered Consultant Orthodontist (MDS), Dr. Sanjay P. Gupta, ensuring your braces finish within the planned timeline with healthy facial balance.',
  },
  {
    q: 'At what age should a child or adult consider braces?',
    a: 'Early orthodontic evaluations are recommended around age 7, while orthodontic treatment can be successful at any age—around 20–25% of orthodontic patients today are adults.',
  },
  {
    q: 'Where are you located, and do you have parking?',
    a: 'We are located in our own newly constructed building at Hanagulu Marg, Balkhu–Kuleshwor Road (Near Nepal SBI Bank), Kathmandu, with dedicated open parking, free Wi-Fi, and easy public transport access.',
  },
  {
    q: 'What payment options do you accept?',
    a: 'We accept QR scan payments, debit/credit card swipe (including international cards), cash, and cheque—plus transparent pricing for both local families and dental tourism visitors.',
  },
];
