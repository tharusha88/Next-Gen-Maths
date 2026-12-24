import { HAS_VOICES } from '../story/reviews/voices';

/**
 * The reviews Sir collected from students and parents, from the Drive folders
 * "Students" and "Parents". Students who wrote are not named, nor is a child in
 * a parent's text: they are "Student" with a grade or batch. Parents keep the
 * label they came with ("Vishmi's mother"). All are complete, in their own words,
 * with only spelling slips put right, and show in English on both language
 * versions of the site; only FEATURED_REVIEW is translated. The WhatsApp
 * screenshots themselves stay off the site: they show contact names, photos and
 * other messages.
 */
export const SHOW_REVIEWS = true;

/** One student's climb, from 31 to above 65, runs beside chapter 4 in the page's language. */
export const FEATURED_REVIEW = {
  id: 'student-grade-11',
  name: { en: 'Student · Grade 11', si: '11 ශ්‍රේණියේ සිසු අදහසක්' },
  from: 31,
  to: '65+',
  quote: {
    en: 'Six months before my O/L examination, I joined Sir\'s class with just 31 marks. My only goal then was to somehow pass maths. After the paper discussions and corrections, I started getting above 65. Now I have the confidence that I want only an A for maths. Also now I am almost addicted to doing maths.',
    si: 'සාමාන්‍ය පෙළ විභාගයට මාස හයකට කලින් සර්ගේ පන්තියට එකතු වෙද්දී මගේ ලකුණු 31ක් විතරයි. එතකොට මගේ එකම ඉලක්කය වුණේ කොහොම හරි ගණිතය සමත් වෙන එක. ප්‍රශ්න පත්‍ර සාකච්ඡා කරලා වැරදි හදාගත්තට පස්සේ, මට ලකුණු 65ට වඩා ලැබෙන්න පටන් ගත්තා. දැන් මට ගණිතයට A එකක්ම ඕනේ කියන විශ්වාසය තියෙනවා. ඒ වගේම දැන් මම ගණන් හදන්න ඇබ්බැහි වෙලා වගේ.',
  },
};

/** The three on the page at sunrise; each opens the full review. */
export const REVIEW_PICKS = [
  {
    id: 'student-2025',
    quote:
      'Maths wasn\'t always the easiest subject for me, but he made even the most difficult topics feel so simple and understandable.',
  },
  {
    id: 'mother-1',
    quote:
      'Sir explains each lesson step by step, gives enough practice and makes sure the child understands the concept, not just memorises it.',
  },
  {
    id: 'father-1',
    quote:
      'You don\'t just teach them how to solve equations; you teach them how to think logically and stay confident in exams.',
  },
];

/**
 * All of them, shown in the dialog. `from` is the Drive folder they came from;
 * `source` picks a label (letter, message, card) in storyContent.js. Those
 * without `text` sent a voice note: its file is in story/reviews/voices.js, named
 * without the student too, as the file name shows in the page.
 */
export const REVIEWS = [
  { id: 'student-voice-1', from: 'students', name: 'Student' },
  { id: 'student-voice-2', from: 'students', name: 'Student', detail: '2024 O/L batch' },
  { id: 'student-voice-3', from: 'students', name: 'Student' },
  { id: 'student-voice-4', from: 'students', name: 'Student' },
  { id: 'student-voice-5', from: 'students', name: 'Student', detail: 'Grade 9' },
  { id: 'parent-voice-1', from: 'parents', name: 'Nishadi\'s parent' },
  {
    id: 'student-2025',
    from: 'students',
    name: 'Student',
    detail: '2025 O/L batch',
    source: 'message',
    text: [
      'I can honestly say that he is the best maths teacher I\'ve ever had. Before learning from him, maths wasn\'t always the easiest subject for me, but he made even the most difficult topics feel so simple and understandable.',
      'What makes him different is the way he teaches. He is incredibly patient, explains everything clearly and makes sure you actually understand what you\'re doing rather than just memorising methods. His teaching made me feel so much more confident in maths.',
      'I\'m genuinely grateful for everything he has taught me, and I would highly recommend him to anyone looking for a teacher who makes learning maths easier, more enjoyable and less stressful.',
    ],
  },
  {
    id: 'mother-1',
    from: 'parents',
    name: 'Vishmi\'s mother',
    source: 'message',
    text: [
      'Sir, thank you so much for your support. My child has improved a lot in maths after joining your class.',
      'Sir explains each lesson step by step, gives enough practice and makes sure the child understands the concept, not just memorises it.',
      'Also Sir gives plenty of O/L past paper practice. My child\'s marks have improved a lot and she is no longer afraid of maths.',
      'Sir also communicates well with parents about progress. Highly recommended for maths classes.',
    ],
  },
  {
    id: 'father-1',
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
    id: 'student-2026',
    from: 'students',
    name: 'Student',
    detail: 'Batch of 2026',
    source: 'letter',
    text: [
      'One of the best maths teachers I have ever had. I have been learning from him since Grade 9, and his teaching has made a significant difference in my academic journey. His approach to teaching reflects a deep understanding of the subject, a genuine passion for education and a strong commitment to helping students achieve their full potential.',
      'What truly sets him apart is his strong emphasis on discipline, consistency and personal responsibility, values that extend far beyond the subject itself. He goes beyond developing students\' mathematical knowledge, encouraging us to build a positive mindset and a strong sense of responsibility.',
      'Truly an outstanding educator who is committed not only to academic excellence but also to bringing out the best in every student.',
    ],
  },
  {
    id: 'mother-2',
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
    id: 'student-grade-11',
    from: 'students',
    name: 'Student',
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
].filter((review) => review.text || HAS_VOICES);
