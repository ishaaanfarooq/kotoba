import {dailyKey, dailyProgress, dailyQuestions, localDay, recordDaily} from './daily.js?v=world1';
import {icon} from './icons.js';

export function mountDaily(root, {place, lang, level, points, speak, stopAudio, refreshXP}) {
  let day, key, questions, answers, storyIds;
  // Quizzes saved before the catalog expansion drew from these original stories.
  const originalIds = ['cafe','sketchbook','fr-market','fr-concert','de-last-train','de-mountain-trail'];
  let checked = false;
  let selected = null;

  function resume() {
    stopAudio();
    day = localDay();
    key = dailyKey(lang, level, day);
    const saved = dailyProgress(key);
    answers = saved.answers;
    storyIds = saved.storyIds || (answers.length ? originalIds : place.stories.map(story => story.id));
    const stories = place.stories.filter(story => storyIds.includes(story.id));
    questions = dailyQuestions({stories}, lang, level, day);
    checked = false;
    selected = null;
    render();
  }

  function currentIndex() { return answers.length - (checked ? 1 : 0) }
  function score() { return answers.filter((a,i) => a === questions[i].correct).length }

  function render() {
    const i = currentIndex();
    const back = `<a class="crumb" href="?lang=${lang}">${icon('globe')} ${place.name} practice</a>`;
    const heading = `<h1>Daily practice</h1><p>${place.name} · ${level} · ${new Date(day+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric'})}</p>`;
    let body;
    if (i === questions.length) {
      body = `<div class="results"><span class="reward-seal">${icon('medal')}</span>
        <h2 tabindex="-1">Daily quiz complete!</h2><p>You scored <b>${score()} / ${questions.length}</b>.</p>
        <div class="xp-result">${icon('spark')} +${score()*points} XP</div>
        <p>A new quiz opens tomorrow.</p><a class="primary" href="?lang=${lang}">Back to ${place.name}</a></div>`;
    } else {
      const q = questions[i];
      const reverse = level === 'Intermediate';
      const listening = level === 'Advanced';
      const label = listening ? 'Listen and choose the meaning.' : reverse ? 'Choose the '+place.name+' translation.' : 'Choose the English meaning.';
      const prompt = reverse ? q.line.meaning : q.line.text;
      const choices = q.options.map((option, n) => {
        const style = checked && n === q.correct ? 'correct' : checked && n === selected ? 'missed' : n === selected ? 'selected' : '';
        return `<div class="choice ${style}"><button data-pick="${n}" aria-pressed="${selected===n}" ${checked?'disabled':''}><span>${String.fromCharCode(65+n)}</span> <bdi lang="${reverse?lang:'en'}">${option}</bdi></button></div>`;
      }).join('');
      const feedback = checked ? selected === q.correct ? 'Correct!' : 'Correct answer: '+q.options[q.correct] : '';
      body = `<div class="qnum">Question ${i+1} of ${questions.length}</div><progress aria-label="Questions answered" max="${questions.length}" value="${answers.length}"></progress>
        <h2 tabindex="-1">${label}</h2>
        ${listening ? '' : `<p class="daily-phrase" lang="${reverse?'en':lang}">${prompt}</p>`}
        ${level==='Beginner' && q.line.reading ? `<p class="daily-reading">${q.line.reading}</p>` : ''}
        ${!reverse || checked ? `<button class="listen" data-listen>${icon('volume')} Hear the line</button>` : ''}
        <div class="choices">${choices}</div><p role="status">${feedback}</p>
        <button class="primary" data-next ${selected===null?'disabled':''}>${!checked?'Check answer':i+1===questions.length?'See results':'Next question'}</button>`;
    }
    root.innerHTML = back+`<section class="daily-page"><div class="daily-head">${heading}</div><div class="quizbox">${body}</div></section>`;
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (day !== localDay()) { resume(); return }
    const i = currentIndex();
    if (button.hasAttribute('data-listen')) {
      const {story, clip} = questions[i].line;
      speak(clip, button, story);
    } else if (button.hasAttribute('data-pick') && !checked) {
      selected = Number(button.dataset.pick);
      root.querySelectorAll('[data-pick]').forEach((choice, n) => {
        choice.setAttribute('aria-pressed', String(n === selected));
        choice.parentElement.classList.toggle('selected', n === selected);
      });
      root.querySelector('[data-next]').disabled = false;
    } else if (button.hasAttribute('data-next') && selected !== null) {
      stopAudio();
      if (!checked) {
        if (dailyProgress(key).answers.length !== answers.length) { resume(); return }
        answers = [...answers, selected];
        checked = true;
        recordDaily(key, answers, answers.length === questions.length ? score()*points : 0, storyIds);
        refreshXP();
      } else {
        checked = false;
        selected = null;
      }
      render();
      root.querySelector(checked ? '[data-next]' : 'h2').focus();
    }
  });
  window.addEventListener('pageshow', event => { if (event.persisted) resume() });
  window.addEventListener('storage', event => { if (event.key === 'kotoba.'+key || !event.key) { resume(); refreshXP() } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && day !== localDay()) resume() });
  resume();
}
