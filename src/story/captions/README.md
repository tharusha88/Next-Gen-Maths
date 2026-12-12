# Captions for Sir's video

Put WebVTT caption files for "A message from Sir" here:

- `sir-message.si.vtt`: Sinhala, what Sir says
- `sir-message.en.vtt`: English (optional)

The site picks up whichever files are here when it is built (see
`src/story/SirVideo.jsx`). Captions in the visitor's language are switched on
by default, and the video's play card shows a "Captions" badge. With no files
here, the video has no captions.

## Making them

1. Run `npm run dev` and open `/tools/caption-timer.html`.
2. Type what Sir says, one short phrase per line.
3. Press **Start timing**, then press Space as each line starts while the video
   plays (Enter marks a pause).
4. Check it with the preview, press **Download .vtt** and save the file here.

For English, switch the language to English, type the translation with the
same line breaks, and press **Use the Sinhala timings**.
