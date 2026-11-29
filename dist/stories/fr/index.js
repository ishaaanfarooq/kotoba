const source = 'https://tatoeba.org/en';
const textLicense = 'https://creativecommons.org/licenses/by/2.0/fr/';
const audioLicenses = {
  Phoenix: ['CC BY-NC 4.0', 'https://creativecommons.org/licenses/by-nc/4.0/'],
  Adrien_FR: ['CC BY-NC 4.0', 'https://creativecommons.org/licenses/by-nc/4.0/'],
  vlecomte: ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
};

// Each key names a local, unedited recording of this exact French line.
const clips = {
  'ripe-plums': {
    text: 'Ces prunes sont mûres.', en: 'These plums are ripe.',
    note: 'Ces means “these.” Mûres takes the feminine plural form to match prunes.',
    sentence: 350215, author: 'Barbiche0', audio: 28656, reader: 'Phoenix',
  },
  'looks-delicious': {
    text: 'Ça a l’air délicieux.', en: 'That looks delicious.',
    note: 'Avoir l’air means “to look” or “to seem.” The customer has yet to taste the fruit.',
    sentence: 10491982, author: 'lbdx', audio: 1102821, reader: 'Adrien_FR',
  },
  'help-yourself': {
    text: 'Je vous en prie, servez-vous.', en: 'Please, help yourself.',
    note: 'The vendor uses vous to address the customer politely. Servez-vous invites someone to take a sample.',
    sentence: 4561833, author: 'Blabla', audio: 262591, reader: 'Phoenix',
  },
  'was-delicious': {
    text: 'C’était délicieux.', en: 'That was delicious.',
    note: 'C’était describes the sample you just tasted. The accent in était is part of the spelling.',
    sentence: 7774865, author: 'felix63', audio: 1092475, reader: 'Adrien_FR',
  },
  'your-change': {
    text: 'Voici votre monnaie.', en: 'Here’s your change.',
    note: 'Voici is used when handing something over. In this exchange, monnaie is the change due after payment.',
    sentence: 4298, author: 'TRANG', audio: 1678, reader: 'Phoenix',
  },
  'thanks-again': {
    text: 'Merci encore !', en: 'Thanks again!',
    note: 'Encore means “again” here. This is a warm way to thank someone a second time.',
    sentence: 10265894, author: 'felix63', audio: 1092591, reader: 'Adrien_FR',
  },
  'got-a-ticket': {
    text: 'As-tu un billet ?', en: 'Do you have a ticket?',
    note: 'As-tu reverses tu as to form a question. Billet is the ticket you show at the door.',
    sentence: 1461919, author: 'nimfeo', audio: 72694, reader: 'Phoenix',
  },
  'here-it-is': {
    text: 'Le voici.', en: 'Here it is.',
    note: 'Le refers back to the masculine noun billet. You say this as you hold up the ticket.',
    sentence: 1112336, author: 'sacredceltic', audio: 472706, reader: 'vlecomte',
  },
  'like-rap': {
    text: 'Tu aimes le rap ?', en: 'Do you like rap?',
    note: 'Among friends, a question can keep statement word order. The speaker’s rising voice marks the question.',
    sentence: 4165, author: 'TRANG', audio: 1667, reader: 'Phoenix',
  },
  'like-rock': {
    text: 'J’aime le rock.', en: 'I like rock.',
    note: 'French generally keeps the article when talking about a musical genre. Here it is le rock.',
    sentence: 14818, author: 'sacredceltic', audio: 474302, reader: 'vlecomte',
  },
  'know-this-song': {
    text: 'Tu connais cette chanson ?', en: 'Do you know this song?',
    note: 'Connaître expresses familiarity. Cette means “this” before the feminine noun chanson.',
    sentence: 3866892, author: 'gillux', audio: 238778, reader: 'Phoenix',
  },
  'know-it': {
    text: 'Je la connais.', en: 'I know it.',
    note: 'La stands for la chanson. The object pronoun comes before the verb connais.',
    sentence: 423591, author: 'jerom', audio: 472630, reader: 'vlecomte',
  },
};

function frenchStory(story) {
  const words = {};
  const scenes = story.scenes.map(({title, context, icon, barSound, youSound}) => {
    for (const key of [barSound, youSound]) {
      const clip = clips[key];
      words[key] = [clip.text, '', clip.en + ' ' + clip.note, ''];
    }
    return {
      title, context, icon, barSound, youSound,
      bar: [barSound], you: [youSound],
      bEn: clips[barSound].en, en: clips[youSound].en,
    };
  });
  const sources = Object.keys(words).map(key => {
    const {text, sentence, author, audio, reader} = clips[key];
    const [license, url] = audioLicenses[reader];
    return '<li><span lang="fr">' + text + '</span> · ' +
      '<a href="' + source + '/sentences/show/' + sentence + '">Text by ' + author + '</a> · ' +
      '<a href="' + source + '/audio/download/' + audio + '">Recording by ' + reader + '</a> · ' +
      '<a href="' + url + '">' + license + '</a></li>';
  });
  return {
    ...story, lang: 'fr', words, scenes, audioDirectory: 'stories/fr/audio', audioExtension: 'mp3',
    credits: '<p>French sentences from Tatoeba are used under <a href="' + textLicense + '">CC BY 2.0 FR</a>. ' +
      'The original recordings are played in full.</p><ul>' + sources.join('') + '</ul>',
  };
}

