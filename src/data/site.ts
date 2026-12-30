import hatha from "@/assets/hatha.jpg";
import ashtanga from "@/assets/ashtanga.jpg";
import meditation from "@/assets/meditation.jpg";
import pranayama from "@/assets/pranayama.jpg";
import beginner from "@/assets/beginner.jpg";
import personal from "@/assets/personal.jpg";
import campus from "@/assets/campus.jpg";
import schoolsHero from "@/assets/schools-hero.jpg";
import corporateHero from "@/assets/corporate-hero.jpg";
import tratakHero from "@/assets/tratak-hero.jpg";
import cyclicMeditation from "@/assets/cyclic-meditation.jpg";
import yogaNidra from "@/assets/yoga-nidra.jpg";
import chairYoga from "@/assets/chair-yoga.jpg";
import suryaNamaskar from "@/assets/surya-namaskar.jpg";

/**
 * EDITABLE STUDIO DETAILS — replace placeholders with real information.
 * Leave whatsappNumber empty until a real number (international format, digits only) is available.
 */
export const siteUrl = "https://irasyogahouse.vercel.app";

export const studio = {
  name: "IRA's yoga house",
  phone: "+91 78755 99173",
  email: "irasyogahouse@gmail.com",
  address: "Pune, Maharashtra",
  hours: "Mon – Sat: 6:30 AM – 8:30 PM | Sun: 8:00 AM – 1:00 PM",
  whatsappNumber: "917875599173",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Pune%2C%20Maharashtra&t=&z=12&ie=UTF8&iwloc=&output=embed",
  web3FormsAccessKey:
    (typeof import.meta !== "undefined" && import.meta.env?.["VITE_WEB3FORMS_ACCESS_KEY"]) ||
    (typeof process !== "undefined" && process.env?.["VITE_WEB3FORMS_ACCESS_KEY"]) ||
    "",
};

