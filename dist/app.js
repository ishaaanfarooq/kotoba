import {levels} from './story.js?v=tap2';
import {catalog, destinations, languageOf, cover, points, award, refreshXP, renderHome, renderTrack, renderPassport, storyURL} from './passport.js?v=world1';
import {read, save} from './storage.js';
import {mountDaily} from './daily-practice.js?v=world1';
import {icon} from './icons.js';

const $=s=>document.querySelector(s);
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const dialog=$('#detail');
const lesson=$('#lesson');
let level=levels.includes(read('level',''))?read('level','Beginner'):'Beginner';
let index=0,phase='story';
const player = new Audio();
player.defaultPlaybackRate = 0.8;
player.playbackRate = player.defaultPlaybackRate;
player.preservesPitch = true;
let playRequest = 0;
let playingButton = null;
let question=0,score=0,answer=null,submitted=false;
const storySelect = $('#stories');
let story, words, scenes, viewed, reward;
const lang = () => languageOf(story);
const scene = () => scenes[index];
const bank = () => story.quizzes[levels.indexOf(level)];
const wordbookKey = () => story.id === 'cafe' ? 'words' : story.id + '.words';
const twoDigits = n => String(n).padStart(2, '0');

function selectStory(selected) {
  story = selected;
  const place = destinations[lang()];
  storySelect.replaceChildren(...place.stories.map(item => new Option(item.title, item.id)));
  $('#trackBack').href = '?lang='+lang();
  $('#trackBack').textContent = place.name+' stories';
  $('#lessonLanguage').textContent = place.name.toUpperCase();
  $('#practice').hidden = false;
  $('#atlas').hidden = true;
  scenes = story.scenes;
  words = {...story.previousWords, ...story.words};
  const saved = read(wordbookKey(), []);
  viewed = new Set((Array.isArray(saved) ? saved : []).filter(key => Object.hasOwn(words, key)));
  storySelect.value = story.id;
  $('#storyNumber').textContent = 'STORY ' + twoDigits(place.stories.indexOf(story) + 1);
  $('#storyTitle').textContent = story.title;
  $('#storyDescription').textContent = story.description;
  document.title = story.title + ' · Kotoba';
  reset();
}

