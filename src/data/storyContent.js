import { astroizeTree } from '../utils/astroSinhala';

/**
 * Every word of the story page, in scroll order, taken from the
 * "Nextgen Maths story script" doc that Sir reviews. Change the words there
 * first, then here. The Sinhala lines are still a draft until Sir corrects them.
 *
 * Chapters: 1 The Light · 2 "I can't" · 3 A hand held out · 4 The climb ·
 * 5 Sunrise · 6 Base camp. The language page and maths question (chapter 0)
 * keep their words in teacherContent.js.
 */
const RAW_STORY = {
  en: {
    light: {
      topLine: 'Grade 6–11 · Sinhala & English medium · Online & physical classes',
      brand: 'Nextgen Maths',
      // One entry per line of the headline
      tagline: ['The Right Formula', 'for Success'],
      name: 'Sashika Dahanayake',
      role: 'Mathematics educator',
      stats: [
        { value: '7+', label: 'years teaching' },
        { value: '10+', label: 'years at the University of Peradeniya' },
        { value: '6–11', label: 'grades, in Sinhala & English medium' },
      ],
      whatsapp: 'Join on WhatsApp',
      lms: 'Student LMS',
      scrollHint: 'Scroll to begin the climb',
      // Second hero screen, under Sir's name
      classroom: { subject: 'Maths, Grade 6–11', medium: 'English & Sinhala medium' },
      // Third hero screen, Sir on the summit
      summit: { lines: ['From “I can’t”', 'to “I understand”'], sub: 'We understand the steps, then climb.' },
      // Fourth hero screen, Sir at the wheel: his saying, one entry per line
      drive: { lines: ['Knowledge Gives You Answers.', 'Intelligence Shows You How.'] },
    },
    cant: {
      bigLine: '“I can’t.”',
      mountain: 'Every child meets a mountain they think they can\'t climb. For many, that mountain is maths.',
      students: 'The steps go too fast. The sums stop making sense. And the test is next week.',
      parents: 'As a parent, you don\'t want your child to memorise. You want them to understand.',
    },
    hand: {
      bigLine: 'Teachers have always held out a hand.',
      message:
        'My vision is to create a learning environment where every student feels confident, motivated and capable of achieving their full potential in Mathematics.',
      journey:
        'I have over a decade of professional experience as a Technical Officer at the University of Peradeniya. Parents and students kept asking me to teach, so I left university service to teach maths full time.',
      facts: [
        '7+ years teaching',
        'Over a Decade of Professional Experience at the University of Peradeniya',
        'Grade 6–11 · Sinhala & English medium',
      ],
      readMoreBtn: 'Read full biography & vision',
      bioModal: {
        title: 'About Me',
        subtitle: 'Mathematics Educator | Welcome to my learning space!',
        paragraphs: [
          'I am Sashika Dahanayake, a dedicated Mathematics educator with 7+ years of teaching experience, including 3+ years as a full-time Mathematics tutor.',
          'I am also a former Technical Officer at the University of Peradeniya, where I gained valuable professional, technical and practical experience. Inspired by the encouragement and requests of numerous parents and beloved students, I decided to transition from over a decade of university service to full-time Mathematics teaching, dedicating myself to helping students develop their knowledge, skills and confidence in Mathematics.',
          'My professional journey brings together technical knowledge, practical experience and a genuine passion for teaching. I believe that Mathematics is much more than numbers, formulas and calculations. It is a subject that develops logical thinking, analytical abilities, creativity and problem-solving skills that are valuable throughout life.',
          'My teaching approach focuses on making mathematical concepts clear and understandable, building strong foundations and helping students develop the confidence to approach and solve challenging problems independently.',
          'Through Nextgen Maths, I provide structured, supportive and student-centered Mathematics education for students from Grade 6 to Grade 11 (G.C.E. Ordinary Level) in both Sinhala and English mediums.',
        ],
        visionTitle: 'My Vision',
        visionParagraphs: [
          'My vision is to create a learning environment where every student feels confident, motivated and capable of achieving their full potential in Mathematics.',
          'I strive to make learning meaningful, encourage independent thinking and guide students towards academic success through the right knowledge, effective teaching methods and continuous support.',
        ],
        motto: 'Nextgen Maths – The Right Formula for Success!',
        closeLabel: 'Close',
      },
    },
    climb: {
      bigLine: 'One step at a time.',
      intro:
        'Maths is simple when you learn it the right way. We don\'t memorise the steps. We understand them, then climb.',
      letter: {
        triggerGreeting: 'Dear Parents & Beloved Students',
        triggerCta: 'Read Sir\'s full letter',
        eyebrow: 'Personal Message',
        title: 'My Teaching Philosophy',
        salutation: 'Dear Parents and Beloved Students,',
        paragraphs: [
          'Mathematics becomes simpler when you understand it in the right way. Learning a concept clearly is the first step; knowing how to apply that knowledge to solve problems is what builds genuine confidence.',
          'In my classes, I guide students to understand concepts rather than simply memorise steps and procedures. We explore effective ways to retain what we learn, recognize the habits that help or hinder our progress, and apply mathematical techniques correctly.',
          'I also encourage students to recognize their own strengths, develop independent thinking and take responsibility for their learning. My aim is not simply to help students find the correct answers, but to develop their ability to think, analyze and solve problems independently.',
          'Complex concepts are broken down into clear, manageable steps. Challenging ideas are made easier to understand and remember through teaching approaches developed through my experience and continuous learning. I strive to make every lesson engaging, supportive and meaningfully different, giving each student the guidance and space they need to learn in their own way.',
          'I believe there is no limit to what you can achieve when you have the right mindset, guidance and determination.',
          'Join my online classes, discover a fresh approach to learning and experience the difference for yourself. Let\'s learn not only how to solve a problem, but how to solve it effectively and to the best of our ability.',
          'Together, let\'s climb the mountains that once seemed impossible and experience the joy of genuine achievement.',
        ],
        beliefTitle: 'My Belief',
        beliefLead: 'Mathematics is simple when you learn it the right way.',
        beliefPillars: ['Understand deeply.', 'Solve confidently.', 'Achieve your best.'],
        beliefTransform: 'From “I can’t” to “I understand.”',
        thoughtTitle: 'A Thought to Remember',
        thoughtQuote:
          'Understand the difference between intelligence and knowledge. Knowledge is what you acquire; intelligence is how you understand, think and use it. Don\'t just collect knowledge—learn to think intelligently.',
        closeLabel: 'Close',
        whatsappCta: 'Join on WhatsApp',
      },
      steps: [
        {
          title: 'Understand deeply.',
          text: 'Every concept is broken into small, clear steps until it makes sense.',
        },
        {
          title: 'Solve confidently.',
          text: 'Past papers and practice turn understanding into speed and confidence.',
        },
        {
          title: 'Achieve your best.',
          text: 'Students learn to think for themselves, so they can keep climbing on their own.',
        },
      ],
      helpTitle: 'What helps you climb',
      helpIntro:
        'At Nextgen Maths, learning goes beyond regular classroom lessons. Students receive guidance, practice opportunities and additional support to strengthen their mathematical knowledge and problem-solving abilities.',
      helpItems: [
        {
          title: 'Grade 6–11 Mathematics Classes',
          desc: 'Structured Mathematics education for students preparing for school examinations and the G.C.E. Ordinary Level examination.',
        },
        {
          title: 'Sinhala & English Medium',
          desc: 'Lessons conducted in both Sinhala and English mediums.',
        },
        {
          title: 'Individual & Group Classes',
          desc: 'Learning opportunities designed to support different student needs.',
        },
        {
          title: 'Online Mathematics Classes',
          desc: 'Flexible learning opportunities through online platforms.',
        },
        {
          title: 'Past Paper Discussions',
          desc: 'Detailed discussions of previous examination papers to develop examination techniques and improve problem-solving skills.',
        },
        {
          title: 'Provincial Paper Discussions',
          desc: 'Practice and discussion of provincial examination papers to familiarize students with different question styles and examination standards.',
        },
        {
          title: 'Structured Learning Materials',
          desc: 'Carefully organized notes, worksheets and practice questions to reinforce classroom learning.',
        },
      ],
      whatsappSupport: {
        title: 'Continuous WhatsApp Support',
        lead: 'Learning doesn\'t have to stop when the class ends!',
        closing: 'Every question is an opportunity to learn something new.',
        moreLabel: 'Read more',
        paragraphs: [
          'Students are welcome to send their Mathematics questions through WhatsApp at any time. Whether it is a difficult concept, a challenging exercise or a question from a school assignment, they can reach out for additional guidance and clarification.',
          'My aim is to encourage students to ask questions freely, clear their doubts and continue learning with confidence.',
        ],
        ctaLabel: 'Ask on WhatsApp',
      },
    },
    sunrise: {
      bigLine: '“Now I understand.”',
      whyTeach:
        'That moment when the steps finally make sense, confusion turns into confidence, and learning becomes a joy.',
      quote:
        'Knowledge is what you acquire; intelligence is how you understand, think and use it. Don\'t just collect knowledge. Learn to think intelligently.',
      videoTitle: 'A message from Sir',
      videoButton: 'Watch message',
      videoCaptions: 'Captions',
      reviewsTitle: 'In their own words',
      reviews: {
        openAll: 'Read and hear all 12',
        // Without the voice notes (HAS_VOICES in story/reviews/voices.js)
        openAllWritten: 'Read all 6 reviews',
        introWritten: 'Reviews from 6 students and parents',
        more: 'Read full review',
        intro: 'Reviews from 12 students and parents',
        filters: { all: 'All', students: 'Students', parents: 'Parents' },
        voices: 'Voice notes',
        written: 'Written reviews',
        sources: { letter: 'Handwritten letter', message: 'WhatsApp message', card: 'Thank-you card' },
      },
    },
    baseCamp: {
      bigLine: 'Your climb starts here.',
      intro:
        'Pick your grade to see its classes, days and places. Join and experience the journey of mathematical excellence.',
      chooseGrade: 'Choose your grade',
      timetableTitle: ['Class', 'timetable'],
      institutesTitle: ['Where we', 'teach'],
    },
    footerLine:
      'Teachers have always held out a hand to children. Through maths, I hold out mine. Let\'s climb together.',
  },

  si: {
    light: {
      topLine: '6–11 ශ්‍රේණි · සිංහල සහ English මාධ්‍ය · Online සහ භෞතික පන්ති',
      brand: 'Nextgen Maths',
      tagline: ['සාර්ථකත්වය සඳහා', 'නිවැරදි සූත්‍රය'],
      name: 'සශික දහනායක',
      role: 'ගණිත දේශක',
      stats: [
        { value: '7+', label: 'වසරක ඉගැන්වීමේ පළපුරුද්ද' },
        { value: '10+', label: 'වසරක පේරාදෙණිය සරසවි සේවය' },
        { value: '6–11', label: 'ශ්‍රේණි, සිංහල සහ English මාධ්‍ය' },
      ],
      whatsapp: 'WhatsApp හරහා එක්වන්න',
      lms: 'LMS පිවිසුම',
      scrollHint: 'ගමන අරඹන්න, පහළට යන්න',
      classroom: { subject: 'ගණිතය, 6–11 ශ්‍රේණි', medium: 'ඉංග්‍රීසි සහ සිංහල මාධ්‍ය' },
      summit: { lines: ['“මට බැහැ” සිට', '“මට තේරෙනවා” දක්වා'], sub: 'අපි පියවර තේරුම් අරගෙන ඉහළට නගිනවා.' },
      drive: { lines: ['දැනුමෙන් පිළිතුරු ලැබේ.', 'බුද්ධියෙන් ඒවා', 'සොයා යන මඟ හෙළි වේ.'] },
    },
    cant: {
      bigLine: '“මට බැහැ.”',
      mountain:
        'හැම දරුවෙක්ම තමන්ට නගින්න බැහැ කියලා හිතන කන්දකට මුහුණ දෙනවා. බොහෝ දෙනෙකුට ඒ කන්ද ගණිතයයි.',
      students: 'පියවර ඉක්මනින් ඉස්සරහට යනවා. ගණන් තේරෙන්නේ නැතුව යනවා. ලබන සතියේ පරීක්ෂණයත් තියෙනවා.',
      parents: 'දෙමාපියන් ලෙස ඔබට අවශ්‍ය දරුවා කටපාඩම් කරනවාට නොවෙයි. තේරුම් ගන්නවාටයි.',
    },
    hand: {
      bigLine: 'ගුරුවරු හැමදාමත් දරුවන්ට අතක් දුන්නා.',
      message:
        'සෑම සිසුවෙකුටම ගණිතය පිළිබඳ ආත්මවිශ්වාසයෙන්, උනන්දුවෙන් සහ තම උපරිම හැකියාවන් කරා ළඟා විය හැකි බවට විශ්වාසයෙන් යුතුව ඉගෙනීමට හැකි පරිසරයක් නිර්මාණය කිරීම මගේ දැක්මයි.',
      journey:
        'දශකයකට වඩා වැඩි කාලයක් මම පේරාදෙණිය විශ්වවිද්‍යාලයේ තාක්ෂණික නිලධාරියෙකු ලෙස සේවය කළා. දෙමාපියන් සහ සිසුන් නැවත නැවතත් ඉල්ලා සිටියේ මා ඔවුන්ට උගන්වන ලෙසයි. ඒ නිසා මම විශ්වවිද්‍යාල සේවයෙන් ඉවත් වී පූර්ණ කාලීනව ගණිතය ඉගැන්වීම ආරම්භ කළා.',
      facts: [
        'වසර 7+ ඉගැන්වීමේ පළපුරුද්ද',
        'දශකයකට වඩා වැඩි පේරාදෙණිය සරසවි සේවය',
        '6–11 ශ්‍රේණි · සිංහල සහ English මාධ්‍ය',
      ],
      readMoreBtn: 'සර් පිළිබඳ සම්පූර්ණ විස්තරය සහ දැක්ම',
      bioModal: {
        title: 'මා පිළිබඳව',
        subtitle: 'මගේ ඉගෙනුම් අවකාශයට ඔබ සාදරයෙන් පිළිගනිමි!',
        paragraphs: [
          'මම සශික දහනායක, වසර 7+ ඉගැන්වීමේ පළපුරුද්දක් සහිත ගණිත ගුරුවරයෙකු මෙන්ම එම ඉගැන්වීමේ පළපුරුද්ද අතර වසර 3+ කාලයක් පූර්ණ කාලීන ගණිත උපකාරක පන්ති ගුරුවරයෙකු ලෙස කටයුතු කිරීමෙන් ලැබූ අත්දැකීම් ද ඇතුළත් වේ.',
          'එසේම, මම පේරාදෙණිය විශ්වවිද්‍යාලයේ හිටපු තාක්ෂණික නිලධාරියෙකු ද වෙමි. එහි සේවය කළ කාලය තුළ වටිනා වෘත්තීයමය, තාක්ෂණික හා ප්‍රායෝගික අත්දැකීම් රැසක් ලබා ගැනීමට මට හැකි විය. දෙමාපියන්ගේ සහ ආදරණීය දූ දරුවන්ගේ දිරිගැන්වීම් හා ඉල්ලීම් මත, දශකයකට වැඩි විශ්වවිද්‍යාලීය සේවා කාලයෙන් පසු පූර්ණ කාලීනව ගණිතය ඉගැන්වීමේ වෘත්තියට පිවිසීමට මම තීරණය කළෙමි. ඒ තුළින් සිසුන්ගේ ගණිත දැනුම, කුසලතා සහ ආත්මවිශ්වාසය වර්ධනය කිරීමට මගේ සම්පූර්ණ කැපවීම ලබා දීමට මම අපේක්ෂා කරමි.',
          'මගේ වෘත්තීය ගමන්මඟ තාක්ෂණික දැනුම, ප්‍රායෝගික අත්දැකීම් සහ ඉගැන්වීම කෙරෙහි ඇති සැබෑ උනන්දුවේ සංකලනයකි.',
          'මගේ විශ්වාසය අනුව, ගණිතය යනු හුදෙක් සංඛ්‍යා, සූත්‍ර සහ ගණනය කිරීම්වලට පමණක් සීමා වූ විෂයයක් නොවේ. එය තාර්කිකව සිතීමේ හැකියාව, විශ්ලේෂණාත්මක චින්තනය, නිර්මාණශීලීත්වය සහ ගැටලු විසඳීමේ හැකියාව වර්ධනය කරන ජීවිතයට අතිශයින් වැදගත් විෂයයකි.',
          'මගේ ඉගැන්වීමේ ක්‍රමවේදය තුළ ප්‍රධාන අවධානය යොමු කරන්නේ ගණිත සංකල්ප සරලව හා පැහැදිලිව අවබෝධ කර දීම, ශක්තිමත් මූලික දැනුමක් ගොඩනැඟීම සහ අභියෝගාත්මක ගැටලු පවා ස්වාධීනව විසඳීමට අවශ්‍ය ආත්මවිශ්වාසය සිසුන් තුළ වර්ධනය කිරීම කෙරෙහිය.',
          'Nextgen Maths තුළින් 6 ශ්‍රේණියේ සිට 11 ශ්‍රේණිය දක්වා (අ.පො.ස. සාමාන්‍ය පෙළ) සිසුන් සඳහා සිංහල සහ ඉංග්‍රීසි යන මාධ්‍ය දෙකෙන්ම ක්‍රමානුකූල, සහයෝගී සහ ශිෂ්‍ය කේන්ද්‍රීය ගණිත අධ්‍යාපනයක් ලබා දීමට මම කටයුතු කරමි.',
        ],
        visionTitle: 'මගේ දැක්ම',
        visionParagraphs: [
          'සෑම සිසුවෙකුටම ගණිතය පිළිබඳ ආත්මවිශ්වාසයෙන්, උනන්දුවෙන් සහ තම උපරිම හැකියාවන් කරා ළඟා විය හැකි බවට විශ්වාසයෙන් යුතුව ඉගෙනීමට හැකි පරිසරයක් නිර්මාණය කිරීම මගේ දැක්මයි.',
          'ඉගෙනීම අර්ථවත් අත්දැකීමක් බවට පත් කිරීමත්, ස්වාධීනව සිතීමට සිසුන් දිරිමත් කිරීමත්, නිවැරදි දැනුම, ඵලදායී ඉගැන්වීම් ක්‍රමවේද සහ අඛණ්ඩ මඟපෙන්වීම තුළින් ඔවුන්ගේ අධ්‍යාපනික සාර්ථකත්වය කරා මඟ පෙන්වීමත් මගේ අරමුණයි.',
        ],
        motto: 'Nextgen Maths – සාර්ථකත්වය සඳහා නිවැරදි සූත්‍රය!',
        closeLabel: 'වසන්න',
      },
    },
    climb: {
      bigLine: 'පියවරෙන් පියවර.',
      intro:
        'නිවැරදිව ඉගෙන ගතහොත් ගණිතය ඉතා සරලයි. අපි පියවර කටපාඩම් කරන්නේ නැහැ. ඒවා තේරුම් අරගෙන ඉහළට නගිනවා.',
      letter: {
        triggerGreeting: 'ආදරණීය දෙමාපියනි, දයාබර දුවේ පුතේ',
        triggerCta: 'සර්ගේ සම්පූර්ණ පණිවිඩය කියවන්න',
        eyebrow: 'ගුරුවරයාගේ පණිවිඩය',
        title: 'මගේ ඉගැන්වීමේ දර්ශනය',
        salutation: 'ආදරණීය දෙමාපියනි, දයාබර දුවේ පුතේ,',
        paragraphs: [
          'ගණිතය නිවැරදිව අවබෝධ කරගතහොත් එය ඉතා සරල විෂයකි. යම් සංකල්පයක් පැහැදිලිව ඉගෙන ගැනීම පළමු පියවරයි. එම දැනුම ගැටලු විසඳීම සඳහා නිවැරදිව භාවිත කිරීමට හැකි වීම සැබෑ ආත්මවිශ්වාසය ගොඩනැඟීමට මඟ පාදයි.',
          'මාගේ පන්ති තුළදී සිසුන්ට උගන්වන්නේ පියවර හා ක්‍රමවේද කටපාඩම් කිරීමට පමණක් නොව, ඒවාට අදාළ සංකල්ප නිවැරදිව අවබෝධ කර ගැනීමටයි. ඉගෙන ගත් දේ මතකයේ රඳවා ගැනීමට උපකාරී වන ක්‍රම, ඉගෙනීමට උපකාරී වන සහ බාධා ඇති කරන පුරුදු මෙන්ම ගණිතමය ක්‍රමවේද නිවැරදිව භාවිත කරන ආකාරය පිළිබඳව ද අපි අවධානය යොමු කරමු.',
          'එසේම, තමන් තුළ ඇති හැකියාවන් හඳුනා ගැනීමටත්, ස්වාධීනව සිතීමටත්, තම ඉගෙනීමේ වගකීම තමන් විසින්ම භාර ගැනීමටත් සිසුන් දිරිමත් කරමි. නිවැරදි පිළිතුර සොයා ගැනීමට පමණක් නොව, ස්වාධීනව සිතීමට, විශ්ලේෂණය කිරීමට සහ ගැටලු විසඳීමට අවශ්‍ය හැකියාව වර්ධනය කිරීම ද මගේ අරමුණයි.',
          'සංකීර්ණ ගණිත සංකල්ප ඉතා සරල හා පහසුවෙන් අවබෝධ කරගත හැකි පියවරවලට බෙදා පැහැදිලි කරනු ලැබේ. මගේ ඉගැන්වීමේ අත්දැකීම් සහ අඛණ්ඩ අධ්‍යයනය තුළින් වර්ධනය කරගත් ඉගැන්වීමේ ක්‍රමවේද භාවිතයෙන් අභියෝගාත්මක කරුණු පවා පහසුවෙන් අවබෝධ කර ගැනීමටත්, මතකයේ රඳවා ගැනීමටත් මඟ පෙන්වමි.',
          'සෑම පාඩමක්ම සිත්ගන්නාසුලු, සහයෝගාත්මක සහ අර්ථවත් අත්දැකීමක් බවට පත් කිරීම මගේ අරමුණයි. ඒ සඳහා සෑම සිසුවෙකුටම තමන්ගේම ඉගෙනුම් රටාවට අනුව ඉදිරියට යාමට අවශ්‍ය මඟපෙන්වීම සහ අවකාශය ලබා දීමට මම උත්සාහ කරමි.',
          'නිවැරදි ආකල්පය, මඟපෙන්වීම සහ කැපවීම ඇති විට ඔබට ළඟා විය හැකි සීමාවක් නොමැති බව මම විශ්වාස කරමි.',
          'මගේ මාර්ගගත පන්ති සමඟ එක්වන්න. ඉගෙනීමේ නවමු අත්දැකීමක් අත්විඳිමින් වෙනස ඔබම හඳුනා ගන්න.',
          'ගැටලුවක් විසඳන්නේ කෙසේද යන්න පමණක් නොව, එය අපගේ උපරිම හැකියාවෙන් හා කාර්යක්ෂමව විසඳන්නේ කෙසේද යන්නත් ඉගෙන ගනිමු.',
          'කලක් ජයගත නොහැකි යැයි සිතූ අභියෝග ජය ගනිමින්, සැබෑ සාර්ථකත්වයේ සතුට අත්විඳීමට අපි එක්ව ගමන් කරමු.',
        ],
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
        closeLabel: 'වසන්න',
        whatsappCta: 'WhatsApp හරහා එක්වන්න',
      },
      steps: [
        {
          title: 'ගැඹුරින් අවබෝධ කරගන්න.',
          text: 'සෑම සංකල්පයක්ම තේරුම් යන තුරු කුඩා, පැහැදිලි පියවරවලට බෙදා උගන්වනවා.',
        },
        {
          title: 'ආත්මවිශ්වාසයෙන් ගැටලු විසඳන්න.',
          text: 'පසුගිය ප්‍රශ්න පත්‍ර සහ පුහුණුව තුළින් අවබෝධය වේගයක් සහ ආත්මවිශ්වාසයක් බවට පත් වෙනවා.',
        },
        {
          title: 'ඔබගේ උපරිමයට ළඟා වන්න.',
          text: 'සිසුන් ස්වාධීනව සිතීමට පුරුදු වෙනවා. එවිට ඔවුන්ට තනිවම ඉහළට නගින්න පුළුවන්.',
        },
      ],
      helpTitle: 'ඔබට නගින්න උදව් වන දේ',
      helpIntro:
        'Nextgen Maths තුළදී ඉගෙනීම පන්ති කාමරයට පමණක් සීමා නොවේ. සිසුන්ගේ ගණිත දැනුම සහ ගැටලු විසඳීමේ හැකියාව තවදුරටත් වර්ධනය කර ගැනීම සඳහා අවශ්‍ය මඟපෙන්වීම, පුහුණුව සහ අමතර සහාය ලබා දීමට අපි කැපවී සිටිමු.',
      helpItems: [
        {
          title: '6–11 ශ්‍රේණි ගණිත පන්ති',
          desc: 'පාසල් වාර විභාග සහ අ.පො.ස. සාමාන්‍ය පෙළ විභාග සඳහා සූදානම් වන සිසුන් වෙනුවෙන් ක්‍රමානුකූල ගණිත අධ්‍යාපනය.',
        },
        {
          title: 'සිංහල හා ඉංග්‍රීසි මාධ්‍ය',
          desc: 'මාධ්‍ය දෙකෙන්ම ගණිතය ඉගෙන ගැනීමේ අවස්ථාව.',
        },
        {
          title: 'තනි හා කණ්ඩායම් පන්ති',
          desc: 'සිසුන්ගේ විවිධ ඉගෙනුම් අවශ්‍යතාවලට ගැළපෙන පන්ති ක්‍රම.',
        },
        {
          title: 'මාර්ගගත (Online) ගණිත පන්ති',
          desc: 'පහසු හා නම්‍යශීලී ලෙස ගණිතය හැදෑරීමේ අවස්ථාව.',
        },
        {
          title: 'පසුගිය විභාග ප්‍රශ්න පත්‍ර සාකච්ඡා',
          desc: 'පසුගිය විභාග ප්‍රශ්න පත්‍ර විස්තරාත්මකව සාකච්ඡා කිරීම තුළින් විභාගවලට මුහුණ දීමේ ක්‍රමවේද සහ ගැටලු විසඳීමේ හැකියාව වර්ධනය කිරීම.',
        },
        {
          title: 'පළාත් ප්‍රශ්න පත්‍ර සාකච්ඡා',
          desc: 'විවිධ ප්‍රශ්න රටාවන් සහ විභාග මට්ටම් පිළිබඳ අවබෝධයක් ලබා ගැනීමට පළාත් මට්ටමේ ප්‍රශ්න පත්‍ර පුහුණු කිරීම හා සාකච්ඡා කිරීම.',
        },
        {
          title: 'ක්‍රමානුකූල ඉගෙනුම් ද්‍රව්‍ය',
          desc: 'පන්තිවලදී ඉගෙන ගන්නා කරුණු තවදුරටත් තහවුරු කර ගැනීම සඳහා සකස් කළ සටහන්, වැඩපත්‍රිකා සහ අභ්‍යාස ප්‍රශ්න.',
        },
      ],
      whatsappSupport: {
        title: 'අඛණ්ඩ WhatsApp සහාය',
        lead: 'පන්තිය අවසන් වූ පමණින් ඉගෙනීම අවසන් නොවේ!',
        closing: 'සෑම ප්‍රශ්නයක්ම අලුත් දෙයක් ඉගෙන ගැනීමට ලැබෙන වටිනා අවස්ථාවකි.',
        moreLabel: 'වැඩිදුර කියවන්න',
        paragraphs: [
          'ගණිතය සම්බන්ධයෙන් ඇති ඕනෑම ගැටලුවක් හෝ ප්‍රශ්නයක් WhatsApp ඔස්සේ ඕනෑම වේලාවක මා වෙත යොමු කිරීමට සිසුන්ට අවස්ථාව ඇත.',
          'අවබෝධ කර ගැනීමට අපහසු සංකල්පයක්, අභියෝගාත්මක අභ්‍යාසයක් හෝ පාසල් පැවරුමක ගැටලුවක් වේවා, ඒවා පිළිබඳ අමතර මඟපෙන්වීමක් සහ පැහැදිලි කිරීමක් ලබා ගැනීමට සිසුන්ට හැකියාව ඇත.',
          'නිදහසේ ප්‍රශ්න ඇසීමට, තමන්ට ඇති ගැටලු නිරාකරණය කර ගැනීමට සහ ආත්මවිශ්වාසයෙන් යුතුව අඛණ්ඩව ඉගෙනීමට සිසුන් දිරිමත් කිරීම මගේ අරමුණයි.',
        ],
        ctaLabel: 'WhatsApp පණිවිඩයක් යවන්න',
      },
    },
    sunrise: {
      bigLine: '“දැන් මට තේරෙනවා.”',
      whyTeach:
        'පියවරෙන් පියවර සියල්ල අවබෝධ වන විට, අවුල් සහගත බව වෙනුවට ආත්මවිශ්වාසය ඇති වී, ඉගෙනීම සැබෑ සතුටක් බවට පත්වන ඒ සුන්දර මොහොත',
      quote:
        'දැනුම යනු ඔබ ලබා ගන්නා දෙයයි. බුද්ධිමත්භාවය යනු එම දැනුම අවබෝධ කරගනිමින්, සිතමින් සහ නිවැරදිව භාවිත කරමින් කටයුතු කිරීමේ හැකියාවයි. දැනුම රැස් කිරීමෙන් පමණක් සෑහීමකට පත් නොවන්න. බුද්ධිමත්ව සිතීමටත් පුරුදු වන්න.',
      videoTitle: 'සර්ගෙන් පණිවිඩයක්',
      videoButton: 'පණිවිඩය නරඹන්න',
      videoCaptions: 'උපසිරැසි සහිතයි',
      reviewsTitle: 'ඔවුන්ගේම වචනවලින්',
      reviews: {
        openAll: 'අදහස් 12ම බලන්න',
        openAllWritten: 'අදහස් 6ම බලන්න',
        introWritten: 'සිසුන් සහ දෙමාපියන් 6 දෙනෙකුගේ අදහස්',
        more: 'සම්පූර්ණ අදහස කියවන්න',
        intro: 'සිසුන් සහ දෙමාපියන් 12 දෙනෙකුගේ අදහස්',
        filters: { all: 'සියල්ල', students: 'සිසුන්', parents: 'දෙමාපියන්' },
        voices: 'හඬ පණිවිඩ',
        written: 'ලිඛිත අදහස්',
        sources: { letter: 'අතින් ලියූ ලිපියක්', message: 'WhatsApp පණිවිඩයක්', card: 'ස්තූති පතක්' },
      },
    },
    baseCamp: {
      bigLine: 'ඔබේ ගමන මෙතැනින් අරඹන්න.',
      intro: 'ඔබේ ශ්‍රේණිය තෝරා පන්ති, දින සහ ස්ථාන බලන්න. එක්වන්න, ගණිත විශිෂ්ටත්වයේ ගමන අත්විඳින්න.',
      chooseGrade: 'ඔබේ ශ්‍රේණිය තෝරන්න',
      timetableTitle: ['පන්ති', 'කාලසටහන'],
      institutesTitle: ['අප උගන්වන', 'ස්ථාන'],
    },
    footerLine:
      'දරුවන්ට අත දෙන්න ගුරුවරු හැමදාම හිටියා. ගණිතයෙන් ඒ අත දෙන්න මමත් ඉන්නවා. අපි එක්ව ඉහළට නගිමු.',
  },
};

export const STORY = astroizeTree(RAW_STORY);
