// Single source of truth for every word and link on the site.
// Sourced from Nafiz_Imtiaz_Projects.md and Nafiz_Imtiaz_UI_UX_Designer_Resume.pdf.

export const portfolioName = 'Salman Rahman Portfolio'

export const person = {
  name: 'Salman Af Rahman',
  fullName: 'Salman Af Rahman',
  role: 'UI/UX Designer',
  location: 'Dhaka, Bangladesh',
  timezone: 'Asia/Dhaka',
  email: 'sr24salman@gmail.com',
  phone: '+8801637571352',
  phoneHref: 'tel:+8801637571352',
  resume: 'Nafiz_Imtiaz_UI_UX_Designer_Resume.pdf',
  intro:
    'Research-driven UI/UX Designer and Computer Science graduate with nearly two years of combined full-time experience. I translate real user behaviour into intuitive, conversion-focused digital experiences, using Figma to design and HTML to build interactive front-end prototypes. My technical background allows me to bridge design and development, turning ideas into functional, user-centred products.',
  summary:
    'I specialise in travel, e-commerce and booking experiences, turning business goals and real user behaviour into low-friction journeys from search to confirmation. A Computer Science Engineering background lets me design feasible, scalable systems and work closely with product and engineering teams.',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/salman--rahman/' },
    { label: 'Behance', href: 'https://www.behance.net/salmanrahman25' },
    { label: 'GitHub', href: 'https://github.com/salmaanrahman' },
    { label: 'Dribbble', href: 'https://dribbble.com/sr24salman' },
  ],
}

export const stats = [
  { value: '~2', unit: 'yrs', label: 'full-time' },
  { value: '23', unit: '', label: 'STS products designed' },
  { value: '4', unit: '', label: 'Published UX case studies' },
  { value: '30', unit: '', label: 'Industries designed for' },
]

export const sections = [
  { id: 'top', num: '00', label: 'Intro' },
  { id: 'work', num: '01', label: 'Now shipping' },
  { id: 'case-studies', num: '02', label: 'Case studies' },
  { id: 'projects', num: '03', label: 'Projects' },
  { id: 'about', num: '04', label: 'About' },
  { id: 'contact', num: '05', label: 'Contact' },
]

/* ---------- Hero: the three stages of how I work ---------- */
export const hero = {
  headline: 'I look closer.',
  role: 'UI/UX Designer',
  stages: [
    { id: 'research', label: 'Research', lead: 'I research', rest: 'how people use products and design clearer ways through them.' },
    { id: 'interface', label: 'Interface', lead: 'I design', rest: 'interfaces that remove steps, from first search to confirmation.' },
    { id: 'product', label: 'Product', lead: 'I ship', rest: 'products end to end, from Figma files to live React prototypes.' },
  ],
}

