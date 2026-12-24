/**
 * The class enquiry form (components/enquiry), opened from "Important Notice"
 * under the timetable. Plain strings, not run through astroizeTree: they also
 * go into the WhatsApp message. The form wraps them in si() where they show.
 *
 * `fields` is the order on the form and in the message.
 */
export const ENQUIRY_FORM = {
  en: {
    eyebrow: 'WhatsApp message',
    title: 'Find a suitable class',
    intro: 'Fill in these details. WhatsApp will open with your message ready to send.',
    fields: [
      { key: 'name', label: "Student's Name", error: "Enter the student's name." },
      { key: 'grade', label: 'Grade', options: ['6', '7', '8', '9', '10', '11'], error: 'Choose a grade.' },
      { key: 'medium', label: 'Medium', options: ['English', 'Sinhala'], error: 'Choose a medium.' },
      { key: 'type', label: 'Class Type', options: ['Online', 'Group', 'Individual'], error: 'Choose a class type.' },
      { key: 'school', label: 'School', error: 'Enter the name of the school.' },
      {
        key: 'area',
        label: 'Location / Area',
        hint: 'e.g. Kandy, Katugasthota, Peradeniya, Kurunegala',
        error: 'Enter your town or area.',
      },
    ],
    submit: 'Send on WhatsApp',
    close: 'Close',
    sent: {
      title: 'Your message is ready in WhatsApp',
      text: 'Press send in WhatsApp to finish. If WhatsApp did not open, use the button below.',
      openAgain: 'Open WhatsApp',
      edit: 'Edit details',
    },
    greeting: 'Hello Sir, I would like to find a suitable Maths class. Here are the details:',
  },
  si: {
    eyebrow: 'WhatsApp පණිවිඩය',
    title: 'පන්තියක් සොයා ගන්න',
    intro: 'මෙම විස්තර පුරවන්න. ඔබේ පණිවිඩය යැවීමට සූදානම්ව WhatsApp විවෘත වේ.',
    fields: [
      { key: 'name', label: 'සිසුවාගේ නම', error: 'සිසුවාගේ නම ඇතුළත් කරන්න.' },
      { key: 'grade', label: 'ශ්‍රේණිය', options: ['6', '7', '8', '9', '10', '11'], error: 'ශ්‍රේණිය තෝරන්න.' },
      { key: 'medium', label: 'මාධ්‍යය', options: ['ඉංග්‍රීසි', 'සිංහල'], error: 'මාධ්‍යය තෝරන්න.' },
      { key: 'type', label: 'පන්ති වර්ගය', options: ['Online', 'කණ්ඩායම්', 'තනි'], error: 'පන්ති වර්ගය තෝරන්න.' },
      { key: 'school', label: 'පාසල', error: 'පාසලේ නම ඇතුළත් කරන්න.' },
      {
        key: 'area',
        label: 'ප්‍රදේශය',
        hint: 'උදා: මහනුවර, කටුගස්තොට, පේරාදෙණිය, කුරුණෑගල',
        error: 'ඔබේ ප්‍රදේශය ඇතුළත් කරන්න.',
      },
    ],
    submit: 'WhatsApp මඟින් යවන්න',
    close: 'වසන්න',
    sent: {
      title: 'ඔබේ පණිවිඩය WhatsApp හි සූදානම්',
      text: 'අවසන් කිරීමට WhatsApp හි Send ඔබන්න. WhatsApp විවෘත නොවූයේ නම් පහත බොත්තම භාවිත කරන්න.',
      openAgain: 'WhatsApp විවෘත කරන්න',
      edit: 'විස්තර වෙනස් කරන්න',
    },
    greeting: 'ආයුබෝවන් සර්, ගැළපෙන ගණිත පන්තියක් සොයා ගැනීමට කැමතියි. විස්තර මෙසේයි:',
  },
};

/** wa.me link that opens a chat with Sir, the answers already typed in. */
export function enquiryLink(copy, values, whatsappNumber) {
  const lines = copy.fields.map(({ key, label }) => `*${label}:* ${values[key].trim()}`);
  const message = [copy.greeting, '', ...lines].join('\n');
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
