export const basics = [
  {
    "id": "ja-greetings",
    "title": "Good morning at the guesthouse",
    "description": "Join your hosts for breakfast, greet the table and say goodbye before a day out.",
    "location": "Kyoto, Japan",
    "speaker": "Guesthouse host",
    "role": "Guest",
    "scenes": [
      {
        "title": "A seat at the table",
        "context": "The host pulls out a chair in the breakfast room. The other guests look up as you greet the table.",
        "lines": [
          {
            "id": "sit-down",
            "text": "どうぞおかけになってください。",
            "en": "Please have a seat.",
            "reading": "Dōzo okake ni natte kudasai."
          },
          {
            "id": "morning-everyone",
            "text": "皆さん、おはようございます。",
            "en": "Good morning, everyone.",
            "reading": "Minasan, ohayō gozaimasu.",
            "note": "おはようございます (ohayō gozaimasu) is a polite morning greeting. 皆さん (minasan) addresses everyone."
          }
        ]
      },
      {
        "title": "Tea with breakfast",
        "context": "Rice, pickles and little plates of fish are ready. The host opens the serving dishes and you notice the teapot.",
        "lines": [
          {
            "id": "help-yourself",
            "text": "自由に召し上がって下さい。",
            "en": "Please help yourself.",
            "reading": "Jiyū ni meshiagatte kudasai."
          },
          {
            "id": "tea-please",
            "text": "お茶をいただけますか？",
            "en": "May I have some tea?",
            "reading": "Ocha o itadakemasu ka?",
            "note": "お茶 (ocha) means tea. いただけますか (itadakemasu ka) is a polite way to ask for something."
          }
        ]
      },
      {
        "title": "Until tomorrow",
        "context": "On your way out, the host invites you back. You’ll see each other at breakfast tomorrow.",
        "lines": [
          {
            "id": "come-again",
            "text": "また来てください。",
            "en": "Please come again.",
            "reading": "Mata kite kudasai."
          },
          {
            "id": "see-you-tomorrow",
            "text": "また明日。",
            "en": "See you tomorrow.",
            "reading": "Mata ashita.",
            "note": "また (mata) means again. 明日 (ashita) means tomorrow."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "When do you greet the other guests?",
          "choices": [
            "In the afternoon",
            "In the morning",
            "At midnight"
          ],
          "a": 1
        },
        {
          "q": "Which recording asks for tea?",
          "audio": [
            "morning-everyone",
            "tea-please",
            "sit-down"
          ],
          "a": 1
        },
        {
          "q": "When will you see the host again?",
          "choices": [
            "Tomorrow",
            "Tonight",
            "Next week"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "What is the host offering with 「どうぞおかけになってください」?",
          "choices": [
            "Another cup of tea",
            "A map",
            "A seat"
          ],
          "a": 2
        },
        {
          "q": "Which recording invites a guest to eat?",
          "audio": [
            "help-yourself",
            "come-again",
            "morning-everyone"
          ],
          "a": 0
        },
        {
          "q": "Who is addressed by 「皆さん」?",
          "choices": [
            "Only the host",
            "Everyone there",
            "Only the cook"
          ],
          "a": 1
        }
      ],
      [
        {
          "q": "「お茶をいただけますか」は何をする表現ですか。",
          "choices": [
            "お茶を売る",
            "丁寧にお茶を頼む",
            "お茶を断る"
          ],
          "a": 1
        },
        {
          "q": "もう一度来るように誘うのはどの音声ですか。",
          "audio": [
            "see-you-tomorrow",
            "sit-down",
            "come-again"
          ],
          "a": 2
        },
        {
          "q": "翌日にまた会う相手への別れの挨拶はどれですか。",
          "choices": [
            "また明日。",
            "おはようございます。",
            "どうぞ。"
          ],
          "a": 0
        }
      ]
    ],
    "credits": "<p>The host is voiced by Rieko (huizi99), who also recorded the coffee order in At the café. The guest lines were recorded by Mizu and yomi. All six original Tatoeba recordings are used in full under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>. Sentence texts are used under <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>.</p><ul><li>どうぞおかけになってください。 · <a href=\"https://tatoeba.org/en/sentences/show/201362\">Text by bunbuku</a> · <a href=\"https://tatoeba.org/en/audio/download/12688\">Recording by huizi99</a></li><li>皆さん、おはようございます。 · <a href=\"https://tatoeba.org/en/sentences/show/184996\">Text by tommy_san</a> · <a href=\"https://tatoeba.org/en/audio/download/12640\">Recording by Mizu</a></li><li>自由に召し上がって下さい。 · <a href=\"https://tatoeba.org/en/sentences/show/149689\">Text by tommy__san</a> · <a href=\"https://tatoeba.org/en/audio/download/12563\">Recording by huizi99</a></li><li>お茶をいただけますか？ · <a href=\"https://tatoeba.org/en/sentences/show/4055190\">Text by tommy_san</a> · <a href=\"https://tatoeba.org/en/audio/download/247174\">Recording by Mizu</a></li><li>また来てください。 · <a href=\"https://tatoeba.org/en/sentences/show/195385\">Text by bunbuku</a> · <a href=\"https://tatoeba.org/en/audio/download/12664\">Recording by huizi99</a></li><li>また明日。 · <a href=\"https://tatoeba.org/en/sentences/show/195390\">Text by bunbuku</a> · <a href=\"https://tatoeba.org/en/audio/download/12665\">Recording by yomi</a></li></ul>"
  },
  {
    "id": "ja-directions",
    "title": "The yellow building",
    "description": "Find the station with help from a neighborhood guide and a landmark you can spot from the street.",
    "location": "Osaka, Japan",
    "speaker": "Neighborhood guide",
    "role": "Traveler",
    "scenes": [
      {
        "title": "The street map",
        "context": "Outside a neighborhood information kiosk, you stop with a folded map. A guide offers to help.",
        "lines": [
          {
            "id": "offer-help",
            "text": "何かございましたら、お声をかけてください。",
            "en": "If you need anything, please let me know.",
            "reading": "Nanika gozaimashitara, okoe o kakete kudasai."
          },
          {
            "id": "which-way-station",
            "text": "駅へはどのように行けばよいでしょうか。",
            "en": "How can I get to the station?",
            "reading": "Eki e wa dono yō ni ikeba yoi deshō ka?",
            "note": "駅 (eki) means station. 駅へ (eki e) means to the station."
          }
        ]
      },
      {
        "title": "The next intersection",
        "context": "The guide points along the street. You want to know what to look for before making the turn.",
        "lines": [
          {
            "id": "turn-right",
            "text": "次の交差点で、右に曲がってください。",
            "en": "Please turn right at the next intersection.",
            "reading": "Tsugi no kōsaten de, migi ni magatte kudasai."
          },
          {
            "id": "a-landmark",
            "text": "何か目印になるものはありますか。",
            "en": "Is there a landmark I can look for?",
            "reading": "Nanika mejirushi ni naru mono wa arimasu ka?",
            "note": "目印 (mejirushi) means a landmark you can look for along the way."
          }
        ]
      },
      {
        "title": "A mark on the map",
        "context": "A tall building rises above the shops near the turning. You unfold the map and hand the guide a pencil.",
        "lines": [
          {
            "id": "yellow-building",
            "text": "はい、それは高い黄色いビルです。",
            "en": "Yes, it’s a tall yellow building.",
            "reading": "Hai, sore wa takai kiiroi biru desu."
          },
          {
            "id": "mark-the-map",
            "text": "この地図に、印をつけてください。",
            "en": "Please mark it on this map.",
            "reading": "Kono chizu ni, shirushi o tsukete kudasai.",
            "note": "地図 (chizu) means map. 印 (shirushi) means a mark."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "Where are you trying to go?",
          "choices": [
            "The station",
            "A hotel",
            "A park"
          ],
          "a": 0
        },
        {
          "q": "Which recording tells you to turn right?",
          "audio": [
            "yellow-building",
            "turn-right",
            "a-landmark"
          ],
          "a": 1
        },
        {
          "q": "What color is the landmark?",
          "choices": [
            "White",
            "Red",
            "Yellow"
          ],
          "a": 2
        }
      ],
      [
        {
          "q": "Where should you turn?",
          "choices": [
            "At the next intersection",
            "After the station",
            "Inside the kiosk"
          ],
          "a": 0
        },
        {
          "q": "Which recording asks about a landmark?",
          "audio": [
            "which-way-station",
            "mark-the-map",
            "a-landmark"
          ],
          "a": 2
        },
        {
          "q": "Why do you hand the guide a pencil?",
          "choices": [
            "To buy a ticket",
            "To mark the map",
            "To write a phone number"
          ],
          "a": 1
        }
      ],
      [
        {
          "q": "ここで「目印」とは何ですか。",
          "choices": [
            "目を休める場所",
            "道を見つける手がかり",
            "駅の切符"
          ],
          "a": 1
        },
        {
          "q": "道順を尋ねているのはどの音声ですか。",
          "audio": [
            "turn-right",
            "which-way-station",
            "offer-help"
          ],
          "a": 1
        },
        {
          "q": "「印をつけてください」で頼んでいることは何ですか。",
          "choices": [
            "道路の名前を変える",
            "黄色いビルを探す",
            "地図に場所を示す"
          ],
          "a": 2
        }
      ]
    ],
    "credits": "<p>These are recordings of the Japanese woman heard in the café lesson, from the University of Tokyo’s <a href=\"https://sites.google.com/site/shinnosuketakamichi/publication/jsut\">JSUT corpus</a> by Ryosuke Sonobe, Shinnosuke Takamichi and Hiroshi Saruwatari. Used on a personal learning site under the corpus terms. The Travel1000 recording IDs in scene order are 0787, 0871, 0682, 0365, 0812, 0115. The clips were trimmed, level-adjusted and converted to MP3.</p><p>The Travel1000 Japanese text comes from the <a href=\"https://www2.nict.go.jp/astrec-att/member/mutiyama/jea/\">English–Japanese Translation Alignment Data</a> under <a href=\"https://creativecommons.org/licenses/by-sa/3.0/\">CC BY-SA 3.0</a>. English glosses use the same license. Clip boundaries were checked against the <a href=\"https://github.com/r9y9/jsut-lab\">JSUT time-alignment labels</a>.</p>"
  },
  {
    "id": "ja-nearby",
    "title": "A break at the covered market",
    "description": "Ask the market attendant where to find a restroom and a place for coffee.",
    "location": "Kobe, Japan",
    "speaker": "Market attendant",
    "role": "Visitor",
    "scenes": [
      {
        "title": "By the entrance",
        "context": "At the information desk you pick up a guide to the covered market. Before exploring, you ask about a restroom.",
        "lines": [
          {
            "id": "visitor-guide",
            "text": "はい、ここにそのパンフレットがあります。",
            "en": "Yes, the brochure is right here.",
            "reading": "Hai, koko ni sono panfuretto ga arimasu."
          },
          {
            "id": "restroom-nearby",
            "text": "この辺に、トイレはございますか。",
            "en": "Is there a restroom around here?",
            "reading": "Kono atari ni, toire wa gozaimasu ka?",
            "note": "この辺 (kono hen) means around here. トイレ (toire) means restroom."
          }
        ]
      },
      {
        "title": "Across the courtyard",
        "context": "The attendant points across the courtyard to a small building. Your friend would like a coffee while you’re there.",
        "lines": [
          {
            "id": "paid-restroom",
            "text": "あの建物の中に、有料のトイレならありますよ。",
            "en": "There’s a pay restroom in that building.",
            "reading": "Ano tatemono no naka ni, yūryō no toire nara arimasu yo."
          },
          {
            "id": "coffee-nearby",
            "text": "コーヒーショップか何かございますか。",
            "en": "Is there a coffee shop or something like that?",
            "reading": "Kōhī shoppu ka nanika gozaimasu ka?",
            "note": "コーヒーショップ (kōhī shoppu) means coffee shop. か何か (ka nanika) adds “or something like that.”"
          }
        ]
      },
      {
        "title": "Down the hall",
        "context": "The attendant turns back toward the covered hall to point out the coffee shop. You thank them for both directions.",
        "lines": [
          {
            "id": "along-the-hall",
            "text": "この廊下の先の、右側にあります。",
            "en": "It’s down this hall, on the right.",
            "reading": "Kono rōka no saki no, migigawa ni arimasu."
          },
          {
            "id": "kind-thanks",
            "text": "どうもご親切に、ありがとうございます。",
            "en": "Thank you very much for your kindness.",
            "reading": "Dōmo goshinsetsu ni, arigatō gozaimasu.",
            "note": "ご親切に (goshinsetsu ni) thanks the other person specifically for their kindness."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "What do you ask about first?",
          "choices": [
            "A coffee shop",
            "A restroom",
            "A pharmacy"
          ],
          "a": 1
        },
        {
          "q": "Which recording asks about coffee?",
          "audio": [
            "restroom-nearby",
            "kind-thanks",
            "coffee-nearby"
          ],
          "a": 2
        },
        {
          "q": "Which side of the hall is the coffee shop on?",
          "choices": [
            "The right",
            "The left",
            "Neither side"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "What does 「有料」 tell you about the restroom?",
          "choices": [
            "It is closed.",
            "It costs money to use.",
            "It is upstairs."
          ],
          "a": 1
        },
        {
          "q": "Which recording asks if there is a restroom around here?",
          "audio": [
            "restroom-nearby",
            "visitor-guide",
            "paid-restroom"
          ],
          "a": 0
        },
        {
          "q": "What does 「この辺」 mean in the first question?",
          "choices": [
            "Everywhere",
            "Across the country",
            "Around here"
          ],
          "a": 2
        }
      ],
      [
        {
          "q": "「あの建物の中に」はどんな場所を表していますか。",
          "choices": [
            "廊下の真ん中",
            "話し手のすぐ足元",
            "指している建物の内部"
          ],
          "a": 2
        },
        {
          "q": "お店の位置を説明しているのはどの音声ですか。",
          "audio": [
            "along-the-hall",
            "coffee-nearby",
            "kind-thanks"
          ],
          "a": 0
        },
        {
          "q": "最後に「ご親切に」と言うのはなぜですか。",
          "choices": [
            "追加の料金を払うため",
            "丁寧に案内してもらったから",
            "パンフレットを返品するため"
          ],
          "a": 1
        }
      ]
    ],
    "credits": "<p>These are recordings of the Japanese woman heard in the café lesson, from the University of Tokyo’s <a href=\"https://sites.google.com/site/shinnosuketakamichi/publication/jsut\">JSUT corpus</a> by Ryosuke Sonobe, Shinnosuke Takamichi and Hiroshi Saruwatari. Used on a personal learning site under the corpus terms. The Travel1000 recording IDs in scene order are 0079, 0473, 0702, 0419, 0844, 0022. The clips were trimmed, level-adjusted and converted to MP3.</p><p>The Travel1000 Japanese text comes from the <a href=\"https://www2.nict.go.jp/astrec-att/member/mutiyama/jea/\">English–Japanese Translation Alignment Data</a> under <a href=\"https://creativecommons.org/licenses/by-sa/3.0/\">CC BY-SA 3.0</a>. English glosses use the same license. Clip boundaries were checked against the <a href=\"https://github.com/r9y9/jsut-lab\">JSUT time-alignment labels</a>.</p>"
  }
];
