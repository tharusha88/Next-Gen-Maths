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
    },
    cant: {
      bigLine: '"I can\'t."',
      mountain: 'Every child meets a mountain they think they can\'t climb. For many, that mountain is maths.',
      students: 'The steps go too fast. The sums stop making sense. And the test is next week.',
      parents: 'As a parent, you don\'t want your child to memorise. You want them to understand.',
    },
    hand: {
      bigLine: 'Teachers have always held out a hand.',
      message:
        'In every village and every town, a teacher once took a child\'s hand and said, "Let\'s try this together." That is what teachers do. It is what I choose to do.',
      journey:
        'For more than ten years I worked as a Technical Officer at the University of Peradeniya. Parents and students kept asking me to teach, so I left university service to teach maths full time.',
      facts: [
        '7+ years teaching',
        '10+ years at the University of Peradeniya',
        'Grade 6–11 · Sinhala & English medium',
      ],
    },
    climb: {
      bigLine: 'One step at a time.',
      intro:
        'Maths is simple when you learn it the right way. We don\'t memorise the steps. We understand them, then climb.',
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
      helpItems: [
        'Grade 6–11 Mathematics',
        'Sinhala & English medium',
        'Online & physical classes',
        'Individual & group classes',
        'Revision classes',
        'Past paper & provincial paper discussions',
        'Structured notes & worksheets',
        'WhatsApp help when you\'re stuck',
      ],
      whatsappWords:
        'Learning doesn\'t have to stop when the class ends! Every question is an opportunity to learn something new.',
    },
    sunrise: {
      bigLine: '"Now I understand."',
      whyTeach: 'That moment, when the steps finally make sense, is why I teach.',
      quote:
        'Knowledge is what you acquire; intelligence is how you understand, think and use it. Don\'t just collect knowledge. Learn to think intelligently.',
      videoTitle: 'A message from Sir',
      videoButton: 'Tap to listen',
      videoCaptions: 'Captions',
      reviewsTitle: 'In their own words',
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
      lms: 'Student LMS',
      scrollHint: 'ගමන අරඹන්න, පහළට යන්න',
    },
    cant: {
      bigLine: '"මට බැහැ."',
      mountain:
        'හැම දරුවෙක්ම තමන්ට නගින්න බැහැ කියලා හිතන කන්දකට මුහුණ දෙනවා. බොහෝ දෙනෙකුට ඒ කන්ද ගණිතයයි.',
      students: 'පියවර ඉක්මනින් ඉස්සරහට යනවා. ගණන් තේරෙන්නේ නැතුව යනවා. ලබන සතියේ පරීක්ෂණයත් තියෙනවා.',
      parents: 'දෙමාපියන් ලෙස ඔබට අවශ්‍ය දරුවා කටපාඩම් කරනවාට නොවෙයි. තේරුම් ගන්නවාටයි.',
    },
    hand: {
      bigLine: 'ගුරුවරු හැමදාමත් දරුවන්ට අතක් දුන්නා.',
      message:
        'හැම ගමකම, හැම නගරයකම ගුරුවරයෙක් දවසක දරුවෙකුගේ අතින් අල්ලලා කිව්වා, "අපි මේක එකට කරලා බලමු." ගුරුවරු කරන්නේ ඒකයි. මම තෝරාගත්තෙත් ඒ මාවතයි.',
      journey:
        'වසර දහයකට වැඩි කාලයක් මම පේරාදෙණිය විශ්වවිද්‍යාලයේ තාක්ෂණික නිලධාරියෙකු ලෙස සේවය කළා. දෙමාපියන් සහ සිසුන් නැවත නැවතත් ඉල්ලා සිටියේ මා ඔවුන්ට උගන්වන ලෙසයි. ඒ නිසා මම විශ්වවිද්‍යාල සේවයෙන් ඉවත් වී පූර්ණ කාලීනව ගණිතය ඉගැන්වීම ආරම්භ කළා.',
      facts: [
        'වසර 7+ ඉගැන්වීමේ පළපුරුද්ද',
        'වසර 10+ පේරාදෙණිය සරසවි සේවය',
        '6–11 ශ්‍රේණි · සිංහල සහ English මාධ්‍ය',
      ],
    },
    climb: {
      bigLine: 'පියවරෙන් පියවර.',
      intro:
        'නිවැරදිව ඉගෙන ගතහොත් ගණිතය ඉතා සරලයි. අපි පියවර කටපාඩම් කරන්නේ නැහැ. ඒවා තේරුම් අරගෙන ඉහළට නගිනවා.',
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
      helpItems: [
        '6–11 ශ්‍රේණි ගණිතය',
        'සිංහල සහ English මාධ්‍ය',
        'Online සහ භෞතික පන්ති',
        'තනි සහ කණ්ඩායම් පන්ති',
        'පුනරීක්ෂණ පන්ති',
        'පසුගිය සහ පළාත් ප්‍රශ්න පත්‍ර සාකච්ඡා',
        'ක්‍රමානුකූල සටහන් සහ අභ්‍යාස පත්‍රිකා',
        'ගැටලුවක් ආ විට WhatsApp සහාය',
      ],
      whatsappWords:
        'පන්තිය අවසන් වූ පමණින් ඉගෙනීම අවසන් නොවේ! සෑම ප්‍රශ්නයක්ම අලුත් දෙයක් ඉගෙන ගැනීමට ලැබෙන වටිනා අවස්ථාවකි.',
    },
    sunrise: {
      bigLine: '"දැන් මට තේරෙනවා."',
      whyTeach: 'අන්තිමේදී පියවර තේරුම් යන ඒ මොහොත නිසයි මම උගන්වන්නේ.',
      quote:
        'දැනුම යනු ඔබ ලබා ගන්නා දෙයයි. බුද්ධිමත්භාවය යනු එම දැනුම අවබෝධ කරගනිමින්, සිතමින් සහ නිවැරදිව භාවිත කරමින් කටයුතු කිරීමේ හැකියාවයි. දැනුම රැස් කිරීමෙන් පමණක් සෑහීමකට පත් නොවන්න. බුද්ධිමත්ව සිතීමටත් පුරුදු වන්න.',
      videoTitle: 'සර්ගෙන් පණිවිඩයක්',
      videoButton: 'සවන් දීමට ඔබන්න',
      videoCaptions: 'උපසිරැසි සහිතයි',
      reviewsTitle: 'ඔවුන්ගේම වචනවලින්',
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
