import museum from './ja-extra/lines.js';
import hotel from './fr-extra/lines.js';
import kitchen from './de-extra/lines.js';

import cruise from './ja-trip/lines.js';
import cycling from './fr-trip/lines.js';
import fishing from './de-trip/lines.js';

import {basics as japaneseBasics} from './ja-basics/index.js';
import {basics as frenchBasics} from './fr-basics/index.js';
import {basics as germanBasics} from './de-basics/index.js';

function travelStory(lang, id, content, quizzes, folder = 'extra', art = lang+'-'+(folder === 'extra' ? 'lesson' : folder)) {
  const words = {};
  const scenes = content.scenes.map(({title, context, lines:[host,guest]}) => {
    for (const line of [host,guest]) {
      const meaning = line.note ? line.en+' '+line.note : line.en;
      words[line.id] = [line.text,line.reading || '',meaning,''];
    }
    return {title, context, imageAlt:content.title, icon:'chat', bar:[host.id], barSound:host.id, bRom:host.reading, bEn:host.en,
      you:[guest.id], youSound:guest.id, rom:guest.reading, en:guest.en};
  });
  const cover = 'assets/destinations/'+art;
  return {...content, id, lang, words, scenes, quizzes, cover, quizImage:cover,
    audioDirectory:'stories/'+lang+'-'+folder+'/audio', audioExtension:'mp3'};
}

export const museumStory = travelStory('ja','ja-museum',museum,[
  [
    {q:'How many tickets does the family need?',choices:['Two','Three','Four'],a:1},
    {q:'Which recording asks about checking a camera?',audio:['admission','thank-you','check-camera'],a:2},
    {q:'What does 出口 (deguchi) mean?',choices:['Exit','Entrance','Ticket'],a:0},
  ],[
    {q:'Which expression counts two people?',choices:['二人','二つ','二枚'],a:0},
    {q:'Which recording explains a museum rule?',audio:['postcard-shop','camera-rule','family-tickets'],a:1},
    {q:'What does 預ける mean here?',choices:['To buy something','To take a photograph','To leave something in someone’s care'],a:2},
  ],[
    {q:'「預けなければなりませんか」は何を尋ねていますか。',choices:['預ける場所','預ける必要があるか','預ける時間'],a:1},
    {q:'絵はがきが買える場所を案内しているのはどれですか。',audio:['camera-rule','admission','postcard-shop'],a:2},
    {q:'「持って入ることはできません」はどういう意味ですか。',choices:['持ったまま中には入れない','中で借りることができる','自由に持ち込める'],a:0},
  ],
]);

export const hotelStory = travelStory('fr','fr-hotel',hotel,[
  [
    {q:'What is the guest looking for?',choices:['A room key','A train ticket','A coat'],a:0},
    {q:'Which recording offers help?',audio:['your-keys','offer-help','hand-it-over'],a:1},
    {q:'What does Camille ask to see?',choices:['A map','A receipt','Some ID'],a:2},
  ],[
    {q:'Which words make “Je ne trouve pas ma clé” negative?',choices:['je / ma','ne / pas','trouve / clé'],a:1},
    {q:'Which recording asks for identification?',audio:['see-id','your-keys','thanks-so-much'],a:0},
    {q:'Which form fits the plural noun in “Voici ___ clés”?',choices:['votre','ma','vos'],a:2},
  ],[
    {q:'Que fait la personne qui dit « Tenez » dans cette scène ?',choices:['Elle tend sa pièce d’identité.','Elle cherche sa chambre.','Elle refuse de répondre.'],a:0},
    {q:'Quelle phrase contient une inversion pour formuler une demande polie ?',audio:['missing-key','thanks-so-much','see-id'],a:2},
    {q:'Que veut dire « Merci mille fois » ici ?',choices:['Revenez demain.','Je vous suis très reconnaissant.','Je voudrais mille clés.'],a:1},
  ],
]);

export const kitchenStory = travelStory('de','de-kitchen',kitchen,[
  [
    {q:'What does Greta ask you to cut?',choices:['Carrots','Potatoes','Bread'],a:1},
    {q:'Which recording says the soup is hot?',audio:['71747','564217','68223'],a:2},
    {q:'How does the guest describe the smell?',choices:['Delicious','Smoky','Sour'],a:0},
  ],[
    {q:'What does “Mit Vergnügen!” mean here?',choices:['Be careful!','With pleasure!','Let it cool!'],a:1},
    {q:'Which recording asks you to stir?',audio:['71747','68223','718076'],a:0},
    {q:'Which infinitive goes with “Rühr die Suppe um”?',choices:['anrühren','berühren','umrühren'],a:2},
  ],[
    {q:'Worauf bezieht sich „Das riecht köstlich“ in dieser Szene?',choices:['Auf die fertige Rechnung','Auf den Duft aus dem Topf','Auf das Geräusch am Herd'],a:1},
    {q:'In welcher Aufforderung steht der abgetrennte Verbzusatz am Ende?',audio:['217286','564221','71747'],a:2},
    {q:'Welche Antwort zeigt, dass der Gast gern mithilft?',choices:['Mit Vergnügen!','Die Suppe ist heiß.','Das riecht köstlich.'],a:0},
  ],
]);

export const cruiseStory = travelStory('ja','ja-cruise',cruise,cruise.quizzes,'trip');
export const cyclingStory = travelStory('fr','fr-canal',cycling,cycling.quizzes,'trip');
export const fishingStory = travelStory('de','de-lake',fishing,fishing.quizzes,'trip');

export const travelBasics = Object.fromEntries(
  Object.entries({ja:japaneseBasics, fr:frenchBasics, de:germanBasics}).map(([lang, lessons]) => [
    lang, lessons.map(lesson => travelStory(lang, lesson.id, lesson, lesson.quizzes, 'basics', lesson.id)),
  ])
);
