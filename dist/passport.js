import {cafe, levels} from './story.js?v=tap2';
import {sketchbook} from './stories/sketchbook/lesson.js?v=tap2';
import {frenchStories} from './stories/fr/index.js';
import {germanStories} from './stories/de/index.js';
import {read, save} from './storage.js';
import {dailyKey, dailyProgress, dailyLength, dailyXP} from './daily.js?v=world1';
import {museumStory, hotelStory, kitchenStory, cruiseStory, cyclingStory, fishingStory, travelBasics} from './stories/travel.js?v=tour1';
import {wordOfDay} from './word-of-day.js';
import {icon} from './icons.js';

export const destinations = {
  ja: {name:'Japanese', native:'日本語', country:'Japan', code:'JPN', stories:[cafe, sketchbook, museumStory, cruiseStory, ...travelBasics.ja]},
  fr: {name:'French', native:'Français', country:'France', code:'FRA', stories:[...frenchStories, hotelStory, cyclingStory, ...travelBasics.fr]},
  de: {name:'German', native:'Deutsch', country:'Germany', code:'DEU', stories:[...germanStories, kitchenStory, fishingStory, ...travelBasics.de]},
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
  return story.cover || art[lang][destinations[lang].stories.indexOf(story)];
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
  return `<a class="island atlas-${lang}" href="${langURL(lang)}" aria-label="Choose ${place.name}">
    <span class="island-art" aria-hidden="true"><i class="sea-glint"></i><i class="drifting-cloud"></i></span>
    <span class="island-label"><span class="island-country">${flag(lang)} ${place.country}</span>
    <strong>${place.name}</strong><span class="island-native" lang="${lang}">${place.native}</span>
    <span class="island-progress">${icon('stamp')} ${count}/${place.stories.length} stamps</span></span>
  </a>`;
}
export function renderHome() {
  const xp = totalXP();
  const paused = read('mapPaused',false);
  return `<section class="world-select" aria-labelledby="world-title" data-paused="${paused}">
    <div class="world-heading"><div><span class="world-kicker">${icon('globe')} Language atlas</span>
    <h1 id="world-title">Choose your language<span>.</span></h1></div>
    <button class="motion-control" aria-pressed="${paused}" aria-label="Pause map animation" title="Pause map animation">${icon(paused?'play':'pause')}</button></div>
    <div class="islands">${Object.entries(destinations).map(([lang,p])=>atlasCard(lang,p)).join('')}</div>
  </section>
  <div class="traveler-strip"><div class="rank-progress"><span class="rank-icon">${icon('medal')}</span><div><strong>${rank(xp)}</strong>${progressBar(xp%100,100)}</div><small>${xp%100}/100 XP</small></div>
    <a href="?view=passport">${icon('passport')} <strong>${stamps(catalog)} / ${catalog.length}</strong> stamps</a></div>`;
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
  const today = wordOfDay(lang,place.stories);
  const progress = dailyProgress(dailyKey(lang,level));
  const completed = progress.answers.length === dailyLength;
  const action = completed ? "View today's result" : progress.answers.length ? 'Resume daily quiz' : 'Start daily quiz';
  return `<a class="crumb" href="?">${icon('globe')} Language atlas</a>
  <section class="track-banner" style="background-image:linear-gradient(90deg,rgba(15,39,32,.94),rgba(15,39,32,.75) 52%,rgba(15,39,32,.18)),url('assets/destinations/${lang}.webp')">
  <div class="rank-tag">${flag(lang)} ${place.country}</div><h1>${place.name}<span lang="${lang}">${place.native}</span></h1>
  <p>${icon('stamp')} ${stamps(place.stories)} of ${place.stories.length} story stamps earned</p></section>
  <fieldset class="difficulty"><legend>Choose your difficulty</legend><div>${levels.map((l,i)=>
    `<label><input type="radio" name="difficulty" value="${l}" ${l===level?'checked':''}><span><b>${l}</b><small>${points[i]} XP per answer</small></span></label>`).join('')}</div></fieldset>
  <div class="hub-dailies"><section class="word-card">
    <div class="hub-label">${icon('book')} Word of the day</div>
    <h2 lang="${lang}">${today.word}</h2><p class="word-gloss">${today.reading ? today.reading+' · ' : ''}${today.meaning}</p>
    <p class="word-example" lang="${lang}">${today.example}</p><p>${today.translation}</p>
    <button class="listen" data-example="${today.clip}" data-source="${today.story.id}">${icon('volume')} Hear the example</button>
  </section><section class="daily-invite">
    <div><div class="hub-label">${icon('quiz')} ${dailyLength} questions</div><h2>Daily quiz</h2><p>${completed ? 'Completed today · '+progress.xp+' XP' : level+' · New each day'}</p></div>
    <a class="primary" href="?lang=${lang}&amp;view=daily&amp;level=${level}">${icon(completed?'check':'quiz')} ${action}</a>
  </section></div>
  <div class="section-head"><h2>First-trip essentials<span>.</span></h2></div><div class="mission-grid">${travelBasics[lang].map(s=>storyCard(s,level)).join('')}</div>
  <div class="section-head"><h2>More practice stories<span>.</span></h2></div><div class="mission-grid">${place.stories.filter(s=>!travelBasics[lang].includes(s)).map(s=>storyCard(s,level)).join('')}</div>`;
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
