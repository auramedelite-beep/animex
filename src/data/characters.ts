import { AnimeCard, ElementType, Rarity } from '../types/game';

export const RARITY_CONFIG: Record<
  Rarity,
  {
    labelAr: string;
    border: string;
    glow: string;
    badgeBg: string;
    text: string;
    rank: number;
    dropWeight: number;
  }
> = {
  Common: {
    labelAr: 'شائع',
    border: 'border-slate-400/60',
    glow: 'shadow-[0_0_16px_rgba(148,163,184,0.3)]',
    badgeBg: 'bg-slate-600/80',
    text: 'text-slate-200',
    rank: 1,
    dropWeight: 42,
  },
  Rare: {
    labelAr: 'نادر',
    border: 'border-sky-400/80',
    glow: 'shadow-[0_0_20px_rgba(56,189,248,0.45)]',
    badgeBg: 'bg-sky-600/85',
    text: 'text-sky-200',
    rank: 2,
    dropWeight: 28,
  },
  Epic: {
    labelAr: 'ملحمي',
    border: 'border-purple-400/85',
    glow: 'shadow-[0_0_24px_rgba(168,85,247,0.55)]',
    badgeBg: 'bg-purple-600/90',
    text: 'text-purple-200',
    rank: 3,
    dropWeight: 16,
  },
  Legendary: {
    labelAr: 'أسطوري',
    border: 'border-amber-400/90',
    glow: 'shadow-[0_0_28px_rgba(251,191,36,0.6)]',
    badgeBg: 'bg-amber-600/90',
    text: 'text-amber-200',
    rank: 4,
    dropWeight: 9,
  },
  Mythic: {
    labelAr: 'خرافي',
    border: 'border-rose-500/95',
    glow: 'shadow-[0_0_32px_rgba(244,63,94,0.7)]',
    badgeBg: 'bg-gradient-to-r from-rose-600 to-fuchsia-600',
    text: 'text-rose-200',
    rank: 5,
    dropWeight: 4,
  },
  Secret: {
    labelAr: 'سري',
    border: 'border-cyan-300',
    glow: 'shadow-[0_0_36px_rgba(34,211,238,0.85)]',
    badgeBg: 'bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500',
    text: 'text-cyan-100',
    rank: 6,
    dropWeight: 1,
  },
};

export const ELEMENT_CONFIG: Record<
  ElementType,
  { labelAr: string; color: string; beats: ElementType }
> = {
  Flame: { labelAr: 'نار', color: '#f97316', beats: 'Frost' },
  Frost: { labelAr: 'جليد', color: '#38bdf8', beats: 'Tempest' },
  Tempest: { labelAr: 'عاصفة', color: '#22d3ee', beats: 'Cyber' },
  Cyber: { labelAr: 'سيبراني', color: '#6366f1', beats: 'Spirit' },
  Spirit: { labelAr: 'روح', color: '#10b981', beats: 'Shadow' },
  Shadow: { labelAr: 'ظل', color: '#a855f7', beats: 'Celestial' },
  Celestial: { labelAr: 'سماوي', color: '#facc15', beats: 'Void' },
  Void: { labelAr: 'فراغ', color: '#ec4899', beats: 'Flame' },
};

export const STARTER_CARD_IDS = [
  'aot-jean',
  'aot-reiner',
  'bleach-rukia',
  'bleach-grimmjow',
  'db-bardock',
  'db-android18',
  'naruto-rocklee',
  'naruto-hinata',
  'op-nami',
  'op-usopp',
];

export const ANIME_SERIES = [
  'All',
  'Attack on Titan',
  'Bleach',
  'Dragon Ball',
  'Naruto',
  'One Piece',
  'Solo Leveling',
  'Hunter x Hunter',
  'Black Clover',
  'Demon Slayer',
] as const;

