import futurepreneursPoster from "@/assets/events/futurepreneurs.webp";
import renaissancePoster from "@/assets/events/renaissance.webp";
import wellnessPoster from "@/assets/events/wellness.webp";

export const SITE = {
  name: "DRMC Youth Club",
  short: "DRMCYC",
  tagline:
    "Empowering the Youth and Creating a Collective Impact | Shaping Tomorrow's Leaders for a Bright Future!",
  shortTagline: "Embrace leadership, creativity, & teamwork!",
  email: "drmcyouthclub03@gmail.com",
  facebook: "https://facebook.com/drmcyc",
  instagram: "https://instagram.com/drmcyc.official",
  location: "Dhaka Residential Model College",
  locationUrl: "https://maps.app.goo.gl/uW2tmeLQxPZj4gMw6",
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Activities", to: "/activities" },
  { label: "Events", to: "/events" },
  { label: "Committee", to: "/committee" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

export const VISION =
  "To empower youth to excel in every aspect of life, cultivating resilience, community-building, and leadership to shape tomorrow\u2019s changemakers for a brighter future.";

export const WHO_WE_ARE_SHORT =
  "DRMC Youth Club is a dynamic platform under the esteemed Dhaka Residential Model College (DRMC), creating a supportive and empowering space where academic excellence meets overall well-being. Through leadership, creativity, teamwork, and meaningful initiatives, we bring students together to grow and make a positive impact.";

export const WHO_WE_ARE_FULL =
  "DRMC Youth Club is a dynamic platform under the esteemed Dhaka Residential Model College (DRMC). In alignment with DRMC's vision for holistic physical, mental, and moral growth, our club creates a supportive and empowering space where academic excellence meets overall well-being. We bring students together to embrace leadership, creativity, and teamwork through thrilling activities and meaningful initiatives.";

export const HERO_INTRO =
  "Welcome to DRMC Youth Club, a dynamic initiative under Dhaka Residential Model College. Focusing on mental health, food & nutrition, and youth engagement, we empower students with leadership, creativity, and teamwork to foster holistic growth and shape the leaders of tomorrow.";

export const CONTACT_INTRO =
  "Have a question or want to connect with DRMC Youth Club?\nReach out to us through our official platforms.";

export const MISSION = [
  {
    title: "Holistic Well-being",
    body: "Promote mental health awareness and balanced food & nutrition habits among students.",
  },
  {
    title: "Active Youth Engagement",
    body: "Provide dynamic extracurricular opportunities that nurture leadership, creativity, and collaborative teamwork.",
  },
  {
    title: "Collective Impact",
    body: "Foster personal growth and community development to build on the esteemed legacy and success of DRMC.",
  },
];

export const ACTIVITIES = [
  {
    icon: "heart" as const,
    title: "Mental Health & Well-being",
    body: "Interactive sessions, workshops, and open forums focused on teenage mental health, stress management, and emotional wellness.",
  },
  {
    icon: "leaf" as const,
    title: "Food & Nutrition Awareness",
    body: "Educational programs, seminars, and campaigns promoting healthy eating habits and balanced lifestyles for students.",
  },
  {
    icon: "compass" as const,
    title: "Leadership & Team-Building",
    body: "Practical training sessions and bootcamps to develop communication, collaboration, and organizational skills.",
  },
  {
    icon: "trophy" as const,
    title: "Youth Festivals & Competitions",
    body: "Organizing club events, panel discussions, and collaborative student initiatives.",
  },
  {
    icon: "users" as const,
    title: "Community Building & Impact Projects",
    body: "Social welfare drives, outreach activities, and collective student-led projects for positive societal change.",
  },
];

export type EventItem = {
  slug: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  /** Banner image; cards are shown without one until it is added. */
  poster?: string;
  description: string;
  highlights: string[];
  short?: string;
  overview?: string;
  meta?: { label: string; value: string }[];
  speakers?: string[];
};

export const EVENTS: EventItem[] = [
  {
    slug: "project-renaissance",
    poster: renaissancePoster,
    name: "RENAISSANCE",
    date: "28 March 2026",
    time: "10:00 AM – 4:30 PM",
    venue: "Dhaka Residential Model College",
    description:
      "DRMC Youth Club proudly presented RENAISSANCE, a motivational summit designed to inspire students to overcome academic challenges, rebuild motivation, and unlock their true potential through the right mindset, strategy, and discipline.",
    highlights: [
      "IQ Test",
      "General Knowledge Olympiad",
      "Mindset Mastery Challenge",
      "InsightX: AI Data Battle",
    ],
    short:
      "A motivational summit to restart, refocus and rise \u2014 built around mindset, strategy and discipline.",
    overview:
      "The event brought together students through competitive challenges focused on logical reasoning, general knowledge, strategic thinking, and AI-based data analysis, creating an engaging platform for intellectual growth and skill development.",
  },
  {
    slug: "project-wellness",
    poster: wellnessPoster,
    name: "WELLNESS",
    date: "29 September 2025",
    time: "12:00 PM – 3:00 PM",
    venue: "Dhaka Residential Model College",
    description:
      "DRMC Youth Club presented WELLNESS, a mental health awareness seminar designed to create a safe and supportive environment for students to discuss mental health, manage academic and personal pressures, and develop greater self-awareness and resilience.",
    highlights: [
      "Mental Health Awareness",
      "Interactive Discussions",
      "Expert Talks & Speeches",
      "Q&A Session",
      "Personal Stories & Shared Experiences",
      "Certificate of Completion",
    ],
    meta: [
      { label: "Partnered with", value: "Moshal Mental Health" },
      { label: "Primary Guest Speaker", value: "Maria Mumu" },
    ],
    short: "A mental health awareness seminar creating a safe, supportive space for students.",
    overview:
      "The seminar brought students together to raise awareness about mental health, address common challenges such as stress and burnout, and encourage open conversations in a supportive environment.",
  },
  {
    slug: "futurepreneurs",
    poster: futurepreneursPoster,
    name: "FUTUREPRENEURS",
    date: "6 November 2024",
    time: "2:00 PM",
    venue: "Dhaka Residential Model College",
    description:
      "DRMC Youth Club presented FUTUREPRENEURS, an entrepreneurial seminar designed to inspire students to explore entrepreneurship, learn from successful entrepreneurs, and develop the confidence to pursue their own entrepreneurial journeys.",
    highlights: [
      "Entrepreneurship Insights",
      "Talks from Successful Entrepreneurs",
      "Networking Opportunities",
      "Entrepreneurial Inspiration",
    ],
    short: "An entrepreneurial seminar inspiring students to explore and pursue entrepreneurship.",
    speakers: ["Ghulam Sumdany", "Sazzad Ahsan", "Mashud Al Kaosar — Ex-Remian"],
    meta: [
      { label: "Powered by", value: "Haramain Store" },
      { label: "Eligibility", value: "Students of Dhaka Residential Model College" },
    ],
  },
];

export const COMMITTEE = [
  ["01", "President", "Ferdaus Hossain Zeem", "11327", "XII-F", "Day"],
  ["02", "General Secretary", "Sabahuddin Ahmed", "8688", "XII-C", "Day"],
  ["03", "Vice-President (Administrative)", "Ishfar Rahman Dhrubo", "11312", "XII-C", "Day"],
  ["04", "Vice-President (Central)", "A.S.M Ahnaf Tawhid", "8653", "XII-G", "Day"],
  ["05", "Joint Secretary", "Najidur Rashid", "15238", "XII-F", "Day"],
  ["06", "Organizing Secretary", "Md. Muaz Bin Alam", "8666", "XII-G", "Day"],
  ["07", "Office Secretary", "Md. Marsad Alam Afnan", "11284", "XII-C", "Day"],
  ["08", "Treasurer", "G.M. Afnan Saif", "12244", "XII-F", "Day"],
  ["09", "Publication Secretary", "Himel Chowdhury", "15337", "XII-C", "Day"],
  ["10", "IT Secretary", "Faisal Haque Haidary Prothom", "15206", "XII-C", "Day"],
  ["11", "Human Resource Secretary", "Nahyan Sarder", "8742", "XII-C", "Day"],
  ["12", "External Affairs Secretary", "Mustaque Tahmid Mubin", "15262", "XII-F", "Day"],
] as const;

// Photos of club activities; the Gallery shows "Coming Soon" while this is empty.
export const GALLERY: { src: string; title: string; detail: string }[] = [];

// Put the registration form's address here; until then "Join Us" only says it is coming soon.
export const JOIN_URL = "";
