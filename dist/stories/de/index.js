const audioDirectory = 'stories/de/audio';
const credits = '<p>German recordings by driini and gretelen for Tatoeba. <a href="stories/de/credits.html" target="_blank" rel="noopener">Recording and sentence credits</a></p>';

// Each key is the recording ID. The same clip plays in the scene, phrase detail and listening quiz.
function lesson(settings, phrases, exchanges, quizzes) {
  const words = Object.fromEntries(Object.entries(phrases).map(([id, [text, en, note]]) =>
    [id, [text, '', en + ' ' + note, '']]
  ));
  const scenes = exchanges.map(([title, context, icon, barSound, youSound]) => ({
    title, context, icon, barSound, youSound, bar: [barSound], you: [youSound],
    bEn: phrases[barSound][1], en: phrases[youSound][1],
  }));
  return {...settings, lang: 'de', words, scenes, quizzes, audioDirectory, audioExtension: 'mp3', credits};
}

const lastTrain = lesson({
  id: 'de-last-train', title: 'The last train', location: 'Munich, Germany',
  speaker: 'Lena', role: 'Traveler',
  description: 'The station is emptying out. Catch the last train home with Lena.',
}, {
  '566410': ['Lass uns den Zug nehmen.', 'Let’s take the train.', 'Lass uns introduces something you propose doing together.'],
  '566890': ['Wann fährt der nächste Zug ab?', 'When does the next train leave?', 'Abfahren means to depart. In this question, ab goes at the end.'],
  '698856': ['Das ist der letzte Zug.', 'That’s the last train.', 'Der letzte means the last one.'],
  '69450': ['Wir sollten uns beeilen.', 'We should hurry.', 'Sich beeilen means to hurry. With wir, the reflexive pronoun is uns.'],
  '790541': ['Da kommt der Zug.', 'Here comes the train.', 'Da draws attention to something coming into view.'],
  '711608': ['Bist du sicher, dass das der richtige Zug ist?', 'Are you sure this is the right train?', 'After dass, the verb ist goes at the end of the clause.'],
  '700099': ['Ich bin mir da ziemlich sicher.', 'I’m pretty sure about that.', 'Ziemlich describes the degree of certainty.'],
  '44625': ['Na gut, auf geht’s.', 'All right, let’s go.', 'Auf geht’s is an informal way to get moving.'],
}, [
  ['At the station', 'Outside the station, Lena points to the entrance.', 'pin', '566410', '566890'],
  ['The departure board', 'One departure is still showing on the board.', 'train', '698856', '69450'],
  ['On the platform', 'Headlights appear. You check before stepping aboard.', 'route', '790541', '711608'],
  ['All aboard', 'Lena reads the destination above the door.', 'check', '700099', '44625'],
], [
  [
    {q: 'How do you and Lena plan to get home?', choices: ['By tram', 'By train', 'On foot'], a: 1},
    {q: 'Which recording asks about the next departure?', audio: ['566890', '698856', '44625'], a: 0},
    {q: 'Why do you hurry?', choices: ['It is starting to rain', 'You left a bag on board', 'This is the last train'], a: 2},
  ], [
    {q: 'Which infinitive gives you fährt … ab?', choices: ['anfahren', 'abfahren', 'weiterfahren'], a: 1},
    {q: 'Which recording checks the destination before you board?', audio: ['69450', '790541', '711608'], a: 2},
    {q: 'Which word completes “Wir sollten ___ beeilen”?', choices: ['uns', 'wir', 'unser'], a: 0},
  ], [
    {q: 'Welche Aussage beschreibt Lenas Antwort am besten?', choices: ['Sie weiß es überhaupt nicht.', 'Sie ist sich ziemlich sicher.', 'Sie glaubt, dass es der falsche Zug ist.'], a: 1},
    {q: 'Welche Aufnahme enthält einen Nebensatz mit dem Verb am Ende?', audio: ['711608', '700099', '566410'], a: 0},
    {q: 'Was drückt „Na gut, auf geht’s“ am Ende aus?', choices: ['Du möchtest noch warten.', 'Du verlangst eine Erklärung.', 'Du bist jetzt bereit, einzusteigen.'], a: 2},
  ],
]);

const mountainTrail = lesson({
  id: 'de-mountain-trail', title: 'Before sundown', location: 'Bavarian Alps, Germany',
  speaker: 'Toni', role: 'Hiker',
  description: 'Follow a snowy trail with Toni and choose a route before the light fades.',
}, {
  '566837': ['Der Berg ist mit Schnee bedeckt.', 'The mountain is covered in snow.', 'Mit Schnee tells you what covers the mountain.'],
  '789510': ['Es ist heute wirklich kalt.', 'It’s really cold today.', 'Wirklich makes kalt stronger.'],
  '698848': ['Kennst du den Weg?', 'Do you know the way?', 'Kennen is used when you are familiar with a place, person or route.'],
  '34755': ['Ich brauche eine Karte.', 'I need a map.', 'Eine Karte can mean a card or a map. On the trail, you need the map.'],
  '74803': ['Hier ist meine Karte.', 'Here’s my map.', 'Meine tells you who the map belongs to.'],
  '823197': ['Kannst du mir sagen, wo auf dieser Karte ich mich befinde?', 'Can you tell me where I am on this map?', 'Sich befinden means to be located somewhere.'],
  '566645': ['Die Sonne geht bald unter.', 'The sun will set soon.', 'Untergehen means to set. Bald means soon.'],
  '566079': ['Wir sollten umkehren.', 'We should turn back.', 'Sollten makes a suggestion. Umkehren means to turn back.'],
}, [
  ['At the trailhead', 'Fresh snow covers the ridge above the trailhead.', 'mountain', '566837', '789510'],
  ['The fork', 'At a fork in the trail, Toni stops beside a signpost.', 'route', '698848', '34755'],
  ['Reading the map', 'Toni unfolds a paper map on a flat rock.', 'atlas', '74803', '823197'],
  ['The light fades', 'You trace the remaining climb as the shadows lengthen.', 'mountain', '566645', '566079'],
], [
  [
    {q: 'What covers the mountain?', choices: ['Clouds', 'Trees', 'Snow'], a: 2},
    {q: 'Which recording asks for something to help you navigate?', audio: ['34755', '789510', '566645'], a: 0},
    {q: 'What do you suggest as the sun gets low?', choices: ['Camp on the ridge', 'Turn back', 'Climb faster'], a: 1},
  ], [
    {q: 'What does kennen express in “Kennst du den Weg?”', choices: ['Familiarity with the route', 'Permission to hike', 'The distance to the summit'], a: 0},
    {q: 'Which recording offers someone a map?', audio: ['698848', '34755', '74803'], a: 2},
    {q: 'What does bald tell you in the last scene?', choices: ['Where the ridge ends', 'How soon the sun will set', 'How steep the path is'], a: 1},
  ], [
    {q: 'Warum schlägst du am Ende vor, umzukehren?', choices: ['Toni hat die Karte verloren.', 'Der Weg ist gesperrt.', 'Es wird bald dunkel.'], a: 2},
    {q: 'Welche Aufnahme enthält eine indirekte Frage?', audio: ['698848', '823197', '566079'], a: 1},
    {q: 'Was bedeutet „Wir sollten umkehren“ in diesem Gespräch?', choices: ['Es wäre vernünftig, zurückzugehen.', 'Wir sind bereits wieder unten.', 'Wir müssen auf Toni warten.'], a: 0},
  ],
]);

export const germanStories = [lastTrain, mountainTrail];
