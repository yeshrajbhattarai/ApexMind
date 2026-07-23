export const featuredProject = {
  name: 'ZenHillsJourneys',
  tag: 'Live · Production',
  status: 'live',
  summary:
    'A full production travel booking platform built for a real Sikkim-based tourism business — handling bookings, enquiries, and automated email notifications end to end.',
  problem:
    'The business was running enquiries and bookings manually through phone calls and messaging apps, with no central record of availability, no automated confirmations, and no way to scale past what one person could track by hand.',
  role: 'Sole developer — scoped, designed, and built the full platform end to end, then handled deployment and post-launch support.',
  architecture:
    'React frontend deployed on Vercel, talking to a Django REST Framework API that owns bookings, enquiries, and availability. Cloudinary handles media for tour listings; transactional email is triggered directly from booking-state changes on the backend rather than the client.',
  challenges:
    'Booking state has to stay consistent under concurrent requests for the same dates — the trickiest part was making sure two customers enquiring about the same slot at the same time couldn’t both be told it was free. Email deliverability for confirmations also needed hardening beyond a default SMTP setup.',
  results:
    'Live in production and used daily by the business to manage real customer bookings and enquiries, replacing a fully manual process.',
  stack: ['React', 'Django REST Framework', 'PostgreSQL', 'Vercel', 'Cloudinary'],
  link: 'https://zenhillsjourneys.com',
  linkLabel: 'Visit live site',
}

export const otherProjects = [
  {
    name: 'MediChain',
    tag: 'Internship Project',
    status: 'demo',
    summary:
      'A consent-based Electronic Health Record system with role-based access control, SHA-256 data integrity validation, and a CKD risk prediction module.',
    problem:
      'Health records shared across providers need airtight access control and a way to prove data hasn’t been tampered with, while still giving patients a real say in who can see what.',
    role: 'Built as part of a development internship — implemented the access-control model, integrity checks, and the risk-prediction integration.',
    architecture:
      'Django backend with PostgreSQL, exposing role-scoped APIs to a React frontend. Every record write is hashed with SHA-256 so tampering is detectable, and access is gated per-role (patient, provider, admin) rather than blanket permissions.',
    challenges:
      'Modeling consent so patients can grant and revoke provider access without breaking existing record history, and keeping the CKD risk-prediction model’s inputs cleanly separated from the access-control layer.',
    results:
      'Fully functional demo covering the patient, provider, and admin workflows end to end, including the integrity-validation and risk-prediction pieces.',
    stack: ['Django', 'PostgreSQL', 'React'],
    link: 'https://medichain-frontend-liard.vercel.app',
    linkLabel: 'View demo',
  },
  {
    name: 'AgroAI',
    tag: 'Research Project',
    status: 'research',
    summary:
      'A deep learning system for tomato leaf disease detection, using transfer learning on real field image data to classify crop health.',
    problem:
      'Manual crop disease diagnosis is slow and inconsistent for smallholder farmers, and generic image classifiers underperform on real field-condition photos rather than clean lab images.',
    role: 'Research and implementation — trained and evaluated the classification models and built the inference pipeline.',
    architecture:
      'Transfer learning on EfficientNet and MobileNet backbones using TensorFlow, trained on field-collected tomato leaf imagery rather than a lab-only dataset, to better match real-world conditions.',
    challenges:
      'Field images vary wildly in lighting, angle, and background compared to lab datasets — getting the model to generalize past those conditions was the core research problem, not just fitting the training set.',
    results:
      'Achieved strong classification accuracy across multiple disease classes on held-out field-collected images, validating the approach for real-world deployment.',
    stack: ['TensorFlow', 'EfficientNet', 'MobileNet'],
    link: null,
    linkLabel: null,
  },
]