export const ANIME_CHARACTERS: AnimeCard[] = [
  {
    "id": "aot-annie",
    "name": "Annie Leonhart",
    "nameAr": "Annie Leonhart",
    "title": "Female Titan",
    "titleAr": "Female Titan",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-annie.jpg",
    "rarity": "Epic",
    "element": "Frost",
    "power": 136,
    "specialAbility": {
      "id": "aot-annie-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-armin",
    "name": "Armin Arlert",
    "nameAr": "Armin Arlert",
    "title": "Colossal Strategist",
    "titleAr": "Colossal Strategist",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-armin.jpg",
    "rarity": "Epic",
    "element": "Tempest",
    "power": 132,
    "specialAbility": {
      "id": "aot-armin-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-eren",
    "name": "Eren Jaeger",
    "nameAr": "Eren Jaeger",
    "title": "Founding Titan",
    "titleAr": "Founding Titan",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-eren.jpg",
    "rarity": "Legendary",
    "element": "Flame",
    "power": 153,
    "specialAbility": {
      "id": "aot-eren-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-floch",
    "name": "Floch Forster",
    "nameAr": "Floch Forster",
    "title": "Yeagerist Vanguard",
    "titleAr": "Yeagerist Vanguard",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-floch.jpg",
    "rarity": "Common",
    "element": "Flame",
    "power": 60,
    "specialAbility": {
      "id": "aot-floch-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-gluttonous",
    "name": "Gluttonous Titan",
    "nameAr": "Gluttonous Titan",
    "title": "Pure Titan",
    "titleAr": "Pure Titan",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-gluttonous.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 26,
    "specialAbility": {
      "id": "aot-gluttonous-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-grisha",
    "name": "Grisha Yeager",
    "nameAr": "Grisha Yeager",
    "title": "Attack Titan",
    "titleAr": "Attack Titan",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-grisha.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 116,
    "specialAbility": {
      "id": "aot-grisha-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-hange",
    "name": "Hange Zoe",
    "nameAr": "Hange Zoe",
    "title": "Scout Commander",
    "titleAr": "Scout Commander",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-hange.jpg",
    "rarity": "Rare",
    "element": "Cyber",
    "power": 107,
    "specialAbility": {
      "id": "aot-hange-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#6366f1",
      "eyeColor": "#6366f1",
      "accentColor": "#6366f1",
      "bgGradient": [
        "#161447",
        "#060712"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-kenny",
    "name": "Kenny Ackerman",
    "nameAr": "Kenny Ackerman",
    "title": "Kenny the Ripper",
    "titleAr": "Kenny the Ripper",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-kenny.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 126,
    "specialAbility": {
      "id": "aot-kenny-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-mikasa",
    "name": "Mikasa Ackerman",
    "nameAr": "Mikasa Ackerman",
    "title": "Ackerman Blade",
    "titleAr": "Ackerman Blade",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-mikasa.jpg",
    "rarity": "Legendary",
    "element": "Tempest",
    "power": 141,
    "specialAbility": {
      "id": "aot-mikasa-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-pieck",
    "name": "Pieck Finger",
    "nameAr": "Pieck Finger",
    "title": "Cart Titan",
    "titleAr": "Cart Titan",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-pieck.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 122,
    "specialAbility": {
      "id": "aot-pieck-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-zeke",
    "name": "Zeke Yeager",
    "nameAr": "Zeke Yeager",
    "title": "Beast Titan",
    "titleAr": "Beast Titan",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-zeke.jpg",
    "rarity": "Epic",
    "element": "Void",
    "power": 131,
    "specialAbility": {
      "id": "aot-zeke-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-levi",
    "name": "Levi Ackerman",
    "nameAr": "Levi Ackerman",
    "title": "Humanity's Strongest",
    "titleAr": "Humanity's Strongest",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-levi.jpg",
    "rarity": "Mythic",
    "element": "Tempest",
    "power": 152,
    "specialAbility": {
      "id": "aot-levi-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-erwin",
    "name": "Erwin Smith",
    "nameAr": "Erwin Smith",
    "title": "Scout Commander",
    "titleAr": "Scout Commander",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-erwin.jpg",
    "rarity": "Legendary",
    "element": "Celestial",
    "power": 123,
    "specialAbility": {
      "id": "aot-erwin-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-reiner",
    "name": "Reiner Braun",
    "nameAr": "Reiner Braun",
    "title": "Armored Titan",
    "titleAr": "Armored Titan",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-reiner.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 115,
    "specialAbility": {
      "id": "aot-reiner-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "aot-jean",
    "name": "Jean Kirstein",
    "nameAr": "Jean Kirstein",
    "title": "Scout Officer",
    "titleAr": "Scout Officer",
    "anime": "Attack on Titan",
    "imageUrl": "/characters/aot-jean.jpg",
    "rarity": "Common",
    "element": "Tempest",
    "power": 89,
    "specialAbility": {
      "id": "aot-jean-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-askin",
    "name": "Askin Nakk Le Vaar",
    "nameAr": "Askin Nakk Le Vaar",
    "title": "The Deathdealing",
    "titleAr": "The Deathdealing",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-askin.jpg",
    "rarity": "Epic",
    "element": "Void",
    "power": 153,
    "specialAbility": {
      "id": "bleach-askin-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-bambietta",
    "name": "Bambietta Basterbine",
    "nameAr": "Bambietta Basterbine",
    "title": "The Explode",
    "titleAr": "The Explode",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-bambietta.jpg",
    "rarity": "Rare",
    "element": "Flame",
    "power": 125,
    "specialAbility": {
      "id": "bleach-bambietta-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-gerard",
    "name": "Gerard Valkyrie",
    "nameAr": "Gerard Valkyrie",
    "title": "The Miracle",
    "titleAr": "The Miracle",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-gerard.jpg",
    "rarity": "Legendary",
    "element": "Celestial",
    "power": 159,
    "specialAbility": {
      "id": "bleach-gerard-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-gremmy",
    "name": "Gremmy Thoumeaux",
    "nameAr": "Gremmy Thoumeaux",
    "title": "The Visionary",
    "titleAr": "The Visionary",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-gremmy.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 153,
    "specialAbility": {
      "id": "bleach-gremmy-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-toshiro",
    "name": "Toshiro Hitsugaya",
    "nameAr": "Toshiro Hitsugaya",
    "title": "10th Division Captain",
    "titleAr": "10th Division Captain",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-toshiro.jpg",
    "rarity": "Epic",
    "element": "Frost",
    "power": 150,
    "specialAbility": {
      "id": "bleach-toshiro-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "element_dominance",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-ichibe",
    "name": "Ichibe Hyosube",
    "nameAr": "Ichibe Hyosube",
    "title": "Monk of Ink",
    "titleAr": "Monk of Ink",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-ichibe.jpg",
    "rarity": "Mythic",
    "element": "Shadow",
    "power": 178,
    "specialAbility": {
      "id": "bleach-ichibe-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "nullify_ability",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-jugram",
    "name": "Jugram Haschwalth",
    "nameAr": "Jugram Haschwalth",
    "title": "The Balance",
    "titleAr": "The Balance",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-jugram.jpg",
    "rarity": "Legendary",
    "element": "Celestial",
    "power": 167,
    "specialAbility": {
      "id": "bleach-jugram-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-kenpachi",
    "name": "Kenpachi Zaraki",
    "nameAr": "Kenpachi Zaraki",
    "title": "11th Division Beast",
    "titleAr": "11th Division Beast",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-kenpachi.jpg",
    "rarity": "Mythic",
    "element": "Flame",
    "power": 160,
    "specialAbility": {
      "id": "bleach-kenpachi-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-kyoraku",
    "name": "Shunsui Kyoraku",
    "nameAr": "Shunsui Kyoraku",
    "title": "Captain Commander",
    "titleAr": "Captain Commander",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-kyoraku.jpg",
    "rarity": "Legendary",
    "element": "Shadow",
    "power": 163,
    "specialAbility": {
      "id": "bleach-kyoraku-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-lille",
    "name": "Lille Barro",
    "nameAr": "Lille Barro",
    "title": "The X-Axis",
    "titleAr": "The X-Axis",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-lille.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 156,
    "specialAbility": {
      "id": "bleach-lille-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-nemu",
    "name": "Nemu Kurotsuchi",
    "nameAr": "Nemu Kurotsuchi",
    "title": "Modified Soul",
    "titleAr": "Modified Soul",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-nemu.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 117,
    "specialAbility": {
      "id": "bleach-nemu-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#6366f1",
      "eyeColor": "#6366f1",
      "accentColor": "#6366f1",
      "bgGradient": [
        "#161447",
        "#060712"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-oetsu",
    "name": "Oetsu Nimaiya",
    "nameAr": "Oetsu Nimaiya",
    "title": "Blade God",
    "titleAr": "Blade God",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-oetsu.jpg",
    "rarity": "Legendary",
    "element": "Tempest",
    "power": 165,
    "specialAbility": {
      "id": "bleach-oetsu-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-pernida",
    "name": "Pernida Parnkgjas",
    "nameAr": "Pernida Parnkgjas",
    "title": "The Compulsory",
    "titleAr": "The Compulsory",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-pernida.jpg",
    "rarity": "Epic",
    "element": "Void",
    "power": 147,
    "specialAbility": {
      "id": "bleach-pernida-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-unohana",
    "name": "Retsu Unohana",
    "nameAr": "Retsu Unohana",
    "title": "First Kenpachi",
    "titleAr": "First Kenpachi",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-unohana.jpg",
    "rarity": "Legendary",
    "element": "Shadow",
    "power": 165,
    "specialAbility": {
      "id": "bleach-unohana-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-senjumaru",
    "name": "Senjumaru Shutara",
    "nameAr": "Senjumaru Shutara",
    "title": "Great Weave Guard",
    "titleAr": "Great Weave Guard",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-senjumaru.jpg",
    "rarity": "Legendary",
    "element": "Spirit",
    "power": 164,
    "specialAbility": {
      "id": "bleach-senjumaru-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-soifon",
    "name": "Soi Fon",
    "nameAr": "Soi Fon",
    "title": "Stealth Commander",
    "titleAr": "Stealth Commander",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-soifon.jpg",
    "rarity": "Rare",
    "element": "Tempest",
    "power": 133,
    "specialAbility": {
      "id": "bleach-soifon-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-harribel",
    "name": "Tier Harribel",
    "nameAr": "Tier Harribel",
    "title": "Tercera Espada",
    "titleAr": "Tercera Espada",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-harribel.jpg",
    "rarity": "Rare",
    "element": "Frost",
    "power": 138,
    "specialAbility": {
      "id": "bleach-harribel-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "element_dominance",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-uryu",
    "name": "Uryu Ishida",
    "nameAr": "Uryu Ishida",
    "title": "The Antithesis",
    "titleAr": "The Antithesis",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-uryu.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 156,
    "specialAbility": {
      "id": "bleach-uryu-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-chad",
    "name": "Yasutora Sado",
    "nameAr": "Yasutora Sado",
    "title": "Brazo Derecha",
    "titleAr": "Brazo Derecha",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-chad.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 98,
    "specialAbility": {
      "id": "bleach-chad-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-yhwach",
    "name": "Yhwach",
    "nameAr": "Yhwach",
    "title": "The Almighty",
    "titleAr": "The Almighty",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-yhwach.jpg",
    "rarity": "Secret",
    "element": "Void",
    "power": 188,
    "specialAbility": {
      "id": "bleach-yhwach-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "nullify_ability",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-yoruichi",
    "name": "Yoruichi Shihoin",
    "nameAr": "Yoruichi Shihoin",
    "title": "Flash Goddess",
    "titleAr": "Flash Goddess",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-yoruichi.jpg",
    "rarity": "Epic",
    "element": "Tempest",
    "power": 152,
    "specialAbility": {
      "id": "bleach-yoruichi-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-aizen",
    "name": "Sosuke Aizen",
    "nameAr": "Sosuke Aizen",
    "title": "Kyoka Suigetsu",
    "titleAr": "Kyoka Suigetsu",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-aizen.jpg",
    "rarity": "Secret",
    "element": "Void",
    "power": 189,
    "specialAbility": {
      "id": "bleach-aizen-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-ichigo",
    "name": "Ichigo Kurosaki",
    "nameAr": "Ichigo Kurosaki",
    "title": "True Bankai",
    "titleAr": "True Bankai",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-ichigo.jpg",
    "rarity": "Mythic",
    "element": "Shadow",
    "power": 175,
    "specialAbility": {
      "id": "bleach-ichigo-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-byakuya",
    "name": "Byakuya Kuchiki",
    "nameAr": "Byakuya Kuchiki",
    "title": "Senbonzakura",
    "titleAr": "Senbonzakura",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-byakuya.jpg",
    "rarity": "Epic",
    "element": "Spirit",
    "power": 155,
    "specialAbility": {
      "id": "bleach-byakuya-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-grimmjow",
    "name": "Grimmjow Jaegerjaquez",
    "nameAr": "Grimmjow Jaegerjaquez",
    "title": "Sexta Espada",
    "titleAr": "Sexta Espada",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-grimmjow.jpg",
    "rarity": "Rare",
    "element": "Tempest",
    "power": 133,
    "specialAbility": {
      "id": "bleach-grimmjow-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-starrk",
    "name": "Coyote Starrk",
    "nameAr": "Coyote Starrk",
    "title": "Primera Espada",
    "titleAr": "Primera Espada",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-starrk.jpg",
    "rarity": "Epic",
    "element": "Void",
    "power": 152,
    "specialAbility": {
      "id": "bleach-starrk-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-hisagi",
    "name": "Shuhei Hisagi",
    "nameAr": "Shuhei Hisagi",
    "title": "Kazeshini",
    "titleAr": "Kazeshini",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-hisagi.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 111,
    "specialAbility": {
      "id": "bleach-hisagi-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-urahara",
    "name": "Kisuke Urahara",
    "nameAr": "Kisuke Urahara",
    "title": "Master Strategist",
    "titleAr": "Master Strategist",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-urahara.jpg",
    "rarity": "Legendary",
    "element": "Spirit",
    "power": 161,
    "specialAbility": {
      "id": "bleach-urahara-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-rukia",
    "name": "Rukia Kuchiki",
    "nameAr": "Rukia Kuchiki",
    "title": "Hakka no Togame",
    "titleAr": "Hakka no Togame",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-rukia.jpg",
    "rarity": "Rare",
    "element": "Frost",
    "power": 135,
    "specialAbility": {
      "id": "bleach-rukia-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "element_dominance",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-yamamoto",
    "name": "Genryusai Yamamoto",
    "nameAr": "Genryusai Yamamoto",
    "title": "Ryujin Jakka",
    "titleAr": "Ryujin Jakka",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-yamamoto.jpg",
    "rarity": "Mythic",
    "element": "Flame",
    "power": 176,
    "specialAbility": {
      "id": "bleach-yamamoto-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "element_dominance",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "bleach-gin",
    "name": "Gin Ichimaru",
    "nameAr": "Gin Ichimaru",
    "title": "Kamishini no Yari",
    "titleAr": "Kamishini no Yari",
    "anime": "Bleach",
    "imageUrl": "/characters/bleach-gin.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 150,
    "specialAbility": {
      "id": "bleach-gin-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-android17",
    "name": "Android 17",
    "nameAr": "Android 17",
    "title": "Infinite Energy",
    "titleAr": "Infinite Energy",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-android17.jpg",
    "rarity": "Epic",
    "element": "Cyber",
    "power": 156,
    "specialAbility": {
      "id": "db-android17-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#6366f1",
      "eyeColor": "#6366f1",
      "accentColor": "#6366f1",
      "bgGradient": [
        "#161447",
        "#060712"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-android18",
    "name": "Android 18",
    "nameAr": "Android 18",
    "title": "Cyber Striker",
    "titleAr": "Cyber Striker",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-android18.jpg",
    "rarity": "Rare",
    "element": "Cyber",
    "power": 138,
    "specialAbility": {
      "id": "db-android18-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#6366f1",
      "eyeColor": "#6366f1",
      "accentColor": "#6366f1",
      "bgGradient": [
        "#161447",
        "#060712"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-babidi",
    "name": "Babidi",
    "nameAr": "Babidi",
    "title": "Majin Sorcerer",
    "titleAr": "Majin Sorcerer",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-babidi.jpg",
    "rarity": "Common",
    "element": "Void",
    "power": 60,
    "specialAbility": {
      "id": "db-babidi-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-bardock",
    "name": "Bardock",
    "nameAr": "Bardock",
    "title": "Lone Saiyan",
    "titleAr": "Lone Saiyan",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-bardock.jpg",
    "rarity": "Rare",
    "element": "Flame",
    "power": 122,
    "specialAbility": {
      "id": "db-bardock-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-broly",
    "name": "Broly",
    "nameAr": "Broly",
    "title": "Legendary Super Saiyan",
    "titleAr": "Legendary Super Saiyan",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-broly.jpg",
    "rarity": "Mythic",
    "element": "Flame",
    "power": 160,
    "specialAbility": {
      "id": "db-broly-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-bulma",
    "name": "Bulma",
    "nameAr": "Bulma",
    "title": "Capsule Genius",
    "titleAr": "Capsule Genius",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-bulma.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 10,
    "specialAbility": {
      "id": "db-bulma-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#6366f1",
      "eyeColor": "#6366f1",
      "accentColor": "#6366f1",
      "bgGradient": [
        "#161447",
        "#060712"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-piccolo",
    "name": "Piccolo",
    "nameAr": "Piccolo",
    "title": "Orange Namekian",
    "titleAr": "Orange Namekian",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-piccolo.jpg",
    "rarity": "Epic",
    "element": "Spirit",
    "power": 161,
    "specialAbility": {
      "id": "db-piccolo-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-trunks",
    "name": "Future Trunks",
    "nameAr": "Future Trunks",
    "title": "Sword of Hope",
    "titleAr": "Sword of Hope",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-trunks.jpg",
    "rarity": "Epic",
    "element": "Tempest",
    "power": 153,
    "specialAbility": {
      "id": "db-trunks-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-jiren",
    "name": "Jiren",
    "nameAr": "Jiren",
    "title": "Pride Trooper",
    "titleAr": "Pride Trooper",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-jiren.jpg",
    "rarity": "Mythic",
    "element": "Flame",
    "power": 176,
    "specialAbility": {
      "id": "db-jiren-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-grandpriest",
    "name": "Grand Priest",
    "nameAr": "Grand Priest",
    "title": "Supreme Angel",
    "titleAr": "Supreme Angel",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-grandpriest.jpg",
    "rarity": "Secret",
    "element": "Celestial",
    "power": 196,
    "specialAbility": {
      "id": "db-grandpriest-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "nullify_ability",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-zamasu",
    "name": "Zamasu",
    "nameAr": "Zamasu",
    "title": "Immortal Kai",
    "titleAr": "Immortal Kai",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-zamasu.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 157,
    "specialAbility": {
      "id": "db-zamasu-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-zeno",
    "name": "Zeno",
    "nameAr": "Zeno",
    "title": "Omni-King",
    "titleAr": "Omni-King",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-zeno.jpg",
    "rarity": "Secret",
    "element": "Celestial",
    "power": 174,
    "specialAbility": {
      "id": "db-zeno-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "nullify_ability",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-cell",
    "name": "Perfect Cell",
    "nameAr": "Perfect Cell",
    "title": "Bio-Android",
    "titleAr": "Bio-Android",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-cell.jpg",
    "rarity": "Legendary",
    "element": "Cyber",
    "power": 158,
    "specialAbility": {
      "id": "db-cell-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#6366f1",
      "eyeColor": "#6366f1",
      "accentColor": "#6366f1",
      "bgGradient": [
        "#161447",
        "#060712"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-gas",
    "name": "Gas",
    "nameAr": "Gas",
    "title": "Heeter Enforcer",
    "titleAr": "Heeter Enforcer",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-gas.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 164,
    "specialAbility": {
      "id": "db-gas-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-granolah",
    "name": "Granolah",
    "nameAr": "Granolah",
    "title": "Cerealian Sniper",
    "titleAr": "Cerealian Sniper",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-granolah.jpg",
    "rarity": "Legendary",
    "element": "Tempest",
    "power": 168,
    "specialAbility": {
      "id": "db-granolah-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-gotenks",
    "name": "Gotenks",
    "nameAr": "Gotenks",
    "title": "Fusion Warrior",
    "titleAr": "Fusion Warrior",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-gotenks.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 130,
    "specialAbility": {
      "id": "db-gotenks-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-gogeta",
    "name": "Gogeta",
    "nameAr": "Gogeta",
    "title": "Ultimate Fusion",
    "titleAr": "Ultimate Fusion",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-gogeta.jpg",
    "rarity": "Secret",
    "element": "Celestial",
    "power": 186,
    "specialAbility": {
      "id": "db-gogeta-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-gokublack",
    "name": "Goku Black",
    "nameAr": "Goku Black",
    "title": "Super Saiyan Rosé",
    "titleAr": "Super Saiyan Rosé",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-gokublack.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 163,
    "specialAbility": {
      "id": "db-gokublack-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "element_dominance",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-goku",
    "name": "Son Goku",
    "nameAr": "Son Goku",
    "title": "Ultra Instinct",
    "titleAr": "Ultra Instinct",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-goku.jpg",
    "rarity": "Mythic",
    "element": "Celestial",
    "power": 178,
    "specialAbility": {
      "id": "db-goku-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-gohan",
    "name": "Son Gohan",
    "nameAr": "Son Gohan",
    "title": "Beast Gohan",
    "titleAr": "Beast Gohan",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-gohan.jpg",
    "rarity": "Legendary",
    "element": "Spirit",
    "power": 174,
    "specialAbility": {
      "id": "db-gohan-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-frieza",
    "name": "Frieza",
    "nameAr": "Frieza",
    "title": "Black Frieza",
    "titleAr": "Black Frieza",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-frieza.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 176,
    "specialAbility": {
      "id": "db-frieza-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-vegeta",
    "name": "Vegeta",
    "nameAr": "Vegeta",
    "title": "Ultra Ego",
    "titleAr": "Ultra Ego",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-vegeta.jpg",
    "rarity": "Mythic",
    "element": "Flame",
    "power": 181,
    "specialAbility": {
      "id": "db-vegeta-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-kingkai",
    "name": "King Kai",
    "nameAr": "King Kai",
    "title": "Northern Kai",
    "titleAr": "Northern Kai",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-kingkai.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 71,
    "specialAbility": {
      "id": "db-kingkai-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-kidbuu",
    "name": "Kid Buu",
    "nameAr": "Kid Buu",
    "title": "Pure Chaos",
    "titleAr": "Pure Chaos",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-kidbuu.jpg",
    "rarity": "Epic",
    "element": "Void",
    "power": 139,
    "specialAbility": {
      "id": "db-kidbuu-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-kefla",
    "name": "Kefla",
    "nameAr": "Kefla",
    "title": "Universe 6 Fusion",
    "titleAr": "Universe 6 Fusion",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-kefla.jpg",
    "rarity": "Epic",
    "element": "Tempest",
    "power": 150,
    "specialAbility": {
      "id": "db-kefla-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-popo",
    "name": "Mr. Popo",
    "nameAr": "Mr. Popo",
    "title": "Lookout Guardian",
    "titleAr": "Lookout Guardian",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-popo.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 65,
    "specialAbility": {
      "id": "db-popo-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-moro",
    "name": "Moro",
    "nameAr": "Moro",
    "title": "Planet Eater",
    "titleAr": "Planet Eater",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-moro.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 173,
    "specialAbility": {
      "id": "db-moro-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-merus",
    "name": "Merus",
    "nameAr": "Merus",
    "title": "Galactic Angel",
    "titleAr": "Galactic Angel",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-merus.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 163,
    "specialAbility": {
      "id": "db-merus-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-hit",
    "name": "Hit",
    "nameAr": "Hit",
    "title": "Time-Skip Assassin",
    "titleAr": "Time-Skip Assassin",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-hit.jpg",
    "rarity": "Legendary",
    "element": "Shadow",
    "power": 166,
    "specialAbility": {
      "id": "db-hit-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-whis",
    "name": "Whis",
    "nameAr": "Whis",
    "title": "Angel Attendant",
    "titleAr": "Angel Attendant",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-whis.jpg",
    "rarity": "Mythic",
    "element": "Celestial",
    "power": 190,
    "specialAbility": {
      "id": "db-whis-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "db-yajirobe",
    "name": "Yajirobe",
    "nameAr": "Yajirobe",
    "title": "Ronin Survivor",
    "titleAr": "Ronin Survivor",
    "anime": "Dragon Ball",
    "imageUrl": "/characters/db-yajirobe.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 28,
    "specialAbility": {
      "id": "db-yajirobe-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-asuma",
    "name": "Asuma Sarutobi",
    "nameAr": "Asuma Sarutobi",
    "title": "Wind Blade",
    "titleAr": "Wind Blade",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-asuma.jpg",
    "rarity": "Common",
    "element": "Flame",
    "power": 107,
    "specialAbility": {
      "id": "naruto-asuma-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "element_dominance",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-obito",
    "name": "Obito Uchiha",
    "nameAr": "Obito Uchiha",
    "title": "Kamui Phantom",
    "titleAr": "Kamui Phantom",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-obito.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 165,
    "specialAbility": {
      "id": "naruto-obito-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-orochimaru",
    "name": "Orochimaru",
    "nameAr": "Orochimaru",
    "title": "Immortal Sannin",
    "titleAr": "Immortal Sannin",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-orochimaru.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 154,
    "specialAbility": {
      "id": "naruto-orochimaru-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-itachi",
    "name": "Itachi Uchiha",
    "nameAr": "Itachi Uchiha",
    "title": "Tsukuyomi Master",
    "titleAr": "Tsukuyomi Master",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-itachi.jpg",
    "rarity": "Mythic",
    "element": "Flame",
    "power": 163,
    "specialAbility": {
      "id": "naruto-itachi-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-ino",
    "name": "Ino Yamanaka",
    "nameAr": "Ino Yamanaka",
    "title": "Mind Transfer",
    "titleAr": "Mind Transfer",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-ino.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 78,
    "specialAbility": {
      "id": "naruto-ino-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-pain",
    "name": "Pain",
    "nameAr": "Pain",
    "title": "Six Paths of Pain",
    "titleAr": "Six Paths of Pain",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-pain.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 165,
    "specialAbility": {
      "id": "naruto-pain-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "nullify_ability",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-bee",
    "name": "Killer Bee",
    "nameAr": "Killer Bee",
    "title": "Eight-Tails Jinchuriki",
    "titleAr": "Eight-Tails Jinchuriki",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-bee.jpg",
    "rarity": "Epic",
    "element": "Tempest",
    "power": 151,
    "specialAbility": {
      "id": "naruto-bee-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-tsunade",
    "name": "Tsunade",
    "nameAr": "Tsunade",
    "title": "Fifth Hokage",
    "titleAr": "Fifth Hokage",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-tsunade.jpg",
    "rarity": "Epic",
    "element": "Spirit",
    "power": 150,
    "specialAbility": {
      "id": "naruto-tsunade-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-tenten",
    "name": "Tenten",
    "nameAr": "Tenten",
    "title": "Weapon Master",
    "titleAr": "Weapon Master",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-tenten.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 80,
    "specialAbility": {
      "id": "naruto-tenten-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#6366f1",
      "eyeColor": "#6366f1",
      "accentColor": "#6366f1",
      "bgGradient": [
        "#161447",
        "#060712"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-tobirama",
    "name": "Tobirama Senju",
    "nameAr": "Tobirama Senju",
    "title": "Second Hokage",
    "titleAr": "Second Hokage",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-tobirama.jpg",
    "rarity": "Legendary",
    "element": "Frost",
    "power": 165,
    "specialAbility": {
      "id": "naruto-tobirama-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-jiraiya",
    "name": "Jiraiya",
    "nameAr": "Jiraiya",
    "title": "Toad Sage",
    "titleAr": "Toad Sage",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-jiraiya.jpg",
    "rarity": "Legendary",
    "element": "Flame",
    "power": 157,
    "specialAbility": {
      "id": "naruto-jiraiya-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-danzo",
    "name": "Danzo Shimura",
    "nameAr": "Danzo Shimura",
    "title": "Root Commander",
    "titleAr": "Root Commander",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-danzo.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 131,
    "specialAbility": {
      "id": "naruto-danzo-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-rocklee",
    "name": "Rock Lee",
    "nameAr": "Rock Lee",
    "title": "Eight Gates Youth",
    "titleAr": "Eight Gates Youth",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-rocklee.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 118,
    "specialAbility": {
      "id": "naruto-rocklee-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-rin",
    "name": "Rin Nohara",
    "nameAr": "Rin Nohara",
    "title": "Medical Ninja",
    "titleAr": "Medical Ninja",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-rin.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 64,
    "specialAbility": {
      "id": "naruto-rin-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-zabuza",
    "name": "Zabuza Momochi",
    "nameAr": "Zabuza Momochi",
    "title": "Demon of the Mist",
    "titleAr": "Demon of the Mist",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-zabuza.jpg",
    "rarity": "Rare",
    "element": "Frost",
    "power": 120,
    "specialAbility": {
      "id": "naruto-zabuza-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-zetsu",
    "name": "Zetsu",
    "nameAr": "Zetsu",
    "title": "Shadow Spy",
    "titleAr": "Shadow Spy",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-zetsu.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 95,
    "specialAbility": {
      "id": "naruto-zetsu-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-sasuke",
    "name": "Sasuke Uchiha",
    "nameAr": "Sasuke Uchiha",
    "title": "Rinnegan Avenger",
    "titleAr": "Rinnegan Avenger",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-sasuke.jpg",
    "rarity": "Mythic",
    "element": "Tempest",
    "power": 177,
    "specialAbility": {
      "id": "naruto-sasuke-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-sasori",
    "name": "Sasori",
    "nameAr": "Sasori",
    "title": "Red Sand Puppeteer",
    "titleAr": "Red Sand Puppeteer",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-sasori.jpg",
    "rarity": "Rare",
    "element": "Cyber",
    "power": 131,
    "specialAbility": {
      "id": "naruto-sasori-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#6366f1",
      "eyeColor": "#6366f1",
      "accentColor": "#6366f1",
      "bgGradient": [
        "#161447",
        "#060712"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-sakura",
    "name": "Sakura Haruno",
    "nameAr": "Sakura Haruno",
    "title": "Byakugou Striker",
    "titleAr": "Byakugou Striker",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-sakura.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 136,
    "specialAbility": {
      "id": "naruto-sakura-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-sai",
    "name": "Sai",
    "nameAr": "Sai",
    "title": "Ink Beast Artist",
    "titleAr": "Ink Beast Artist",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-sai.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 99,
    "specialAbility": {
      "id": "naruto-sai-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-shikamaru",
    "name": "Shikamaru Nara",
    "nameAr": "Shikamaru Nara",
    "title": "Shadow Strategist",
    "titleAr": "Shadow Strategist",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-shikamaru.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 115,
    "specialAbility": {
      "id": "naruto-shikamaru-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-gaara",
    "name": "Gaara",
    "nameAr": "Gaara",
    "title": "Fifth Kazekage",
    "titleAr": "Fifth Kazekage",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-gaara.jpg",
    "rarity": "Epic",
    "element": "Spirit",
    "power": 150,
    "specialAbility": {
      "id": "naruto-gaara-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-kabuto",
    "name": "Kabuto Yakushi",
    "nameAr": "Kabuto Yakushi",
    "title": "Dragon Sage",
    "titleAr": "Dragon Sage",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-kabuto.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 148,
    "specialAbility": {
      "id": "naruto-kabuto-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-kaguya",
    "name": "Kaguya Otsutsuki",
    "nameAr": "Kaguya Otsutsuki",
    "title": "Progenitor of Chakra",
    "titleAr": "Progenitor of Chakra",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-kaguya.jpg",
    "rarity": "Secret",
    "element": "Celestial",
    "power": 175,
    "specialAbility": {
      "id": "naruto-kaguya-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "nullify_ability",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-kakashi",
    "name": "Kakashi Hatake",
    "nameAr": "Kakashi Hatake",
    "title": "Copy Ninja",
    "titleAr": "Copy Ninja",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-kakashi.jpg",
    "rarity": "Legendary",
    "element": "Tempest",
    "power": 155,
    "specialAbility": {
      "id": "naruto-kakashi-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-konan",
    "name": "Konan",
    "nameAr": "Konan",
    "title": "Paper Angel",
    "titleAr": "Paper Angel",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-konan.jpg",
    "rarity": "Rare",
    "element": "Celestial",
    "power": 132,
    "specialAbility": {
      "id": "naruto-konan-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-madara",
    "name": "Madara Uchiha",
    "nameAr": "Madara Uchiha",
    "title": "Ghost of the Uchiha",
    "titleAr": "Ghost of the Uchiha",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-madara.jpg",
    "rarity": "Secret",
    "element": "Flame",
    "power": 183,
    "specialAbility": {
      "id": "naruto-madara-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-guy",
    "name": "Might Guy",
    "nameAr": "Might Guy",
    "title": "Night Guy",
    "titleAr": "Night Guy",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-guy.jpg",
    "rarity": "Legendary",
    "element": "Flame",
    "power": 146,
    "specialAbility": {
      "id": "naruto-guy-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-minato",
    "name": "Minato Namikaze",
    "nameAr": "Minato Namikaze",
    "title": "Yellow Flash",
    "titleAr": "Yellow Flash",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-minato.jpg",
    "rarity": "Mythic",
    "element": "Tempest",
    "power": 167,
    "specialAbility": {
      "id": "naruto-minato-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-naruto",
    "name": "Naruto Uzumaki",
    "nameAr": "Naruto Uzumaki",
    "title": "Seventh Hokage",
    "titleAr": "Seventh Hokage",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-naruto.jpg",
    "rarity": "Mythic",
    "element": "Celestial",
    "power": 176,
    "specialAbility": {
      "id": "naruto-naruto-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-neji",
    "name": "Neji Hyuga",
    "nameAr": "Neji Hyuga",
    "title": "Byakugan Prodigy",
    "titleAr": "Byakugan Prodigy",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-neji.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 126,
    "specialAbility": {
      "id": "naruto-neji-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-hashirama",
    "name": "Hashirama Senju",
    "nameAr": "Hashirama Senju",
    "title": "God of Shinobi",
    "titleAr": "God of Shinobi",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-hashirama.jpg",
    "rarity": "Mythic",
    "element": "Spirit",
    "power": 173,
    "specialAbility": {
      "id": "naruto-hashirama-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-kisame",
    "name": "Kisame Hoshigaki",
    "nameAr": "Kisame Hoshigaki",
    "title": "Tailless Tailed Beast",
    "titleAr": "Tailless Tailed Beast",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-kisame.jpg",
    "rarity": "Epic",
    "element": "Frost",
    "power": 146,
    "specialAbility": {
      "id": "naruto-kisame-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-hidan",
    "name": "Hidan",
    "nameAr": "Hidan",
    "title": "Immortal Ritualist",
    "titleAr": "Immortal Ritualist",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-hidan.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 112,
    "specialAbility": {
      "id": "naruto-hidan-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-hinata",
    "name": "Hinata Hyuga",
    "nameAr": "Hinata Hyuga",
    "title": "Gentle Step",
    "titleAr": "Gentle Step",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-hinata.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 109,
    "specialAbility": {
      "id": "naruto-hinata-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "naruto-yamato",
    "name": "Yamato",
    "nameAr": "Yamato",
    "title": "Wood Style Captain",
    "titleAr": "Wood Style Captain",
    "anime": "Naruto",
    "imageUrl": "/characters/naruto-yamato.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 116,
    "specialAbility": {
      "id": "naruto-yamato-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-bigmom",
    "name": "Big Mom",
    "nameAr": "Big Mom",
    "title": "Emperor of Totto Land",
    "titleAr": "Emperor of Totto Land",
    "anime": "One Piece",
    "imageUrl": "/characters/op-bigmom.jpg",
    "rarity": "Mythic",
    "element": "Flame",
    "power": 158,
    "specialAbility": {
      "id": "op-bigmom-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-jinbe",
    "name": "Jinbe",
    "nameAr": "Jinbe",
    "title": "Knight of the Sea",
    "titleAr": "Knight of the Sea",
    "anime": "One Piece",
    "imageUrl": "/characters/op-jinbe.jpg",
    "rarity": "Epic",
    "element": "Frost",
    "power": 141,
    "specialAbility": {
      "id": "op-jinbe-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-oden",
    "name": "Kozuki Oden",
    "nameAr": "Kozuki Oden",
    "title": "Wano Samurai",
    "titleAr": "Wano Samurai",
    "anime": "One Piece",
    "imageUrl": "/characters/op-oden.jpg",
    "rarity": "Legendary",
    "element": "Flame",
    "power": 155,
    "specialAbility": {
      "id": "op-oden-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-kuzan",
    "name": "Kuzan",
    "nameAr": "Kuzan",
    "title": "Ice Admiral",
    "titleAr": "Ice Admiral",
    "anime": "One Piece",
    "imageUrl": "/characters/op-kuzan.jpg",
    "rarity": "Legendary",
    "element": "Frost",
    "power": 162,
    "specialAbility": {
      "id": "op-kuzan-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "element_dominance",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-ace",
    "name": "Portgas D. Ace",
    "nameAr": "Portgas D. Ace",
    "title": "Fire Fist",
    "titleAr": "Fire Fist",
    "anime": "One Piece",
    "imageUrl": "/characters/op-ace.jpg",
    "rarity": "Epic",
    "element": "Flame",
    "power": 141,
    "specialAbility": {
      "id": "op-ace-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-akainu",
    "name": "Akainu",
    "nameAr": "Akainu",
    "title": "Fleet Admiral",
    "titleAr": "Fleet Admiral",
    "anime": "One Piece",
    "imageUrl": "/characters/op-akainu.jpg",
    "rarity": "Legendary",
    "element": "Flame",
    "power": 164,
    "specialAbility": {
      "id": "op-akainu-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "element_dominance",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-kid",
    "name": "Eustass Kid",
    "nameAr": "Eustass Kid",
    "title": "Magnetic Captain",
    "titleAr": "Magnetic Captain",
    "anime": "One Piece",
    "imageUrl": "/characters/op-kid.jpg",
    "rarity": "Epic",
    "element": "Cyber",
    "power": 141,
    "specialAbility": {
      "id": "op-kid-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#6366f1",
      "eyeColor": "#6366f1",
      "accentColor": "#6366f1",
      "bgGradient": [
        "#161447",
        "#060712"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-usopp",
    "name": "Usopp",
    "nameAr": "Usopp",
    "title": "God Usopp",
    "titleAr": "God Usopp",
    "anime": "One Piece",
    "imageUrl": "/characters/op-usopp.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 64,
    "specialAbility": {
      "id": "op-usopp-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-imu",
    "name": "Imu",
    "nameAr": "Imu",
    "title": "Sovereign of the World",
    "titleAr": "Sovereign of the World",
    "anime": "One Piece",
    "imageUrl": "/characters/op-imu.jpg",
    "rarity": "Secret",
    "element": "Void",
    "power": 184,
    "specialAbility": {
      "id": "op-imu-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "nullify_ability",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-buggy",
    "name": "Buggy",
    "nameAr": "Buggy",
    "title": "Star Clown",
    "titleAr": "Star Clown",
    "anime": "One Piece",
    "imageUrl": "/characters/op-buggy.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 56,
    "specialAbility": {
      "id": "op-buggy-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-blackbeard",
    "name": "Blackbeard",
    "nameAr": "Blackbeard",
    "title": "Yami Yami Emperor",
    "titleAr": "Yami Yami Emperor",
    "anime": "One Piece",
    "imageUrl": "/characters/op-blackbeard.jpg",
    "rarity": "Mythic",
    "element": "Void",
    "power": 166,
    "specialAbility": {
      "id": "op-blackbeard-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "nullify_ability",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-dragon",
    "name": "Monkey D. Dragon",
    "nameAr": "Monkey D. Dragon",
    "title": "Revolutionary Leader",
    "titleAr": "Revolutionary Leader",
    "anime": "One Piece",
    "imageUrl": "/characters/op-dragon.jpg",
    "rarity": "Mythic",
    "element": "Tempest",
    "power": 173,
    "specialAbility": {
      "id": "op-dragon-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-doflamingo",
    "name": "Donquixote Doflamingo",
    "nameAr": "Donquixote Doflamingo",
    "title": "Heavenly Demon",
    "titleAr": "Heavenly Demon",
    "anime": "One Piece",
    "imageUrl": "/characters/op-doflamingo.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 151,
    "specialAbility": {
      "id": "op-doflamingo-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-rayleigh",
    "name": "Silvers Rayleigh",
    "nameAr": "Silvers Rayleigh",
    "title": "Dark King",
    "titleAr": "Dark King",
    "anime": "One Piece",
    "imageUrl": "/characters/op-rayleigh.jpg",
    "rarity": "Legendary",
    "element": "Celestial",
    "power": 166,
    "specialAbility": {
      "id": "op-rayleigh-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-lucci",
    "name": "Rob Lucci",
    "nameAr": "Rob Lucci",
    "title": "CP0 Leopard",
    "titleAr": "CP0 Leopard",
    "anime": "One Piece",
    "imageUrl": "/characters/op-lucci.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 139,
    "specialAbility": {
      "id": "op-lucci-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-robin",
    "name": "Nico Robin",
    "nameAr": "Nico Robin",
    "title": "Demon Child",
    "titleAr": "Demon Child",
    "anime": "One Piece",
    "imageUrl": "/characters/op-robin.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 121,
    "specialAbility": {
      "id": "op-robin-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-roger",
    "name": "Gol D. Roger",
    "nameAr": "Gol D. Roger",
    "title": "Pirate King",
    "titleAr": "Pirate King",
    "anime": "One Piece",
    "imageUrl": "/characters/op-roger.jpg",
    "rarity": "Secret",
    "element": "Celestial",
    "power": 181,
    "specialAbility": {
      "id": "op-roger-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-zoro",
    "name": "Roronoa Zoro",
    "nameAr": "Roronoa Zoro",
    "title": "King of Hell",
    "titleAr": "King of Hell",
    "anime": "One Piece",
    "imageUrl": "/characters/op-zoro.jpg",
    "rarity": "Mythic",
    "element": "Tempest",
    "power": 161,
    "specialAbility": {
      "id": "op-zoro-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-sabo",
    "name": "Sabo",
    "nameAr": "Sabo",
    "title": "Flame Emperor",
    "titleAr": "Flame Emperor",
    "anime": "One Piece",
    "imageUrl": "/characters/op-sabo.jpg",
    "rarity": "Epic",
    "element": "Flame",
    "power": 155,
    "specialAbility": {
      "id": "op-sabo-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "energy_overdrive",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-sanji",
    "name": "Vinsmoke Sanji",
    "nameAr": "Vinsmoke Sanji",
    "title": "Black Leg",
    "titleAr": "Black Leg",
    "anime": "One Piece",
    "imageUrl": "/characters/op-sanji.jpg",
    "rarity": "Epic",
    "element": "Flame",
    "power": 157,
    "specialAbility": {
      "id": "op-sanji-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-shanks",
    "name": "Shanks",
    "nameAr": "Shanks",
    "title": "Red-Haired Emperor",
    "titleAr": "Red-Haired Emperor",
    "anime": "One Piece",
    "imageUrl": "/characters/op-shanks.jpg",
    "rarity": "Secret",
    "element": "Celestial",
    "power": 181,
    "specialAbility": {
      "id": "op-shanks-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "nullify_ability",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-chopper",
    "name": "Tony Tony Chopper",
    "nameAr": "Tony Tony Chopper",
    "title": "Monster Point",
    "titleAr": "Monster Point",
    "anime": "One Piece",
    "imageUrl": "/characters/op-chopper.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 92,
    "specialAbility": {
      "id": "op-chopper-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-garp",
    "name": "Monkey D. Garp",
    "nameAr": "Monkey D. Garp",
    "title": "Hero of the Marines",
    "titleAr": "Hero of the Marines",
    "anime": "One Piece",
    "imageUrl": "/characters/op-garp.jpg",
    "rarity": "Mythic",
    "element": "Spirit",
    "power": 170,
    "specialAbility": {
      "id": "op-garp-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-katakuri",
    "name": "Charlotte Katakuri",
    "nameAr": "Charlotte Katakuri",
    "title": "Future Sight",
    "titleAr": "Future Sight",
    "anime": "One Piece",
    "imageUrl": "/characters/op-katakuri.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 162,
    "specialAbility": {
      "id": "op-katakuri-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-kaido",
    "name": "Kaido",
    "nameAr": "Kaido",
    "title": "King of the Beasts",
    "titleAr": "King of the Beasts",
    "anime": "One Piece",
    "imageUrl": "/characters/op-kaido.jpg",
    "rarity": "Mythic",
    "element": "Flame",
    "power": 173,
    "specialAbility": {
      "id": "op-kaido-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-crocodile",
    "name": "Crocodile",
    "nameAr": "Crocodile",
    "title": "Desert King",
    "titleAr": "Desert King",
    "anime": "One Piece",
    "imageUrl": "/characters/op-crocodile.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 136,
    "specialAbility": {
      "id": "op-crocodile-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-koby",
    "name": "Koby",
    "nameAr": "Koby",
    "title": "Honesty Impact",
    "titleAr": "Honesty Impact",
    "anime": "One Piece",
    "imageUrl": "/characters/op-koby.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 117,
    "specialAbility": {
      "id": "op-koby-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "underdog_surge",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-kizaru",
    "name": "Kizaru",
    "nameAr": "Kizaru",
    "title": "Light Admiral",
    "titleAr": "Light Admiral",
    "anime": "One Piece",
    "imageUrl": "/characters/op-kizaru.jpg",
    "rarity": "Legendary",
    "element": "Celestial",
    "power": 166,
    "specialAbility": {
      "id": "op-kizaru-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "speed_blitz",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-law",
    "name": "Trafalgar Law",
    "nameAr": "Trafalgar Law",
    "title": "Surgeon of Death",
    "titleAr": "Surgeon of Death",
    "anime": "One Piece",
    "imageUrl": "/characters/op-law.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 161,
    "specialAbility": {
      "id": "op-law-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "tactical_drain",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ec4899",
      "eyeColor": "#ec4899",
      "accentColor": "#ec4899",
      "bgGradient": [
        "#310b3b",
        "#070614"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-luffy",
    "name": "Monkey D. Luffy",
    "nameAr": "Monkey D. Luffy",
    "title": "Gear 5 Sun God",
    "titleAr": "Gear 5 Sun God",
    "anime": "One Piece",
    "imageUrl": "/characters/op-luffy.jpg",
    "rarity": "Mythic",
    "element": "Celestial",
    "power": 169,
    "specialAbility": {
      "id": "op-luffy-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#facc15",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#362807",
        "#0a0814"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-loki",
    "name": "Loki",
    "nameAr": "Loki",
    "title": "Accursed Prince",
    "titleAr": "Accursed Prince",
    "anime": "One Piece",
    "imageUrl": "/characters/op-loki.jpg",
    "rarity": "Legendary",
    "element": "Shadow",
    "power": 159,
    "specialAbility": {
      "id": "op-loki-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "hidden_ambush",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-marco",
    "name": "Marco",
    "nameAr": "Marco",
    "title": "Phoenix Commander",
    "titleAr": "Phoenix Commander",
    "anime": "One Piece",
    "imageUrl": "/characters/op-marco.jpg",
    "rarity": "Epic",
    "element": "Flame",
    "power": 156,
    "specialAbility": {
      "id": "op-marco-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#ef4444",
      "eyeColor": "#ef4444",
      "accentColor": "#ef4444",
      "bgGradient": [
        "#3f0d12",
        "#0a0714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-mihawk",
    "name": "Dracule Mihawk",
    "nameAr": "Dracule Mihawk",
    "title": "World's Greatest Swordsman",
    "titleAr": "World's Greatest Swordsman",
    "anime": "One Piece",
    "imageUrl": "/characters/op-mihawk.jpg",
    "rarity": "Mythic",
    "element": "Shadow",
    "power": 172,
    "specialAbility": {
      "id": "op-mihawk-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#a855f7",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#230e3d",
        "#080714"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-nami",
    "name": "Nami",
    "nameAr": "Nami",
    "title": "Cat Burglar",
    "titleAr": "Cat Burglar",
    "anime": "One Piece",
    "imageUrl": "/characters/op-nami.jpg",
    "rarity": "Common",
    "element": "Tempest",
    "power": 74,
    "specialAbility": {
      "id": "op-nami-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "element_dominance",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-hancock",
    "name": "Boa Hancock",
    "nameAr": "Boa Hancock",
    "title": "Pirate Empress",
    "titleAr": "Pirate Empress",
    "anime": "One Piece",
    "imageUrl": "/characters/op-hancock.jpg",
    "rarity": "Epic",
    "element": "Spirit",
    "power": 144,
    "specialAbility": {
      "id": "op-hancock-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "critical_master",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#10b981",
      "eyeColor": "#10b981",
      "accentColor": "#10b981",
      "bgGradient": [
        "#062e24",
        "#060914"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-whitebeard",
    "name": "Whitebeard",
    "nameAr": "Whitebeard",
    "title": "Strongest Man",
    "titleAr": "Strongest Man",
    "anime": "One Piece",
    "imageUrl": "/characters/op-whitebeard.jpg",
    "rarity": "Secret",
    "element": "Tempest",
    "power": 177,
    "specialAbility": {
      "id": "op-whitebeard-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "iron_fortress",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#22d3ee",
      "eyeColor": "#22d3ee",
      "accentColor": "#22d3ee",
      "bgGradient": [
        "#082c42",
        "#080917"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "op-yamato",
    "name": "Yamato",
    "nameAr": "Yamato",
    "title": "Guardian Deity",
    "titleAr": "Guardian Deity",
    "anime": "One Piece",
    "imageUrl": "/characters/op-yamato.jpg",
    "rarity": "Epic",
    "element": "Frost",
    "power": 150,
    "specialAbility": {
      "id": "op-yamato-ab",
      "name": "Power Rating",
      "nameAr": "تقييم القوة",
      "description": "Unified in-game power rating.",
      "descriptionAr": "تقييم قوة موحد داخل اللعبة.",
      "trigger": "comeback_fury",
      "powerValue": 0
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#38bdf8",
      "accentColor": "#38bdf8",
      "bgGradient": [
        "#0c253d",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "sl-akari-shimizu",
    "name": "Akari Shimizu",
    "nameAr": "Akari Shimizu",
    "title": "Akari Shimizu",
    "titleAr": "Akari Shimizu",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-akari-shimizu.jpg",
    "rarity": "Epic",
    "element": "Spirit",
    "power": 123,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 15
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-antares",
    "name": "Antares",
    "nameAr": "Antares",
    "title": "Antares",
    "titleAr": "Antares",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-antares.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 99,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-ashborn",
    "name": "Ashborn",
    "nameAr": "Ashborn",
    "title": "Ashborn",
    "titleAr": "Ashborn",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-ashborn.jpg",
    "rarity": "Common",
    "element": "Celestial",
    "power": 104,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 19
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-baek",
    "name": "Baek",
    "nameAr": "Baek",
    "title": "Baek",
    "titleAr": "Baek",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-baek.jpg",
    "rarity": "Legendary",
    "element": "Shadow",
    "power": 146,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 21
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-baran",
    "name": "Baran",
    "nameAr": "Baran",
    "title": "Baran",
    "titleAr": "Baran",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-baran.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 123,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-bellion",
    "name": "Bellion",
    "nameAr": "Bellion",
    "title": "Bellion",
    "titleAr": "Bellion",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-bellion.jpg",
    "rarity": "Mythic",
    "element": "Shadow",
    "power": 139,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 21
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-beru",
    "name": "Beru",
    "nameAr": "Beru",
    "title": "Beru",
    "titleAr": "Beru",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-beru.jpg",
    "rarity": "Rare",
    "element": "Cyber",
    "power": 152,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 16
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-cha-hae-in",
    "name": "Cha Hae in",
    "nameAr": "Cha Hae in",
    "title": "Cha Hae in",
    "titleAr": "Cha Hae in",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-cha-hae-in.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 132,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 11
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-choi-jong-in",
    "name": "Choi Jong-In",
    "nameAr": "Choi Jong-In",
    "title": "Choi Jong-In",
    "titleAr": "Choi Jong-In",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-choi-jong-in.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 132,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 23
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-christopher-reed",
    "name": "Christopher Reed",
    "nameAr": "Christopher Reed",
    "title": "Christopher Reed",
    "titleAr": "Christopher Reed",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-christopher-reed.jpg",
    "rarity": "Mythic",
    "element": "Shadow",
    "power": 122,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 11
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-go-gunhee-obra",
    "name": "Go Gunhee - Obra",
    "nameAr": "Go Gunhee - Obra",
    "title": "Go Gunhee - Obra",
    "titleAr": "Go Gunhee - Obra",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-go-gunhee-obra.jpg",
    "rarity": "Secret",
    "element": "Spirit",
    "power": 159,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 15
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-goto-ryuji",
    "name": "Goto Ryuji",
    "nameAr": "Goto Ryuji",
    "title": "Goto Ryuji",
    "titleAr": "Goto Ryuji",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-goto-ryuji.jpg",
    "rarity": "Rare",
    "element": "Tempest",
    "power": 112,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 10
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-hwang-dong-soo",
    "name": "Hwang Dong-Soo",
    "nameAr": "Hwang Dong-Soo",
    "title": "Hwang Dong-Soo",
    "titleAr": "Hwang Dong-Soo",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-hwang-dong-soo.jpg",
    "rarity": "Common",
    "element": "Celestial",
    "power": 135,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 13
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-igris",
    "name": "Igris",
    "nameAr": "Igris",
    "title": "Igris",
    "titleAr": "Igris",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-igris.jpg",
    "rarity": "Epic",
    "element": "Spirit",
    "power": 148,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-kaisel",
    "name": "Kaisel",
    "nameAr": "Kaisel",
    "title": "Kaisel",
    "titleAr": "Kaisel",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-kaisel.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 104,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 21
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-kamish",
    "name": "Kamish",
    "nameAr": "Kamish",
    "title": "Kamish",
    "titleAr": "Kamish",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-kamish.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 121,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 13
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-kei",
    "name": "Kei",
    "nameAr": "Kei",
    "title": "Kei",
    "titleAr": "Kei",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-kei.jpg",
    "rarity": "Common",
    "element": "Tempest",
    "power": 125,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 19
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-kenzo-tanaka",
    "name": "Kenzo Tanaka",
    "nameAr": "Kenzo Tanaka",
    "title": "Kenzo Tanaka",
    "titleAr": "Kenzo Tanaka",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-kenzo-tanaka.jpg",
    "rarity": "Epic",
    "element": "Cyber",
    "power": 135,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 13
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-legia",
    "name": "Legia",
    "nameAr": "Legia",
    "title": "Legia",
    "titleAr": "Legia",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-legia.jpg",
    "rarity": "Secret",
    "element": "Cyber",
    "power": 138,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 22
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-liu-zhigang",
    "name": "Liu Zhigang",
    "nameAr": "Liu Zhigang",
    "title": "Liu Zhigang",
    "titleAr": "Liu Zhigang",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-liu-zhigang.jpg",
    "rarity": "Legendary",
    "element": "Celestial",
    "power": 129,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 12
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-ma-dong-wook",
    "name": "Ma Dong-Wook",
    "nameAr": "Ma Dong-Wook",
    "title": "Ma Dong-Wook",
    "titleAr": "Ma Dong-Wook",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-ma-dong-wook.jpg",
    "rarity": "Rare",
    "element": "Tempest",
    "power": 119,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 23
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-mari-ishida",
    "name": "Mari Ishida",
    "nameAr": "Mari Ishida",
    "title": "Mari Ishida",
    "titleAr": "Mari Ishida",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-mari-ishida.jpg",
    "rarity": "Mythic",
    "element": "Shadow",
    "power": 104,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 21
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-min-byung-gyu",
    "name": "Min Byung-Gyu",
    "nameAr": "Min Byung-Gyu",
    "title": "Min Byung-Gyu",
    "titleAr": "Min Byung-Gyu",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-min-byung-gyu.jpg",
    "rarity": "Epic",
    "element": "Tempest",
    "power": 114,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 25
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-querehsha",
    "name": "Querehsha",
    "nameAr": "Querehsha",
    "title": "Querehsha",
    "titleAr": "Querehsha",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-querehsha.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 110,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 14
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-rakan",
    "name": "Rakan",
    "nameAr": "Rakan",
    "title": "Rakan",
    "titleAr": "Rakan",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-rakan.jpg",
    "rarity": "Common",
    "element": "Celestial",
    "power": 133,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 25
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-siddharth-bachchan",
    "name": "Siddharth Bachchan",
    "nameAr": "Siddharth Bachchan",
    "title": "Siddharth Bachchan",
    "titleAr": "Siddharth Bachchan",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-siddharth-bachchan.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 121,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 23
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-sung-il-hwan",
    "name": "Sung Il-Hwan",
    "nameAr": "Sung Il-Hwan",
    "title": "Sung Il-Hwan",
    "titleAr": "Sung Il-Hwan",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-sung-il-hwan.jpg",
    "rarity": "Rare",
    "element": "Celestial",
    "power": 135,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 21
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-sung-jin-woo",
    "name": "sung jin woo",
    "nameAr": "sung jin woo",
    "title": "sung jin woo",
    "titleAr": "sung jin woo",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-sung-jin-woo.jpg",
    "rarity": "Mythic",
    "element": "Shadow",
    "power": 140,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 13
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-tank",
    "name": "Tank",
    "nameAr": "Tank",
    "title": "Tank",
    "titleAr": "Tank",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-tank.jpg",
    "rarity": "Mythic",
    "element": "Cyber",
    "power": 97,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 20
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-tarnak",
    "name": "Tarnak",
    "nameAr": "Tarnak",
    "title": "Tarnak",
    "titleAr": "Tarnak",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-tarnak.jpg",
    "rarity": "Epic",
    "element": "Cyber",
    "power": 141,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 23
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-thomas-andre",
    "name": "Thomas Andre",
    "nameAr": "Thomas Andre",
    "title": "Thomas Andre",
    "titleAr": "Thomas Andre",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-thomas-andre.jpg",
    "rarity": "Epic",
    "element": "Cyber",
    "power": 151,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 12
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-tusk",
    "name": "Tusk",
    "nameAr": "Tusk",
    "title": "Tusk",
    "titleAr": "Tusk",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-tusk.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 107,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 21
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-yogumunt",
    "name": "Yogumunt",
    "nameAr": "Yogumunt",
    "title": "Yogumunt",
    "titleAr": "Yogumunt",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-yogumunt.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 108,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 16
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "sl-yoo-jin-ho",
    "name": "Yoo Jin-Ho",
    "nameAr": "Yoo Jin-Ho",
    "title": "Yoo Jin-Ho",
    "titleAr": "Yoo Jin-Ho",
    "anime": "Solo Leveling",
    "imageUrl": "/characters/sl-yoo-jin-ho.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 100,
    "specialAbility": {
      "id": "sl-signature",
      "name": "Shadow Ambush",
      "nameAr": "تخفي الظل",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 14
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-alluka",
    "name": "Alluka",
    "nameAr": "Alluka",
    "title": "Alluka",
    "titleAr": "Alluka",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-alluka.jpg",
    "rarity": "Common",
    "element": "Tempest",
    "power": 114,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 11
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-biscuit",
    "name": "Biscuit",
    "nameAr": "Biscuit",
    "title": "Biscuit",
    "titleAr": "Biscuit",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-biscuit.jpg",
    "rarity": "Common",
    "element": "Tempest",
    "power": 119,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 12
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-chrollo",
    "name": "Chrollo",
    "nameAr": "Chrollo",
    "title": "Chrollo",
    "titleAr": "Chrollo",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-chrollo.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 135,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 10
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-feitan-portor",
    "name": "Feitan Portor",
    "nameAr": "Feitan Portor",
    "title": "Feitan Portor",
    "titleAr": "Feitan Portor",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-feitan-portor.jpg",
    "rarity": "Rare",
    "element": "Celestial",
    "power": 109,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 16
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-ging-freecss",
    "name": "Ging Freecss",
    "nameAr": "Ging Freecss",
    "title": "Ging Freecss",
    "titleAr": "Ging Freecss",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-ging-freecss.jpg",
    "rarity": "Rare",
    "element": "Celestial",
    "power": 123,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 15
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-gon",
    "name": "Gon",
    "nameAr": "Gon",
    "title": "Gon",
    "titleAr": "Gon",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-gon.jpg",
    "rarity": "Epic",
    "element": "Cyber",
    "power": 121,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 19
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-hisoka",
    "name": "hisoka",
    "nameAr": "hisoka",
    "title": "hisoka",
    "titleAr": "hisoka",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-hisoka.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 131,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 12
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-iiiumi",
    "name": "Iiiumi",
    "nameAr": "Iiiumi",
    "title": "Iiiumi",
    "titleAr": "Iiiumi",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-iiiumi.jpg",
    "rarity": "Common",
    "element": "Void",
    "power": 119,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 23
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-isaac-netero",
    "name": "Isaac Netero",
    "nameAr": "Isaac Netero",
    "title": "Isaac Netero",
    "titleAr": "Isaac Netero",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-isaac-netero.jpg",
    "rarity": "Mythic",
    "element": "Celestial",
    "power": 131,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 25
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-killua-zoldyck",
    "name": "Killua Zoldyck",
    "nameAr": "Killua Zoldyck",
    "title": "Killua Zoldyck",
    "titleAr": "Killua Zoldyck",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-killua-zoldyck.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 97,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 19
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-kite",
    "name": "kite",
    "nameAr": "kite",
    "title": "kite",
    "titleAr": "kite",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-kite.jpg",
    "rarity": "Rare",
    "element": "Void",
    "power": 120,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 14
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-kurta-kurapika",
    "name": "Kurta Kurapika",
    "nameAr": "Kurta Kurapika",
    "title": "Kurta Kurapika",
    "titleAr": "Kurta Kurapika",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-kurta-kurapika.jpg",
    "rarity": "Rare",
    "element": "Tempest",
    "power": 124,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 16
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-leorio",
    "name": "Leorio",
    "nameAr": "Leorio",
    "title": "Leorio",
    "titleAr": "Leorio",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-leorio.jpg",
    "rarity": "Rare",
    "element": "Celestial",
    "power": 101,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 15
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-menthuthuyoupi",
    "name": "Menthuthuyoupi",
    "nameAr": "Menthuthuyoupi",
    "title": "Menthuthuyoupi",
    "titleAr": "Menthuthuyoupi",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-menthuthuyoupi.jpg",
    "rarity": "Epic",
    "element": "Void",
    "power": 104,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 19
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-meruem",
    "name": "Meruem",
    "nameAr": "Meruem",
    "title": "Meruem",
    "titleAr": "Meruem",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-meruem.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 126,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 20
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-morena",
    "name": "Morena",
    "nameAr": "Morena",
    "title": "Morena",
    "titleAr": "Morena",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-morena.jpg",
    "rarity": "Epic",
    "element": "Cyber",
    "power": 141,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 25
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-pakunoda",
    "name": "Pakunoda",
    "nameAr": "Pakunoda",
    "title": "Pakunoda",
    "titleAr": "Pakunoda",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-pakunoda.jpg",
    "rarity": "Legendary",
    "element": "Void",
    "power": 124,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 10
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-pitou",
    "name": "pitou",
    "nameAr": "pitou",
    "title": "pitou",
    "titleAr": "pitou",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-pitou.jpg",
    "rarity": "Common",
    "element": "Celestial",
    "power": 106,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-prince-tserriednich",
    "name": "Prince Tserriednich",
    "nameAr": "Prince Tserriednich",
    "title": "Prince Tserriednich",
    "titleAr": "Prince Tserriednich",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-prince-tserriednich.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 116,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 24
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-shaiapouf",
    "name": "Shaiapouf",
    "nameAr": "Shaiapouf",
    "title": "Shaiapouf",
    "titleAr": "Shaiapouf",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-shaiapouf.jpg",
    "rarity": "Rare",
    "element": "Void",
    "power": 140,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 25
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-shizuku",
    "name": "Shizuku",
    "nameAr": "Shizuku",
    "title": "Shizuku",
    "titleAr": "Shizuku",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-shizuku.jpg",
    "rarity": "Common",
    "element": "Void",
    "power": 137,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 24
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-silva-zoldyck",
    "name": "Silva zoldyck",
    "nameAr": "Silva zoldyck",
    "title": "Silva zoldyck",
    "titleAr": "Silva zoldyck",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-silva-zoldyck.jpg",
    "rarity": "Common",
    "element": "Celestial",
    "power": 95,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "hxh-zeno",
    "name": "zeno",
    "nameAr": "zeno",
    "title": "zeno",
    "titleAr": "zeno",
    "anime": "Hunter x Hunter",
    "imageUrl": "/characters/hxh-zeno.jpg",
    "rarity": "Mythic",
    "element": "Tempest",
    "power": 146,
    "specialAbility": {
      "id": "hxh-signature",
      "name": "Nen Surge",
      "nameAr": "اندفاع النِن",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 15
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "assassin"
    }
  },
  {
    "id": "bc-asta",
    "name": "Asta",
    "nameAr": "Asta",
    "title": "Asta",
    "titleAr": "Asta",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-asta.jpg",
    "rarity": "Legendary",
    "element": "Celestial",
    "power": 125,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 12
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-charlotte-roselei",
    "name": "Charlotte Roselei",
    "nameAr": "Charlotte Roselei",
    "title": "Charlotte Roselei",
    "titleAr": "Charlotte Roselei",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-charlotte-roselei.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 101,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-charmy",
    "name": "Charmy",
    "nameAr": "Charmy",
    "title": "Charmy",
    "titleAr": "Charmy",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-charmy.jpg",
    "rarity": "Legendary",
    "element": "Spirit",
    "power": 114,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 25
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-conrad-leto",
    "name": "Conrad Leto",
    "nameAr": "Conrad Leto",
    "title": "Conrad Leto",
    "titleAr": "Conrad Leto",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-conrad-leto.jpg",
    "rarity": "Rare",
    "element": "Tempest",
    "power": 124,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 10
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-dorothy-unsworth",
    "name": "Dorothy Unsworth",
    "nameAr": "Dorothy Unsworth",
    "title": "Dorothy Unsworth",
    "titleAr": "Dorothy Unsworth",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-dorothy-unsworth.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 128,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 20
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-finral-roulacase",
    "name": "Finral Roulacase",
    "nameAr": "Finral Roulacase",
    "title": "Finral Roulacase",
    "titleAr": "Finral Roulacase",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-finral-roulacase.jpg",
    "rarity": "Legendary",
    "element": "Spirit",
    "power": 117,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 10
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-fuegoleon-vermillion",
    "name": "Fuegoleon Vermillion",
    "nameAr": "Fuegoleon Vermillion",
    "title": "Fuegoleon Vermillion",
    "titleAr": "Fuegoleon Vermillion",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-fuegoleon-vermillion.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 114,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 24
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-gauche-adlai",
    "name": "Gauche Adlai",
    "nameAr": "Gauche Adlai",
    "title": "Gauche Adlai",
    "titleAr": "Gauche Adlai",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-gauche-adlai.jpg",
    "rarity": "Rare",
    "element": "Cyber",
    "power": 113,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 21
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-jack",
    "name": "jack",
    "nameAr": "jack",
    "title": "jack",
    "titleAr": "jack",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-jack.jpg",
    "rarity": "Rare",
    "element": "Cyber",
    "power": 126,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 16
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-jester-garandros",
    "name": "Jester Garandros",
    "nameAr": "Jester Garandros",
    "title": "Jester Garandros",
    "titleAr": "Jester Garandros",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-jester-garandros.jpg",
    "rarity": "Common",
    "element": "Celestial",
    "power": 141,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 15
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-julius-novachrono",
    "name": "Julius Novachrono",
    "nameAr": "Julius Novachrono",
    "title": "Julius Novachrono",
    "titleAr": "Julius Novachrono",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-julius-novachrono.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 129,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-klauss-lunettes",
    "name": "Klauss Lunettes",
    "nameAr": "Klauss Lunettes",
    "title": "Klauss Lunettes",
    "titleAr": "Klauss Lunettes",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-klauss-lunettes.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 127,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 10
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-langris-vaude",
    "name": "Langris Vaude",
    "nameAr": "Langris Vaude",
    "title": "Langris Vaude",
    "titleAr": "Langris Vaude",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-langris-vaude.jpg",
    "rarity": "Common",
    "element": "Cyber",
    "power": 125,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 20
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-liebe",
    "name": "Liebe",
    "nameAr": "Liebe",
    "title": "Liebe",
    "titleAr": "Liebe",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-liebe.jpg",
    "rarity": "Secret",
    "element": "Tempest",
    "power": 131,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-lucius-zogratis",
    "name": "Lucius Zogratis",
    "nameAr": "Lucius Zogratis",
    "title": "Lucius Zogratis",
    "titleAr": "Lucius Zogratis",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-lucius-zogratis.jpg",
    "rarity": "Common",
    "element": "Tempest",
    "power": 127,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 15
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-luck",
    "name": "luck",
    "nameAr": "luck",
    "title": "luck",
    "titleAr": "luck",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-luck.jpg",
    "rarity": "Epic",
    "element": "Tempest",
    "power": 133,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 22
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-mars",
    "name": "mars",
    "nameAr": "mars",
    "title": "mars",
    "titleAr": "mars",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-mars.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 93,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 22
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-megicula",
    "name": "Megicula",
    "nameAr": "Megicula",
    "title": "Megicula",
    "titleAr": "Megicula",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-megicula.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 137,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 14
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-mereoleona-vermillion",
    "name": "Mereoleona Vermillion",
    "nameAr": "Mereoleona Vermillion",
    "title": "Mereoleona Vermillion",
    "titleAr": "Mereoleona Vermillion",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-mereoleona-vermillion.jpg",
    "rarity": "Rare",
    "element": "Celestial",
    "power": 100,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 13
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-mimosa",
    "name": "mimosa",
    "nameAr": "mimosa",
    "title": "mimosa",
    "titleAr": "mimosa",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-mimosa.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 135,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 13
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-nacht-faust",
    "name": "Nacht Faust",
    "nameAr": "Nacht Faust",
    "title": "Nacht Faust",
    "titleAr": "Nacht Faust",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-nacht-faust.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 153,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 12
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-noelle-silva",
    "name": "Noelle Silva",
    "nameAr": "Noelle Silva",
    "title": "Noelle Silva",
    "titleAr": "Noelle Silva",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-noelle-silva.jpg",
    "rarity": "Legendary",
    "element": "Shadow",
    "power": 120,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 19
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-nozel",
    "name": "nozel",
    "nameAr": "nozel",
    "title": "nozel",
    "titleAr": "nozel",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-nozel.jpg",
    "rarity": "Mythic",
    "element": "Celestial",
    "power": 135,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 23
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-rill-boismortier",
    "name": "Rill Boismortier",
    "nameAr": "Rill Boismortier",
    "title": "Rill Boismortier",
    "titleAr": "Rill Boismortier",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-rill-boismortier.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 129,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 13
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-vanica",
    "name": "vanica",
    "nameAr": "vanica",
    "title": "vanica",
    "titleAr": "vanica",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-vanica.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 127,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 11
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-william-vangeance",
    "name": "William Vangeance",
    "nameAr": "William Vangeance",
    "title": "William Vangeance",
    "titleAr": "William Vangeance",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-william-vangeance.jpg",
    "rarity": "Epic",
    "element": "Spirit",
    "power": 108,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-yami",
    "name": "YAMI",
    "nameAr": "YAMI",
    "title": "YAMI",
    "titleAr": "YAMI",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-yami.jpg",
    "rarity": "Common",
    "element": "Tempest",
    "power": 125,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 11
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-character",
    "name": "ʏᴜɴᴏ",
    "nameAr": "ʏᴜɴᴏ",
    "title": "ʏᴜɴᴏ",
    "titleAr": "ʏᴜɴᴏ",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-character.jpg",
    "rarity": "Common",
    "element": "Shadow",
    "power": 111,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 17
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-zenon",
    "name": "zenon",
    "nameAr": "zenon",
    "title": "zenon",
    "titleAr": "zenon",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-zenon.jpg",
    "rarity": "Common",
    "element": "Spirit",
    "power": 131,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 25
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "bc-zora",
    "name": "zora",
    "nameAr": "zora",
    "title": "zora",
    "titleAr": "zora",
    "anime": "Black Clover",
    "imageUrl": "/characters/bc-zora.jpg",
    "rarity": "Mythic",
    "element": "Shadow",
    "power": 125,
    "specialAbility": {
      "id": "bc-signature",
      "name": "Mana Storm",
      "nameAr": "عاصفة المانا",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 21
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "mage"
    }
  },
  {
    "id": "ds-akaza",
    "name": "Akaza",
    "nameAr": "Akaza",
    "title": "Akaza",
    "titleAr": "Akaza",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-akaza.jpg",
    "rarity": "Common",
    "element": "Flame",
    "power": 125,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 16
    },
    "visual": {
      "hairColor": "#f97316",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-daki",
    "name": "Daki",
    "nameAr": "Daki",
    "title": "Daki",
    "titleAr": "Daki",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-daki.jpg",
    "rarity": "Epic",
    "element": "Flame",
    "power": 106,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 17
    },
    "visual": {
      "hairColor": "#f97316",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-doumaa",
    "name": "doumaa",
    "nameAr": "doumaa",
    "title": "doumaa",
    "titleAr": "doumaa",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-doumaa.jpg",
    "rarity": "Rare",
    "element": "Tempest",
    "power": 102,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 23
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-gyomie",
    "name": "Gyomie",
    "nameAr": "Gyomie",
    "title": "Gyomie",
    "titleAr": "Gyomie",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-gyomie.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 127,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 16
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-gyutaro",
    "name": "GYUTARO",
    "nameAr": "GYUTARO",
    "title": "GYUTARO",
    "titleAr": "GYUTARO",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-gyutaro.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 73,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 25
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-hantengu",
    "name": "Hantengu",
    "nameAr": "Hantengu",
    "title": "Hantengu",
    "titleAr": "Hantengu",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-hantengu.jpg",
    "rarity": "Legendary",
    "element": "Spirit",
    "power": 120,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 12
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-inosuke",
    "name": "Inosuke",
    "nameAr": "Inosuke",
    "title": "Inosuke",
    "titleAr": "Inosuke",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-inosuke.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 127,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-kokoshibu",
    "name": "Kokoshibu",
    "nameAr": "Kokoshibu",
    "title": "Kokoshibu",
    "titleAr": "Kokoshibu",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-kokoshibu.jpg",
    "rarity": "Rare",
    "element": "Flame",
    "power": 125,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 17
    },
    "visual": {
      "hairColor": "#f97316",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-mitsuri",
    "name": "Mitsuri",
    "nameAr": "Mitsuri",
    "title": "Mitsuri",
    "titleAr": "Mitsuri",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-mitsuri.jpg",
    "rarity": "Epic",
    "element": "Tempest",
    "power": 118,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 13
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-nezuko",
    "name": "Nezuko",
    "nameAr": "Nezuko",
    "title": "Nezuko",
    "titleAr": "Nezuko",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-nezuko.jpg",
    "rarity": "Epic",
    "element": "Spirit",
    "power": 145,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 20
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-obanai",
    "name": "obanai",
    "nameAr": "obanai",
    "title": "obanai",
    "titleAr": "obanai",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-obanai.jpg",
    "rarity": "Epic",
    "element": "Shadow",
    "power": 117,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 22
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-rengoku",
    "name": "RENGOKU",
    "nameAr": "RENGOKU",
    "title": "RENGOKU",
    "titleAr": "RENGOKU",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-rengoku.jpg",
    "rarity": "Common",
    "element": "Flame",
    "power": 139,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 25
    },
    "visual": {
      "hairColor": "#f97316",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-sanemi",
    "name": "Sanemi",
    "nameAr": "Sanemi",
    "title": "Sanemi",
    "titleAr": "Sanemi",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-sanemi.jpg",
    "rarity": "Secret",
    "element": "Celestial",
    "power": 132,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 13
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-shinobu",
    "name": "shinobu",
    "nameAr": "shinobu",
    "title": "shinobu",
    "titleAr": "shinobu",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-shinobu.jpg",
    "rarity": "Epic",
    "element": "Celestial",
    "power": 121,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 18
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-tanjiro",
    "name": "Tanjiro",
    "nameAr": "Tanjiro",
    "title": "Tanjiro",
    "titleAr": "Tanjiro",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-tanjiro.jpg",
    "rarity": "Legendary",
    "element": "Tempest",
    "power": 130,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 11
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-tokito",
    "name": "TOKITO",
    "nameAr": "TOKITO",
    "title": "TOKITO",
    "titleAr": "TOKITO",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-tokito.jpg",
    "rarity": "Common",
    "element": "Celestial",
    "power": 104,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 22
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#facc15",
      "accentColor": "#facc15",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-tomioka",
    "name": "Tomioka",
    "nameAr": "Tomioka",
    "title": "Tomioka",
    "titleAr": "Tomioka",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-tomioka.jpg",
    "rarity": "Common",
    "element": "Flame",
    "power": 122,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 10
    },
    "visual": {
      "hairColor": "#f97316",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-uzui-tengen",
    "name": "Uzui Tengen",
    "nameAr": "Uzui Tengen",
    "title": "Uzui Tengen",
    "titleAr": "Uzui Tengen",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-uzui-tengen.jpg",
    "rarity": "Rare",
    "element": "Tempest",
    "power": 110,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 14
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-yoriichi",
    "name": "Yoriichi",
    "nameAr": "Yoriichi",
    "title": "Yoriichi",
    "titleAr": "Yoriichi",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-yoriichi.jpg",
    "rarity": "Rare",
    "element": "Shadow",
    "power": 98,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 24
    },
    "visual": {
      "hairColor": "#a855f7",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  },
  {
    "id": "ds-zenitsu",
    "name": "zenitsu",
    "nameAr": "zenitsu",
    "title": "zenitsu",
    "titleAr": "zenitsu",
    "anime": "Demon Slayer",
    "imageUrl": "/characters/ds-zenitsu.jpg",
    "rarity": "Rare",
    "element": "Spirit",
    "power": 132,
    "specialAbility": {
      "id": "ds-signature",
      "name": "Breathing Strike",
      "nameAr": "ضربة التنفس",
      "description": "Adds its character power value when the signature condition is met.",
      "descriptionAr": "يضيف قيمة قوة الشخصية عند تحقق شرط القدر الخاص.",
      "trigger": "hidden_ambush",
      "powerValue": 22
    },
    "visual": {
      "hairColor": "#38bdf8",
      "eyeColor": "#22d3ee",
      "accentColor": "#a855f7",
      "bgGradient": [
        "#171a2b",
        "#080b19"
      ],
      "archetype": "katana"
    }
  }
];

export function getCardById(id: string): AnimeCard {
  return ANIME_CHARACTERS.find((c) => c.id === id) ?? ANIME_CHARACTERS[0];
}
