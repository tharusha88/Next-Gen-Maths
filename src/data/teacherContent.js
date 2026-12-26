/**
 * ============================================================================
 * NEXTGEN MATHS — CENTRAL CONFIGURATION & BILINGUAL CONTENT (EN + SI)
 * Educator: Sashika Dahanayake
 * Powered by clazz.lk Hybrid LMS
 *
 * HOW TO EDIT LATER:
 * - Update LMS URL, teacher photo path, phone numbers, or social links in SITE_CONFIG.
 * - Update or add new class batches in TIMETABLE_ITEMS.
 * - Update institute map URLs in INSTITUTES.
 * ============================================================================
 */

import { astroizeTree } from '../utils/astroSinhala';

const RAW_SITE_CONFIG = {
  brandName: 'Nextgen Maths',
  teacherShortName: {
    en: 'Sashika Dahanayake',
    si: 'සශික දහනායක',
  },
  teacherFullName: {
    en: 'Sashika Dahanayake',
    si: 'සශික දහනායක',
  },
  // Photos live in public/images/. BASE_URL keeps the paths working when the
  // site is served from a sub-folder (GitHub Pages) as well as a domain root.
  // If a photo is missing, the 3D Mathematical Stage is shown instead.
  teacherPhoto: `${import.meta.env.BASE_URL}images/teacher-hero.jpg`,
  teacherAboutPhoto: `${import.meta.env.BASE_URL}images/teacher-portrait.jpg`,
  // The photo behind the footer; `small` is for phones (tools/scenery/phone-sizes.py).
  // `focus` is the point in the photo, from its left and top, that stands in the
  // middle of the footer, on its first row of text: here, under the leader's feet.
  // A new photo needs a new file name: browsers keep the old one for a year.
  footerPhoto: {
    src: `${import.meta.env.BASE_URL}images/footer-team-climb.webp`,
    small: `${import.meta.env.BASE_URL}images/footer-team-climb-sm.webp`,
    width: 1672,
    height: 941,
    focus: { x: '47%', y: '49.5%' },
  },

  // clazz.lk Hybrid LMS Links — update to Sir's dedicated LMS URL when live (e.g. 'https://lms.nextgenmaths.lk' or '/lms')
  lmsLoginUrl: 'https://clazz.lk',
  lmsRegisterUrl: 'https://clazz.lk',
  poweredByUrl: 'https://onelms.lk',

  contacts: {
    primaryDisplay: '070 393 1801',
    primaryTel: '+94703931801',
    secondaryDisplay: '070 393 1802',
    secondaryTel: '+94703931802',
    whatsappUrl: 'https://wa.me/message/QLU7B5S6SQWTL1',
    // The number behind whatsappUrl, digits only. The class enquiry form needs
    // it: a wa.me/message link can't carry a message of our own.
    whatsappNumber: '94703931801',
    facebookUrl: 'https://www.facebook.com/share/1AK9cZDNdt/',
    youtubeUrl: 'https://www.youtube.com/@sashikadahanayake',
    city: {
      en: 'Kandy & Islandwide Online',
      si: 'මහනුවර සහ දිවයින පුරා Online',
    },
  },
};

const RAW_INSTITUTES = [
  {
    id: 'iwin',
    name: {
      en: 'iWin Kandy',
      si: 'iWin ආයතනය — මහනුවර',
    },
    area: {
      en: 'Kandy City',
      si: 'මහනුවර',
    },
    mode: {
      en: 'Physical Hall Classes',
      si: 'භෞතික පන්ති (Physical)',
    },
    mapUrl: 'https://maps.app.goo.gl/wEuUNi9ooRjyFNRG6',
    formulaBadge: 'πr²',
  },
  {
    id: 'ace',
    name: {
      en: 'ACE Academy Katugasthota',
      si: 'ACE Academy — කටුගස්තොට',
    },
    area: {
      en: 'Katugasthota, Kandy',
      si: 'කටුගස්තොට',
    },
    mode: {
      en: 'Physical Hall Classes',
      si: 'භෞතික පන්ති (Physical)',
    },
    mapUrl: 'https://maps.app.goo.gl/xG6bkcYGQQ23LF9Z6',
    formulaBadge: 'a² + b² = c²',
  },
  {
    id: 'sithumi',
    name: {
      en: 'Sithumi Education Institute',
      si: 'සිතුමි අධ්‍යාපන ආයතනය — අඹතැන්න',
    },
    area: {
      en: 'Ambatenna, Kandy',
      si: 'අඹතැන්න',
    },
    mode: {
      en: 'Physical Hall Classes',
      si: 'භෞතික පන්ති (Physical)',
    },
    mapUrl: 'https://maps.app.goo.gl/2euZD8pYhQLoTCwT8',
    formulaBadge: 'sin²θ + cos²θ = 1',
  },
  // `landmarks` gives an institute the wide card under the others
  // (InstituteWideCard.jsx, which has the icon for each key).
  {
    id: 'new-iwin',
    name: {
      en: 'New iWin Kurunegala',
      si: 'New iWin ආයතනය — කුරුණෑගල',
    },
    area: {
      en: 'Kurunegala Town',
      si: 'කුරුණෑගල',
    },
    mode: {
      en: 'Physical Hall Classes',
      si: 'භෞතික පන්ති (Physical)',
    },
    landmarks: [
      { key: 'bus', label: { en: 'In front of the Bus Stand', si: 'බස් නැවතුම්පොළ ඉදිරිපිට' } },
      { key: 'books', label: { en: 'Near Samudra Book Shop', si: 'Samudra Book Shop අසල' } },
    ],
    mapUrl: 'https://maps.app.goo.gl/329cGnzi9XawTPiZ6',
  },
];

