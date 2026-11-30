import {read, save} from './storage.js';

export const dailyLength = 5;
const prefix = 'daily.v1.';
const sessionProgress = new Map();

export function localDay(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
}

export function dailyKey(lang, level, day = localDay()) {
  return prefix + [lang, level, day].join('.');
}

export function dailyProgress(key) {
  return read(key, sessionProgress.get(key) || {answers:[], xp:0});
}

export function recordDaily(key, answers, xp, storyIds) {
  const progress = {answers, xp, storyIds};
  sessionProgress.set(key, progress);
  save(key, progress);
}

export function dailyXP() {
  const keys = new Set(sessionProgress.keys());
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith('kotoba.'+prefix)) keys.add(key.slice('kotoba.'.length));
    }
  } catch {}
  let total = 0;
  for (const key of keys) total += dailyProgress(key).xp;
  return total;
}

// A repeatable shuffle keeps questions and answer positions stable after a reload.
function dailyShuffle(seed) {
  let state = 0;
  for (const char of seed) state = (Math.imul(31,state) + char.charCodeAt(0)) >>> 0;
  return items => {
    const copy = items.slice();
    for (let i = copy.length-1; i > 0; i--) {
      state = (Math.imul(1664525,state) + 1013904223) >>> 0;
      const j = Math.floor(state / 4294967296 * (i+1));
      [copy[i],copy[j]] = [copy[j],copy[i]];
    }
    return copy;
  };
}

export function dailyQuestions(place, lang, level, day) {
  const lines = [];
  for (const story of place.stories) {
    for (const s of story.scenes) {
      for (const [tokens, meaning, clip, reading] of [[s.bar,s.bEn,s.barSound,s.bRom],[s.you,s.en,s.youSound,s.rom]]) {
        const text = tokens.map(key => story.words[key]?.[0] ?? key).join('');
        if (!lines.some(line => line.text === text || line.meaning === meaning)) {
          lines.push({text, meaning, clip, reading, story});
        }
      }
    }
  }
  const shuffle = dailyShuffle([lang,level,day].join('.'));
  const reverse = level === 'Intermediate';
  const answerField = reverse ? 'text' : 'meaning';
  return shuffle(lines).slice(0,dailyLength).map(line => {
    const others = shuffle(lines.filter(other => other !== line)).slice(0,2);
    const options = shuffle([line,...others]);
    return {line, options:options.map(item => item[answerField]), correct:options.indexOf(line)};
  });
}