export function whatsappLink(
  number: string,
  message = "Hello IRA's yoga house, I'd like to know more about your classes.",
) {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export type ProgramId =
  | "school-demo"
  | "corporate-demo"
  | "cyclic"
  | "yoganidra"
  | "tratak"
  | "chairyoga"
  | "pranayama"
  | "suryanamaskar"
  | "hatha"
  | "ashtanga"
  | "meditation"
  | "beginner"
  | "personal"
  | "campus";

export type ServiceSolution = {
  id: ProgramId;
  name: string;
  bestFor: string;
  oneLine: string;
  duration: string;
  whatItIs: string;
  targetAudience: string;
  outcome: string;
  benefits: string[];
  whoCanJoin: string;
  setupNeeded: string;
  matRequirement: string;
  iconName: "cyclic" | "yoganidra" | "tratak" | "chairyoga" | "pranayama" | "suryanamaskar";
  videoType?: "youtube" | "html5";
  videoSource?: string;
  videoTitle?: string;
};

export const serviceSolutions: ServiceSolution[] = [
  {
    id: "cyclic",
    name: "Cyclic Meditation (CM)",
    bestFor: "High stress, anger, restless mind",
    oneLine: "Best for high stress, anger & employee burnout week",
    duration: "30–40 MIN",
    whatItIs:
      "A guided moving meditation combining gentle yoga postures with quiet awareness. It alternates slow movement with restful pauses to ease physical tension and settle a restless mind.",
    targetAudience: "Students before exams, corporate teams during busy work weeks",
    outcome: "Steadier breathing, eased tension, and a calmer mind.",
    benefits: [
      "Encourages a slower, more grounded pace during stressful weeks",
      "Combines slow mindful movement with quiet stillness",
      "Alternates standing postures with restorative relaxation on the mat",
    ],
    whoCanJoin: "Students Std 2nd+, corporate executives, educators, anyone feeling restless or stressed.",
    setupNeeded: "Yoga mats required. Quiet hall, studio, or open conference space with mats.",
    matRequirement: "Yoga Mat Needed",
    iconName: "cyclic",
    videoType: "youtube",
    videoSource: "https://www.youtube-nocookie.com/embed/kPMaIj4WPrY",
    videoTitle: "Cyclic Meditation for Stress Management — Moving Meditation Practice",
  },
  {
    id: "yoganidra",
    name: "Yoga Nidra — Yogic Sleep",
    bestFor: "Sleep issues, exam anxiety, mental fatigue",
    oneLine: "Best for exam stress, restless nights & tired minds",
    duration: "20–30 MIN",
    whatItIs:
      "A structured, lying-down or seated guided relaxation. Gentle body-scan and breathing cues help release tension and prepare your mind and body for deeper rest.",
    targetAudience: "Hostel students, night-shift employees, teachers, high-stress teams",
    outcome: "Deep relaxation, calmer evenings, and better readiness for sleep.",
    benefits: [
      "Helps you step away from busy thoughts and unwind deeply",
      "Supports calm breathing and physical tension release",
      "Useful before exams or at the end of demanding workdays",
    ],
    whoCanJoin: "All age groups (Std 2nd to senior executives). No prior flexibility needed.",
    setupNeeded: "Quiet room, yoga mats with blankets, or comfortable reclining chairs.",
    matRequirement: "Mats or Chairs",
    iconName: "yoganidra",
    videoType: "youtube",
    videoSource: "https://www.youtube-nocookie.com/embed/jb24UmmjqFk",
    videoTitle: "Guided Yoga Nidra (NSDR) for Restorative Deep Sleep",
  },
  {
    id: "tratak",
    name: "Tratak — Jyoti & Bindu Tratak",
    bestFor: "Lack of focus, mobile distraction, eye strain",
    oneLine: "Best for screen fatigue, distraction & study concentration",
    duration: "15–20 MIN",
    whatItIs:
      "Traditional steady gazing meditation. Jyoti Tratak uses a candle flame; Bindu Tratak uses a simple focal dot to give wandering attention a calm, steady anchor.",
    targetAudience: "Students Std 2nd+, software engineers, IT professionals, design teams",
    outcome: "Steadier concentration, a break from constant scrolling, and rested eyes.",
    benefits: [
      "Simple daily practice to step back from phone distraction",
      "Gives tired eyes a break after long hours on screens",
      "Helps quiet racing thoughts before study or sleep",
    ],
    whoCanJoin: "Students Std 2nd+ and working professionals. Helpful for exam batches and desk workers.",
    setupNeeded: "Dimly lit room; chairs or seated floor space. Candle stands or focal point cards provided.",
    matRequirement: "No Mat Required",
    iconName: "tratak",
    videoType: "youtube",
    videoSource: "https://www.youtube-nocookie.com/embed/_IYH3foigeo",
    videoTitle: "Trataka — Candle Flame Gazing & Concentration Practice",
  },
  {
    id: "chairyoga",
    name: "Chair Yoga — Desk & Classroom Release",
    bestFor: "Office staff, teachers, students in classroom",
    oneLine: "Best for desk workers, teachers & students in uniform",
    duration: "20–30 MIN",
    whatItIs:
      "Gentle yoga stretches done entirely while seated on a standard chair. Targets neck stiffness, rounded shoulders, lower back tightness, and tired wrists.",
    targetAudience: "Corporates, staff rooms, coaching institutes, long study hours",
    outcome: "Eases neck and back stiffness; can be practiced in school uniform or office attire.",
    benefits: [
      "No mats or athletic clothing needed — practice in uniform or office wear",
      "Gentle relief for stiff necks, shoulders, and lower backs",
      "Refreshes energy during long afternoon work or study blocks",
    ],
    whoCanJoin: "Anyone sitting for more than 4 hours a day.",
    setupNeeded: "Standard chairs in conference room, classroom, or staff room. No mats needed.",
    matRequirement: "No Mat Required",
    iconName: "chairyoga",
    videoType: "youtube",
    videoSource: "https://www.youtube-nocookie.com/embed/tAUf7aajBWE",
    videoTitle: "Chair Yoga & Desk Stress Relief Walkthrough",
  },
  {
    id: "pranayama",
    name: "Breathwork & Pranayama",
    bestFor: "Anxiety, panic before exam/presentation, low energy",
    oneLine: "Best for exam nerves, busy meetings & everyday calm",
    duration: "15–25 MIN",
    whatItIs:
      "Traditional, approachable breathing techniques including Anulom Vilom (alternate nostril), Bhramari (humming breath), Box Breathing, 4-7-8 breathing, and gentle energizing Bhastrika.",
    targetAudience: "Students entering exam halls, professionals facing big meetings, general teams",
    outcome: "Steadier breathing, calmer nerves, and clearer focus.",
    benefits: [
      "Easy techniques you can pause and use whenever stress rises",
      "Builds slow, steady breathing habits and awareness",
      "Practical tools students and employees can use anywhere",
    ],
    whoCanJoin: "Everyone.",
    setupNeeded: "Any seated chair or classroom environment. No mats needed.",
    matRequirement: "No Mat Required",
    iconName: "pranayama",
    videoType: "youtube",
    videoSource: "https://www.youtube-nocookie.com/embed/8VwufJrUhic",
    videoTitle: "Nadi Shodhana & Calming Pranayama Breathwork",
  },
  {
    id: "suryanamaskar",
    name: "Surya Namaskar — Mindful Flow",
    bestFor: "Overall fitness, morning energy, weight management",
    oneLine: "Best for morning assembly, corporate wellness & full-body mobility",
    duration: "30 MIN",
    whatItIs:
      "The classical 12-step sequence taught with steady breath awareness and clear alignment, without rushed cardio movements.",
    targetAudience: "School morning assemblies, corporate morning wellness, fitness groups",
    outcome: "Full-body stretch, steady stamina, rhythmic breathing, and morning energy.",
    benefits: [
      "Mobilizes major joints, hamstrings, spine, and chest",
      "Builds a gentle, consistent morning movement habit",
      "Encourages steady breathing and upright posture",
    ],
    whoCanJoin: "Beginners to experienced practitioners.",
    setupNeeded: "Yoga mats required. Open floor, studio, or assembly hall with mats.",
    matRequirement: "Yoga Mat Needed",
    iconName: "suryanamaskar",
    videoType: "youtube",
    videoSource: "https://www.youtube-nocookie.com/embed/_ENYL8qxKx0",
    videoTitle: "Traditional 12-Step Surya Namaskara Mindful Flow",
  },
];

export const schoolPrograms = [
  {
    id: "exam-calm",
    name: "Exam Calm",
    duration: "60 MIN",
    target: "Designed for Std 2nd to 12th before Prelims & Final Exams",
    description:
      "A high-impact workshop combining anti-anxiety breathing, eye and brain coordination exercises for focus, and guided Yoga Nidra for deep restorative sleep.",
    problemSolved: "Pre-exam anxiety, memory blank-outs, sleep deprivation, and nervous restlessness.",
    outcome: "Students feel noticeably calmer, sleep deeply before exam days, and recall learned concepts with ease.",
    features: [
      "Simple calming breathwork (Box Breathing & Bhramari)",
      "Gentle eye-rest and concentration exercises for study focus",
      "Guided Yoga Nidra relaxation for evening wind-down",
      "Posture alignment to ease study desk neck & back stiffness",
    ],
  },
  {
    id: "daily-focus",
    name: "Daily Focus Batch",
    duration: "30 MIN",
    target: "Morning assembly or first-period routine for all classes",
    description:
      "A structured morning sequence building physical posture, reducing smartphone distraction, and sharpening classroom attention span.",
    problemSolved: "Slouching desks, morning lethargy, scattered attention, and screen fatigue.",
    outcome: "Upright posture, active engagement, and calmer focus in class.",
    features: [
      "Spinal lengthening & chest opening for alert breathing",
      "Tratak gazing & visual focus exercises",
      "Rhythmic Surya Namaskar synchronization",
      "Quick 3-minute mindfulness centering before first lecture",
    ],
  },
  {
    id: "teacher-recharge",
    name: "Teacher Recharge",
    duration: "20 MIN",
    target: "Conducted in Staff Rooms & Common Halls for Faculty",
    description:
      "Chair-based restorative relief for teachers dealing with prolonged standing, blackboard neck strain, voice fatigue, and workday stress.",
    problemSolved: "Standing fatigue, lower back pain, vocal exhaustion, and educator stress.",
    outcome: "Eased physical tension, steadier energy, and a calmer classroom pace.",
    features: [
      "Staff room chair stretches — no uniform change required",
      "Shoulder, neck, and wrist release from grading and typing",
      "Cooling, gentle Pranayama (Sheetali & Bhramari)",
      "10-minute relaxation break to reset between heavy class periods",
    ],
  },
];

export const schoolDeliverables = [
  {
    title: "Pre & Post Feedback Form",
    desc: "Participant feedback summaries capturing student comfort, stress levels, and focus experience.",
  },
  {
    title: "Official Attendance Report",
    desc: "Session attendance records delivered directly to the Principal & Management.",
  },
  {
    title: "Media Kit for Annual Reports",
    desc: "Photos and video clips for your school's annual report, prospectus, and social media (with organizer approval).",
  },
  {
    title: "Certificates of Completion",
    desc: "Official Certificates of Completion provided for participating students.",
  },
];

export const corporatePrograms = [
  {
    id: "desk-destress",
    name: "De-Stress at Desk",
    duration: "30 MIN",
    setup: "Conference room or direct desk seating — No mat required",
    description:
      "Seated chair stretches releasing neck tension, tight shoulders, and lower-back stiffness, finished with a 5-minute eye-rest Tratak to ease screen fatigue.",
    problemSolved: "8–10 hours of screen sitting, neck stiffness, wrist strain, and afternoon slumps.",
    outcome: "Better seated comfort, eased screen fatigue, and refreshed afternoon focus.",
  },
  {
    id: "productivity-sleep",
    name: "Productivity & Better Sleep",
    duration: "60 MIN",
    setup: "Conference room, wellness hall, or hybrid online batch",
    description:
      "Calm, paced breathwork to settle workday stress, paired with guided Yoga Nidra relaxation to help employees unwind for deeper rest.",
    problemSolved: "Workday stress, restless sleep, mental fatigue, and burnout.",
    outcome: "Calmer evenings, steadier morning energy, and clearer focus at work.",
  },
  {
    id: "leadership-focus",
    name: "Leadership Focus & Clarity",
    duration: "45 MIN",
    setup: "Executive boardrooms, leadership retreats, or off-sites",
    description:
      "Guided Tratak gazing meditation and quiet mindfulness designed for founders, partners, and managers navigating busy schedules and constant decisions.",
    problemSolved: "Decision fatigue, mental clutter, and chronic workplace stress.",
    outcome: "Clearer focus, steadier composure under pressure, and calmer decision-making.",
  },
];

export const corporatePackages = [
  {
    name: "One-Day Wellness Day",
    badge: "Most Popular for Events",
    desc: "An intensive half-day or full-day wellness festival for your team during Annual Meets, Health Weeks, or Townhalls.",
    perks: [
      "Customized 30–60 min interactive modules",
      "Desk ergonomics, Tratak & breathwork masterclass",
      "Bilingual delivery: English & Hindi",
      "High-energy engagement photos & video recap",
    ],
  },
  {
    name: "7-Day Reset Challenge",
    badge: "Team Habit Transformation",
    desc: "A consecutive 7-day micro-habit intervention (20–30 mins/day) instilling sustainable desk wellness across departments.",
    perks: [
      "Daily progressive focus & postural modules",
      "Individual desk-practice cheat sheets provided",
      "Pre & post team burnout audit summary for HR",
      "High team attendance & cross-functional bonding",
    ],
  },
  {
    name: "Monthly Wellness Retainer",
    badge: "Ongoing Corporate Partner",
    desc: "Sustained corporate wellness support with 2 scheduled weekly sessions to permanently curb employee burnout.",
    perks: [
      "2 sessions per week (morning or evening slots)",
      "Rotating focus: Desk Release, Sleep Nidra & Tratak",
      "Priority scheduling & hybrid on-site/remote access",
      "Quarterly HR wellness impact and attendance reports",
    ],
  },
];

export type Program = {
  id: ProgramId;
  name: string;
  short: string;
  description: string;
  benefits: string[];
  level: string;
  image: string;
};

export const programs: Program[] = [
  {
    id: "school-demo",
    name: "School & College Workshop (Exam Calm)",
    short: "On-campus yoga, exam anxiety reduction & focus workshops for students.",
    description:
      "Designed for Std 2nd to 12th. Simple, science-based yoga, breathwork, and Tratak to reduce exam panic and improve sleep and concentration.",
    benefits: [
      "No mats needed — practice in classrooms or assembly halls",
      "Pre/post student feedback & verified attendance reports",
      "Dedicated Teacher Recharge session for staff rooms",
    ],
    level: "Schools & Colleges",
    image: schoolsHero,
  },
  {
    id: "corporate-demo",
    name: "Corporate Wellness (De-Stress at Desk)",
    short: "Desk ergonomics, burnout reduction & productivity breathwork.",
    description:
      "No mat needed. Performed in conference rooms or at workstations in business attire. Relieves neck/back stiffness and monitor eye fatigue.",
    benefits: [
      "Minimal setup in conference rooms or desks",
      "Curbs employee burnout, stress leaves, and 3 PM slumps",
      "Conducted in English & Hindi",
    ],
    level: "Corporate & Teams",
    image: corporateHero,
  },
  {
    id: "tratak",
    name: "Tratak Focus Workshop",
    short: "Traditional gazing meditation for steady concentration.",
    description:
      "Jyoti and Bindu Tratak practice that trains wandering attention, rests tired eyes, and offers a break from constant screen use.",
    benefits: [
      "Supports steadier study and work concentration",
      "Gives tired eyes a break from screen glare",
      "Helps quiet racing thoughts before rest",
    ],
    level: "Students Std 2nd+ & Professionals",
    image: tratakHero,
  },
  {
    id: "cyclic",
    name: "Cyclic Meditation (CM)",
    short: "Moving meditation for high stress, restlessness, and busy weeks.",
    description:
      "A guided moving meditation combining gentle postures with quiet awareness. Alternates gentle movement with restful pauses on the mat.",
    benefits: [
      "Encourages a calmer, steadier pace during stressful weeks",
      "Well suited to busy exam periods and corporate crunch times",
      "Combines standing postures with deep restorative relaxation on the mat",
    ],
    level: "All levels",
    image: cyclicMeditation,
  },
  {
    id: "yoganidra",
    name: "Yoga Nidra — Yogic Sleep",
    short: "Guided relaxation to unwind deeply and prepare for rest.",
    description:
      "Lying down or seated guided conscious relaxation. Gentle breathing and body-scan cues ease tension and support calmer sleep.",
    benefits: [
      "Helps ease student and employee mental fatigue",
      "Supports relaxation before exams and at bedtime",
      "Simple to follow with no prior experience required",
    ],
    level: "All levels",
    image: yogaNidra,
  },
  {
    id: "chairyoga",
    name: "Chair Yoga — Desk & Classroom",
    short: "Yoga done on a chair — no mats or dress change needed.",
    description:
      "Targeted stretches releasing neck tension, tight shoulders, and lower-back stiffness. Well suited to staff rooms and conference rooms.",
    benefits: [
      "No mat setup — practice in uniform or formal attire",
      "Eases back tension and encourages upright posture",
      "Quick 20–30 min refresher during busy workdays",
    ],
    level: "All levels",
    image: chairYoga,
  },
  {
    id: "suryanamaskar",
    name: "Surya Namaskar — Mindful Flow",
    short: "12-step mindful flow for morning energy, stamina, and fitness.",
    description:
      "Taught with deliberate breath synchronization and alignment. Ideal for morning school assembly or corporate wellness starts.",
    benefits: [
      "Full-body stretch and morning energy",
      "Builds daily consistency and steady breathing",
      "Strengthens core and supports upright posture",
    ],
    level: "All levels",
    image: suryaNamaskar,
  },
  {
    id: "hatha",
    name: "Hatha Yoga",
    short: "Classical postures held with patient breath and steady alignment.",
    description:
      "An unhurried practice focusing on structural stability, mindful breathing, and joint ease. We pause between postures, giving your body the space to adapt, release tension, and cultivate grounded strength.",
    benefits: [
      "Restores spine and hip mobility",
      "Cultivates mindful, injury-safe alignment",
      "Develops steadiness for all practice levels",
    ],
    level: "All levels",
    image: hatha,
  },
  {
    id: "ashtanga",
    name: "Ashtanga Yoga",
    short: "A dynamic, focused sequence synchronizing breath with movement.",
    description:
      "A structured, warming practice that builds core strength, stamina, and steady concentration. Movement and breath link into an uninterrupted rhythm that warms the body and quiets daily mental chatter.",
    benefits: [
      "Builds functional stamina and muscular tone",
      "Enhances circulation and joint resilience",
      "Develops steady focus through progressive sequences",
    ],
    level: "Intermediate",
    image: ashtanga,
  },
  {
    id: "meditation",
    name: "Meditation & Stillness",
    short: "Quiet, guided sessions to calm an overstimulated mind.",
    description:
      "A calm setting to observe thoughts without feeling overwhelmed by them. Supported by comfortable seating and gentle guidance, you build steadier inner quiet you can bring into everyday life.",
    benefits: [
      "Eases racing thoughts and mental fatigue",
      "Supports relaxation and deeper rest",
      "No prior experience required — comfortable seated support",
    ],
    level: "All levels",
    image: meditation,
  },
  {
    id: "pranayama",
    name: "Pranayama (Breathwork)",
    short: "Traditional conscious breathing to steady your pace and mind.",
    description:
      "Simple breath practices taught step by step. Learn how slow, deliberate breathing helps settle tension and bring steadiness throughout the day.",
    benefits: [
      "Helps settle stress and everyday tension",
      "Encourages calm, unhurried breathing habits",
      "Practical daily breathing tools for home or work",
    ],
    level: "All levels",
    image: pranayama,
  },
  {
    id: "beginner",
    name: "Beginner Foundations",
    short: "A warm, pressure-free environment to start your yoga practice.",
    description:
      "Designed specifically for first-timers and those returning after a hiatus. We break down fundamental postures, breathing cues, and safe alignment in small batches where questions are always welcomed.",
    benefits: [
      "Learn essential postures at a comfortable pace",
      "Small class sizes with attentive teacher cues",
      "Build confidence and flexibility gradually",
    ],
    level: "Beginner",
    image: beginner,
  },
  {
    id: "personal",
    name: "Personalized 1-on-1 Guidance",
    short: "Customized private sessions shaped around your body and lifestyle.",
    description:
      "Dedicated one-to-one attention tailored to your exact physical needs, schedule, and goals. Ideal for targeted posture refinement, physical rehabilitation, or students with specific wellness objectives.",
    benefits: [
      "Completely tailored to your unique anatomy and goals",
      "Dedicated pace with attentive instructor focus",
      "Flexible morning, afternoon, or evening timing",
    ],
    level: "Any level",
    image: personal,
  },
  {
    id: "campus",
    name: "School & College Campus Sessions",
    short: "On-campus yoga, breathwork, and posture workshops for students & faculty.",
    description:
      "Bringing grounded mindfulness and physical ease directly to educational institutions. We conduct tailored campus sessions focusing on pre-exam stress relief, healthy spinal alignment for study desks, and restorative wellness workshops for educators.",
    benefits: [
      "Breath-led stress relief and nervous system calm before exams",
      "Spinal health and desk posture correction for growing youth",
      "Available as 1-day workshops, annual wellness days, or recurring batches",
    ],
    level: "Schools & Universities",
    image: campus,
  },
];

export type Mode = "On-site" | "Online";
export type ScheduleEntry = {
  day: string;
  program: ProgramId;
  time: string;
  duration: string;
  mode: Mode;
};

export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const schedule: ScheduleEntry[] = [
  { day: "Monday", program: "hatha", time: "07:00", duration: "60 min", mode: "On-site" },
  { day: "Monday", program: "meditation", time: "19:00", duration: "45 min", mode: "Online" },
  { day: "Tuesday", program: "ashtanga", time: "06:30", duration: "75 min", mode: "On-site" },
  { day: "Tuesday", program: "beginner", time: "18:00", duration: "60 min", mode: "On-site" },
  { day: "Wednesday", program: "pranayama", time: "07:00", duration: "45 min", mode: "Online" },
  { day: "Wednesday", program: "hatha", time: "18:30", duration: "60 min", mode: "On-site" },
  { day: "Thursday", program: "ashtanga", time: "06:30", duration: "75 min", mode: "On-site" },
  { day: "Thursday", program: "meditation", time: "19:30", duration: "45 min", mode: "On-site" },
  { day: "Friday", program: "beginner", time: "08:00", duration: "60 min", mode: "Online" },
  { day: "Friday", program: "pranayama", time: "18:00", duration: "45 min", mode: "On-site" },
  { day: "Saturday", program: "hatha", time: "08:30", duration: "75 min", mode: "On-site" },
  {
    day: "Saturday",
    program: "personal",
    time: "By appointment",
    duration: "60 min",
    mode: "On-site",
  },
  { day: "Sunday", program: "meditation", time: "09:00", duration: "60 min", mode: "On-site" },
  {
    day: "Sunday",
    program: "personal",
    time: "By appointment",
    duration: "60 min",
    mode: "Online",
  },
];

export type ScheduleFilter = "all" | ProgramId | Mode;
export function filterSchedule(entries: ScheduleEntry[], filter: ScheduleFilter) {
  if (filter === "all") return entries;
  if (filter === "On-site" || filter === "Online") return entries.filter((e) => e.mode === filter);
  return entries.filter((e) => e.program === filter);
}

export const packages = [
  {
    name: "Drop-in Session",
    note: "Single class",
    perks: ["Access to any group class", "Mats and basic props provided on-site"],
  },
  {
    name: "Flexible Class Pack",
    note: "Batch passes",
    perks: ["Mix and match between on-site & online", "Valid across all group programs"],
    featured: true,
  },
  {
    name: "Monthly Practice Membership",
    note: "Ongoing devotion",
    perks: ["Unlimited group classes", "Teacher alignment consultations"],
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [];

export const instructors = [
  {
    name: "Lead Practitioner",
    focus: "Hatha Yoga & Structural Alignment",
    bio: "Dedicated to classical postural discipline, biomechanical safety, and helping students cultivate ease in everyday movement.",
  },
  {
    name: "Senior Guide",
    focus: "Ashtanga Vinyasa & Breath Rhythm",
    bio: "Guiding dynamic, flow-based sequences synchronized with breath cadence to build stamina and steady focus.",
  },
  {
    name: "Mindfulness Teacher",
    focus: "Pranayama & Meditation",
    bio: "Holding quiet, supportive space for calming breathwork, relaxation, and mindful observation.",
  },
];

export const stats = [
  { value: "6", label: "Specialized Programs" },
  { value: "On-site & Online", label: "Practice Formats" },
  { value: "Small", label: "Attentive Batch Sizes" },
  { value: "All Levels", label: "Warmly Welcomed" },
];

export const programName = (id: ProgramId) => programs.find((p) => p.id === id)?.name ?? id;
