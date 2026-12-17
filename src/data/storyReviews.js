/**
 * Every review Sir collected from students and parents, from the Drive folders
 * "Students" and "Parents": six written, six voice notes. Each person is named
 * by first name and batch only. The written ones are complete, in their own
 * words, with only spelling slips put right, and show in English on both
 * language versions of the site. The WhatsApp screenshots themselves stay off
 * the site: they show contact names, photos and other messages.
 *
 * Sir still has to confirm that each family is happy to appear. Until then,
 * the reviews, their voice notes and the "Reviews" link show only while
 * developing (npm run dev), never in a build.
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

/** The three on the page at sunrise; each opens the full review. */
export const REVIEW_PICKS = [
  {
    id: 'malmi',
    quote:
      'Maths wasn\'t always the easiest subject for me, but he made even the most difficult topics feel so simple and understandable.',
  },
  {
    id: 'vishmi-mother',
    quote:
      'Sir explains each lesson step by step, gives enough practice and makes sure the child understands the concept, not just memorises it.',
  },
  {
    id: 'janish-father',
    quote:
      'You don\'t just teach them how to solve equations; you teach them how to think logically and stay confident in exams.',
  },
];

/**
 * All twelve, shown in the dialog. `from` is the Drive folder they came from;
 * `source` picks a label (letter, message, card) in storyContent.js. Those
 * without `text` sent a voice note: its file is in story/reviews/voices.js.
 */
export const REVIEWS = [
  { id: 'vishmi', from: 'students', name: 'Vishmi' },
  { id: 'yasith', from: 'students', name: 'Yasith', detail: '2024 O/L batch' },
  { id: 'nishadi', from: 'students', name: 'Nishadi' },
  { id: 'sachila', from: 'students', name: 'Sachila' },
  { id: 'abdhul', from: 'students', name: 'Abdhul', detail: 'Grade 9' },
  { id: 'nishadi-parent', from: 'parents', name: 'Nishadi\'s parent' },
  {
    id: 'malmi',
    from: 'students',
    name: 'Malmi',
    detail: '2025 O/L batch',
    source: 'message',
    text: [
      'I can honestly say that he is the best maths teacher I\'ve ever had. Before learning from him, maths wasn\'t always the easiest subject for me, but he made even the most difficult topics feel so simple and understandable.',
      'What makes him different is the way he teaches. He is incredibly patient, explains everything clearly and makes sure you actually understand what you\'re doing rather than just memorising methods. His teaching made me feel so much more confident in maths.',
      'I\'m genuinely grateful for everything he has taught me, and I would highly recommend him to anyone looking for a teacher who makes learning maths easier, more enjoyable and less stressful.',
    ],
  },
  {
    id: 'vishmi-mother',
    from: 'parents',
    name: 'Vishmi\'s mother',
    source: 'message',
    text: [
      'Sir, thank you so much for your support. My child Vishmi has improved a lot in maths after joining your class.',
      'Sir explains each lesson step by step, gives enough practice and makes sure the child understands the concept, not just memorises it.',
      'Also Sir gives plenty of O/L past paper practice. My child\'s marks have improved a lot and she is no longer afraid of maths.',
      'Sir also communicates well with parents about progress. Highly recommended for maths classes.',
    ],
  },
  {
    id: 'janish-father',
    from: 'parents',
    name: 'Janish\'s father',
    detail: '2025 O/L batch',
    source: 'message',
    text: [
      'Thank you so much for your endless patience and commitment. Sir, you don\'t just teach them how to solve equations; you teach them how to think logically and stay confident in exams. We are lucky to have such a devoted teacher.',
      'Your kindness, patience and encouragement helped my son overcome his maths struggle, believe in himself and achieve the goal.',
    ],
  },
  {
    id: 'senith',
    from: 'students',
    name: 'Senith',
    detail: 'Batch of 2026',
    source: 'letter',
    text: [
      'One of the best maths teachers I have ever had. I have been learning from him since Grade 9, and his teaching has made a significant difference in my academic journey. His approach to teaching reflects a deep understanding of the subject, a genuine passion for education and a strong commitment to helping students achieve their full potential.',
      'What truly sets him apart is his strong emphasis on discipline, consistency and personal responsibility, values that extend far beyond the subject itself. He goes beyond developing students\' mathematical knowledge, encouraging us to build a positive mindset and a strong sense of responsibility.',
      'Truly an outstanding educator who is committed not only to academic excellence but also to bringing out the best in every student.',
    ],
  },
  {
    id: 'abdhul-mother',
    from: 'parents',
    name: 'Abdhul\'s mother',
    detail: 'Grade 9',
    source: 'card',
    text: [
      'Sir, thank you for being such an amazing teacher to my child. Your efforts, attention and encouragement have helped my child grow not just academically, but also as a better person.',
      'We truly appreciate all the time and energy you put into teaching. You are making a real difference.',
    ],
  },
  {
    id: 'sithumini',
    from: 'students',
    name: 'Sithumini',
    detail: 'Grade 11',
    source: 'letter',
    text: [
      'From Grade 6 onwards, I was never able to get above 50 marks for maths, even though I got good marks for others. After the 2nd term of Grade 8, my marks dropped to below 40, and from then onwards they were always below 40. I changed around 6 classes from then.',
      'I met my Sir about 1 month before the Grade 11 2nd term test, which was about 6 months before the O/Ls. At that time my marks were 31. My only goal then was to somehow pass maths without failing. But as I continued working with Sir, I realised that I could achieve more and more marks than I expected. Sir always said that I should aim for the highest level and never give up until the exam is over. I have been scolded by Sir many times, and I have done a lot of work to correct my mistakes.',
      'Even though Sir said he would do only 4 classes per month, he did 3 classes per week, and sometimes the classes were even 4–5 hours long. Earlier, I was not used to staying awake at night, but because of Sir\'s night sessions, I got used to it. Now I can study at night without feeling sleepy.',
      'About 2 months before the O/Ls, after finishing all the lessons, Sir started doing papers. At first my marks for papers were low. But after the paper discussions and corrections, I started getting above 65. For this 3rd term test I got 57 marks. Now I\'m sure that I will get an A or B pass for maths at the O/Ls. Even after the sessions ended and the class finished, Sir still helps me until the O/Ls. He checks the papers I send immediately.',
      'I am truly happy that I met Sir. Otherwise I would still have had the mentality of just passing maths with an S somehow. But now I have the mentality and confidence that I want only an A for maths. Also now I am almost addicted to doing maths.',
    ],
  },
];