storySelect.onchange = () => { location.search = 'story='+encodeURIComponent(storySelect.value) };
window.addEventListener('pagehide', stopAudio);
const isAdvanced=()=>level==='Advanced';
$('#level').value=level;
function clearPlayback() {
  playingButton?.classList.remove('playing');
  playingButton = null;
}
function stopAudio() {
  playRequest++;
  player.pause();
  clearPlayback();
}
function speak(id, button, source = story) {
  stopAudio();
  const request = playRequest;
  const extension = source.audioExtension || (id === 'coffee-order' ? 'mp3' : 'wav');
  const url = new URL(source.audioDirectory+'/'+id+'.'+extension, document.baseURI).href;
  document.querySelector('.audio-error')?.remove();
  playingButton = button;
  if (player.src !== url || player.error) player.src = url;
  else player.currentTime = 0;
  player.play().then(() => {
    if (request === playRequest) button?.classList.add('playing');
  }).catch(error => {
    if (request !== playRequest || error.name === 'AbortError') return;
    clearPlayback();
    showPlaybackError(button);
  });
}
function showPlaybackError(button) {
  if (!button?.isConnected || document.querySelector('.audio-error')) return;
  const message = document.createElement('span');
  message.className = 'audio-error';
  message.setAttribute('role', 'status');
  message.textContent = 'Audio could not play. Tap the speaker to retry.';
  button.after(message);
}
player.addEventListener('ended', () => { if (player.ended) clearPlayback() });
player.addEventListener('error', () => {
  if (player.error && playingButton) {
    showPlaybackError(playingButton);
    clearPlayback();
  }
});
function hideDialog(){if(dialog.open)dialog.close()}
function modal(title,content){
  stopAudio();
  $('#dialogContent').innerHTML='<div class="dialogHead"><h2 id="modalTitle">'+title+'</h2><button class="iconbtn" data-close aria-label="Close">'+icon('x')+'</button></div>'+content;
  dialog.setAttribute('aria-labelledby','modalTitle');
  if(!dialog.open)dialog.showModal();
}
dialog.addEventListener('close',()=>{if(!dialog.open && playingButton && dialog.contains(playingButton))stopAudio()});
dialog.addEventListener('click',e=>{if(e.target===dialog&&!e.target.closest('#dialogContent'))hideDialog()});
function meaning(k){
  if(!Object.hasOwn(words,k))return;
  viewed.add(k);save(wordbookKey(),[...viewed]);
  const [jp,roman,definition,kana]=words[k];
  const recording = Object.hasOwn(story.words, k) ? k : Object.keys(story.words).find(key =>
    story.words[key][0] === jp && story.words[key][3] === kana);
  const listen = recording ? '<button class="secondary" data-sound="'+recording+'">'+icon('volume')+' Hear pronunciation</button>' : '';
  modal('Word meaning','<div class="definition"><b lang="'+lang()+'">'+jp+'</b><span>'+[kana,roman].filter(Boolean).join(' · ')+'</span><p>'+definition+'</p>'+listen+'</div>');
  if(recording) speak(recording, dialog.querySelector('[data-sound]'));
}
function wordbook(){
  modal('Wordbook','<p class="sub">Words you’ve opened in this story.</p>'+(viewed.size?'<div class="wordlist">'+[...viewed].map(k=>'<button data-word="'+k+'"><b lang="'+lang()+'">'+words[k][0]+'</b><span>'+words[k][1]+'</span></button>').join('')+'</div>':'<p>Tap a word or phrase in the conversation to save it here.</p>'));
}
function tokens(list){
  return list.map(key=>words[key]
    ? '<button lang="'+lang()+'" data-word="'+key+'" class="token">'+words[key][0]+'</button>'
    : '<span>'+key+'</span>').join('');
}
function path(){
  const count = scenes.length;
  const completed = phase === 'story' ? index : count;
  const steps = [...scenes, {title:'Story quiz', icon:'quiz'}].map((step, i) => {
    const past = i < completed || phase === 'done';
    const status = past ? 'past' : i === completed ? 'current' : 'future';
    const label = i === count ? 'FINISH' : 'SCENE ' + twoDigits(i + 1);
    return '<li class="'+status+'"><span class="stepicon">'+icon(past?'check':step.icon)+'</span><span><small>'+label+'</small><b>'+step.title+'</b></span></li>';
  });
  return '<section class="path"><div class="pathhead"><h2>'+icon('route')+'Story path</h2><span>'+completed+' of '+count+' scenes complete</span></div><ol>'+steps.join('')+'</ol></section>';
}
function translation(text, className){
  if(isAdvanced()) return '';
  if(lang() !== 'ja' && level === 'Intermediate') {
    return '<details class="translation-hint"><summary>Show translation</summary><p>'+text+'</p></details>';
  }
  return '<div class="'+className+'">'+text+'</div>';
}
function stage(){
  const s=scene();
  return '<section class="stage" aria-label="Story scene"><img class="sceneart" src="'+(s.image || cover(story))+'.webp" alt="'+(s.imageAlt || (lang()==='ja'?'Yui at the café in Tokyo.':''))+'"><div class="scenetag">'+icon('film')+' Scene '+twoDigits(index+1)+' <span>/ '+twoDigits(scenes.length)+'</span></div><div class="location">'+icon('pin')+' '+(story.location || 'Tokyo, Japan')+'</div><div class="dialogue"><div class="speaker"><span class="speakerlabel">'+icon('wave')+' '+(s.speaker || story.speaker || 'Yui · Barista')+'</span><button class="replay" data-sound="'+s.barSound+'" aria-label="Replay speaker’s line">'+icon('volume')+'</button></div><div class="barline" lang="'+lang()+'">'+tokens(s.bar)+'</div>'+(level==='Beginner' && s.bRom?'<div class="barrom">'+s.bRom+'</div>':'')+translation(s.bEn,'baren')+'</div></section>';
}
function response(){
  const s=scene();
  return '<section class="response"><div class="turnhead"><span class="turnchip">'+icon('book')+' YOUR TURN</span><span class="role">'+(s.role || story.role || 'Customer')+'</span></div><h2>Read your line</h2><p class="hint">'+icon('hand')+' Tap a word or phrase to hear it and see its meaning.</p><div class="sentence"><div class="yourline">'+tokens(s.you)+'</div>'+(level==='Beginner' && s.rom?'<p class="roman">'+s.rom+'</p>':'')+translation(s.en,'translation')+'</div>'+'<button class="listen" data-sound="'+s.youSound+'">'+icon('volume')+' Read line aloud</button>'+'<div class="actions"><button class="primary" id="nextLine">'+(index===scenes.length-1?'Start quiz':'Next line')+'</button></div></section>';
}
function playBarista(){speak(scene().barSound,$('.replay'))}
function renderStory(){
  $('#storyDescription').textContent = scene().context || story.description;
  lesson.innerHTML='<div class="workarea">'+stage()+response()+'</div>'+path();
}
function advance(){
  stopAudio();
  if(index===scenes.length-1){phase='quiz';question=0;score=0;answer=null;submitted=false;renderQuiz();return}
  index++;renderStory();playBarista();
}
function reset(){
  hideDialog(); stopAudio(); index=0; phase='story'; question=0; score=0; answer=null; submitted=false; renderStory();
}
function renderQuiz(){
  $('#storyDescription').textContent = story.description;
  const questions = bank();
  const q = questions[question];
  const jp = lang() === 'ja' && isAdvanced();
  let content;
  if (phase === 'done') {
    content = '<div class="quizbox results"><span class="reward-seal">'+icon('stamp')+'</span><h2>'+
      (reward.first ? 'Passport stamp collected!' : 'Story complete!')+'</h2><p>'+level+' · Quiz score <b>'+score+' / '+questions.length+
      '</b></p><div class="xp-result">'+icon('spark')+' +'+reward.xp+' XP</div><p>Personal best on this difficulty: '+reward.best+' / '+questions.length+
      '</p><a class="primary" href="?view=passport">View my passport</a><button class="secondary" id="restart">Practice again</button></div>';
  } else {
    const choices = (q.audio || q.choices).map((v,i) => {
      const state = submitted && i===q.a ? 'correct' : submitted && i===answer ? 'missed' : i===answer ? 'selected' : '';
      const label = q.audio ? (jp?'音声':'Recording')+' '+(i+1) : v;
      return '<div class="choice '+state+'"><button data-choice="'+i+'" aria-pressed="'+(i===answer)+'" '+(submitted?'disabled':'')+'><span>'+
        String.fromCharCode(65+i)+'</span> '+label+'</button>'+(q.audio?'<button class="preview" data-sound="'+v+'" aria-label="Play recording '+(i+1)+'">'+icon('volume')+'</button>':'')+'</div>';
    }).join('');
    const feedback = !submitted ? '' : answer===q.a ? (jp?'正解です！':'Correct!') : (jp?'正解は ':'Correct answer: ')+String.fromCharCode(65+q.a);
    const action = !submitted ? (jp?'答えを確認':'Check answer') : question===questions.length-1 ? (jp?'結果を見る':'See results') : (jp?'次の問題':'Next question');
    content = '<div class="quizbox"><span class="turnchip">'+icon('quiz')+' '+level+' · '+(jp?'クイズ':'STORY QUIZ')+
      '</span><div class="qnum">'+(jp?'問題':'Question')+' '+(question+1)+' / '+questions.length+'</div><h2>'+q.q+'</h2><div class="choices">'+choices+
      '</div><p role="status">'+feedback+'</p><button class="primary" id="submit" '+(answer===null?'disabled':'')+'>'+action+'</button></div>';
  }
  lesson.innerHTML='<div class="quizarea"><img src="'+(story.quizImage || cover(story))+'.webp" alt="'+(story.quizAlt || '')+'">'+content+'</div>'+path();
}
lesson.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.word)meaning(b.dataset.word);
  else if(b.dataset.sound)speak(b.dataset.sound,b);
  else if(b.id==='nextLine')advance();
  else if(b.id==='restart'){reset();playBarista()}
  else if(b.dataset.choice!==undefined&&!submitted){answer=+b.dataset.choice;renderQuiz();const clip=bank()[question].audio?.[answer];if(clip)speak(clip, lesson.querySelectorAll('.preview')[answer])}
  else if(b.id==='submit'){
    stopAudio();
    if(!submitted){submitted=true;if(answer===bank()[question].a)score++}
    else if(question===bank().length-1){phase='done';reward=award(story,level,score);refreshXP()}
    else{question++;answer=null;submitted=false}
    renderQuiz();
  }
});
dialog.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-close'))hideDialog();
  else if(b.dataset.word)meaning(b.dataset.word);
  else if(b.dataset.sound)speak(b.dataset.sound,b)
});
$('#level').onchange=e=>{
  stopAudio();level=e.target.value;save('level',level);
  if(phase==='story')renderStory();
  else{phase='quiz';question=0;score=0;answer=null;submitted=false;renderQuiz()}
};
$('#wordsNav').onclick=wordbook;
const japaneseCredits =
  '<p><b>The missing sketchbook.</b> The Japanese dialogue, vocabulary, and quiz audio use recordings of the same speaker heard in the café lesson, from the University of Tokyo’s <a href="https://sites.google.com/site/shinnosuketakamichi/publication/jsut">JSUT corpus</a>. Clips are trimmed excerpts. Sources include BASIC5000 (0345, 0591, 0800, 1135, 1725, 2619, 2797, 4516) and TRAVEL1000 (0082, 0097, 0124, 0148, 0612, 0636, 0643, 0714, 0781), along with the café clips below. Excerpt timings use <a href="https://github.com/sarulab-speech/jsut-label">JSUT labels</a> and <a href="https://github.com/r9y9/jsut-lab">JSUT Lab</a>.</p>'+
  '<p><b>At the café.</b> The greeting is a recording by <a href="https://hinanogimaya.com/862/">Maya Hinanogi</a>. The coffee order was recorded by <a href="https://tatoeba.org/en/user/profile/huizi99">Rieko (huizi99)</a> for <a href="https://tatoeba.org/en/sentences/show/224884">Tatoeba</a> and is used under <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>.</p>'+
  '<p>Other dialogue and pronunciation clips are excerpts from the <a href="https://sites.google.com/site/shinnosuketakamichi/publication/jsut">JSUT corpus</a>, University of Tokyo. The recordings were trimmed and volume-adjusted. This private lesson uses the corpus under its personal-use terms. Commercial use requires separate permission.</p>'+
  '<p>JSUT source recordings: travel1000 (0011, 0022, 0067, 0170, 0550, 0611, 0755, 0810, 0819) and utparaphrase512 (sent124, phrase1). Travel text is adapted from English–Japanese Translation Alignment Data, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. The saved-word excerpts from SNOW E4 use <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> for the text.</p>';
