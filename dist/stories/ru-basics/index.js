export const basics = [
  {
    "id": "ru-greetings",
    "title": "Meet me by the pond",
    "description": "You have arranged to meet a local host by the pond. Say hello, ask his name and introduce yourself.",
    "location": "Chistye Prudy, Moscow",
    "speaker": "Kirill · Local host",
    "role": "Jack · Visitor",
    "scenes": [
      {
        "title": "A morning meeting",
        "context": "A man waves from a bench beside the pond. Check that you have found your host.",
        "lines": [
          {
            "id": "morning",
            "text": "Доброе утро!",
            "reading": "Dóbroye útro!",
            "en": "Good morning!",
            "note": "This greeting is used in the morning."
          },
          {
            "id": "ask-name",
            "text": "Как Вас зовут?",
            "reading": "Kak vas zovút?",
            "en": "What is your name?",
            "note": "Вас is the polite form of “you” here. Use this question with someone you have just met."
          }
        ]
      },
      {
        "title": "Names by the water",
        "context": "Your host introduces himself. Give him your name in return.",
        "lines": [
          {
            "id": "kirill",
            "text": "Меня зовут Кирилл, рад познакомиться.",
            "reading": "Menyá zovút Kiríll, rad poznakómitsya.",
            "en": "My name is Kirill. Nice to meet you.",
            "note": "Рад познакомиться is how a male speaker says he is glad to meet someone."
          },
          {
            "id": "jack",
            "text": "Меня зовут Джек.",
            "reading": "Menyá zovút Dzhek.",
            "en": "My name is Jack.",
            "note": "Меня зовут literally means “they call me.” Put your own name after it."
          }
        ]
      },
      {
        "title": "Take a seat",
        "context": "Kirill moves his bag so you can sit beside him.",
        "lines": [
          {
            "id": "sit",
            "text": "Садитесь, пожалуйста.",
            "reading": "Sadítes’, pozháluysta.",
            "en": "Please, have a seat.",
            "note": "Садитесь is a polite invitation to sit down."
          },
          {
            "id": "thanks",
            "text": "Спасибо!",
            "reading": "Spasíbo!",
            "en": "Thank you!",
            "note": "Спасибо works for small, everyday gestures such as an offered seat."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "When do Jack and Kirill meet?",
          "choices": [
            "At night",
            "In the morning",
            "In the afternoon"
          ],
          "a": 1
        },
        {
          "q": "Which recording asks someone’s name?",
          "audio": [
            "sit",
            "morning",
            "ask-name"
          ],
          "a": 2
        },
        {
          "q": "What does Kirill offer Jack?",
          "choices": [
            "A seat",
            "A coffee",
            "A ride"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Which pair introduces a name?",
          "choices": [
            "Доброе утро",
            "Меня зовут",
            "Рад познакомиться"
          ],
          "a": 1
        },
        {
          "q": "Which recording includes a name and “Nice to meet you”?",
          "audio": [
            "kirill",
            "jack",
            "ask-name"
          ],
          "a": 0
        },
        {
          "q": "Which form does Jack use to address a new acquaintance?",
          "choices": [
            "ты",
            "нас",
            "Вас"
          ],
          "a": 2
        }
      ],
      [
        {
          "q": "Почему Джек спрашивает «Как Вас зовут?»?",
          "choices": [
            "Он хочет узнать имя собеседника.",
            "Он приглашает Кирилла сесть.",
            "Он спрашивает о времени."
          ],
          "a": 0
        },
        {
          "q": "В какой реплике звучит приглашение?",
          "audio": [
            "thanks",
            "sit",
            "kirill"
          ],
          "a": 1
        },
        {
          "q": "Какая фраза выражает радость от знакомства?",
          "choices": [
            "Меня зовут Джек.",
            "Доброе утро!",
            "Рад познакомиться."
          ],
          "a": 2
        }
      ]
    ],
    "credits": "<p>Russian texts from Tatoeba are credited under <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>. Unedited human recordings are used under <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>.</p><ul><li><a href=\"https://tatoeba.org/en/sentences/show/329715\">Доброе утро!</a> — text by YURY0608; <a href=\"https://tatoeba.org/en/audio/download/25296\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Inego\">Inego</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/370373\">Как Вас зовут?</a> — text by reiji; <a href=\"https://tatoeba.org/en/audio/download/29088\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Inego\">Inego</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/370796\">Меня зовут Кирилл, рад познакомиться.</a> — text by reiji; <a href=\"https://tatoeba.org/en/audio/download/29165\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Inego\">Inego</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/5633\">Меня зовут Джек.</a> — text by al_ex_an_der; <a href=\"https://tatoeba.org/en/audio/download/1899\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Inego\">Inego</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/381258\">Садитесь, пожалуйста.</a> — text by al_ex_an_der; <a href=\"https://tatoeba.org/en/audio/download/31173\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Inego\">Inego</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/374869\">Спасибо!</a> — text by zmoo; <a href=\"https://tatoeba.org/en/audio/download/29615\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Inego\">Inego</a>.</li></ul>"
  },
  {
    "id": "ru-directions",
    "title": "From the metro to the museum",
    "description": "At a metro exit, your map stops making sense. Ask a local for the museum and listen for the correct turn.",
    "location": "Saint Petersburg, Russia",
    "speaker": "Anna · Local resident",
    "role": "Visitor",
    "scenes": [
      {
        "title": "At the metro exit",
        "context": "A passerby notices the museum circled on your map.",
        "lines": [
          {
            "id": "help",
            "text": "Могу вам помочь?",
            "reading": "Mogú vam pomóch’?",
            "en": "Can I help you?",
            "note": "Вам is a polite way to say “you” after помочь, “to help.”"
          },
          {
            "id": "museum",
            "text": "Где музей?",
            "reading": "Gde muzéy?",
            "en": "Where is the museum?",
            "note": "Start with Где (“where”) and add the place you are looking for."
          }
        ]
      },
      {
        "title": "Which way now?",
        "context": "Anna recognizes the museum, but the street goes in two directions.",
        "lines": [
          {
            "id": "nearby",
            "text": "Я думаю, это где-то поблизости.",
            "reading": "Ya dúmayu, éto gde-to poblízosti.",
            "en": "I think it’s somewhere nearby.",
            "note": "Поблизости means “nearby”; где-то makes the location approximate."
          },
          {
            "id": "where-next",
            "text": "Куда нам отсюда идти?",
            "reading": "Kudá nam otsyúda idtí?",
            "en": "Which way should we go from here?",
            "note": "Куда asks about direction or destination. Отсюда means “from here.”"
          }
        ]
      },
      {
        "title": "The next corner",
        "context": "Anna follows the route with her finger on your map.",
        "lines": [
          {
            "id": "turn-left",
            "text": "За следующим углом поверните налево.",
            "reading": "Za sléduyushchim uglóm poverníte nalévo.",
            "en": "Turn left after the next corner.",
            "note": "Поверните is a polite instruction; налево tells you to turn left."
          },
          {
            "id": "many-thanks",
            "text": "Большое спасибо!",
            "reading": "Bol’shóye spasíbo!",
            "en": "Thank you very much!",
            "note": "Adding большое makes the thank-you warmer."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "What is your destination?",
          "choices": [
            "The train station",
            "A hotel",
            "The museum"
          ],
          "a": 2
        },
        {
          "q": "Which line asks where the museum is?",
          "audio": [
            "museum",
            "turn-left",
            "help"
          ],
          "a": 0
        },
        {
          "q": "Which way does Anna tell you to turn?",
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
          "q": "What does “отсюда” mean?",
          "choices": [
            "Nearby",
            "From here",
            "At the corner"
          ],
          "a": 1
        },
        {
          "q": "Which recording suggests the museum is close?",
          "audio": [
            "where-next",
            "many-thanks",
            "nearby"
          ],
          "a": 2
        },
        {
          "q": "Which word asks about a destination or direction?",
          "choices": [
            "Куда",
            "Когда",
            "Кто"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Насколько точно Анна сначала указывает место?",
          "choices": [
            "Она называет номер дома.",
            "Она говорит, что музей где-то рядом.",
            "Она называет станцию."
          ],
          "a": 1
        },
        {
          "q": "В какой реплике есть конкретное указание, куда повернуть?",
          "audio": [
            "museum",
            "where-next",
            "turn-left"
          ],
          "a": 2
        },
        {
          "q": "Где нужно повернуть налево?",
          "choices": [
            "За следующим углом",
            "Перед входом в метро",
            "В конце платформы"
          ],
          "a": 0
        }
      ]
    ],
    "credits": "<p>Russian texts from Tatoeba are credited under <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>. Unedited human recordings are used under <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>.</p><ul><li><a href=\"https://tatoeba.org/en/sentences/show/13261712\">Могу вам помочь?</a> — text by EugeneGS; <a href=\"https://tatoeba.org/en/audio/download/1274895\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/EugeneGS\">EugeneGS</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/3614009\">Где музей?</a> — text by Selena777; <a href=\"https://tatoeba.org/en/audio/download/1264521\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/EugeneGS\">EugeneGS</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/6615533\">Я думаю, это где-то поблизости.</a> — text by fjay69; <a href=\"https://tatoeba.org/en/audio/download/661056\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/fjay69\">fjay69</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/11535283\">Куда нам отсюда идти?</a> — text by ZegPhig; <a href=\"https://tatoeba.org/en/audio/download/1264836\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/EugeneGS\">EugeneGS</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/380007\">За следующим углом поверните налево.</a> — text by al_ex_an_der; <a href=\"https://tatoeba.org/en/audio/download/30816\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Inego\">Inego</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/401105\">Большое спасибо!</a> — text by Dorenda; <a href=\"https://tatoeba.org/en/audio/download/727713\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/fjay69\">fjay69</a>.</li></ul>"
  },
  {
    "id": "ru-nearby",
    "title": "A table off Bauman Street",
    "description": "You and a local friend are ready for lunch. Ask him to pick a place on your walk through Kazan.",
    "location": "Bauman Street, Kazan",
    "speaker": "Timur · Local friend",
    "role": "Visitor",
    "scenes": [
      {
        "title": "Lunch on the pedestrian street",
        "context": "Timur pauses as you pass a row of restaurants.",
        "lines": [
          {
            "id": "hungry",
            "text": "Сильно проголодался?",
            "reading": "Síl’no progolodálsya?",
            "en": "Are you very hungry?",
            "note": "Проголодался is the masculine form used to ask a male friend if he has gotten hungry."
          },
          {
            "id": "where-to-go",
            "text": "Есть место, куда бы ты хотел пойти?",
            "reading": "Yest’ mésto, kudá by ty khotél poytí?",
            "en": "Is there somewhere you’d like to go?",
            "note": "Куда бы ты хотел пойти politely asks a male friend for his preference, using informal ты."
          }
        ]
      },
      {
        "title": "His pick",
        "context": "Timur remembers a restaurant he found on an earlier visit.",
        "lines": [
          {
            "id": "restaurant",
            "text": "Я нашёл хороший ресторан.",
            "reading": "Ya nashyól khoróshiy restorán.",
            "en": "I found a good restaurant.",
            "note": "Хороший describes ресторан, a masculine noun."
          },
          {
            "id": "where-is-it",
            "text": "Где он?",
            "reading": "Gde on?",
            "en": "Where is it?",
            "note": "Он refers back to the masculine noun ресторан. The same words can mean “Where is he?” when asking about a person."
          }
        ]
      },
      {
        "title": "This way",
        "context": "Timur spots the entrance on a side street and points it out.",
        "lines": [
          {
            "id": "this-way",
            "text": "Сюда!",
            "reading": "Syudá!",
            "en": "This way!",
            "note": "Сюда points to movement toward the speaker."
          },
          {
            "id": "lets-go",
            "text": "Пойдём!",
            "reading": "Poydyóm!",
            "en": "Let’s go!",
            "note": "Пойдём is a natural invitation to set off together."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "What are the friends looking for?",
          "choices": [
            "A good place to eat",
            "A train home",
            "A museum guide"
          ],
          "a": 0
        },
        {
          "q": "Which recording asks where the restaurant is?",
          "audio": [
            "this-way",
            "where-is-it",
            "lets-go"
          ],
          "a": 1
        },
        {
          "q": "What do the friends decide to do?",
          "choices": [
            "Cook at home",
            "Wait for a bus",
            "Go to the restaurant"
          ],
          "a": 2
        }
      ],
      [
        {
          "q": "What does “хороший” describe?",
          "choices": [
            "How far away the restaurant is",
            "The friend’s name",
            "The quality of the restaurant"
          ],
          "a": 2
        },
        {
          "q": "Which line invites Timur to choose a destination?",
          "audio": [
            "where-to-go",
            "restaurant",
            "hungry"
          ],
          "a": 0
        },
        {
          "q": "Why use он in “Где он?”?",
          "choices": [
            "It refers to the street.",
            "Ресторан is masculine.",
            "The friends are at home."
          ],
          "a": 1
        }
      ],
      [
        {
          "q": "Кто предлагает конкретное место для обеда?",
          "choices": [
            "Посетитель музея",
            "Тимур",
            "Официант"
          ],
          "a": 1
        },
        {
          "q": "Какая реплика указывает направление движения?",
          "audio": [
            "restaurant",
            "hungry",
            "this-way"
          ],
          "a": 2
        },
        {
          "q": "Что означает «Пойдём!» в конце разговора?",
          "choices": [
            "Предложение отправиться вместе",
            "Просьбу повторить вопрос",
            "Отказ идти в ресторан"
          ],
          "a": 0
        }
      ]
    ],
    "credits": "<p>Russian texts from Tatoeba are credited under <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>. Unedited human recordings are used under <a href=\"https://creativecommons.org/licenses/by/4.0/\">CC BY 4.0</a>.</p><ul><li><a href=\"https://tatoeba.org/en/sentences/show/3551615\">Сильно проголодался?</a> — text by sharptoothed; <a href=\"https://tatoeba.org/en/audio/download/679270\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/fjay69\">fjay69</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/6856502\">Есть место, куда бы ты хотел пойти?</a> — text by sharptoothed; <a href=\"https://tatoeba.org/en/audio/download/687209\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/fjay69\">fjay69</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/4782638\">Я нашёл хороший ресторан.</a> — text by odexed; <a href=\"https://tatoeba.org/en/audio/download/1283179\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/EugeneGS\">EugeneGS</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/2432433\">Где он?</a> — text by odexed; <a href=\"https://tatoeba.org/en/audio/download/1267570\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/EugeneGS\">EugeneGS</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/2561459\">Сюда!</a> — text by marafon; <a href=\"https://tatoeba.org/en/audio/download/928196\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Inego\">Inego</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/1474257\">Пойдём!</a> — text by saiko; <a href=\"https://tatoeba.org/en/audio/download/72830\">recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Inego\">Inego</a>.</li></ul>"
  }
];

export const vocabulary = [
  [
    "утро",
    "morning",
    "útro",
    "ru-greetings",
    "morning"
  ],
  [
    "спасибо",
    "thank you",
    "spasíbo",
    "ru-greetings",
    "thanks"
  ],
  [
    "пожалуйста",
    "please",
    "pozháluysta",
    "ru-greetings",
    "sit"
  ],
  [
    "музей",
    "museum",
    "muzéy",
    "ru-directions",
    "museum"
  ],
  [
    "отсюда",
    "from here",
    "otsyúda",
    "ru-directions",
    "where-next"
  ],
  [
    "налево",
    "to the left",
    "nalévo",
    "ru-directions",
    "turn-left"
  ],
  [
    "поблизости",
    "nearby",
    "poblízosti",
    "ru-directions",
    "nearby"
  ],
  [
    "место",
    "place",
    "mésto",
    "ru-nearby",
    "where-to-go"
  ],
  [
    "ресторан",
    "restaurant",
    "restorán",
    "ru-nearby",
    "restaurant"
  ],
  [
    "сюда",
    "this way",
    "syudá",
    "ru-nearby",
    "this-way"
  ]
];
