// Caption timer: turns typed lines plus taps while the video plays into a
// WebVTT captions file for Sir's video. Development only (see the HTML page).

const STORE = 'nextgen-caption-timer';
const LONGEST_LINE = 84; // two lines of about 42 characters
const LONGEST_CUE = 7; // seconds a line stays up when no end was tapped

const $ = (id) => document.getElementById(id);
const video = $('video');
const textBox = $('text');
const langSelect = $('lang');
const rowsBody = $('rows');

/** Per language: the typed text and each line's start and end, in seconds. */
const saved = JSON.parse(localStorage.getItem(STORE) || '{}');
const state = {
  lang: saved.lang || 'si',
  si: saved.si || { text: '', starts: [], ends: [] },
  en: saved.en || { text: '', starts: [], ends: [] },
};
let cursor = 0; // the next line to start
const history = []; // taps, for undo

const track = () => state[state.lang];
const linesOf = (entry) => entry.text.split('\n').map((line) => line.trim()).filter(Boolean);
const save = () => localStorage.setItem(STORE, JSON.stringify(state));

function stamp(seconds) {
  const ms = Math.round(seconds * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const pad = (n, width = 2) => String(n).padStart(width, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)}.${pad(ms % 1000, 3)}`;
}

/** The finished cues: lines that have a start, each ending before the next. */
function cues(entry = track()) {
  const lines = linesOf(entry);
  const duration = Number.isFinite(video.duration) ? video.duration : Infinity;
  const result = [];
  lines.forEach((text, i) => {
    const start = entry.starts[i];
    if (start == null) return;
    const next = entry.starts.slice(i + 1).find((t) => t != null);
    let end = entry.ends[i] ?? Math.min(next ?? duration, start + LONGEST_CUE);
    if (next != null) end = Math.min(end, next);
    result.push({ index: i, start, end: Math.max(end, start + 0.3), text });
  });
  return result;
}

function toVtt(list) {
  const body = list.map((cue, n) => `${n + 1}\n${stamp(cue.start)} --> ${stamp(cue.end)}\n${cue.text}`);
  return ['WEBVTT', ...body].join('\n\n') + '\n';
}

function setStatus(message) {
  $('status').textContent = message;
}

function renderRows() {
  const entry = track();
  const lines = linesOf(entry);
  const list = cues(entry);
  const byIndex = new Map(list.map((cue) => [cue.index, cue]));
  rowsBody.replaceChildren(
    ...lines.map((text, i) => {
      const row = document.createElement('tr');
      row.dataset.index = i;
      if (i === cursor) row.classList.add('next');
      const cue = byIndex.get(i);
      const warnings = [];
      if (text.length > LONGEST_LINE) warnings.push(`Long line (${text.length} characters): split it in two`);
      if (cue && cue.end - cue.start < 0.8) warnings.push('Shown for under a second');
      row.innerHTML = `
        <td class="num"><button type="button" data-play="${i}" aria-label="Play line ${i + 1}">${i + 1}</button></td>
        <td class="time">
          <input aria-label="Line ${i + 1} starts at (seconds)" data-field="starts" data-i="${i}" inputmode="decimal" value="${entry.starts[i] != null ? entry.starts[i].toFixed(2) : ''}">
          <input aria-label="Line ${i + 1} ends at (seconds)" data-field="ends" data-i="${i}" inputmode="decimal" placeholder="${cue ? cue.end.toFixed(2) : ''}" value="${entry.ends[i] != null ? entry.ends[i].toFixed(2) : ''}">
        </td>
        <td class="text"></td>`;
      const cell = row.querySelector('.text');
      cell.textContent = text;
      warnings.forEach((warning) => {
        const note = document.createElement('span');
        note.className = 'warn';
        note.textContent = warning;
        cell.append(note);
      });
      return row;
    })
  );
  $('vtt').value = toVtt(list);
  $('file-note').textContent = `${list.length} of ${lines.length} lines timed · file name sir-message.${state.lang}.vtt`;
  const siTimed = state.si.starts.some((t) => t != null);
  $('copy-times').hidden = !(state.lang === 'en' && siTimed);
}

function showLanguage() {
  langSelect.value = state.lang;
  textBox.value = track().text;
  cursor = track().starts.filter((t) => t != null).length;
  history.length = 0;
  renderRows();
}

// --- Timing ----------------------------------------------------------------

function tap() {
  const entry = track();
  const lines = linesOf(entry);
  if (cursor >= lines.length) return setStatus('Every line has a start time. Press Enter to end the last one.');
  const now = video.currentTime;
  const closed = cursor > 0 && entry.ends[cursor - 1] == null;
  if (closed) entry.ends[cursor - 1] = now;
  entry.starts[cursor] = now;
  history.push({ type: 'tap', index: cursor, closed, time: now });
  setStatus(`Line ${cursor + 1} starts at ${now.toFixed(2)} s`);
  cursor += 1;
  save();
  renderRows();
}

function endNow() {
  const entry = track();
  if (cursor === 0 || entry.ends[cursor - 1] != null) return;
  const now = video.currentTime;
  entry.ends[cursor - 1] = now;
  history.push({ type: 'end', index: cursor - 1, time: now });
  setStatus(`Line ${cursor} ends at ${now.toFixed(2)} s`);
  save();
  renderRows();
}

function undo() {
  const last = history.pop();
  if (!last) return setStatus('Nothing to undo.');
  const entry = track();
  if (last.type === 'tap') {
    entry.starts[last.index] = null;
    if (last.closed) entry.ends[last.index - 1] = null;
    cursor = last.index;
  } else {
    entry.ends[last.index] = null;
  }
  video.currentTime = Math.max(0, last.time - 3);
  setStatus('Undone. The video went back 3 seconds.');
  save();
  renderRows();
}

function startTiming() {
  const entry = track();
  if (!linesOf(entry).length) return setStatus('Type the lines first, one caption per line.');
  if (entry.starts.some((t) => t != null) && !window.confirm('Clear the times for this language and start again?')) return;
  entry.starts = [];
  entry.ends = [];
  cursor = 0;
  history.length = 0;
  save();
  renderRows();
  video.currentTime = 0;
  video.play();
  setStatus('Playing. Press Space as each line starts.');
  document.activeElement?.blur();
}

// --- Live preview ----------------------------------------------------------

function updatePreview() {
  const now = video.currentTime;
  const current = cues().find((cue) => now >= cue.start && now < cue.end);
  $('preview').textContent = current ? current.text : '';
  rowsBody.querySelectorAll('tr').forEach((row) => {
    row.classList.toggle('now', current != null && Number(row.dataset.index) === current.index);
  });
}

function previewLoop() {
  updatePreview();
  if (!video.paused) requestAnimationFrame(previewLoop);
}

// --- Events ----------------------------------------------------------------

video.addEventListener('play', previewLoop);
video.addEventListener('seeked', updatePreview);
video.addEventListener('loadedmetadata', renderRows);

textBox.addEventListener('input', () => {
  track().text = textBox.value;
  cursor = Math.min(cursor, linesOf(track()).length);
  save();
  renderRows();
});

langSelect.addEventListener('change', () => {
  state.lang = langSelect.value;
  save();
  showLanguage();
});

rowsBody.addEventListener('change', (event) => {
  const input = event.target.closest('input[data-field]');
  if (!input) return;
  const value = input.value.trim() === '' ? null : Number.parseFloat(input.value);
  track()[input.dataset.field][Number(input.dataset.i)] = Number.isFinite(value) ? value : null;
  save();
  renderRows();
});

rowsBody.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-play]');
  if (!button) return;
  const start = track().starts[Number(button.dataset.play)];
  if (start == null) return setStatus('That line has no start time yet.');
  video.currentTime = Math.max(0, start - 0.5);
  video.play();
});

$('start').addEventListener('click', startTiming);
$('tap').addEventListener('click', tap);
$('end').addEventListener('click', endNow);
$('undo').addEventListener('click', undo);

$('copy-times').addEventListener('click', () => {
  state.en.starts = [...state.si.starts];
  state.en.ends = [...state.si.ends];
  if (linesOf(state.en).length !== linesOf(state.si).length) {
    setStatus('The English has a different number of lines from the Sinhala: check each time.');
  }
  save();
  showLanguage();
});

$('download').addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([$('vtt').value], { type: 'text/vtt' }));
  link.download = `sir-message.${state.lang}.vtt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

$('copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText($('vtt').value);
  setStatus('Copied.');
});

// A clicked button must not keep focus, or Space would also press it again
document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button && event.detail > 0) button.blur();
});

// Keys work anywhere except while typing in a box
document.addEventListener(
  'keydown',
  (event) => {
    const typing = event.target.closest?.('textarea, input, select');
    if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
    const actions = {
      ' ': tap,
      Enter: endNow,
      Backspace: undo,
      k: () => (video.paused ? video.play() : video.pause()),
      ArrowLeft: () => (video.currentTime = Math.max(0, video.currentTime - 3)),
      ArrowRight: () => (video.currentTime = video.currentTime + 3),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    event.stopPropagation();
    action();
  },
  true
);

showLanguage();