/* ---------- 01 · Professional work — Obaknil OTA ---------- */
export const obaknil = {
  company: 'StunnerAlert',
  kicker: 'Professional work · February 2025 – Present',
  title: 'StunnerAlert',
  lede:
    'As the UI/UX designer at STS Startup, I designed StunnerAlert end to end: the customer booking experience and the tools businesses use to manage their operations.',
  products: [
    {
      id: 'engine',
      image: 'stunner-home', kind: 'desktop',
      name: 'Website',
      status: 'Live',
      tags: ['Figma', 'UI/UX'],
      summary: 'Customer-facing beauty services marketplace for discovering artists and booking appointments.',
      detail: 'Designed the website booking experience from service discovery through appointment confirmation.',
      links: [{ kind: 'live', label: 'Visit Website', href: 'https://stunneralert.com.au/' }],
    },
    {
      id: 'mobile',
      image: 'stunner-customer', kind: 'image',
      name: 'Customer App',
      status: 'Live',
      tags: ['Figma', 'UI/UX'],
      summary: 'Mobile app for customers to discover artists and manage appointments.',
      detail: 'Designed customer flows for artist discovery, booking and account management.',
      links: [
        { kind: 'live', label: 'Download App', href: 'https://play.google.com/store/apps/details?id=com.maruf.stunneralert&hl=en' },
      ],
    },
    {
      id: 'super',
      image: 'stunner-artist', kind: 'desktop',
      name: 'Artist App',
      status: 'Live',
      tags: ['Figma', 'UI/UX'],
      summary: 'Tools for artists to manage their profiles, availability and appointments.',
      detail: 'Designed artist workflows for managing services, bookings and day-to-day operations.',
      links: [
        {
          kind: 'figma',
          label: 'Download App',
          href: 'https://play.google.com/store/apps/details?id=com.maruf.stunneralert&hl=en',
        },
      ],
    },
    {
      id: 'hotelier',
      image: 'obaknil-hotelier', kind: 'desktop',
      name: 'Admin Dashboard',
      status: 'Live',
      tags: ['Figma', 'UI/UX'],
      summary: 'Business dashboard for managing services, bookings and operations.',
      detail: 'Designed clear tools for businesses to manage their daily operations.',
      links: [
        {
          kind: 'figma',
          label: 'View Design',
          href: 'https://www.figma.com/design/1GxfbPUt3QmEuyQabOQ85i/memillennial-%7C%7C-Beauty-Services-Application?node-id=36-26466&p=f&t=5Lr1VPvLIjuP0MYy-0',
        },
      ],
    },
  ],
}

/* ---------- 02 · UX case studies ---------- */
export const caseStudies = [
  {
    id: 'medicare',
    num: '01',
    layout: 'cinema',
    image: 'medicare',
    alt: "e-GP Bangladesh case study cover, 'The footnote that mattered': a magnifying glass over a tender notice footnote reading 'Pay at least one day before submission.'",
    title: 'MediCare',
    subtitle: '',
    category: 'UI/UX • Mobile App • Website • Dashboard',
    highlight: 'A complete digital healthcare platform designed to connect patients, healthcare providers, and administrators. The project includes a patient mobile app, public website, and admin dashboard for appointment booking, medical service requests, report uploads, request tracking, patient management, and healthcare operations. The case study covers research, user journeys, information architecture, wireframes, design systems, usability testing, and high-fidelity UI design.',
    points: [],
    links: [
      { kind: 'behance', label: 'View on Behance ↗', href: 'https://www.behance.net/gallery/249912255/MediCare-%28Medical-Service-Platform%29' },
    ],
  },
  {
    id: 'rithos',
    num: '02',
    layout: 'cinema',
    image: 'rithos',
    alt: "Domino's Bangladesh case study cover: 'Ordering pizza in Dhaka, without the friction', showing the redesigned site on a laptop and phone.",
    title: 'Rithos',
    subtitle: '',
    category: 'UI/UX • Figma',
    highlight: 'Complete UI/UX case study for a mental wellness mobile app — mood tracking, daily check-ins, AI-powered insights, journaling, breathing exercises, grounding tools, streaks, achievements, partner sharing, and privacy-focused wellness flows. Includes research, onboarding, app screens, design system, and final handoff.',
    points: [],
    links: [
      { kind: 'behance', label: 'View on Behance ↗', href: 'https://www.behance.net/gallery/250855633/Rithos-Mental-Wellness-Mood-Tracking-App' },
    ],
  },
  {
    id: 'gosnkr',
    num: '03',
    layout: 'split',
    image: 'gosnkr',
    alt: 'Bangladesh e-Passport Portal UX case study cover comparing the original portal with the mobile-first redesign.',
    title: 'GoSNKR',
    subtitle: '',
    category: 'UI/UX • Figma',
    highlight: 'Full-stack UI/UX system for a sneaker commerce platform — buyer discovery, store management, reseller flows, and operational dashboards. Deep dive into research, wireframes, component system, and handoff.',
    points: [],
    links: [
      { kind: 'behance', label: 'View on Behance ↗', href: 'https://www.behance.net/gallery/250283309/GoSKNR-A-Location-Based-Sneaker-Marketplace' },
    ],
  },
  {
    id: 'chronomus',
    num: '04',
    layout: 'editorial',
    image: 'chronomus',
    alt: 'Homeward case study cover: an older woman and her caregiver using the recovery app at home.',
    title: 'Chronomus',
    subtitle: '',
    category: 'UI/UX • E-Learning • Mobile App',
    highlight: 'Chronomus is a comprehensive e-learning platform designed to streamline the academic journey. The project focuses on intelligent task management, seamless chapter reviews, and an intuitive student dashboard to enhance productivity and exam preparation. The case study covers the complete design process, including user research, information architecture, wireframing, high-fidelity UI design, and an engaging mobile experience tailored for modern learners.',
    points: [],
    links: [
      { kind: 'behance', label: 'View on Behance ↗', href: 'https://www.behance.net/gallery/250636917/Chronomus-%28Intelligent-Learning-Platfrom%29' },
    ],
  },
]

