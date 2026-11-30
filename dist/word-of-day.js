// Each vocabulary entry points to a complete, human-recorded example in a story.
const words = {
  ja: [
    ['コーヒー','coffee','kōhī','cafe','coffee-order'],
    ['最後','last','saigo','sketchbook','whenLast'],
    ['テーブル','table','tēburu','cafe','bar2'],
    ['子供','child','kodomo','ja-museum','family-tickets'],
    ['椅子','chair','isu','sketchbook','onTheChair'],
    ['大きい','large','ōkii','cafe','large-choice'],
    ['出口','exit','deguchi','ja-museum','postcard-shop'],
    ['お昼','noon','ohiru','sketchbook','aroundNoon'],
    ['サイズ','size','saizu','cafe','bar1'],
    ['料金','fare or fee','ryōkin','ja-cruise','cruise-fare'],
    ['興味','interest','kyōmi','ja-cruise','hawaii-cruise'],
    ['カメラ','camera','kamera','ja-museum','check-camera'],
  ],
  fr: [
    ['la prune','plum','','fr-market','ripe-plums'],
    ['le billet','ticket','','fr-concert','got-a-ticket'],
    ['la clé','key','','fr-hotel','missing-key'],
    ['la monnaie','change','','fr-market','your-change'],
    ['la chanson','song','','fr-concert','know-this-song'],
    ['encore','again','','fr-market','thanks-again'],
    ['aider','to help','','fr-hotel','offer-help'],
    ['délicieux','delicious','','fr-market','was-delicious'],
    ['connaître','to know or be familiar with','','fr-concert','know-it'],
    ['le pneu','tire','','fr-canal','air-escaping'],
    ['le vélo','bicycle','','fr-canal','take-bikes'],
    ['mille','a thousand','','fr-hotel','thanks-so-much'],
  ],
  de: [
    ['der Zug','train','','de-last-train','566410'],
    ['der Berg','mountain','','de-mountain-trail','566837'],
    ['sicher','sure','','de-last-train','700099'],
    ['die Karte','map','','de-mountain-trail','34755'],
    ['die Kartoffel','potato','','de-kitchen','217286'],
    ['abfahren','to depart','','de-last-train','566890'],
    ['der Weg','way or path','','de-mountain-trail','698848'],
    ['die Sonne','sun','','de-mountain-trail','566645'],
    ['die Suppe','soup','','de-kitchen','71747'],
    ['der Köder','bait','','de-lake','823214'],
    ['der Fisch','fish','','de-lake','562248'],
    ['umkehren','to turn back','','de-mountain-trail','566079'],
  ],
};

export function wordOfDay(lang, stories, date = new Date()) {
  const day = Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()) / 86400000;
  const list = words[lang];
  const [word, meaning, reading, storyId, clip] = list[day % list.length];
  const story = stories.find(item => item.id === storyId);
  const scene = story.scenes.find(s => s.barSound === clip || s.youSound === clip);
  const visitor = scene.youSound === clip;
  const tokens = visitor ? scene.you : scene.bar;
  const example = tokens.map(token => story.words[token]?.[0] ?? token).join('');
  return {word, meaning, reading, story, clip, example, translation: visitor ? scene.en : scene.bEn};
}
