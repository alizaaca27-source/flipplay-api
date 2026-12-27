// fallback-data.js - Dataset cadangan FlipPlay jika Jikan API offline / dibatasi jaringan
const fallbackAnimeData = [
  {
    mal_id: 52991,
    title: "Sousou no Frieren",
    title_english: "Frieren: Beyond Journey's End",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1015/138006l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1015/138006.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1015/138006l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg"
      }
    },
    type: "TV",
    episodes: 28,
    status: "Finished Airing",
    score: 9.32,
    year: 2023,
    synopsis: "The demon king has been defeated, and the victorious hero party returns home before disbanding. The four—mage Frieren, hero Himmel, priest Heiter, and warrior Eisen—reminisce over their decade-long journey as the moment to say goodbye arrives.",
    genres: [
      { mal_id: 2, name: "Adventure" },
      { mal_id: 8, name: "Drama" },
      { mal_id: 10, name: "Fantasy" }
    ],
    aura: ["Melancholy", "Binge Mode", "Chill Vibe"]
  },
  {
    mal_id: 5114,
    title: "Fullmetal Alchemist: Brotherhood",
    title_english: "Fullmetal Alchemist: Brotherhood",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1208/94745l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1208/94745.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1208/94745l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1208/94745.jpg"
      }
    },
    type: "TV",
    episodes: 64,
    status: "Finished Airing",
    score: 9.10,
    year: 2009,
    synopsis: "After a horrific alchemy experiment goes wrong in the Elric household, brothers Edward and Alphonse are left in a catastrophic new reality. Ignoring the alchemical restriction against human transmutation, the boys attempted to bring their recently deceased mother back to life.",
    genres: [
      { mal_id: 1, name: "Action" },
      { mal_id: 2, name: "Adventure" },
      { mal_id: 8, name: "Drama" },
      { mal_id: 10, name: "Fantasy" }
    ],
    aura: ["High Energy", "Binge Mode"]
  },
  {
    mal_id: 9253,
    title: "Steins;Gate",
    title_english: "Steins;Gate",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1935/127974l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1935/127974.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1935/127974l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1935/127974.jpg"
      }
    },
    type: "TV",
    episodes: 24,
    status: "Finished Airing",
    score: 9.07,
    year: 2011,
    synopsis: "Self-proclaimed mad scientist Rintarou Okabe rents out a room in an old building in Akihabara, where he indulges himself in his hobby of inventing prospective future gadgets with fellow lab members: Mayuri Shiina and Hashida Itaru.",
    genres: [
      { mal_id: 8, name: "Drama" },
      { mal_id: 24, name: "Sci-Fi" },
      { mal_id: 41, name: "Suspense" }
    ],
    aura: ["Melancholy", "Binge Mode"]
  },
  {
    mal_id: 51009,
    title: "Jujutsu Kaisen 2nd Season",
    title_english: "Jujutsu Kaisen Season 2",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1792/138022l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1792/138022.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1792/138022l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1792/138022.jpg"
      }
    },
    type: "TV",
    episodes: 23,
    status: "Finished Airing",
    score: 8.92,
    year: 2023,
    synopsis: "The year is 2006, and the halls of Jujutsu High echo with the boisterous banter of two inseparable prodigies: Satoru Gojo and Suguru Geto. Master Tengen has tasked them with protecting Riko Amanai, the Star Plasma Vessel.",
    genres: [
      { mal_id: 1, name: "Action" },
      { mal_id: 10, name: "Fantasy" }
    ],
    aura: ["High Energy", "Binge Mode"]
  },
  {
    mal_id: 16498,
    title: "Shingeki no Kyojin",
    title_english: "Attack on Titan",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/10/47347l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/10/47347.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/10/47347l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/10/47347.jpg"
      }
    },
    type: "TV",
    episodes: 25,
    status: "Finished Airing",
    score: 8.55,
    year: 2013,
    synopsis: "Centuries ago, mankind was slaughtered to near extinction by monstrous humanoid creatures called Titans, forcing humans to hide in fear behind enormous concentric walls. Eren Yeager vows to cleanse the earth of the giant Titans.",
    genres: [
      { mal_id: 1, name: "Action" },
      { mal_id: 8, name: "Drama" },
      { mal_id: 41, name: "Suspense" }
    ],
    aura: ["High Energy", "Melancholy", "Binge Mode"]
  },
  {
    mal_id: 50709,
    title: "Bocchi the Rock!",
    title_english: "Bocchi the Rock!",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1448/127956l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1448/127956.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1448/127956l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1448/127956.jpg"
      }
    },
    type: "TV",
    episodes: 12,
    status: "Finished Airing",
    score: 8.80,
    year: 2022,
    synopsis: "Yearning to make friends and perform live with a band, lonely and socially anxious Hitori 'Bocchi' Gotou devotes her time to playing the guitar. One fateful day, she meets drummer Nijika Ijichi, who invites her to join Kessoku Band.",
    genres: [
      { mal_id: 4, name: "Comedy" },
      { mal_id: 19, name: "Music" }
    ],
    aura: ["Chill Vibe", "High Energy"]
  },
  {
    mal_id: 32281,
    title: "Kimi no Na wa.",
    title_english: "Your Name.",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1915/93867l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1915/93867.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1915/93867l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1915/93867.jpg"
      }
    },
    type: "Movie",
    episodes: 1,
    status: "Finished Airing",
    score: 8.84,
    year: 2016,
    synopsis: "Mitsuha Miyamizu, a high school girl in the countryside, yearns to live the life of a boy in the bustling city of Tokyo. Meanwhile, Taki Tachibana lives a busy life as a student in Tokyo while dreaming of a girl in the mountains.",
    genres: [
      { mal_id: 8, name: "Drama" },
      { mal_id: 22, name: "Romance" },
      { mal_id: 37, name: "Supernatural" }
    ],
    aura: ["Melancholy"]
  },
  {
    mal_id: 11061,
    title: "Hunter x Hunter (2011)",
    title_english: "Hunter x Hunter",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1337/99013l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1337/99013.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1337/99013l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1337/99013.jpg"
      }
    },
    type: "TV",
    episodes: 148,
    status: "Finished Airing",
    score: 9.04,
    year: 2011,
    synopsis: "Hunters devote themselves to accomplishing hazardous tasks, all from traversing the world's uncharted territories to locating rare items and monsters. Gon Freecss embarks on a journey to take the Hunter Examination and find his father.",
    genres: [
      { mal_id: 1, name: "Action" },
      { mal_id: 2, name: "Adventure" },
      { mal_id: 10, name: "Fantasy" }
    ],
    aura: ["High Energy", "Binge Mode"]
  },
  {
    mal_id: 33352,
    title: "Violet Evergarden",
    title_english: "Violet Evergarden",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1795/95088l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1795/95088.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1795/95088l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1795/95088.jpg"
      }
    },
    type: "TV",
    episodes: 13,
    status: "Finished Airing",
    score: 8.68,
    year: 2018,
    synopsis: "The Great War finally came to an end after four long years of conflict. Violet Evergarden, a young girl formerly raised as a lethal soldier, starts work as an Auto Memory Doll to understand the meaning of 'I love you'.",
    genres: [
      { mal_id: 8, name: "Drama" },
      { mal_id: 10, name: "Fantasy" },
      { mal_id: 36, name: "Slice of Life" }
    ],
    aura: ["Melancholy", "Binge Mode"]
  },
  {
    mal_id: 21,
    title: "One Piece",
    title_english: "One Piece",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1244/138851l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1244/138851.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1244/138851l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1244/138851.jpg"
      }
    },
    type: "TV",
    episodes: 1100,
    status: "Currently Airing",
    score: 8.72,
    year: 1999,
    synopsis: "Gol D. Roger was known as the 'Pirate King', the strongest and most infamous being to have sailed the Grand Line. Monkey D. Luffy sets out on his quest to find the legendary One Piece treasure and become the next Pirate King.",
    genres: [
      { mal_id: 1, name: "Action" },
      { mal_id: 2, name: "Adventure" },
      { mal_id: 10, name: "Fantasy" }
    ],
    aura: ["High Energy", "Binge Mode"]
  },
  {
    mal_id: 50265,
    title: "Spy x Family",
    title_english: "SPY x FAMILY",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1440/121382l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1440/121382.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1440/121382l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1440/121382.jpg"
      }
    },
    type: "TV",
    episodes: 25,
    status: "Finished Airing",
    score: 8.50,
    year: 2022,
    synopsis: "Corrupt politicians, frenzied nationalists, and other warmongering forces constantly jeopardize the thin veneer of peace. Master spy 'Twilight' must create a fake family to infiltrate an elite political school.",
    genres: [
      { mal_id: 1, name: "Action" },
      { mal_id: 4, name: "Comedy" }
    ],
    aura: ["Chill Vibe", "High Energy", "Binge Mode"]
  },
  {
    mal_id: 1535,
    title: "Death Note",
    title_english: "Death Note",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1079/138100l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1079/138100.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1079/138100l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1079/138100.jpg"
      }
    },
    type: "TV",
    episodes: 37,
    status: "Finished Airing",
    score: 8.62,
    year: 2006,
    synopsis: "Brutal murders, petty thefts, and senseless violence pollute the human world. In contrast, the realm of death gods is a humdrum, unchanging gambling den. Ryuk drops his Death Note into the human world where high schooler Light Yagami finds it.",
    genres: [
      { mal_id: 37, name: "Supernatural" },
      { mal_id: 41, name: "Suspense" }
    ],
    aura: ["Melancholy", "Binge Mode"]
  },
  {
    mal_id: 34572,
    title: "Black Clover",
    title_english: "Black Clover",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/2/88336l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/2/88336.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/2/88336l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/2/88336.jpg"
      }
    },
    type: "TV",
    episodes: 170,
    status: "Finished Airing",
    score: 8.16,
    year: 2017,
    synopsis: "Asta and Yuno were abandoned at the same church on the same day. While Yuno is gifted with exceptional magical powers, Asta was the only one in the entire world without any magic, yet vows to become the Wizard King.",
    genres: [
      { mal_id: 1, name: "Action" },
      { mal_id: 4, name: "Comedy" },
      { mal_id: 10, name: "Fantasy" }
    ],
    aura: ["High Energy", "Binge Mode"]
  },
  {
    mal_id: 37779,
    title: "Yakusoku no Neverland",
    title_english: "The Promised Neverland",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1830/118653l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/1830/118653.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/1830/118653l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/1830/118653.jpg"
      }
    },
    type: "TV",
    episodes: 12,
    status: "Finished Airing",
    score: 8.51,
    year: 2019,
    synopsis: "Surrounded by a forest and a gated entrance, Grace Field House is inhabited by orphans happily living together as one big family. But Emma, Norman, and Ray uncover a horrific truth behind the seemingly loving orphanage.",
    genres: [
      { mal_id: 8, name: "Drama" },
      { mal_id: 41, name: "Suspense" }
    ],
    aura: ["Melancholy", "High Energy"]
  },
  {
    mal_id: 34798,
    title: "Yuru Camp△",
    title_english: "Laid-Back Camp",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/10/89874l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/10/89874.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/10/89874l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/10/89874.jpg"
      }
    },
    type: "TV",
    episodes: 12,
    status: "Finished Airing",
    score: 8.28,
    year: 2018,
    synopsis: "While the perfect getaway for most girls her age might be an extravagant vacation with loved ones, Rin Shima's ideal way of spending her days off is camping solo at the base of Mount Fuji. Soon she meets Nadeshiko Kagamihara.",
    genres: [
      { mal_id: 36, name: "Slice of Life" },
      { mal_id: 4, name: "Comedy" }
    ],
    aura: ["Chill Vibe"]
  },
  {
    mal_id: 4181,
    title: "Clannad: After Story",
    title_english: "Clannad: After Story",
    images: {
      webp: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/13/11029l.webp",
        image_url: "https://cdn.myanimelist.net/images/anime/13/11029.webp"
      },
      jpg: {
        large_image_url: "https://cdn.myanimelist.net/images/anime/13/11029l.jpg",
        image_url: "https://cdn.myanimelist.net/images/anime/13/11029.jpg"
      }
    },
    type: "TV",
    episodes: 24,
    status: "Finished Airing",
    score: 8.93,
    year: 2008,
    synopsis: "Clannad: After Story follows the emotional journey of Tomoya Okazaki and Nagisa Furukawa as they graduate high school and begin experiencing the sweet joys and poignant hardships of adulthood and family.",
    genres: [
      { mal_id: 8, name: "Drama" },
      { mal_id: 22, name: "Romance" }
    ],
    aura: ["Melancholy", "Binge Mode"]
  }
];