/* ---------- 03 · Independent design projects ---------- */
export const projects = [
  {
    id: 'gosnkr', image: 'selected-gosknr', title: 'GoSNKR', type: 'UI/UX • Figma', summary: '',
    detail: 'Designed a full-stack UI/UX system for a sneaker commerce platform, including buyer discovery flows, store management tools, and reseller sourcing workflows. Emphasized live local inventory, personalized size filtering, seamless purchase and pickup journeys, and operational dashboards for stores and resellers.',
    links: [
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/X4iTQE04q5PKF8jRMgkKEh/GoSNKR?node-id=0-1&t=5DhdclD10LKZ5vm8-1' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/X4iTQE04q5PKF8jRMgkKEh/GoSNKR?node-id=124-14&t=PPWkzpRULOFi9XTJ-1' },
    ],
  },
  {
    id: 'three-cs', image: 'selected-3cs', title: '3CS Website Redesign', type: 'UI/UX • Figma', summary: '', detail: '', live: true,
    links: [
      { kind: 'live', label: 'Live Link', href: 'https://dusk-barge-15637125.figma.site' },
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/TbnAUbcNUuU8PP3kyEHxe0/Untitled?node-id=0-1&t=68wgrvJiLzpoBVSf-1' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/make/u4UePLfLVvNcv8fb8kWUXa/3CS-Website-Redesign?t=uQ73T7gMfMtLZQOo-20&fullscreen=1' },
    ],
  },
  {
    id: 'vehiqqo', image: 'selected-vehiqqo', title: 'Vehiqqo', type: 'UI/UX • Vehicle Transfer Platform', summary: '', detail: 'Vehiqqo is an end-to-end vehicle transfer and fleet management platform featuring a Customer Portal, Driver App, and Admin Dashboard. The platform streamlines transport requests, driver management, mission assignments, vehicle inspections, delivery verification, expense tracking, invoicing, and operational monitoring.', live: true,
    links: [
      { kind: 'live', label: 'Live Link', href: 'https://vehiqqo.com/' },
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/yocYgvkoXILPhOyp1AGQK0/amraoui?node-id=0-1&t=5ulqwdngqysbsXm8-1' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/yocYgvkoXILPhOyp1AGQK0/amraoui?node-id=67-1890&t=5ulqwdngqysbsXm8-1' },
    ],
  },
  {
    id: 'stunneralert', image: 'selected-stunner', title: 'StunnerAlert – Beauty Services Marketplace', type: 'UI/UX • Figma', summary: '', detail: 'Designed a complete UI/UX system for a beauty services marketplace, including customer booking, artist discovery, business verification, appointment scheduling, payments, reviews, cancellations, notifications, and a comprehensive admin dashboard.', live: true,
    links: [
      { kind: 'live', label: 'Live Link', href: 'https://stunneralert.com.au/#home' },
      { kind: 'live', label: 'Live App Link', href: 'https://play.google.com/store/apps/details?id=com.maruf.stunneralert&hl=en' },
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/1GxfbPUt3QmEuyQabOQ85i/memillennial-%7C%7C-Beauty-Services-Application?node-id=0-1&t=V2WiMc0VNfUNYIQB-1' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/1GxfbPUt3QmEuyQabOQ85i/memillennial-%7C%7C-Beauty-Services-Application?node-id=4-1087&t=V2WiMc0VNfUNYIQB-1' },
    ],
  },
  {
    id: 'four-elements-electric', image: 'selected-four-element', title: 'Four Elements Electric', type: 'UI/UX • Figma', summary: '', detail: 'Designed an end-to-end UI/UX system for an electrical service platform, including quote flows, troubleshooting, safety reminders, trusted partners, and admin dashboard management.', live: true,
    links: [
      { kind: 'live', label: 'Live Link', href: 'https://play.google.com/store/apps/details?id=com.fourelements.electric' },
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/4IrZuhI70KAB1f83MASEIk/Ashley?node-id=0-1&t=201b6xdFoa6h0UTs-1' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/4IrZuhI70KAB1f83MASEIk/Ashley?node-id=7-471&t=m40JY4ChHOTkftzB-1' },
    ],
  },
  {
    id: 'currently', image: 'selected-currently', title: 'Currently', type: 'UI/UX • Figma', summary: '', detail: 'Designed a full mobile app experience for a focus and study management platform, covering onboarding, synced classroom assignments, AI/manual study planning, session tracking, progress insights, and account/settings flows.',
    links: [
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/KDxheFxpcMYTB2Qu5w7Fhg/areito?node-id=0-1&t=hsUiGGXtgAvACEk7-1' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/KDxheFxpcMYTB2Qu5w7Fhg/areito?node-id=133-341&t=i24rsVvUktO2sZ2m-1' },
    ],
  },
  {
    id: 'medicare', image: 'selected-medicare', title: 'Medicare', type: 'UI/UX • Figma • Web Platform', summary: '', detail: 'Designed a complete healthcare ecosystem platform including doctor consultation, hospital directory, medicine management, prescription upload system, medical equipment shop, and advanced RFQ (Request for Quote) system, plus order tracking, invoice management, wishlist, and agent portal flows.',
    links: [
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/AvQ4j7lZApWSNw0nA4Zom0/Medical?node-id=0-1&t=wI5S2T2qtxBc08X2-1' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/AvQ4j7lZApWSNw0nA4Zom0/Medical?node-id=1-4&t=Var3HqRj0hXr3c6W-1' },
    ],
  },
  {
    id: 'testora', image: 'selected-testora', title: 'Testora', type: 'UI/UX • Figma', summary: '', detail: 'E-learning platform UX for mobile app, website, and admin dashboard with quiz flows, mock exams, rankings, subscriptions, and progress tracking.', live: true,
    links: [
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/xzLse03C8V9zEkLmISsQs6/E-Learning?node-id=380-1019&t=uYW75KGfMHZkBMeQ-1' },
      { kind: 'live', label: 'Live Link', href: 'https://testora-frontend.vercel.app/' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/xzLse03C8V9zEkLmISsQs6/E-Learning?node-id=1-2&t=4QJ7DfQ635PD0zrY-1' },
    ],
  },
  {
    id: 'mental-wellness', image: 'rithos', title: 'Mental Wellness App', type: 'UI/UX • Figma', summary: '', detail: 'Mental wellness UX for mobile app and admin dashboard with calming interfaces, guided self-care flows, mood tracking, and supportive user management experiences.',
    links: [
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/6EtLehvHAYlZyRiI8KBXwt/Mental-wellness-app?node-id=0-1&t=tVJXcv6dMHqSnmpR-1' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/6EtLehvHAYlZyRiI8KBXwt/Mental-wellness-app?node-id=14-13&t=UBU7HKhS3pXpjFnv-1' },
    ],
  },
  {
    id: 'care360', image: 'homeward', title: 'Care360', type: 'UI/UX • Figma', summary: '', detail: 'Designed a complete healthcare super app covering doctor appointments, emergency medical support, ambulance tracking, AI-powered prescription scanning, pharmacy ordering, medicine reminders, patient health records, and secure payment systems.',
    links: [
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/iHH2ytEMBLnrCuZjzRjoNU/care360?node-id=0-1&t=qMb859t7wsy5r34l-1' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/iHH2ytEMBLnrCuZjzRjoNU/care360?node-id=401-11822&t=DhK4Dxhx5VMxcj6F-1' },
    ],
  },
  {
    id: 'cura-explore', image: 'selected-vehiqqo', title: 'Cura Explore', type: 'UI/UX • Car Rental Platform • Customer App • Admin Dashboard', summary: '',
    detail: 'Designed a comprehensive car rental platform that connects customers with premium vehicles through a seamless booking experience. The platform includes customer-facing vehicle discovery and reservation flows, alongside an extensive admin dashboard for customer management, reservations, fleet management, vehicle maintenance, payments, deposits, damage reports, analytics and operational management.',
    designUrl: 'https://www.figma.com/design/r3SiBVU0AbIWkVjwmpL2Fa/webbuildtrans?t=OZXCK4LOHE1dfUOM-0', liveUrl: '',
  },
  {
    id: 'houseops', image: 'homeward', title: 'HouseOps', type: 'UI/UX • Mobile App • Relocation Platform • Multi-Role Dashboard', summary: '',
    detail: 'Designed a mobile-first military relocation intelligence platform that simplifies the Permanent Change of Station (PCS) experience for military families, veterans, landlords and service providers. The platform combines verified housing listings, BAH-based affordability guidance, commute intelligence, relocation checklists, schools, childcare, moving resources and secure communication. It includes dedicated experiences for military families, landlords, base partners, service providers and administrators.',
    designUrl: 'https://www.figma.com/design/HH46KaFHWsn3pStbWRE02Y/HouseOPS?t=8uKKJ9f9XTHW60nH-', liveUrl: '',
  },
  {
    id: 'fiki-transit', image: 'courier', title: 'Fiki Transit', type: 'UI/UX • Driver App • Admin Dashboard • Transportation Management', summary: '',
    detail: 'Designed a ride scheduling and transportation management platform with dedicated Driver and Admin experiences. The Driver interface includes authentication, daily and upcoming ride schedules, pickup and drop-off details, trip actions, availability management, optional live location sharing and notifications. The Admin dashboard supports ride creation, driver assignment, ride editing and cancellation, recurring scheduling, driver management, dashboard statistics, trip tracking and notifications.',
    designUrl: 'https://www.figma.com/design/KPPS8k3WJ1NDzP44EKxRrR/Fiki-Transit?t=OZXCK4LOHE1dfUOM-0', liveUrl: 'https://fikitransit.com/', live: true,
  },
  {
    id: 'bidsrush', image: 'picknear', title: 'BidsRush', type: 'UI/UX • Live Auction Marketplace • Mobile App • Admin Dashboard', summary: '',
    detail: 'Designed a complete live auction marketplace connecting buyers and sellers through real-time auction experiences. The platform includes live auction streaming, real-time bidding, product categories, seller onboarding, secure payments, buyer protection, order tracking and seller management. The project also includes an admin dashboard for user management, business management, shipping operations, stream moderation and platform analytics.',
    designUrl: 'https://www.figma.com/design/CkM5nTpLF7jSipVWMrsoo6/Bid-Rush?t=aftY1tY6DuuJcsQ9-0', liveUrl: '',
  },
  {
    id: 'chorcha-parents', image: 'chronomus', title: 'Chorcha Parents', type: 'UI/UX • Education • Parent Mobile App', summary: '',
    detail: 'Designed a parent-focused educational mobile app experience featuring a Bangla notification center, academic updates, student activity notifications, progress-related alerts and important reminders. The interface includes both light and dark themes, with clear notification cards and accessible information presentation for parents.',
    designUrl: 'https://www.figma.com/design/UF1sWZrEO6hTncEjUKvTUX/Chorcha-Task?t=cKKYCDxuLpwv2ueR-0', liveUrl: 'https://play.google.com/store/apps/details?id=com.chorcha.ai&pcampaignid=web_share', live: true,
  },
  {
    id: 'coursue', image: 'chronomus', title: 'Coursue', type: 'UI/UX • E-Learning • Website • Student Dashboard • Mobile Design System', summary: '',
    detail: 'Designed a complete online learning platform featuring a marketing website, course discovery experience and student dashboard. The platform includes course browsing, instructor information, pricing plans, assignments, schedules, messages, certificates and learning progress tracking. The project also includes a dedicated responsive mobile landing page and design system.',
    designUrl: 'https://www.figma.com/design/ysstXBUyI51K9hpFmmZQOG/Untitled?node-id=0-1&p=f&t=71eNNVjA6d0VKXEh-0', liveUrl: '',
  },
  {
    id: 'shikha-squad', image: 'rithos', title: 'Shikha Squad', type: 'UI/UX • Education • Online Learning Platform', summary: '',
    detail: 'Designed an online learning platform focused on making education more accessible and engaging. The experience includes course discovery, academic levels such as O Level, AS Level and A2 Level, course categories, instructor-led learning content, student stories and learning resources.',
    designUrl: 'https://www.behance.net/gallery/256951637/Shikkha-Squared-EdTech-Website-Homepage-Redesign', liveUrl: '',
  },
  {
    id: 'travel-tech', image: 'gozayaan', title: 'Travel Tech', type: 'UI/UX • Travel Booking • Website', summary: '',
    detail: 'Designed a modern travel booking website focused on simplifying travel planning and destination discovery. The platform features flight search, popular flight deals, destination exploration, travel planning information, travel agency services, customer testimonials and an intuitive journey-booking experience.',
    designUrl: 'https://www.behance.net/gallery/255473231/Travel-Tech-Travel-Tech-Website-Design', liveUrl: '',
  },
  {
    id: 'zahler', image: 'aurum', title: 'Zahler', type: 'UI/UX • E-Commerce • Wellness • Website', summary: '',
    detail: 'Designed a premium wellness and supplements e-commerce website featuring product discovery, category navigation, featured products, best sellers, trending supplements and detailed product information. The experience also highlights brand heritage, product formulations, customer reviews, educational content and a streamlined shopping journey.',
    designUrl: 'https://www.behance.net/gallery/257980613/Website-UIUX-Design-Zahler', liveUrl: '',
  },
  {
    id: 'meridian', image: 'medicare', title: 'Meridian', type: 'UI/UX • Healthcare • Medical Services • Website', summary: '',
    detail: 'Designed a modern healthcare website focused on making health services and care information easier to understand and access. The experience includes healthcare information, service explanations, consultation and visit-booking calls to action, support options and plan comparisons, with responsive desktop and mobile layouts.',
    designUrl: 'https://www.behance.net/gallery/255474563/Meridian-Health-Telemedicine-Website-UIUX-Design', liveUrl: '',
  },
  {
    id: 'hubstaff', image: 'obaknil-engine', title: 'Hubstaff', type: 'UI/UX • SaaS • Time Tracking • Workforce Management', summary: '',
    detail: 'Designed a workforce management and time-tracking SaaS website focused on helping organizations understand productivity and manage distributed teams. The platform showcases time tracking, team activity, productivity insights, reporting, workflow management, integrations and organizational analytics through a structured, user-friendly experience.',
    designUrl: 'https://www.behance.net/gallery/255473153/Hubstaff-Modern-SaaS-Landing-Page-Product-Experience', liveUrl: '',
  },
  {
    id: 'store-discovery', image: 'picknear', title: 'Store & Product Discovery', type: 'UI/UX • Figma', summary: '', detail: 'Location-based product discovery app + admin dashboard: auth, search/filter, store details, product list, map view, and admin store/product management.',
    links: [{ kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/RDQXdBzSRozyaSaM0shRup/job-task?node-id=0-1' }],
  },
  {
    id: 'vera', image: 'ecostay', title: 'VERA', type: 'UI/UX • Figma', summary: '', detail: 'Fashion e-commerce case study: user flows, information architecture, hi-fi UI, micro-interactions, and motion.',
    links: [
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/JuSo1sA3eLKD8jjkwKUvP8/VERA--Fashion-E-Commerce-Mobile-App-?node-id=0-1&p=f' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/JuSo1sA3eLKD8jjkwKUvP8/VERA--Fashion-E-Commerce-Mobile-App-?node-id=2-13&t=sXBi8SMn1rx3O06Z-1' },
    ],
  },
  {
    id: 'online-pharmacy', image: 'minister', title: 'Online Pharmacy', type: 'UI/UX • Figma', summary: '', detail: 'End-to-end pharmacy UX: prescription upload flow, secure checkout, order tracking system.',
    links: [
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/ggS7J8doykW0ZFisX3WNOt/Online-Pharmacy-Mobile-App?node-id=0-1&p=f' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/ggS7J8doykW0ZFisX3WNOt/Online-Pharmacy-Mobile-App?node-id=1-2&t=bvP093dK4keIr0Jo-1&starting-point-node-id=1%3A2' },
    ],
  },
  {
    id: 'aurum-stays', image: 'aurum', title: 'Aurum Stays', type: 'UI/UX • Figma', summary: '', detail: 'Luxury hotel booking UX: responsive layouts, search-to-payment flow, subtle animations.',
    links: [
      { kind: 'figma', label: 'Design Link', href: 'https://www.figma.com/design/TLNdNskdiT7m0jwjhkzVCp/Aurum-Stays--Luxury-Hotel-Booking-App-?node-id=0-1&p=f' },
      { kind: 'figma', label: 'Prototype Link', href: 'https://www.figma.com/proto/TLNdNskdiT7m0jwjhkzVCp/Aurum-Stays--Luxury-Hotel-Booking-App-?node-id=3-45&t=AiiyBXuZPoSZg06y-1&starting-point-node-id=1%3A2' },
    ],
  },
  {
    id: 'slidespark', image: 'obaknil-app', title: 'SlideSpark', type: 'Flutter • Firebase', summary: '', detail: 'UI/UX-focused app for creating, editing, and sharing slides, with smooth navigation and layouts, built and shipped with Flutter and Firebase.', live: true,
    links: [{ kind: 'live', label: 'Live Link', href: 'https://play.google.com/store/apps/details?id=com.SparkStudio.slideSpark&pcampaignid=web_share' }],
  },
  {
    id: 'zoomtex', image: 'walton', title: 'ZoomTex', type: 'Web • JS', summary: '', detail: 'E-commerce website with clean UI, structured product layout, and an intuitive shopping flow.', live: true,
    links: [{ kind: 'live', label: 'Live Link', href: 'https://salmaanrahman.github.io/ecom/' }],
  },
  {
    id: 'gaming', image: 'dominos-site', title: 'Online Gaming Platform', type: 'Web • Team', summary: '', detail: 'Responsive gaming platform built as a team project, with an emphasis on layout clarity and user interaction.',
    links: [{ kind: 'case', label: 'GitHub', href: 'https://github.com/MubinFaysal/WebProject' }],
  },
  {
    id: 'job-uthso', image: 'obaknil-super', title: 'Job Uthso', type: 'UI/UX • Web', summary: '', detail: 'Intuitive UI flows for freelancers and recruiters on a remote job platform, with clean navigation throughout.',
    links: [{ kind: 'case', label: 'GitHub', href: 'https://github.com/salmaanrahman/Job_Uthso-project' }],
  },
  {
    id: 'leafcare', image: 'ecostay', title: 'LeafCare', type: 'UI/UX • ML', summary: '', detail: 'Leaf disease detection platform with a step-by-step flow designed for non-technical users, focused on strong readability and a responsive layout.', live: true,
    links: [{ kind: 'live', label: 'Live Link', href: 'https://sesame-leaf-disease-wje4pgzxthcnua2runfy5t.streamlit.app/' }],
  },
]

