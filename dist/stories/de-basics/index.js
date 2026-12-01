export const basics = [
  {
    "id": "de-greetings",
    "title": "Hello in Heidelberg",
    "description": "Say hello in the old town, introduce yourself, and wish your new acquaintance a good day.",
    "location": "Heidelberg, Germany",
    "speaker": "Tom",
    "role": "Visitor",
    "scenes": [
      {
        "title": "A friendly greeting",
        "context": "You sit beside a local at a sunny square in Heidelberg. He turns to greet you.",
        "lines": [
          {
            "id": "42573",
            "text": "Guten Tag!",
            "en": "Hello!"
          },
          {
            "id": "694866",
            "text": "Wie heißt du? Ich heiße Paulo.",
            "en": "What’s your name? My name is Paulo.",
            "note": "Ich heiße followed by your name means “My name is…” Du is informal. With a stranger, Wie heißen Sie? is the polite version."
          }
        ]
      },
      {
        "title": "Two names",
        "context": "You have introduced yourself as Paulo. Now the local introduces himself.",
        "lines": [
          {
            "id": "88106",
            "text": "Ich heiße Tom.",
            "en": "My name is Tom."
          },
          {
            "id": "274024",
            "text": "Angenehm.",
            "en": "Pleased to meet you.",
            "note": "Angenehm is a short way to say “Pleased to meet you.”"
          }
        ]
      },
      {
        "title": "Parting ways",
        "context": "Tom gets up to meet a friend. You send him off with a friendly wish.",
        "lines": [
          {
            "id": "592968",
            "text": "Bis später!",
            "en": "See you later!"
          },
          {
            "id": "718124",
            "text": "Einen guten Tag noch!",
            "en": "Have a nice day!",
            "note": "Einen guten Tag noch wishes someone a good rest of the day."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "Who introduces himself as the visitor?",
          "choices": [
            "Tom",
            "Paulo",
            "Kai"
          ],
          "a": 1
        },
        {
          "q": "Which recording greets someone during the day?",
          "audio": [
            "592968",
            "42573",
            "274024"
          ],
          "a": 1
        },
        {
          "q": "What does Tom mean by “Bis später”?",
          "choices": [
            "Good morning.",
            "Pleased to meet you.",
            "See you later."
          ],
          "a": 2
        }
      ],
      [
        {
          "q": "Which word completes “Wie ___ du?” when asking someone’s name?",
          "choices": [
            "heißt",
            "heiße",
            "heißen"
          ],
          "a": 0
        },
        {
          "q": "Which recording both asks a name and gives one?",
          "audio": [
            "88106",
            "718124",
            "694866"
          ],
          "a": 2
        },
        {
          "q": "When would you say “Angenehm” in this conversation?",
          "choices": [
            "When asking the time",
            "After hearing someone’s name",
            "Before handing over a ticket"
          ],
          "a": 1
        }
      ],
      [
        {
          "q": "Welche Anrede benutzt Paulo bei der Vorstellung?",
          "choices": [
            "Er verwendet das förmliche Sie.",
            "Er spricht Tom mit du an.",
            "Er spricht mehrere Leute mit ihr an."
          ],
          "a": 1
        },
        {
          "q": "Welche Aufnahme enthält einen Wunsch zum Abschied?",
          "audio": [
            "718124",
            "274024",
            "42573"
          ],
          "a": 0
        },
        {
          "q": "Was bedeutet „Bis später“ hier?",
          "choices": [
            "Tom möchte Paulos Namen wissen.",
            "Tom begrüßt eine Gruppe.",
            "Tom verabschiedet sich und rechnet mit einem Wiedersehen."
          ],
          "a": 2
        }
      ]
    ],
    "credits": "<p>Original human recordings from Tatoeba, played in full. German sentence texts are used under <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>.</p><ul><li><a href=\"https://tatoeba.org/en/sentences/show/676082\">Guten Tag!</a> by Manfredo. <a href=\"https://tatoeba.org/en/audio/download/42573\">Recording by gretelen</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/7362019\">Wie heißt du? Ich heiße Paulo.</a> by MisterTrouser. <a href=\"https://tatoeba.org/en/audio/download/694866\">Recording by MisterTrouser</a> under <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/1935119\">Ich heiße Tom.</a> by Pfirsichbaeumchen. <a href=\"https://tatoeba.org/en/audio/download/88106\">Recording by Yeti</a> under <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/4943003\">Angenehm.</a> by Hans_Adler. <a href=\"https://tatoeba.org/en/audio/download/274024\">Recording by gretelen</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/367027\">Bis später!</a> by MUIRIEL. <a href=\"https://tatoeba.org/en/audio/download/592968\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/6644873\">Einen guten Tag noch!</a> by Felixjp. <a href=\"https://tatoeba.org/en/audio/download/718124\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li></ul>"
  },
  {
    "id": "de-directions",
    "title": "The way to the opera",
    "description": "Ask a local for the way to Dresden’s opera house and follow the last turn on your map.",
    "location": "Dresden, Germany",
    "speaker": "Alex",
    "role": "Visitor",
    "scenes": [
      {
        "title": "Outside the old town",
        "context": "You pause with your street map. A local notices and offers to help.",
        "lines": [
          {
            "id": "29074",
            "text": "Kann ich Ihnen helfen?",
            "en": "Can I help you?"
          },
          {
            "id": "701169",
            "text": "Wie komme ich zum Theater?",
            "en": "How do I get to the theater?",
            "note": "Wie komme ich zum …? asks how to get somewhere. Zum Theater means to the theater."
          }
        ]
      },
      {
        "title": "Tracing the route",
        "context": "Alex points along the street. You unfold the map and ask to see the route.",
        "lines": [
          {
            "id": "789568",
            "text": "Gehen Sie diese Straße geradeaus weiter.",
            "en": "Keep going straight along this street."
          },
          {
            "id": "718162",
            "text": "Können Sie es mir zeigen?",
            "en": "Can you show it to me?",
            "note": "Zeigen means to show. Können Sie …? is a polite way to ask someone to do something."
          }
        ]
      },
      {
        "title": "The final turn",
        "context": "Alex traces the route to the corner. The opera house is just beyond it.",
        "lines": [
          {
            "id": "717778",
            "text": "Biegen Sie an der nächsten Ecke links ab!",
            "en": "Turn left at the next corner!"
          },
          {
            "id": "789617",
            "text": "Danke schön und auf Wiedersehen!",
            "en": "Thank you and goodbye!",
            "note": "Auf Wiedersehen is a polite goodbye."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "Where are you trying to go?",
          "choices": [
            "The train station",
            "The bakery",
            "The theater"
          ],
          "a": 2
        },
        {
          "q": "Which recording asks someone to show you the route?",
          "audio": [
            "718162",
            "717778",
            "789617"
          ],
          "a": 0
        },
        {
          "q": "Which way should you turn at the next corner?",
          "choices": [
            "Right",
            "Left",
            "Back"
          ],
          "a": 1
        }
      ],
      [
        {
          "q": "Which phrase means “at the next corner”?",
          "choices": [
            "in der alten Stadt",
            "an der nächsten Ecke",
            "auf dieser Karte"
          ],
          "a": 1
        },
        {
          "q": "Which recording tells you to continue straight?",
          "audio": [
            "717778",
            "29074",
            "789568"
          ],
          "a": 2
        },
        {
          "q": "What does “zum” mean in “zum Theater”?",
          "choices": [
            "zu dem",
            "zu der",
            "zu den"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "In welchem Satz ist „ab“ Teil eines trennbaren Verbs?",
          "choices": [
            "Kann ich Ihnen helfen?",
            "Wie komme ich zum Theater?",
            "Biegen Sie an der nächsten Ecke links ab!"
          ],
          "a": 2
        },
        {
          "q": "In welcher Aufnahme bittet der Besucher höflich um eine Demonstration?",
          "audio": [
            "701169",
            "718162",
            "717778"
          ],
          "a": 1
        },
        {
          "q": "Welche Reihenfolge beschreibt den Weg?",
          "choices": [
            "Erst geradeaus gehen, dann links abbiegen.",
            "Erst links abbiegen, dann umkehren.",
            "Erst zurückgehen, dann rechts abbiegen."
          ],
          "a": 0
        }
      ]
    ],
    "credits": "<p>Original human recordings from Tatoeba, played in full. German sentence texts are used under <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>.</p><ul><li><a href=\"https://tatoeba.org/en/sentences/show/370317\">Kann ich Ihnen helfen?</a> by MUIRIEL. <a href=\"https://tatoeba.org/en/audio/download/29074\">Recording by gretelen</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/7897609\">Wie komme ich zum Theater?</a> by driini. <a href=\"https://tatoeba.org/en/audio/download/701169\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/2709118\">Gehen Sie diese Straße geradeaus weiter.</a> by Tamy. <a href=\"https://tatoeba.org/en/audio/download/789568\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/7289963\">Können Sie es mir zeigen?</a> by Yorwba. <a href=\"https://tatoeba.org/en/audio/download/718162\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/440125\">Biegen Sie an der nächsten Ecke links ab!</a> by Espi. <a href=\"https://tatoeba.org/en/audio/download/717778\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/4884547\">Danke schön und auf Wiedersehen!</a> by Pfirsichbaeumchen. <a href=\"https://tatoeba.org/en/audio/download/789617\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li></ul>"
  },
  {
    "id": "de-nearby",
    "title": "A bakery nearby",
    "description": "Find a neighborhood bakery in Freiburg and ask when you can stop in for fresh bread.",
    "location": "Freiburg, Germany",
    "speaker": "Mika",
    "role": "Visitor",
    "scenes": [
      {
        "title": "Looking for breakfast",
        "context": "You look up from your map near the old town. Mika offers a hand.",
        "lines": [
          {
            "id": "41030",
            "text": "Kann ich dir helfen?",
            "en": "Can I help you?"
          },
          {
            "id": "786671",
            "text": "Gibt es eine Bäckerei hier in der Nähe?",
            "en": "Is there a bakery near here?",
            "note": "Die Bäckerei means bakery. In der Nähe means nearby."
          }
        ]
      },
      {
        "title": "Going the same way",
        "context": "Mika is heading out for bread too. You ask when the doors open.",
        "lines": [
          {
            "id": "690416",
            "text": "Ich gehe zur Bäckerei.",
            "en": "I’m going to the bakery."
          },
          {
            "id": "789623",
            "text": "Wann macht die Bäckerei auf?",
            "en": "When does the bakery open?",
            "note": "Wann means when. Macht … auf asks when a place opens."
          }
        ]
      },
      {
        "title": "The opening hours",
        "context": "At the bakery window, Mika points out the hours posted on the door.",
        "lines": [
          {
            "id": "717954",
            "text": "Der Laden hat von neun bis sechs geöffnet.",
            "en": "The shop is open from nine to six."
          },
          {
            "id": "564221",
            "text": "Vielen herzlichen Dank!",
            "en": "Thank you very much!",
            "note": "Vielen herzlichen Dank is a warm way to say thank you very much."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "What kind of shop are you looking for?",
          "choices": [
            "A bookshop",
            "A bakery",
            "A pharmacy"
          ],
          "a": 1
        },
        {
          "q": "Which recording asks when the bakery opens?",
          "audio": [
            "690416",
            "717954",
            "789623"
          ],
          "a": 2
        },
        {
          "q": "What time does the shop open?",
          "choices": [
            "Nine",
            "Six",
            "Ten"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Which phrase means “near here”?",
          "choices": [
            "in der Stadt",
            "von neun bis sechs",
            "hier in der Nähe"
          ],
          "a": 2
        },
        {
          "q": "Which recording asks whether a nearby bakery exists?",
          "audio": [
            "786671",
            "789623",
            "41030"
          ],
          "a": 0
        },
        {
          "q": "Which verb is split in “Wann macht die Bäckerei auf”?",
          "choices": [
            "anfangen",
            "aufmachen",
            "ausmachen"
          ],
          "a": 1
        }
      ],
      [
        {
          "q": "Was erfährt der Besucher durch „Ich gehe zur Bäckerei“?",
          "choices": [
            "Mika arbeitet in der Bäckerei.",
            "Die Bäckerei ist geschlossen.",
            "Mika hat dasselbe Ziel."
          ],
          "a": 2
        },
        {
          "q": "Welche Aufnahme nennt sowohl den Beginn als auch das Ende der Öffnungszeit?",
          "audio": [
            "789623",
            "717954",
            "786671"
          ],
          "a": 1
        },
        {
          "q": "Wie könnte man „Gibt es eine Bäckerei hier in der Nähe?“ umformulieren?",
          "choices": [
            "Ist hier irgendwo eine Bäckerei?",
            "Wie kommt das Brot in den Laden?",
            "Wie lange hat die Bäckerei geöffnet?"
          ],
          "a": 0
        }
      ]
    ],
    "credits": "<p>Original human recordings from Tatoeba, played in full. German sentence texts are used under <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>.</p><ul><li><a href=\"https://tatoeba.org/en/sentences/show/608742\">Kann ich dir helfen?</a> by Manfredo. <a href=\"https://tatoeba.org/en/audio/download/41030\">Recording by gretelen</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/9099380\">Gibt es eine Bäckerei hier in der Nähe?</a> by driini. <a href=\"https://tatoeba.org/en/audio/download/786671\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/8320744\">Ich gehe zur Bäckerei.</a> by MisterTrouser. <a href=\"https://tatoeba.org/en/audio/download/690416\">Recording by MisterTrouser</a> under <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/5369102\">Wann macht die Bäckerei auf?</a> by Pfirsichbaeumchen. <a href=\"https://tatoeba.org/en/audio/download/789623\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/2109077\">Der Laden hat von neun bis sechs geöffnet.</a> by Pfirsichbaeumchen. <a href=\"https://tatoeba.org/en/audio/download/717954\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/1500483\">Vielen herzlichen Dank!</a> by Pfirsichbaeumchen. <a href=\"https://tatoeba.org/en/audio/download/564221\">Recording by driini</a> under <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li></ul>"
  }
];