// Grade by grade, then Monday to Sunday. `time`, `landmark` and `mapUrl` are
// optional: a class without one just doesn't show that line or link.
// `online: true` swaps the map pin for a screen.
const RAW_TIMETABLE_ITEMS = [
  {
    id: 'g8-sun',
    gradeKey: 'grade8',
    gradeLabel: { en: 'Grade 8', si: '8 ශ්‍රේණිය' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Sunday', si: 'ඉරිදා' },
    time: '3:00 PM – 5:00 PM',
    location: { en: 'Kandy (iWin Kandy)', si: 'මහනුවර (iWin Kandy)' },
    instituteId: 'iwin',
    type: { en: 'Theory & Problem Solving', si: 'සිද්ධාන්ත හා ගැටලු විසඳීම' },
    mapUrl: 'https://maps.app.goo.gl/wEuUNi9ooRjyFNRG6',
  },
  {
    id: 'g9-tue-amb',
    gradeKey: 'grade9',
    gradeLabel: { en: 'Grade 9', si: '9 ශ්‍රේණිය' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Tuesday', si: 'අඟහරුවාදා' },
    time: '3:00 PM – 5:00 PM',
    location: { en: 'Ambatenna (Sithumi Institute)', si: 'අඹතැන්න (සිතුමි ආයතනය)' },
    instituteId: 'sithumi',
    type: { en: 'Theory & Problem Solving', si: 'සිද්ධාන්ත හා ගැටලු විසඳීම' },
    mapUrl: 'https://maps.app.goo.gl/2euZD8pYhQLoTCwT8',
  },
  {
    id: 'g9-wed-kandy',
    gradeKey: 'grade9',
    gradeLabel: { en: 'Grade 9', si: '9 ශ්‍රේණිය' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Wednesday', si: 'බදාදා' },
    time: '2:30 PM – 4:30 PM',
    location: { en: 'Kandy (iWin Kandy)', si: 'මහනුවර (iWin Kandy)' },
    instituteId: 'iwin',
    type: { en: 'Theory & Problem Solving', si: 'සිද්ධාන්ත හා ගැටලු විසඳීම' },
    mapUrl: 'https://maps.app.goo.gl/wEuUNi9ooRjyFNRG6',
  },
  {
    id: 'g9-sat-kur',
    gradeKey: 'grade9',
    gradeLabel: { en: 'Grade 9', si: '9 ශ්‍රේණිය' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Saturday', si: 'සෙනසුරාදා' },
    location: { en: 'Kurunegala (New iWin)', si: 'කුරුණෑගල (New iWin)' },
    landmark: {
      en: 'In front of the Bus Stand, near Samudra Book Shop',
      si: 'බස් නැවතුම්පොළ ඉදිරිපිට, Samudra Book Shop අසල',
    },
    type: { en: 'Theory & Problem Solving', si: 'සිද්ධාන්ත හා ගැටලු විසඳීම' },
  },
  {
    id: 'g10-thu-online',
    gradeKey: 'grade10',
    gradeLabel: { en: 'Grade 10', si: '10 ශ්‍රේණිය' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Thursday', si: 'බ්‍රහස්පතින්දා' },
    time: '7:00 PM – 10:00 PM',
    online: true,
    location: { en: 'Online', si: 'Online' },
    type: { en: 'O/L Foundation & Theory', si: 'සා/පෙළ සිද්ධාන්ත හා පුහුණුව' },
  },
  {
    id: 'g10-sat-kur',
    gradeKey: 'grade10',
    gradeLabel: { en: 'Grade 10', si: '10 ශ්‍රේණිය' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Saturday', si: 'සෙනසුරාදා' },
    location: { en: 'Kurunegala (New iWin)', si: 'කුරුණෑගල (New iWin)' },
    landmark: {
      en: 'In front of the Bus Stand, near Samudra Book Shop',
      si: 'බස් නැවතුම්පොළ ඉදිරිපිට, Samudra Book Shop අසල',
    },
    type: { en: 'O/L Foundation & Theory', si: 'සා/පෙළ සිද්ධාන්ත හා පුහුණුව' },
  },
  {
    id: 'g10-sun',
    gradeKey: 'grade10',
    gradeLabel: { en: 'Grade 10', si: '10 ශ්‍රේණිය' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Sunday', si: 'ඉරිදා' },
    time: '9:00 AM – 11:30 AM',
    location: { en: 'Katugasthota (ACE Academy)', si: 'කටුගස්තොට (ACE Academy)' },
    instituteId: 'ace',
    type: { en: 'O/L Foundation & Theory', si: 'සා/පෙළ සිද්ධාන්ත හා පුහුණුව' },
    mapUrl: 'https://maps.app.goo.gl/xG6bkcYGQQ23LF9Z6',
  },
  {
    id: 'g11-mon',
    gradeKey: 'grade11',
    gradeLabel: { en: 'Grade 11 (O/L 2027)', si: '11 ශ්‍රේණිය (O/L 2027)' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Monday', si: 'සඳුදා' },
    time: '3:00 PM – 6:00 PM',
    location: { en: 'Katugasthota (ACE Academy)', si: 'කටුගස්තොට (ACE Academy)' },
    instituteId: 'ace',
    type: { en: 'Theory · Revision · Past Papers', si: 'සිද්ධාන්ත · පුනරීක්ෂණ · ප්‍රශ්න පත්‍ර' },
    featured: true,
    mapUrl: 'https://maps.app.goo.gl/xG6bkcYGQQ23LF9Z6',
  },
  {
    id: 'g11-sat-kur',
    gradeKey: 'grade11',
    gradeLabel: { en: 'Grade 11 (O/L 2027)', si: '11 ශ්‍රේණිය (O/L 2027)' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Saturday', si: 'සෙනසුරාදා' },
    location: { en: 'Kurunegala (New iWin)', si: 'කුරුණෑගල (New iWin)' },
    landmark: {
      en: 'In front of the Bus Stand, near Samudra Book Shop',
      si: 'බස් නැවතුම්පොළ ඉදිරිපිට, Samudra Book Shop අසල',
    },
    type: { en: 'Theory · Revision · Past Papers', si: 'සිද්ධාන්ත · පුනරීක්ෂණ · ප්‍රශ්න පත්‍ර' },
    featured: true,
  },
  {
    id: 'g11-sun-online',
    gradeKey: 'grade11',
    gradeLabel: { en: 'Grade 11 (O/L 2027)', si: '11 ශ්‍රේණිය (O/L 2027)' },
    mediumKey: 'english',
    mediumLabel: { en: 'English Medium', si: 'English Medium (ඉංග්‍රීසි මාධ්‍යය)' },
    day: { en: 'Sunday', si: 'ඉරිදා' },
    time: '7:00 PM – 10:00 PM',
    online: true,
    location: { en: 'Online', si: 'Online' },
    type: { en: 'Theory · Revision · Past Papers', si: 'සිද්ධාන්ත · පුනරීක්ෂණ · ප්‍රශ්න පත්‍ර' },
    featured: true,
  },
];

const RAW_CONTENT = {
  en: {
    nav: {
      about: 'About',
      philosophy: 'Philosophy',
      offerings: 'Programs',
      reviews: 'Reviews',
      timetable: 'Timetable',
      institutes: 'Institutes',
      contact: 'Contact us',
      support: '24/7 Support',
      lmsLogin: 'Student LMS',
      switchLabel: 'සිංහල',
    },
    gate: {
      badge: 'Welcome to Nextgen Maths',
      titleEn: 'Choose Your Preferred Language',
      titleSi: 'ඔබ කැමති භාෂාව තෝරන්න',
      subtitle: 'Grade 6 – 11 (G.C.E. O/L) Mathematics by Sashika Dahanayake',
      enCardTitle: 'Continue in English',
      enCardSub: 'View classes, philosophy & LMS portal in English',
      siCardTitle: 'සිංහලෙන් පිවිසෙන්න',
      siCardSub: 'සියලුම විස්තර සහ පන්ති තොරතුරු සිංහල භාෂාවෙන්',
      // Shown above the cards in both languages (the visitor hasn't picked yet)
      pickHint: 'Select a card to continue',
      pickHintSi: 'ඉදිරියට යාමට එකක් තෝරන්න',
      note: 'You can switch languages anytime from the top navigation bar.',
    },
    // Maths question asked on every visit (after the language cards the first time), then the loader
    mathCheck: {
      eyebrow: 'Quick warm-up',
      title: 'Solve to enter',
      prompt: 'Fill in the blank to open the site.',
      submit: 'Enter the site',
      empty: 'Type your answer in the box.',
      wrong: 'Not quite. Try again.',
      right: 'You\'ve lit the light. Let\'s begin.',
      newQuestion: 'New question',
      skip: 'Skip',
      back: 'Change language',
      loading: 'Lighting the way…',
    },
    hero: {
      eyebrow: 'Grade 6 – 11 (G.C.E. O/L) · Sinhala & English Medium',
      transformPill: 'From “I Can’t” to “I Understand.”',
      headlinePre: 'The Right',
      headlineAccent: 'Formula',
      headlinePost: 'for Success.',
      subheadline:
        'From “I Can’t” to “I Understand” — concept-driven Mathematics with Sashika Dahanayake.',
      primaryCta: 'Login to Student LMS',
      secondaryCta: 'View Class Timetable',
      whatsappCta: 'Ask on WhatsApp',
      stats: [
        { value: '7+', label: 'Years Teaching Experience' },
        { value: '10+ Yrs', label: 'Univ. of Peradeniya Service' },
        { value: 'Gr. 6–11', label: 'Sinhala & English Medium' },
        { value: '24/7', label: 'WhatsApp Doubt Support' },
      ],
      portraitCard: {
        role: 'Mathematics Educator',
        credential: 'Former Technical Officer · University of Peradeniya',
        mediums: 'English & Sinhala Mediums',
        modes: 'Online · Physical · Individual & Group',
      },
    },
    about: {
      eyebrow: 'Educator Profile',
      titlePre: 'Meet Your',
      titleAccent: 'Educator',
      welcomeTag: 'Mathematics Educator | Welcome to my learning space!',
      paragraphs: [
        'I am Sashika Dahanayake, a dedicated Mathematics educator with 7+ years of teaching experience, including 3+ years as a full-time Mathematics tutor.',
        'I am also a former Technical Officer at the University of Peradeniya, where I gained valuable professional, technical and practical experience. Inspired by the encouragement and requests of numerous parents and beloved students, I decided to transition from over a decade of university service to full-time Mathematics teaching, dedicating myself to helping students develop their knowledge, skills and confidence in Mathematics.',
        'My professional journey brings together technical knowledge, practical experience and a genuine passion for teaching. I believe that Mathematics is much more than numbers, formulas and calculations. It is a subject that develops logical thinking, analytical abilities, creativity and problem-solving skills that are valuable throughout life.',
        'My teaching approach focuses on making mathematical concepts clear and understandable, building strong foundations and helping students develop the confidence to approach and solve challenging problems independently.',
        'Through Nextgen Maths, I provide structured, supportive and student-centered Mathematics education for students from Grade 6 to Grade 11 (G.C.E. Ordinary Level) in both Sinhala and English mediums.',
      ],
      highlights: [
        {
          metric: '10+ Years',
          title: 'University of Peradeniya',
          desc: 'Former Technical Officer bringing real-world analytical & technical depth.',
        },
        {
          metric: '7+ Years',
          title: 'Proven Teaching Journey',
          desc: 'Including 3+ years dedicated full-time to Grade 6–11 Mathematics mastery.',
        },
        {
          metric: 'Dual Medium',
          title: 'English & Sinhala',
          desc: 'Crystal-clear explanation of concepts across both national mediums.',
        },
      ],
      visionTitle: 'My Vision',
      visionParagraphs: [
        'My vision is to create a learning environment where every student feels confident, motivated and capable of achieving their full potential in Mathematics.',
        'I strive to make learning meaningful, encourage independent thinking and guide students towards academic success through the right knowledge, effective teaching methods and continuous support.',
      ],
      visionSignoff: 'Nextgen Maths – The Right Formula for Success!',
      seeMoreBtn: 'See More About Sir',
      seeLessBtn: 'See Less',
    },
    philosophy: {
      eyebrow: 'Teaching Approach',
      titlePre: 'Teaching',
      titleAccent: 'Philosophy',
      salutation: 'Dear Parents and Beloved Students,',
      paragraphs: [
        'Mathematics becomes simpler when you understand it in the right way. Learning a concept clearly is the first step; knowing how to apply that knowledge to solve problems is what builds genuine confidence.',
        'In my classes, I guide students to understand concepts rather than simply memorize steps and procedures. We explore effective ways to retain what we learn, recognize the habits that help or hinder our progress, and apply mathematical techniques correctly.',
        'I also encourage students to recognize their own strengths, develop independent thinking and take responsibility for their learning. My aim is not simply to help students find the correct answers, but to develop their ability to think, analyze and solve problems independently.',
        'Complex concepts are broken down into clear, manageable steps. Challenging ideas are made easier to understand and remember through teaching approaches developed through my experience and continuous learning. I strive to make every lesson engaging, supportive and meaningfully different, giving each student the guidance and space they need to learn in their own way.',
        'I believe there is no limit to what you can achieve when you have the right mindset, guidance and determination.',
        "Join my online classes, discover a fresh approach to learning and experience the difference for yourself. Let's learn not only how to solve a problem, but how to solve it effectively and to the best of our ability.",
        "Together, let's climb the mountains that once seemed impossible and experience the joy of genuine achievement.",
      ],
      expandBtn: 'See More',
      collapseBtn: 'See Less',
      beliefTitle: 'My Belief',
      beliefLead: 'Mathematics is simple when you learn it the right way.',
      beliefPillars: ['Understand deeply.', 'Solve confidently.', 'Achieve your best.'],
      beliefTransform: 'From “I can’t” to “I understand.”',
      thoughtTitle: 'A Thought to Remember',
      thoughtQuote:
        'Understand the difference between intelligence and knowledge. Knowledge is what you acquire; intelligence is how you understand, think and use it. Don\'t just collect knowledge—learn to think intelligently.',
    },
    offerings: {
      eyebrow: 'Student Programs',
      titlePre: 'What I',
      titleAccent: 'Offer',
      intro:
        'Structured classroom guidance, exam paper practice, and continuous personal mentorship beyond regular lessons.',
      seeMoreBtn: 'See All 7 Programs (+3 More)',
      seeLessBtn: 'See Less',
      classTypesLabel: 'Available Class Formats',
      classTypes: ['Individual', 'Group', 'Online', 'Revision', 'Paper Classes'],
      items: [
        {
          symbol: '∑',
          title: 'Grade 6–11 Mathematics',
          desc: 'Structured preparation for school term tests and the G.C.E. O/L examination.',
        },
        {
          symbol: 'A/අ',
          title: 'Sinhala & English Medium',
          desc: 'Clear conceptual teaching conducted fluently across both national mediums.',
        },
        {
          symbol: '∞',
          title: 'Online Hybrid Classes',
          desc: 'Flexible islandwide live & recorded learning via our LMS portal.',
        },
        {
          symbol: '∫',
          title: 'Past Paper Discussions',
          desc: 'Step-by-step past paper mastery to build exam speed and problem-solving confidence.',
        },
        {
          symbol: '∆',
          title: 'Individual & Group Classes',
          desc: 'Tailored small-group and one-on-one guidance matched to each student’s pace.',
        },
        {
          symbol: 'π',
          title: 'Provincial Paper Discussions',
          desc: 'Targeted practice across provincial papers and diverse O/L question patterns.',
        },
        {
          symbol: '√x',
          title: 'Structured Learning Materials',
          desc: 'Organized notes, worksheets, and graded exercises for every syllabus unit.',
        },
      ],
    },
    timetable: {
      eyebrow: 'Weekly Schedule',
      titlePre: 'Class',
      titleAccent: 'Timetable',
      subtitle:
        'Filter by grade to find your weekly class in Kandy, Katugasthota, Ambatenna, Kurunegala or Online — or inquire directly for Sinhala Medium & Individual slots.',
      filters: [
        { key: 'all', label: 'All Scheduled Classes' },
        { key: 'grade11', label: 'Grade 11 (O/L 2027)' },
        { key: 'grade10', label: 'Grade 10' },
        { key: 'grade9', label: 'Grade 9' },
        { key: 'grade8', label: 'Grade 8' },
      ],
      mapShort: 'Map',
      enrollBtn: 'Join via WhatsApp',
      customCard: {
        badge: 'Sinhala Medium · Online · Individual',
        title: 'Sinhala Medium, Online & Individual Classes',
        desc: 'We conduct Online classes islandwide via our LMS as well as Individual & Group sessions for Grades 6–11 in both Sinhala and English mediums. Message Sir directly to get your slot.',
        ctaPrimary: 'Inquire on WhatsApp',
        ctaSecondary: 'Access LMS',
      },
      notice: {
        title: 'Important Notice',
        intro:
          'Please note that the timetable above does not include all available classes. For information about additional classes, schedules and availability, please contact us or send us a WhatsApp message with the following details:',
        details: [
          { key: 'name', label: 'Student\'s Name' },
          { key: 'grade', label: 'Grade' },
          { key: 'medium', label: 'Medium', hint: 'English / Sinhala' },
          { key: 'type', label: 'Class Type', hint: 'Online / Group / Individual' },
          { key: 'school', label: 'School' },
          { key: 'area', label: 'Location / Area', hint: 'e.g. Kandy, Katugasthota, Peradeniya, Kurunegala' },
        ],
        closing: 'We will be happy to provide you with further information and help you find a suitable class.',
        whatsappBtn: 'Send a WhatsApp message',
        contactBtn: 'Contact us',
      },
    },
    institutes: {
      eyebrow: 'Locations',
      titlePre: 'Our',
      titleAccent: 'Institutes',
      subtitle: 'Attend physical hall classes at four premier institutes in Kandy and Kurunegala.',
      landmarksLabel: 'How to find it',
      mapBtn: 'Open in Google Maps',
    },
    footer: {
      tagline: 'The Right Formula for Success — Structured Grade 6–11 Mathematics Education in Sinhala & English Mediums.',
      quickLinks: 'Quick Navigation',
      contactTitle: 'Direct Contact',
      socialTitle: 'Connect & Watch Lessons',
      youtubeLabel: 'YouTube Channel (@sashikadahanayake)',
      facebookLabel: 'Official Facebook Page',
      whatsappLabel: 'WhatsApp Direct Message',
      enterLms: 'Student LMS',
      rights: 'All rights reserved.',
      poweredBy: 'Hybrid Website & LMS Powered by',
    },
  },

  si: {
    nav: {
      about: 'මා පිළිබඳව',
      philosophy: 'දර්ශනය',
      offerings: 'සේවාවන්',
      reviews: 'අදහස්',
      timetable: 'කාලසටහන',
      institutes: 'ආයතන',
      contact: 'අප අමතන්න',
      support: 'WhatsApp සහාය',
      lmsLogin: 'LMS පිවිසුම',
      switchLabel: 'English',
    },
    gate: {
      badge: 'Nextgen Maths වෙත සාදරයෙන් පිළිගනිමු',
      titleEn: 'Choose Your Preferred Language',
      titleSi: 'ඔබ කැමති භාෂාව තෝරන්න',
      subtitle: '6 – 11 ශ්‍රේණි (අ.පො.ස. සාමාන්‍ය පෙළ) ගණිතය — සශික දහනායක',
      enCardTitle: 'Continue in English',
      enCardSub: 'View classes, philosophy & LMS portal in English',
      siCardTitle: 'සිංහලෙන් පිවිසෙන්න',
      siCardSub: 'සියලුම විස්තර සහ පන්ති තොරතුරු සිංහල භාෂාවෙන්',
      pickHint: 'Select a card to continue',
      pickHintSi: 'ඉදිරියට යාමට එකක් තෝරන්න',
      note: 'ඉහළ මෙනුවෙන් ඕනෑම මොහොතක භාෂාව මාරු කළ හැක.',
    },
    mathCheck: {
      eyebrow: 'කෙටි ගණිත ප්‍රශ්නයක්',
      title: 'විසඳා ඇතුළු වන්න',
      prompt: 'වෙබ් අඩවියට ඇතුළු වීමට හිස්තැන පුරවන්න.',
      submit: 'ඇතුළු වන්න',
      empty: 'පිළිතුර කොටුවේ ලියන්න.',
      wrong: 'නිවැරදි නැත. නැවත උත්සාහ කරන්න.',
      right: 'ඔබ ආලෝකය දැල්වූවා. අපි ගමන අරඹමු.',
      newQuestion: 'වෙනත් ප්‍රශ්නයක්',
      skip: 'මඟහරින්න',
      back: 'භාෂාව වෙනස් කරන්න',
      loading: 'මාවත ආලෝකමත් කරමින්…',
    },
    hero: {
      eyebrow: '6 – 11 ශ්‍රේණි (සා/පෙළ) · සිංහල සහ English',
      transformPill: '“මට බැහැ” යන තැනින් “දැන් මට තේරෙනවා” යන තැනට.',
      headlinePre: 'සාර්ථකත්වයට',
      headlineAccent: 'නිවැරදිම',
      headlinePost: 'සූත්‍රය.',
      subheadline:
        '“මට බැහැ” යන තැනින් “දැන් මට තේරෙනවා” යන තැනට — ගණිත සංකල්ප තර්කානුකූලව අවබෝධ කරවන නවීනතම Hybrid ඉගෙනුම් අවකාශය.',
      primaryCta: 'LMS පද්ධතියට පිවිසෙන්න',
      secondaryCta: 'පන්ති කාලසටහන බලන්න',
      whatsappCta: 'WhatsApp පණිවිඩයක් යොමු කරන්න',
      stats: [
        { value: 'වසර 7+', label: 'ඉගැන්වීමේ පළපුරුද්ද' },
        { value: 'වසර 10+', label: 'පේරාදෙණිය සරසවි සේවය' },
        { value: '6–11 ශ්‍රේණි', label: 'සිංහල සහ English මාධ්‍ය' },
        { value: '24/7', label: 'අඛණ්ඩ WhatsApp සහාය' },
      ],
      portraitCard: {
        role: 'ගණිත දේශක',
        credential: 'හිටපු තාක්ෂණික නිලධාරී · පේරාදෙණිය විශ්වවිද්‍යාලය',
        mediums: 'සිංහල සහ ඉංග්‍රීසි මාධ්‍ය',
        modes: 'Online · Physical · තනි හා කණ්ඩායම් පන්ති',
      },
    },
    about: {
      eyebrow: 'ගුරුවරයා',
      titlePre: 'ගුරුවරයා',
      titleAccent: 'පිළිබඳව',
      welcomeTag: 'මගේ ඉගෙනුම් අවකාශයට ඔබ සාදරයෙන් පිළිගනිමි!',
      paragraphs: [
        'මම සශික දහනායක, වසර 7+ ඉගැන්වීමේ පළපුරුද්දක් සහිත ගණිත ගුරුවරයෙකු මෙන්ම එම ඉගැන්වීමේ පළපුරුද්ද අතර වසර 3+ කාලයක් පූර්ණ කාලීන ගණිත උපකාරක පන්ති ගුරුවරයෙකු ලෙස කටයුතු කිරීමෙන් ලැබූ අත්දැකීම් ද ඇතුළත් වේ.',
        'එසේම, මම පේරාදෙණිය විශ්වවිද්‍යාලයේ හිටපු තාක්ෂණික නිලධාරියෙකු ද වෙමි. එහි සේවය කළ කාලය තුළ වටිනා වෘත්තීයමය, තාක්ෂණික හා ප්‍රායෝගික අත්දැකීම් රැසක් ලබා ගැනීමට මට හැකි විය. දෙමාපියන්ගේ සහ ආදරණීය දූ දරුවන්ගේ දිරිගැන්වීම් හා ඉල්ලීම් මත, දශකයකට වැඩි විශ්වවිද්‍යාලීය සේවා කාලයෙන් පසු පූර්ණ කාලීනව ගණිතය ඉගැන්වීමේ වෘත්තියට පිවිසීමට මම තීරණය කළෙමි. ඒ තුළින් සිසුන්ගේ ගණිත දැනුම, කුසලතා සහ ආත්මවිශ්වාසය වර්ධනය කිරීමට මගේ සම්පූර්ණ කැපවීම ලබා දීමට මම අපේක්ෂා කරමි.',
        'මගේ වෘත්තීය ගමන්මඟ තාක්ෂණික දැනුම, ප්‍රායෝගික අත්දැකීම් සහ ඉගැන්වීම කෙරෙහි ඇති සැබෑ උනන්දුවේ සංකලනයකි. මගේ විශ්වාසය අනුව, ගණිතය යනු හුදෙක් සංඛ්‍යා, සූත්‍ර සහ ගණනය කිරීම්වලට පමණක් සීමා වූ විෂයයක් නොවේ. එය තාර්කිකව සිතීමේ හැකියාව, විශ්ලේෂණාත්මක චින්තනය, නිර්මාණශීලීත්වය සහ ගැටලු විසඳීමේ හැකියාව වර්ධනය කරන ජීවිතයට අතිශයින් වැදගත් විෂයයකි.',
        'මගේ ඉගැන්වීමේ ක්‍රමවේදය තුළ ප්‍රධාන අවධානය යොමු කරන්නේ ගණිත සංකල්ප සරලව හා පැහැදිලිව අවබෝධ කර දීම, ශක්තිමත් මූලික දැනුමක් ගොඩනැඟීම සහ අභියෝගාත්මක ගැටලු පවා ස්වාධීනව විසඳීමට අවශ්‍ය ආත්මවිශ්වාසය සිසුන් තුළ වර්ධනය කිරීම කෙරෙහිය.',
        'Nextgen Maths තුළින් 6 ශ්‍රේණියේ සිට 11 ශ්‍රේණිය දක්වා (අ.පො.ස. සාමාන්‍ය පෙළ) සිසුන් සඳහා සිංහල සහ ඉංග්‍රීසි යන මාධ්‍ය දෙකෙන්ම ක්‍රමානුකූල, සහයෝගී සහ ශිෂ්‍ය කේන්ද්‍රීය ගණිත අධ්‍යාපනයක් ලබා දීමට මම කටයුතු කරමි.',
      ],
      highlights: [
        {
          metric: 'වසර 10+',
          title: 'පේරාදෙණිය විශ්වවිද්‍යාලය',
          desc: 'හිටපු තාක්ෂණික නිලධාරියෙකු ලෙස ලැබූ ප්‍රායෝගික හා තාක්ෂණික අත්දැකීම්.',
        },
        {
          metric: 'වසර 7+',
          title: 'ඉගැන්වීමේ පළපුරුද්ද',
          desc: 'වසර 3+ පූර්ණ කාලීන ගණිත දේශකයෙකු ලෙස දරුවන්ගේ ප්‍රතිඵල ඔප්නැංවූ ගමන්මඟ.',
        },
        {
          metric: 'මාධ්‍ය දෙකෙන්ම',
          title: 'සිංහල සහ English',
          desc: 'සිංහල හා ඉංග්‍රීසි මාධ්‍ය දෙකෙන්ම ඉතා පැහැදිලිව සංකල්ප අවබෝධ කරවීම.',
        },
      ],
      visionTitle: 'මගේ දැක්ම',
      visionParagraphs: [
        'සෑම සිසුවෙකුටම ගණිතය පිළිබඳ ආත්මවිශ්වාසයෙන්, උනන්දුවෙන් සහ තම උපරිම හැකියාවන් කරා ළඟා විය හැකි බවට විශ්වාසයෙන් යුතුව ඉගෙනීමට හැකි පරිසරයක් නිර්මාණය කිරීම මගේ දැක්මයි.',
        'ඉගෙනීම අර්ථවත් අත්දැකීමක් බවට පත් කිරීමත්, ස්වාධීනව සිතීමට සිසුන් දිරිමත් කිරීමත්, නිවැරදි දැනුම, ඵලදායී ඉගැන්වීම් ක්‍රමවේද සහ අඛණ්ඩ මඟපෙන්වීම තුළින් ඔවුන්ගේ අධ්‍යාපනික සාර්ථකත්වය කරා මඟ පෙන්වීමත් මගේ අරමුණයි.',
      ],
      visionSignoff: 'Nextgen Maths – සාර්ථකත්වය සඳහා නිවැරදි සූත්‍රය!',
      seeMoreBtn: 'සම්පූර්ණ විස්තරය කියවන්න',
      seeLessBtn: 'කෙටියෙන් පෙන්වන්න',
    },
    philosophy: {
      eyebrow: 'ඉගැන්වීමේ ක්‍රමවේදය',
      titlePre: 'ඉගැන්වීමේ',
      titleAccent: 'දර්ශනය',
      salutation: 'ආදරණීය දෙමාපියනි, දයාබර දුවේ පුතේ,',
      paragraphs: [
        'ගණිතය නිවැරදිව අවබෝධ කරගතහොත් එය ඉතා සරල විෂයකි. යම් සංකල්පයක් පැහැදිලිව ඉගෙන ගැනීම පළමු පියවරයි. එම දැනුම ගැටලු විසඳීම සඳහා නිවැරදිව භාවිත කිරීමට හැකි වීම සැබෑ ආත්මවිශ්වාසය ගොඩනැඟීමට මඟ පාදයි.',
        'මාගේ පන්ති තුළදී සිසුන්ට උගන්වන්නේ පියවර හා ක්‍රමවේද කටපාඩම් කිරීමට පමණක් නොව, ඒවාට අදාළ සංකල්ප නිවැරදිව අවබෝධ කර ගැනීමටයි. ඉගෙන ගත් දේ මතකයේ රඳවා ගැනීමට උපකාරී වන ක්‍රම, ඉගෙනීමට උපකාරී වන සහ බාධා ඇති කරන පුරුදු මෙන්ම ගණිතමය ක්‍රමවේද නිවැරදිව භාවිත කරන ආකාරය පිළිබඳව ද අපි අවධානය යොමු කරමු.',
        'එසේම, තමන් තුළ ඇති හැකියාවන් හඳුනා ගැනීමටත්, ස්වාධීනව සිතීමටත්, තම ඉගෙනීමේ වගකීම තමන් විසින්ම භාර ගැනීමටත් සිසුන් දිරිමත් කරමි. නිවැරදි පිළිතුර සොයා ගැනීමට පමණක් නොව, ස්වාධීනව සිතීමට, විශ්ලේෂණය කිරීමට සහ ගැටලු විසඳීමට අවශ්‍ය හැකියාව වර්ධනය කිරීම ද මගේ අරමුණයි.',
        'සංකීර්ණ ගණිත සංකල්ප ඉතා සරල හා පහසුවෙන් අවබෝධ කරගත හැකි පියවරවලට බෙදා පැහැදිලි කරනු ලැබේ. මගේ ඉගැන්වීමේ අත්දැකීම් සහ අඛණ්ඩ අධ්‍යයනය තුළින් වර්ධනය කරගත් ඉගැන්වීමේ ක්‍රමවේද භාවිතයෙන් අභියෝගාත්මක කරුණු පවා පහසුවෙන් අවබෝධ කර ගැනීමටත්, මතකයේ රඳවා ගැනීමටත් මඟ පෙන්වමි.',
        'සෑම පාඩමක්ම සිත්ගන්නාසුලු, සහයෝගාත්මක සහ අර්ථවත් අත්දැකීමක් බවට පත් කිරීම මගේ අරමුණයි. ඒ සඳහා සෑම සිසුවෙකුටම තමන්ගේම ඉගෙනුම් රටාවට අනුව ඉදිරියට යාමට අවශ්‍ය මඟපෙන්වීම සහ අවකාශය ලබා දීමට මම උත්සාහ කරමි.',
        'නිවැරදි ආකල්පය, මඟපෙන්වීම සහ කැපවීම ඇති විට ඔබට ළඟා විය හැකි සීමාවක් නොමැති බව මම විශ්වාස කරමි.',
        'මගේ මාර්ගගත පන්ති සමඟ එක්වන්න. ඉගෙනීමේ නවමු අත්දැකීමක් අත්විඳිමින් වෙනස ඔබම හඳුනා ගන්න. ගැටලුවක් විසඳන්නේ කෙසේද යන්න පමණක් නොව, එය අපගේ උපරිම හැකියාවෙන් හා කාර්යක්ෂමව විසඳන්නේ කෙසේද යන්නත් ඉගෙන ගනිමු.',
        'කලක් ජයගත නොහැකි යැයි සිතූ අභියෝග ජය ගනිමින්, සැබෑ සාර්ථකත්වයේ සතුට අත්විඳීමට අපි එක්ව ගමන් කරමු.',
      ],
      expandBtn: 'වැඩිදුර කියවන්න',
      collapseBtn: 'කෙටියෙන් පෙන්වන්න',
      beliefTitle: 'මගේ විශ්වාසය',
      beliefLead: 'නිවැරදිව ඉගෙන ගතහොත් ගණිතය ඉතා සරලයි.',
      beliefPillars: [
        'ගැඹුරින් අවබෝධ කරගන්න.',
        'ආත්මවිශ්වාසයෙන් ගැටලු විසඳන්න.',
        'ඔබගේ උපරිමයට ළඟා වන්න.',
      ],
      beliefTransform: '“මට බැහැ” යන තැනින් “දැන් මට තේරෙනවා” යන තැනට.',
      thoughtTitle: 'මතක තබා ගත යුතු අදහසක්',
      thoughtQuote:
        'බුද්ධිමත්භාවය සහ දැනුම අතර වෙනස අවබෝධ කරගන්න. දැනුම යනු ඔබ ලබා ගන්නා දෙයයි. බුද්ධිමත්භාවය යනු එම දැනුම අවබෝධ කරගනිමින්, සිතමින් සහ නිවැරදිව භාවිත කරමින් කටයුතු කිරීමේ හැකියාවයි. දැනුම රැස් කිරීමෙන් පමණක් සෑහීමකට පත් නොවන්න. බුද්ධිමත්ව සිතීමටත් පුරුදු වන්න.',
    },
    offerings: {
      eyebrow: 'ඉගෙනුම් අවස්ථා',
      titlePre: 'ඔබට ලැබෙන',
      titleAccent: 'සේවාවන්',
      intro:
        'පන්ති කාමරයෙන් ඔබ්බට ගිය ක්‍රමානුකූල මඟපෙන්වීම, ප්‍රශ්න පත්‍ර පුහුණුව සහ අඛණ්ඩ සහාය.',
      seeMoreBtn: 'සියලුම සේවාවන් 7 බලන්න (+3)',
      seeLessBtn: 'කෙටියෙන් පෙන්වන්න',
      classTypesLabel: 'පැවැත්වෙන පන්ති ක්‍රම',
      classTypes: ['තනි පන්ති', 'කණ්ඩායම්', 'Online', 'Revision', 'Paper Classes'],
      items: [
        {
          symbol: '∑',
          title: '6–11 ශ්‍රේණි ගණිත පන්ති',
          desc: 'පාසල් වාර විභාග සහ අ.පො.ස. සා/පෙළ විභාගය සඳහා ක්‍රමානුකූල ගණිත අධ්‍යාපනය.',
        },
        {
          symbol: 'අ/A',
          title: 'සිංහල හා ඉංග්‍රීසි මාධ්‍ය',
          desc: 'මාධ්‍ය දෙකෙන්ම සංකල්ප ඉතා පැහැදිලිව අවබෝධ කර ගැනීමේ අවස්ථාව.',
        },
        {
          symbol: '∞',
          title: 'මාර්ගගත (Online) පන්ති',
          desc: 'LMS ඔස්සේ දිවයිනේ ඕනෑම තැනක සිට පහසුවෙන් ඉගෙනීම.',
        },
        {
          symbol: '∫',
          title: 'පසුගිය විභාග ප්‍රශ්න පත්‍ර',
          desc: 'විභාග ක්‍රමවේද සහ වේගවත් ගැටලු විසඳීමේ හැකියාව වර්ධනය කරන සාකච්ඡා.',
        },
        {
          symbol: '∆',
          title: 'තනි හා කණ්ඩායම් පන්ති',
          desc: 'සිසුන්ගේ විවිධ ඉගෙනුම් මට්ටම්වලට ගැළපෙන පුද්ගලික අවධානය සහිත පන්ති.',
        },
        {
          symbol: 'π',
          title: 'පළාත් ප්‍රශ්න පත්‍ර සාකච්ඡා',
          desc: 'විවිධ ප්‍රශ්න රටාවන් සහ විභාග මට්ටම් පුහුණු කරවන පළාත් ප්‍රශ්න පත්‍ර.',
        },
        {
          symbol: '√x',
          title: 'ක්‍රමානුකූල ඉගෙනුම් ද්‍රව්‍ය',
          desc: 'පැහැදිලි සටහන්, වැඩපත්‍රිකා සහ ශ්‍රේණිගත අභ්‍යාස ප්‍රශ්න මාලාවන්.',
        },
      ],
    },
    timetable: {
      eyebrow: 'සතිපතා පන්ති',
      titlePre: 'පන්ති',
      titleAccent: 'කාලසටහන',
      subtitle:
        'මහනුවර, කටුගස්තොට, අඹතැන්න සහ කුරුණෑගල ආයතනවල මෙන්ම Online පැවැත්වෙන පන්ති ශ්‍රේණිය අනුව තෝරා බලන්න. සිංහල මාධ්‍ය හා තනි/කණ්ඩායම් පන්ති සඳහා සෘජුවම විමසන්න.',
      filters: [
        { key: 'all', label: 'සියලුම පන්ති' },
        { key: 'grade11', label: '11 ශ්‍රේණිය (O/L 2027)' },
        { key: 'grade10', label: '10 ශ්‍රේණිය' },
        { key: 'grade9', label: '9 ශ්‍රේණිය' },
        { key: 'grade8', label: '8 ශ්‍රේණිය' },
      ],
      mapShort: 'Map',
      enrollBtn: 'WhatsApp මඟින් සම්බන්ධ වන්න',
      customCard: {
        badge: 'සිංහල මාධ්‍ය · Online · තනි පන්ති',
        title: 'සිංහල මාධ්‍ය, Online සහ තනි පන්ති',
        desc: '6 සිට 11 ශ්‍රේණිය දක්වා සිංහල සහ ඉංග්‍රීසි මාධ්‍ය දෙකෙන්ම Online පන්ති (LMS ඔස්සේ) මෙන්ම තනි හා කුඩා කණ්ඩායම් පන්ති සඳහා වේලාවන් වෙන්කරවා ගැනීමට WhatsApp හරහා විමසන්න.',
        ctaPrimary: 'WhatsApp හරහා විමසන්න',
        ctaSecondary: 'LMS වෙත යන්න',
      },
      notice: {
        title: 'වැදගත් නිවේදනය',
        intro:
          'ඉහත කාලසටහනේ සියලුම පන්ති ඇතුළත් නොවන බව කරුණාවෙන් සලකන්න. අමතර පන්ති, වේලාවන් සහ පන්තිවල ඉඩකඩ පිළිබඳ තොරතුරු සඳහා අප අමතන්න, නැතහොත් පහත විස්තර සමඟ WhatsApp පණිවිඩයක් එවන්න:',
        details: [
          { key: 'name', label: 'සිසුවාගේ නම' },
          { key: 'grade', label: 'ශ්‍රේණිය' },
          { key: 'medium', label: 'මාධ්‍යය', hint: 'ඉංග්‍රීසි / සිංහල' },
          { key: 'type', label: 'පන්ති වර්ගය', hint: 'Online / කණ්ඩායම් / තනි' },
          { key: 'school', label: 'පාසල' },
          { key: 'area', label: 'ප්‍රදේශය', hint: 'උදා: මහනුවර, කටුගස්තොට, පේරාදෙණිය, කුරුණෑගල' },
        ],
        closing: 'වැඩිදුර තොරතුරු ලබා දීමටත්, ඔබට ගැළපෙන පන්තියක් සොයා ගැනීමට උදව් කිරීමටත් අපි සතුටින් සූදානම්.',
        whatsappBtn: 'WhatsApp පණිවිඩයක් එවන්න',
        contactBtn: 'අප අමතන්න',
      },
    },
    institutes: {
      eyebrow: 'ස්ථාන',
      titlePre: 'අධ්‍යාපන',
      titleAccent: 'ආයතන',
      subtitle: 'මහනුවර සහ කුරුණෑගල ප්‍රධාන අධ්‍යාපන ආයතන 4කදී භෞතිකව පන්තිවලට සහභාගී විය හැක.',
      landmarksLabel: 'සොයාගන්නා ආකාරය',
      mapBtn: 'Google Maps මඟින් බලන්න',
    },
    footer: {
      tagline: 'සාර්ථකත්වය සඳහා නිවැරදි සූත්‍රය — 6–11 ශ්‍රේණි සිංහල සහ ඉංග්‍රීසි මාධ්‍ය ක්‍රමානුකූල ගණිත අධ්‍යාපනය.',
      quickLinks: 'ප්‍රධාන අංශ',
      contactTitle: 'සම්බන්ධ කරගන්න',
      socialTitle: 'සමාජ මාධ්‍ය සහ පාඩම්',
      youtubeLabel: 'YouTube නාලිකාව (@sashikadahanayake)',
      facebookLabel: 'නිල Facebook පිටුව',
      whatsappLabel: 'WhatsApp සෘජු පණිවිඩ',
      enterLms: 'LMS පිවිසුම',
      rights: 'සියලුම හිමිකම් ඇවිරිණි.',
      poweredBy: 'Hybrid වෙබ් අඩවිය සහ LMS බලගැන්වීම',
    },
  },
};

export const SITE_CONFIG = astroizeTree(RAW_SITE_CONFIG);
export const INSTITUTES = astroizeTree(RAW_INSTITUTES);
export const TIMETABLE_ITEMS = astroizeTree(RAW_TIMETABLE_ITEMS);
export const CONTENT = astroizeTree(RAW_CONTENT);