/* ---------- 04 · Profile ---------- */
export const experience = [
  {
    role: 'UI/UX Designer',
    org: 'STS Startup',
    period: 'Feb 2025 – Present',
    current: true,
    points: [
      'Currently working as a UI/UX Designer, contributing to the design of mobile applications, websites, and dashboard systems. Focused on user-centered interfaces, design consistency, responsive layouts, and effective developer handoff.',
    ],
  },
]

export const competencies = [
  'UX Research & User Flows', 'UX Strategy', 'Wireframing & High-Fidelity UI', 'Interactive Prototyping', 'Front-end Prototyping (React)',
  'Design Systems', 'Information Architecture', 'Usability Evaluation', 'Conversion-Focused UX',
  'Mobile-First & Responsive', 'Accessibility', 'UX Case Studies', 'Developer Handoff',
]

export const tools = [
  { group: 'Design', items: ['Figma: Auto Layout, Components, Variables, Prototyping', 'FigJam'] },
  { group: 'Front-end', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Tailwind CSS', 'Motion'] },
  { group: 'Programming', items: ['C', 'Java', 'Python (Pandas, NumPy, TensorFlow)', 'SQL, SQLite3'] },
  { group: 'Other', items: ['Git', 'Windows & Linux', 'Technical documentation'] },
]

export const process = [
  { step: 'Research', text: 'Behaviour analysis, heuristic audits and journey walkthroughs to find where people stall.' },
  { step: 'Structure', text: 'Information architecture and user flows that remove steps before pixels exist.' },
  { step: 'Design', text: 'High-fidelity UI on a token-based design system, prototyped end to end.' },
  { step: 'Handoff', text: 'Developer-ready specs, and front-end builds when proving feasibility matters.' },
]

export const education = {
  degree: 'CSE Graduate',
  cgpa: '3.21',
  institution: 'Daffodil International University',
  graduation: 'January 2026',
}

export const publications = [
  { title: 'Burmese Grape Leaf Disease Dataset for Computer Vision-Based Plant Diagnosis', venue: 'Data in Brief' },
  { title: 'Behavioral Data-Driven Prediction of Suicide Risk Using Machine Learning', venue: 'IDAA 2025' },
  { title: 'Diagnosing Jujube Leaf Diseases via Image Classification', venue: 'ICBISD 2025' },
  { title: 'Early Detection of Sesame Leaf Diseases using CNN', venue: 'ICBISD 2025' },
]

export const extraCurricularActivities = {
  description: 'Leadership and participation.',
  activities: [
    'Crack The Dataset 2024, DIU',
    'Unlock The Algorithm (Fall 2023), DIU',
    'Sports Secretary, DIU Blood Donation Club',
    'Executive Member, Computer Programming Club (CPC)',
  ],
}

export const volunteering = {
  title: 'Volunteer, I2I Fresh Graduate Program',
  by: 'Skill Jobs · September 2025',
  text: 'Coordinated logistics for 200+ participants.',
}

export const languages = ['Bangla (Native)', 'English (Fluent)', 'Hindi (Conversational)']
