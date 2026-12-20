/**
 * The voice notes students and parents sent Sir, by the person's id in
 * src/data/storyReviews.js: the sound file, its length in seconds, and the
 * shape of its real sound wave (48 bars, 0 to 100) so the player can draw it
 * before anything downloads. The sound files are kept out of git until every
 * family has agreed (.gitignore), so a fresh copy of the project has none:
 * vite.config.js then leaves `src` undefined.
 */
import studentVoice5 from './voices/student-voice-5.m4a?url';
import parentVoice1 from './voices/parent-voice-1.m4a?url';
import studentVoice3 from './voices/student-voice-3.m4a?url';
import studentVoice4 from './voices/student-voice-4.m4a?url';
import studentVoice1 from './voices/student-voice-1.m4a?url';
import studentVoice2 from './voices/student-voice-2.m4a?url';

export const VOICES = {
  'student-voice-5': {
    src: studentVoice5,
    seconds: 36,
    wave: [12, 12, 12, 71, 74, 54, 74, 17, 70, 60, 58, 46, 88, 42, 64, 52, 40, 60, 26, 98, 59, 16, 57, 33, 62, 39, 33, 36, 12, 32, 100, 58, 51, 49, 83, 47, 77, 40, 14, 17, 56, 30, 54, 46, 71, 60, 37, 12],
  },
  'parent-voice-1': {
    src: parentVoice1,
    seconds: 52,
    wave: [12, 100, 39, 43, 45, 55, 48, 65, 73, 39, 89, 74, 84, 73, 54, 24, 81, 52, 58, 67, 28, 62, 48, 55, 62, 81, 75, 58, 74, 67, 49, 64, 73, 64, 82, 85, 49, 61, 56, 61, 50, 65, 53, 71, 66, 41, 12, 13],
  },
  'student-voice-3': {
    src: studentVoice3,
    seconds: 64,
    wave: [41, 67, 81, 38, 71, 63, 76, 97, 67, 69, 47, 63, 65, 34, 51, 57, 35, 39, 48, 45, 38, 72, 77, 61, 54, 66, 59, 58, 25, 75, 70, 65, 55, 43, 75, 53, 64, 88, 59, 30, 75, 82, 44, 100, 76, 59, 48, 53],
  },
  'student-voice-4': {
    src: studentVoice4,
    seconds: 80,
    wave: [40, 70, 76, 39, 75, 60, 67, 52, 45, 99, 45, 92, 83, 74, 66, 35, 73, 80, 24, 94, 21, 39, 100, 50, 45, 89, 37, 84, 55, 56, 47, 91, 94, 82, 56, 79, 49, 29, 67, 28, 56, 67, 50, 84, 41, 53, 44, 35],
  },
  'student-voice-1': {
    src: studentVoice1,
    seconds: 73,
    wave: [55, 35, 60, 32, 21, 100, 61, 60, 47, 63, 58, 29, 70, 55, 42, 68, 42, 50, 55, 61, 63, 41, 43, 53, 44, 56, 54, 40, 55, 40, 51, 51, 48, 51, 42, 49, 48, 41, 55, 43, 71, 63, 50, 51, 55, 56, 25, 38],
  },
  'student-voice-2': {
    src: studentVoice2,
    seconds: 66,
    wave: [51, 86, 55, 61, 83, 96, 66, 81, 87, 79, 59, 100, 71, 93, 70, 69, 86, 82, 49, 69, 74, 46, 67, 71, 62, 54, 53, 68, 75, 54, 58, 49, 74, 71, 85, 73, 41, 40, 65, 55, 66, 59, 57, 76, 42, 79, 60, 12],
  },
};

/** False in a copy without the sound files: the site then shows no voice notes. */
export const HAS_VOICES = Object.values(VOICES).every((voice) => voice.src);