const market = frenchStory({
  id: 'fr-market', title: 'Plums for the picnic',
  description: 'Choose fruit for a picnic at a neighborhood market in Paris.',
  location: 'Paris, France', speaker: 'Fruit seller', role: 'Shopper',
  scenes: [
    {title: 'The plum stall', context: 'A fruit seller in Paris lifts the lid off a crate of purple plums. You stop to take a closer look.',
      icon: 'store', barSound: 'ripe-plums', youSound: 'looks-delicious'},
    {title: 'A sample', context: 'The seller cuts a plum in half and turns the plate toward you. The flesh inside is golden.',
      icon: 'chat', barSound: 'help-yourself', youSound: 'was-delicious'},
    {title: 'Change for the picnic bag', context: 'You buy a paper bag of the plums and hand over a banknote. The seller counts coins into your palm.',
      icon: 'check', barSound: 'your-change', youSound: 'thanks-again'},
  ],
  quizzes: [
    [
      {q: 'Which fruit did you buy?', choices: ['Peaches', 'Plums', 'Cherries'], a: 1},
      {q: 'Which recording invites you to try the fruit?', audio: ['your-change', 'ripe-plums', 'help-yourself'], a: 2},
      {q: 'What does the seller hand you after you pay?', choices: ['Your change', 'Another sample', 'A shopping list'], a: 0},
    ],
    [
      {q: 'Which reply describes how the fruit looks before you taste it?', audio: ['was-delicious', 'looks-delicious', 'thanks-again'], a: 1},
      {q: 'Why does the seller use « vous » in « servez-vous »?', choices: ['To talk about the plums', 'To speak about the past', 'To address the shopper politely'], a: 2},
      {q: 'What does « encore » add to the final reply?', choices: ['You are thanking the seller again.', 'You want another plum.', 'You need more change.'], a: 0},
    ],
    [
      {q: 'Pourquoi écrit-on « mûres » avec un -s ?', choices: ['Le vendeur décrit plusieurs prunes.', 'Le vendeur parle de lui-même.', 'Le vendeur pose une question.'], a: 0},
      {q: 'Quelle réplique donne un avis après la dégustation ?', audio: ['looks-delicious', 'help-yourself', 'was-delicious'], a: 2},
      {q: 'Que désigne « votre monnaie » dans la dernière scène ?', choices: ['Le prix affiché sur la caisse', 'La somme que le vendeur rend', 'Le billet que vous lui donnez'], a: 1},
    ],
  ],
});

const concert = frenchStory({
  id: 'fr-concert', title: 'Two stages, one ticket',
  description: 'Meet a friend at an outdoor concert in Paris and choose which stage to visit.',
  location: 'Paris, France', speaker: 'Camille', role: 'Concertgoer',
  scenes: [
    {title: 'At the gate', context: 'Your friend Camille waits by the entrance. You reach into your coat pocket as the queue moves forward.',
      icon: 'pin', barSound: 'got-a-ticket', youSound: 'here-it-is'},
    {title: 'Two stages', context: 'Inside, arrows point toward two stages. A rapper is warming up on the left. On the right, a band plugs in its guitars.',
      icon: 'route', barSound: 'like-rap', youSound: 'like-rock'},
    {title: 'The opening riff', context: 'You follow the sound of the guitars. When the band plays its first few notes, Camille turns to you with a grin.',
      icon: 'wave', barSound: 'know-this-song', youSound: 'know-it'},
  ],
  quizzes: [
    [
      {q: 'What do you show at the gate?', choices: ['A poster', 'A ticket', 'A phone number'], a: 1},
      {q: 'Which recording tells Camille what music you like?', audio: ['like-rock', 'got-a-ticket', 'here-it-is'], a: 0},
      {q: 'What do you recognize at the end?', choices: ['The drummer', 'An old friend', 'The song'], a: 2},
    ],
    [
      {q: 'Which line answers « As-tu un billet ? » by showing the ticket?', audio: ['like-rock', 'know-it', 'here-it-is'], a: 2},
      {q: 'Why does Camille address you as « tu »?', choices: ['You are friends.', 'You are a group.', 'You play in the band.'], a: 0},
      {q: 'What does « cette » point to in « cette chanson »?', choices: ['Any song you like', 'The song the band is playing', 'The whole concert'], a: 1},
    ],
    [
      {q: 'Dans « Je la connais », que remplace « la » ?', choices: ['La scène', 'La guitare', 'La chanson'], a: 2},
      {q: 'Dans quelle question le sujet et le verbe sont-ils inversés ?', audio: ['know-this-song', 'got-a-ticket', 'like-rap'], a: 1},
      {q: 'Quel verbe exprime ici la familiarité avec un morceau ?', choices: ['Connaître', 'Avoir', 'Aimer'], a: 0},
    ],
  ],
});

export const frenchStories = [market, concert];
