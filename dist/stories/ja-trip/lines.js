export default {
  "title": "Ten days to Hawaii",
  "description": "Plan a Pacific crossing at a San Francisco cruise desk and pick a sailing to Hawaii.",
  "location": "San Francisco, USA",
  "speaker": "Travel agent",
  "role": "Traveler",
  "scenes": [
    {
      "title": "The brochure",
      "context": "At the cruise desk on the San Francisco waterfront, you unfold a brochure and point to the Hawaiian Islands.",
      "lines": [
        {
          "id": "tour-brochure",
          "text": "これがツアーのパンフレットです。",
          "en": "Here’s the tour brochure.",
          "reading": "Kore ga tsuā no panfuretto desu."
        },
        {
          "id": "hawaii-cruise",
          "text": "ハワイへのクルーズに興味があります。",
          "en": "I’m interested in a cruise to Hawaii.",
          "reading": "Hawai e no kurūzu ni kyōmi ga arimasu."
        }
      ]
    },
    {
      "title": "Across the Pacific",
      "context": "The travel agent traces the route from the bay to Hawaii. You turn the page to look for the fare.",
      "lines": [
        {
          "id": "ten-days",
          "text": "サンフランシスコから出て、10日間のクルーズです。",
          "en": "It’s a ten-day cruise leaving from San Francisco.",
          "reading": "San Furanshisuko kara dete, tōkakan no kurūzu desu."
        },
        {
          "id": "cruise-fare",
          "text": "このクルーズの料金は、いくらですか。",
          "en": "How much is this cruise?",
          "reading": "Kono kurūzu no ryōkin wa, ikura desu ka?"
        }
      ]
    },
    {
      "title": "Choose your sailing",
      "context": "Two fares appear on the calendar. The agent explains when the price changes, and you decide to book.",
      "lines": [
        {
          "id": "seasonal-price",
          "text": "2850ドルですが、6月15日から、9月15日の期間は、3050ドルです。",
          "en": "It costs $2,850, but from June 15 to September 15 it’s $3,050.",
          "reading": "Nisen happyaku gojū-doru desu ga, rokugatsu jūgonichi kara, kugatsu jūgonichi no kikan wa, sanzen gojū-doru desu."
        },
        {
          "id": "join-tour",
          "text": "このツアーに参加したいのですが。",
          "en": "I’d like to join this tour.",
          "reading": "Kono tsuā ni sanka shitai no desu ga."
        }
      ]
    }
  ],
  "quizzes": [
    [
      {
        "q": "Where does the traveler want to go?",
        "choices": [
          "Tokyo",
          "Hawaii",
          "San Francisco"
        ],
        "a": 1
      },
      {
        "q": "Which recording asks the price?",
        "audio": [
          "tour-brochure",
          "join-tour",
          "cruise-fare"
        ],
        "a": 2
      },
      {
        "q": "How long is the cruise?",
        "choices": [
          "Ten days",
          "One week",
          "Two days"
        ],
        "a": 0
      }
    ],
    [
      {
        "q": "What does 「興味があります」 tell the agent?",
        "choices": [
          "You want to cancel.",
          "You have a ticket.",
          "You are interested."
        ],
        "a": 2
      },
      {
        "q": "Which recording tells you the departure city?",
        "audio": [
          "ten-days",
          "seasonal-price",
          "hawaii-cruise"
        ],
        "a": 0
      },
      {
        "q": "Which fare applies on July 1 in this story?",
        "choices": [
          "$2,850",
          "$3,050",
          "$3,500"
        ],
        "a": 1
      }
    ],
    [
      {
        "q": "「サンフランシスコから出て」の「から」は何を示しますか。",
        "choices": [
          "料金の理由",
          "出発地",
          "旅の目的"
        ],
        "a": 1
      },
      {
        "q": "旅行者が申し込みの希望を伝えているのはどの音声ですか。",
        "audio": [
          "cruise-fare",
          "hawaii-cruise",
          "join-tour"
        ],
        "a": 2
      },
      {
        "q": "期間によって、料金にどんな違いがありますか。",
        "choices": [
          "6月15日から9月15日までは200ドル高い。",
          "9月15日を過ぎると200ドル高くなる。",
          "いつでも同じ料金である。"
        ],
        "a": 0
      }
    ]
  ],
  "credits": "<p>All six lines are recordings of the Japanese woman heard in the café lesson. They come from the University of Tokyo’s <a href=\"https://sites.google.com/site/shinnosuketakamichi/publication/jsut\">JSUT corpus</a> by Ryosuke Sonobe, Shinnosuke Takamichi and Hiroshi Saruwatari. Used for a personal learning site under the corpus terms. Travel1000 recording IDs in scene order are 0851, 0872, 0624, 0128, 0816 and 0064. The clips were trimmed, volume-adjusted and converted to MP3.</p><p>The Travel1000 text is adapted from the <a href=\"https://www2.nict.go.jp/astrec-att/member/mutiyama/jea/\">English–Japanese Translation Alignment Data</a> under <a href=\"https://creativecommons.org/licenses/by-sa/3.0/\">CC BY-SA 3.0</a>. The English glosses use the same license. Clip boundaries were checked against the <a href=\"https://github.com/r9y9/jsut-lab\">JSUT time-alignment labels</a>.</p>"
};