$('#credits').onclick = () => {
  const seen = new Set();
  const audio = catalog.filter(item => {
    if (!item.credits || seen.has(item.credits)) return false;
    seen.add(item.credits);
    return true;
  }).map(item => '<h3>'+item.title+'</h3>'+item.credits).join('');
  modal('Credits', audio+'<p><a href="assets/destinations/credits.html">Destination photographs</a></p>'+japaneseCredits);
};
const params = new URLSearchParams(location.search);
const selected = catalog.find(item => item.id === params.get('story'));
const track = params.get('lang');
const daily = !selected && Object.hasOwn(destinations, track) && params.get('view') === 'daily';
const passport = params.get('view') === 'passport';
function drawTrack(){
  $('#atlas').dataset.day = new Date().toDateString();
  $('#atlas').innerHTML = renderTrack(track, level);
}
refreshXP();
window.addEventListener('pageshow', event => {
  if (!event.persisted || daily) return;
  if (!selected && levels.includes(read('level',''))) level = read('level','Beginner');
  refreshXP();
  if (!selected && Object.hasOwn(destinations,track)) drawTrack();
  else if (!selected) $('#atlas').innerHTML = passport ? renderPassport() : renderHome();
});
const languageMenu = $('#languageMenu');
document.addEventListener('click', event => {
  if (!languageMenu.contains(event.target)) languageMenu.open = false;
});
languageMenu.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    languageMenu.open = false;
    languageMenu.querySelector('summary').focus();
  }
});
const nav = passport && !selected ? $('#passportNav') : $('#atlasNav');
nav.classList.add('active');
nav.setAttribute('aria-current','page');
if(selected) {
  selectStory(selected);
} else if(daily) {
  const place = destinations[track];
  const dailyLevel = levels.includes(params.get('level')) ? params.get('level') : level;
  document.title = place.name+' daily practice · Kotoba';
  mountDaily($('#atlas'), {place,lang:track,level:dailyLevel,points:points[levels.indexOf(dailyLevel)],speak,stopAudio,refreshXP});
} else if(Object.hasOwn(destinations,track)){
  document.title = destinations[track].name+' stories · Kotoba';
  drawTrack();
  const refreshDay = () => {
    if ($('#atlas').dataset.day !== new Date().toDateString()) drawTrack();
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshDay() });
  const refreshAtMidnight = () => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setHours(24,0,0,0);
    setTimeout(() => { refreshDay(); refreshAtMidnight() }, tomorrow - now + 100);
  };
  refreshAtMidnight();
  $('#atlas').addEventListener('click', event => {
    const button = event.target.closest('[data-example]');
    if (button) speak(button.dataset.example, button, catalog.find(item => item.id === button.dataset.source));
  });
  $('#atlas').addEventListener('change', event => {
    if (event.target.name === 'difficulty' && levels.includes(event.target.value)) {
      stopAudio();
      level = event.target.value;
      save('level',level);
      drawTrack();
      $('#atlas input:checked').focus();
    }
  });
} else {
  document.title = (passport?'My passport':'Language Atlas')+' · Kotoba';
  $('#atlas').innerHTML = passport ? renderPassport() : renderHome();
}

if (!selected && !passport && !Object.hasOwn(destinations,track)) {
  $('#atlas').addEventListener('click', event => {
    const control = event.target.closest('.motion-control');
    if (!control) return;
    const paused = control.getAttribute('aria-pressed') !== 'true';
    save('mapPaused',paused);
    control.closest('.world-select').dataset.paused = String(paused);
    control.setAttribute('aria-pressed',String(paused));
    control.innerHTML = icon(paused?'play':'pause');
  });
}
