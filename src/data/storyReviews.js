/**
 * Written reviews Sir collected from students and parents (Drive folder
 * "student reviews"). Each person is named by first name and batch only, and
 * the quotes keep their own words, shortened. They show in English on both
 * language versions of the site. The WhatsApp screenshots and voice notes
 * stay off the site.
 *
 * Sir still has to confirm that each family is happy to appear. Until then,
 * the reviews show only while developing (npm run dev), never in a build.
 * Set this to true once every family has said yes.
 */
const REVIEWS_CONSENT_CONFIRMED = false;

export const SHOW_REVIEWS = import.meta.env.DEV || REVIEWS_CONSENT_CONFIRMED;

/** Sithumini's climb, from 31 to above 65, runs beside chapter 4. */
export const FEATURED_REVIEW = {
  id: 'sithumini',
  name: 'Sithumini · Grade 11',
  from: 31,
  to: '65+',
  quote:
    'When I met Sir, my marks were 31. My only goal then was to somehow pass maths. After the paper discussions and corrections, I started getting above 65. Now I have the confidence that I want only an A for maths. Also now I am almost addicted to doing maths.',
};

/** The other five appear at sunrise, under "In their own words". */
export const REVIEWS = [
  {
    id: 'senith',
    name: 'Senith · Batch of 2026',
    quote:
      'His teaching has made a significant difference in my academic journey. Truly an outstanding educator who is committed not only to academic excellence but also to bringing out the best in every student.',
  },
  {
    id: 'malmi',
    name: 'Malmi · 2025 O/L batch',
    quote:
      'Maths wasn\'t always the easiest subject for me, but he made even the most difficult topics feel so simple and understandable. He makes sure you actually understand what you\'re doing rather than just memorising methods.',
  },
  {
    id: 'vishmi-mother',
    name: 'Vishmi\'s mother',
    quote:
      'Sir explains each lesson step by step, gives enough practice and makes sure the child understands the concept, not just memorises it. My child\'s marks have improved a lot and she is no longer afraid of maths.',
  },
  {
    id: 'janish-father',
    name: 'Janish\'s father · 2025 O/L batch',
    quote:
      'You don\'t just teach them how to solve equations; you teach them how to think logically and stay confident in exams. Your kindness, patience and encouragement helped my son overcome his maths struggle and believe in himself.',
  },
  {
    id: 'abdhul-mother',
    name: 'Abdhul\'s mother · Grade 9',
    quote:
      'Your efforts, attention and encouragement have helped my child grow not just academically, but also as a better person.',
  },
];
