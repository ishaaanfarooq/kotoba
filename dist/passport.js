import {cafe, levels} from './story.js?v=tap2';
import {sketchbook} from './stories/sketchbook/lesson.js?v=tap2';
import {frenchStories} from './stories/fr/index.js';
import {germanStories} from './stories/de/index.js';
import {read, save} from './storage.js';
import {dailyKey, dailyProgress, dailyLength, dailyXP} from './daily.js';
import {icon} from './icons.js';

export const destinations = {
  ja: {name:'Japanese', native:'日本語', country:'Japan', code:'JPN', stories:[cafe, sketchbook]},
  fr: {name:'French', native:'Français', country:'France', code:'FRA', stories:frenchStories},
  de: {name:'German', native:'Deutsch', country:'Germany', code:'DEU', stories:germanStories},
};
export const catalog = Object.values(destinations).flatMap(place => place.stories);
export const languageOf = story => story.lang || 'ja';
const art = {
  ja: ['assets/cafe', 'stories/sketchbook/mugi'],
  fr: ['assets/destinations/fr-market', 'assets/destinations/fr-concert'],
  de: ['assets/destinations/de-train', 'assets/destinations/de-hike'],
};
export function cover(story) {
  const lang = languageOf(story);
  return art[lang][destinations[lang].stories.indexOf(story)];
}
export const points = [10, 15, 20];
const rewardKey = (story, level) => 'best.'+story.id+'.'+level;
const bestScores = new Map();
function bestScore(story, level) {
  const key = rewardKey(story, level);
  const value = read(key, bestScores.get(key) ?? null);
  const max = story.quizzes[levels.indexOf(level)].length;
  return Number.isInteger(value) && value >= 0 && value <= max ? value : null;
}
function hasStamp(story) { return levels.some(level => bestScore(story, level) !== null) }
function stamps(stories) { return stories.filter(hasStamp).length }
function totalXP() {
  return dailyXP() + catalog.reduce((sum, story) => sum + (hasStamp(story) ? 20 : 0) +
    levels.reduce((xp, level, i) => xp + (bestScore(story, level) || 0) * points[i], 0), 0);
}
export function award(story, level, score) {
  const first = !hasStamp(story);
  const before = bestScore(story, level);
  const best = Math.max(before || 0, score);
  bestScores.set(rewardKey(story,level), best);
  save(rewardKey(story,level), best);
  return {first, xp:(first ? 20 : 0) + (best - (before || 0)) * points[levels.indexOf(level)], best};
}
export function refreshXP() {
  document.querySelector('#totalXP').textContent = totalXP()+' XP';
}
function rank(xp) {
  const n = 1 + Math.floor(xp / 100);
  const titles = ['Explorer','Wayfinder','Navigator','Trailblazer','Pathfinder'];
  return 'Level '+n+' · '+titles[Math.min(n-1,titles.length-1)];
}
function progressBar(value, max) {
  return '<progress aria-label="Progress" value="'+value+'" max="'+max+'"></progress>';
}
function flag(lang) {
  return '<span aria-hidden="true" class="country-flag flag-'+lang+'"></span>';
}
export const storyURL = story => '?story='+encodeURIComponent(story.id);
const langURL = lang => '?lang='+lang;
function atlasCard(lang, place) {
  const count = stamps(place.stories);
  return `<a class="destination atlas-${lang}" href="${langURL(lang)}" aria-label="Choose ${place.name} stories">
    <div class="postcard"><img src="assets/destinations/${lang}.webp" alt=""><span class="country-tag">${flag(lang)} ${place.country}</span></div>
    <div class="card-body"><div class="card-heading"><h3>${place.name}</h3><span lang="${lang}">${place.native}</span></div>
    <div class="card-meta">${icon('book')} ${place.stories.length} stories <span class="dot">·</span> 3 difficulties</div>
    <div class="card-progress">${progressBar(count,place.stories.length)}<span>${count}/${place.stories.length} stamps</span></div></div>
  </a>`;
}
export function renderHome() {
  const xp = totalXP();
  return `<section class="hero">
    <div class="hero-copy"><div class="rank-tag">${icon('globe')} LANGUAGE ATLAS</div>
    <h1>Your language<br><em>passport.</em></h1><p>Choose a language for daily practice or play a story to earn a passport stamp.</p>
    <div class="quest-start" aria-label="Choose a language" role="group">${Object.entries(destinations).map(([lang,place])=>
      `<a class="hero-link" href="${langURL(lang)}">${flag(lang)} ${place.name}</a>`).join('')}</div></div>
    <div class="hero-art"><img src="assets/passport-hero.webp" alt=""></div>
  </section>
  <div class="traveler-strip">
    <div class="rank-progress"><span class="rank-icon">${icon('medal')}</span><div><strong>${rank(xp)}</strong>${progressBar(xp%100,100)}</div><small>${xp%100}/100 XP</small></div>
    <a href="?view=passport">${icon('stamp')} <strong>${stamps(catalog)} / ${catalog.length}</strong> stamps</a>
  </div>
  <section id="destinations" class="dest-section"><div class="section-head"><h2>Your destinations<span>.</span></h2><span>${icon('globe')} 3 languages</span></div>
  <div class="destination-grid">${Object.entries(destinations).map(([lang,p])=>atlasCard(lang,p)).join('')}</div></section>`;
}
function storyCard(story, level) {
  const best = bestScore(story,level);
  const max = story.quizzes[levels.indexOf(level)].length;
  return `<a class="mission-card" href="${storyURL(story)}">
    <img src="${cover(story)}.webp" alt=""><div><span class="mini-label">${icon('film')} ${story.scenes.length} scenes &nbsp;·&nbsp; ${max}-question quiz</span>
    <h3>${story.title}</h3><p>${story.description}</p><span class="mission-action">${best === null ? icon('play')+' Play story' : icon('medal')+' Replay · best '+best+'/'+max}</span></div></a>`;
}
export function renderTrack(lang, level) {
  const place = destinations[lang];
  const progress = dailyProgress(dailyKey(lang,level));
  const completed = progress.answers.length === dailyLength;
  const action = completed ? "View today's result" : progress.answers.length ? 'Resume daily quiz' : 'Start daily quiz';
  return `<a class="crumb" href="?">${icon('globe')} Language atlas</a>
  <section class="track-banner" style="background-image:linear-gradient(90deg,rgba(15,39,32,.94),rgba(15,39,32,.75) 52%,rgba(15,39,32,.18)),url('assets/destinations/${lang}.webp')">
  <div class="rank-tag">${flag(lang)} ${place.country}</div><h1>${place.name}<span lang="${lang}">${place.native}</span></h1>
  <p>${icon('stamp')} ${stamps(place.stories)} of ${place.stories.length} story stamps earned</p></section>
  <fieldset class="difficulty"><legend>Choose your difficulty</legend><div>${levels.map((l,i)=>
    `<label><input type="radio" name="difficulty" value="${l}" ${l===level?'checked':''}><span><b>${l}</b><small>${points[i]} XP per answer</small></span></label>`).join('')}</div></fieldset>
  <section class="daily-invite">
    <div><h2>Daily practice</h2><p>${completed ? 'Completed today · '+progress.xp+' XP' : dailyLength+' questions · '+level+' · New each day'}</p></div>
    <a class="primary" href="?lang=${lang}&amp;view=daily&amp;level=${level}">${icon(completed?'check':'quiz')} ${action}</a>
  </section>
  <div class="section-head"><h2>Choose your story<span>.</span></h2></div><div class="mission-grid">${place.stories.map(s=>storyCard(s,level)).join('')}</div>`;
}
export function renderPassport() {
  const xp = totalXP();
  const stampCard = story => {
    const lang = languageOf(story), earned = hasStamp(story);
    return `<a href="${storyURL(story)}" class="stamp-card ${earned?'earned':''}">
      <span class="stamp-seal" aria-hidden="true">${icon(earned?'stamp':'passport')}<b>${destinations[lang].code}</b></span>
      <span><small>${destinations[lang].name}</small><strong>${story.title}</strong><span>${earned?'Stamp collected':'Play to collect'}</span></span></a>`;
  };
  return `<a class="crumb" href="?">${icon('globe')} Language atlas</a><section class="passport-head"><span class="rank-tag">${icon('medal')} ${rank(xp)}</span>
  <h1>My passport<span>.</span></h1><p>${xp} XP earned · ${stamps(catalog)} of ${catalog.length} stamps collected</p></section>
  <div class="stamp-grid">${catalog.map(stampCard).join('')}</div>
  <p class="progress-note">Finish a story quiz to collect its stamp and 20 XP. Improving your best score on each difficulty earns more XP. Progress is saved in this browser.</p>`;
}
