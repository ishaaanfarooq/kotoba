export const basics = [
  {
    "id": "fr-greetings",
    "title": "Hello at the fountain",
    "description": "Meet your host beside the village fountain, greet him politely and introduce yourself.",
    "location": "Provence, France",
    "speaker": "Henri · Local host",
    "role": "Pierre · Visitor",
    "scenes": [
      {
        "title": "A first hello",
        "context": "A local host waves to you from the edge of the fountain.",
        "lines": [
          {
            "id": "hello-how-are-you",
            "text": "Bonjour, comment allez-vous ?",
            "en": "Hello, how are you?"
          },
          {
            "id": "well-and-you",
            "text": "Je vais bien, merci. Et vous ?",
            "en": "I’m well, thank you. And you?",
            "note": "Et vous ? means “And you?” when speaking politely to someone you have just met."
          }
        ]
      },
      {
        "title": "Ask a name",
        "context": "He answers your greeting. You want to know what to call him.",
        "lines": [
          {
            "id": "fine-thanks",
            "text": "Ça va, merci.",
            "en": "I’m fine, thanks."
          },
          {
            "id": "your-name",
            "text": "Comment vous appelez-vous ?",
            "en": "What is your name?",
            "note": "Vous is the polite form of “you” to use with a stranger."
          }
        ]
      },
      {
        "title": "Introduce yourself",
        "context": "He offers his hand. Take your turn introducing yourself.",
        "lines": [
          {
            "id": "my-name-henri",
            "text": "Je m'appelle Henri.",
            "en": "My name is Henri."
          },
          {
            "id": "my-name-pierre",
            "text": "Je m'appelle Pierre.",
            "en": "My name is Pierre.",
            "note": "Use Je m’appelle followed by your own name to introduce yourself."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "How does Henri start the conversation?",
          "choices": [
            "He asks how you are.",
            "He asks where you live.",
            "He asks for the time."
          ],
          "a": 0
        },
        {
          "q": "Which line asks someone’s name?",
          "audio": [
            "well-and-you",
            "your-name",
            "my-name-pierre"
          ],
          "a": 1
        },
        {
          "q": "What name do you give?",
          "choices": [
            "Henri",
            "Alex",
            "Pierre"
          ],
          "a": 2
        }
      ],
      [
        {
          "q": "What does “Et vous ?” do after a greeting?",
          "choices": [
            "Ends the conversation",
            "Returns the same question",
            "Introduces a friend"
          ],
          "a": 1
        },
        {
          "q": "Which recording includes a greeting and a question about how someone is?",
          "audio": [
            "hello-how-are-you",
            "fine-thanks",
            "my-name-henri"
          ],
          "a": 0
        },
        {
          "q": "Which word marks the polite form of address here?",
          "choices": [
            "tu",
            "je",
            "vous"
          ],
          "a": 2
        }
      ],
      [
        {
          "q": "Qui se présente en premier ?",
          "choices": [
            "Le visiteur, Pierre",
            "L’hôte, Henri",
            "Les deux en même temps"
          ],
          "a": 1
        },
        {
          "q": "Quelle réplique renvoie à Henri la question qu’il vient de poser ?",
          "audio": [
            "your-name",
            "my-name-pierre",
            "well-and-you"
          ],
          "a": 2
        },
        {
          "q": "Que signifie « Je m’appelle » dans cet échange ?",
          "choices": [
            "Je donne mon nom.",
            "Je téléphone à quelqu’un.",
            "Je demande de l’aide."
          ],
          "a": 0
        }
      ]
    ],
    "credits": "<p>French sentences from Tatoeba, <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>. Original human recordings are credited by line.</p><ul><li><a href=\"https://tatoeba.org/en/sentences/show/5960\">Bonjour, comment allez-vous ?</a> — text by TRANG. <a href=\"https://tatoeba.org/en/audio/download/334134\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/8741\">Je vais bien, merci. Et vous ?</a> — text by sacredceltic. <a href=\"https://tatoeba.org/en/audio/download/334147\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/10807\">Ça va, merci.</a> — text by sacredceltic. <a href=\"https://tatoeba.org/en/audio/download/334152\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/338111\">Comment vous appelez-vous ?</a> — text by shiboy. <a href=\"https://tatoeba.org/en/audio/download/334197\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/536091\">Je m&#x27;appelle Henri.</a> — text by nekouma. <a href=\"https://tatoeba.org/en/audio/download/334231\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/3605783\">Je m&#x27;appelle Pierre.</a> — text by masaragiovanni. <a href=\"https://tatoeba.org/en/audio/download/334380\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li></ul>"
  },
  {
    "id": "fr-directions",
    "title": "A postcard for home",
    "description": "You have a postcard and a stamp. Ask a passerby how to reach the nearest post office.",
    "location": "Strasbourg, France",
    "speaker": "Alex · Local resident",
    "role": "Visitor",
    "scenes": [
      {
        "title": "A postcard to send",
        "context": "You stop with your postcard in hand. A passerby notices you studying the map.",
        "lines": [
          {
            "id": "need-help",
            "text": "Puis-je vous aider ?",
            "en": "May I help you?"
          },
          {
            "id": "nearest-post-office",
            "text": "Où est le bureau de poste le plus proche ?",
            "en": "Where is the nearest post office?",
            "note": "Le bureau de poste means the post office. Le plus proche means the nearest."
          }
        ]
      },
      {
        "title": "At the corner",
        "context": "The passerby points down a side street. Check how far you need to walk.",
        "lines": [
          {
            "id": "turn-right",
            "text": "Tournez à droite s'il vous plait.",
            "en": "Turn right, please."
          },
          {
            "id": "is-it-nearby",
            "text": "C'est près d'ici ?",
            "en": "Is it near here?",
            "note": "Près d’ici means near here. Loin d’ici means far from here."
          }
        ]
      },
      {
        "title": "At the entrance",
        "context": "A few steps around the corner, the passerby points out the entrance.",
        "lines": [
          {
            "id": "right-here",
            "text": "C'est ici.",
            "en": "It’s here."
          },
          {
            "id": "many-thanks",
            "text": "Merci mille fois.",
            "en": "Thank you so much.",
            "note": "Merci means thank you. Mille fois literally means a thousand times."
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "Which place are you looking for?",
          "choices": [
            "A library",
            "A post office",
            "A station"
          ],
          "a": 1
        },
        {
          "q": "Which recording asks whether the place is close?",
          "audio": [
            "is-it-nearby",
            "turn-right",
            "many-thanks"
          ],
          "a": 0
        },
        {
          "q": "Which way does Alex tell you to turn?",
          "choices": [
            "Left",
            "Back",
            "Right"
          ],
          "a": 2
        }
      ],
      [
        {
          "q": "What does “le plus proche” mean?",
          "choices": [
            "The oldest",
            "The largest",
            "The nearest"
          ],
          "a": 2
        },
        {
          "q": "Which recording gives an instruction?",
          "audio": [
            "nearest-post-office",
            "turn-right",
            "is-it-nearby"
          ],
          "a": 1
        },
        {
          "q": "In “près d’ici”, what does “ici” refer to?",
          "choices": [
            "The place where you are speaking",
            "The visitor’s home",
            "The destination on the postcard"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Pourquoi le visiteur cherche-t-il un bureau de poste ?",
          "choices": [
            "Pour acheter un journal",
            "Pour envoyer une carte postale",
            "Pour rencontrer un guide"
          ],
          "a": 1
        },
        {
          "q": "Quelle réplique annonce que le visiteur est arrivé ?",
          "audio": [
            "right-here",
            "need-help",
            "turn-right"
          ],
          "a": 0
        },
        {
          "q": "Quel est le rôle de « Tournez » dans cette conversation ?",
          "choices": [
            "Décrire une habitude",
            "Raconter le trajet passé",
            "Indiquer la direction à prendre"
          ],
          "a": 2
        }
      ]
    ],
    "credits": "<p>French sentences from Tatoeba, <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>. Original human recordings are credited by line.</p><ul><li><a href=\"https://tatoeba.org/en/sentences/show/9656\">Puis-je vous aider ?</a> — text by zmoo. <a href=\"https://tatoeba.org/en/audio/download/2363\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Phoenix\">Phoenix</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/5783267\">Où est le bureau de poste le plus proche ?</a> — text by Aiji. <a href=\"https://tatoeba.org/en/audio/download/334637\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/181235\">Tournez à droite s&#x27;il vous plait.</a> — text by Romira. <a href=\"https://tatoeba.org/en/audio/download/12600\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Phoenix\">Phoenix</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/7414757\">C&#x27;est près d&#x27;ici ?</a> — text by lbdx. <a href=\"https://tatoeba.org/en/audio/download/1093628\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Adrien_FR\">Adrien_FR</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/6463063\">C&#x27;est ici.</a> — text by Aiji. <a href=\"https://tatoeba.org/en/audio/download/473101\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/vlecomte\">vlecomte</a>, <a href=\"https://creativecommons.org/licenses/by-sa/4.0/\">CC BY-SA 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/9637640\">Merci mille fois.</a> — text by felix63. <a href=\"https://tatoeba.org/en/audio/download/1092617\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Adrien_FR\">Adrien_FR</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li></ul>"
  },
  {
    "id": "fr-nearby",
    "title": "A local lunch spot",
    "description": "Ask a Bordeaux local where to eat. Find out what they like about the little restaurant around the corner.",
    "location": "Bordeaux, France",
    "speaker": "Lou · Local resident",
    "role": "Visitor",
    "scenes": [
      {
        "title": "Time for lunch",
        "context": "As the lunch crowd heads out, Lou checks whether you are hungry.",
        "lines": [
          {
            "id": "hungry-now",
            "text": "As-tu faim maintenant ?",
            "en": "Are you hungry now?"
          },
          {
            "id": "where-to-eat",
            "text": "Où allons-nous manger ?",
            "en": "Where shall we eat?",
            "note": "Où means where. Manger means to eat."
          }
        ]
      },
      {
        "title": "A favorite terrace",
        "context": "Lou gestures to a little restaurant with tables outside. Ask about the place.",
        "lines": [
          {
            "id": "restaurant-atmosphere",
            "text": "J'aime l'atmosphère de ce restaurant.",
            "en": "I like the atmosphere of this restaurant."
          },
          {
            "id": "come-here-often",
            "text": "Tu viens souvent ici ?",
            "en": "Do you come here often?",
            "note": "Souvent means often. Ici means here."
          }
        ]
      },
      {
        "title": "Finding a seat",
        "context": "Lou recognizes the people at the counter. You look around for an empty table.",
        "lines": [
          {
            "id": "eat-here-daily",
            "text": "Je mange ici tous les jours.",
            "en": "I eat here every day."
          },
          {
            "id": "free-seats",
            "text": "Y a-t-il des places libres ?",
            "en": "Are there any free seats?",
            "note": "Des places libres means available seats. Y a-t-il asks “Are there…?”"
          }
        ]
      }
    ],
    "quizzes": [
      [
        {
          "q": "What do you ask Lou to help decide?",
          "choices": [
            "Where to sleep",
            "Where to eat",
            "Which bus to take"
          ],
          "a": 1
        },
        {
          "q": "Which recording asks if any seats are free?",
          "audio": [
            "where-to-eat",
            "eat-here-daily",
            "free-seats"
          ],
          "a": 2
        },
        {
          "q": "What does Lou like about the restaurant?",
          "choices": [
            "Its atmosphere",
            "Its late hours",
            "Its prices"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "What does “tous les jours” tell you?",
          "choices": [
            "How far away the restaurant is",
            "How many tables there are",
            "How often Lou eats there"
          ],
          "a": 2
        },
        {
          "q": "Which recording asks about a habit?",
          "audio": [
            "restaurant-atmosphere",
            "come-here-often",
            "hungry-now"
          ],
          "a": 1
        },
        {
          "q": "In the question about seats, “libres” means…",
          "choices": [
            "Available",
            "Outdoors",
            "Reserved"
          ],
          "a": 0
        }
      ],
      [
        {
          "q": "Pourquoi Lou connaît-il bien ce restaurant ?",
          "choices": [
            "Il prépare les repas.",
            "Il y mange chaque jour.",
            "Il habite juste au-dessus."
          ],
          "a": 1
        },
        {
          "q": "Quelle réplique justifie le choix du restaurant par son ambiance ?",
          "audio": [
            "restaurant-atmosphere",
            "where-to-eat",
            "free-seats"
          ],
          "a": 0
        },
        {
          "q": "Que cherche à savoir le visiteur avec « Y a-t-il des places libres ? » ?",
          "choices": [
            "L’heure de fermeture",
            "Le prix du menu",
            "La possibilité de s’installer"
          ],
          "a": 2
        }
      ]
    ],
    "credits": "<p>French sentences from Tatoeba, <a href=\"https://creativecommons.org/licenses/by/2.0/fr/\">CC BY 2.0 FR</a>. Original human recordings are credited by line.</p><ul><li><a href=\"https://tatoeba.org/en/sentences/show/8549\">As-tu faim maintenant ?</a> — text by Sbgodin. <a href=\"https://tatoeba.org/en/audio/download/2273\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Phoenix\">Phoenix</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/430638\">Où allons-nous manger ?</a> — text by pasquet_fernando. <a href=\"https://tatoeba.org/en/audio/download/33822\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Phoenix\">Phoenix</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/6914931\">J&#x27;aime l&#x27;atmosphère de ce restaurant.</a> — text by Aiji. <a href=\"https://tatoeba.org/en/audio/download/653747\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/1317553\">Tu viens souvent ici ?</a> — text by Mutusen. <a href=\"https://tatoeba.org/en/audio/download/334293\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/2415916\">Je mange ici tous les jours.</a> — text by sacredceltic. <a href=\"https://tatoeba.org/en/audio/download/334341\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Aiji\">Aiji</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li><li><a href=\"https://tatoeba.org/en/sentences/show/438890\">Y a-t-il des places libres ?</a> — text by franzmimm. <a href=\"https://tatoeba.org/en/audio/download/34332\">Recording</a> by <a href=\"https://tatoeba.org/en/user/profile/Phoenix\">Phoenix</a>, <a href=\"https://creativecommons.org/licenses/by-nc/4.0/\">CC BY-NC 4.0</a>.</li></ul>"
  }
];
