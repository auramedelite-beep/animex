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
    "power": 80,
    "speed": 84,
    "intelligence": 83,
    "durability": 84,
    "energy": 72,
    "specialAbility": {
      "id": "aot-annie-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 56,
    "intelligence": 95,
    "durability": 86,
    "energy": 76,
    "specialAbility": {
      "id": "aot-armin-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 74,
    "intelligence": 84,
    "durability": 92,
    "energy": 88,
    "specialAbility": {
      "id": "aot-eren-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 52,
    "speed": 62,
    "intelligence": 68,
    "durability": 54,
    "energy": 48,
    "specialAbility": {
      "id": "aot-floch-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 58,
    "speed": 42,
    "intelligence": 24,
    "durability": 62,
    "energy": 40,
    "specialAbility": {
      "id": "aot-gluttonous-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 76,
    "speed": 66,
    "intelligence": 84,
    "durability": 78,
    "energy": 70,
    "specialAbility": {
      "id": "aot-grisha-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 64,
    "speed": 74,
    "intelligence": 93,
    "durability": 66,
    "energy": 62,
    "specialAbility": {
      "id": "aot-hange-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 79,
    "speed": 85,
    "intelligence": 80,
    "durability": 76,
    "energy": 66,
    "specialAbility": {
      "id": "aot-kenny-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 90,
    "intelligence": 81,
    "durability": 82,
    "energy": 72,
    "specialAbility": {
      "id": "aot-mikasa-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 68,
    "speed": 72,
    "intelligence": 88,
    "durability": 82,
    "energy": 74,
    "specialAbility": {
      "id": "aot-pieck-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 82,
    "speed": 66,
    "intelligence": 91,
    "durability": 80,
    "energy": 76,
    "specialAbility": {
      "id": "aot-zeke-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 86,
    "speed": 93,
    "intelligence": 88,
    "durability": 82,
    "energy": 74,
    "specialAbility": {
      "id": "aot-levi-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 68,
    "speed": 72,
    "intelligence": 96,
    "durability": 75,
    "energy": 68,
    "specialAbility": {
      "id": "aot-erwin-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 78,
    "speed": 62,
    "intelligence": 72,
    "durability": 92,
    "energy": 68,
    "specialAbility": {
      "id": "aot-reiner-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 62,
    "speed": 70,
    "intelligence": 78,
    "durability": 66,
    "energy": 56,
    "specialAbility": {
      "id": "aot-jean-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 82,
    "speed": 86,
    "intelligence": 90,
    "durability": 88,
    "energy": 86,
    "specialAbility": {
      "id": "bleach-askin-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 80,
    "speed": 78,
    "intelligence": 70,
    "durability": 76,
    "energy": 84,
    "specialAbility": {
      "id": "bleach-bambietta-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 92,
    "speed": 84,
    "intelligence": 74,
    "durability": 96,
    "energy": 92,
    "specialAbility": {
      "id": "bleach-gerard-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 82,
    "intelligence": 78,
    "durability": 84,
    "energy": 94,
    "specialAbility": {
      "id": "bleach-gremmy-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 85,
    "speed": 86,
    "intelligence": 86,
    "durability": 82,
    "energy": 88,
    "specialAbility": {
      "id": "bleach-toshiro-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 94,
    "speed": 91,
    "intelligence": 94,
    "durability": 93,
    "energy": 95,
    "specialAbility": {
      "id": "bleach-ichibe-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 88,
    "intelligence": 92,
    "durability": 90,
    "energy": 91,
    "specialAbility": {
      "id": "bleach-jugram-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 96,
    "speed": 89,
    "intelligence": 64,
    "durability": 95,
    "energy": 92,
    "specialAbility": {
      "id": "bleach-kenpachi-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 89,
    "speed": 88,
    "intelligence": 92,
    "durability": 86,
    "energy": 90,
    "specialAbility": {
      "id": "bleach-kyoraku-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 89,
    "speed": 86,
    "intelligence": 82,
    "durability": 90,
    "energy": 90,
    "specialAbility": {
      "id": "bleach-lille-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 74,
    "speed": 80,
    "intelligence": 78,
    "durability": 74,
    "energy": 72,
    "specialAbility": {
      "id": "bleach-nemu-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 91,
    "speed": 93,
    "intelligence": 88,
    "durability": 86,
    "energy": 90,
    "specialAbility": {
      "id": "bleach-oetsu-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 85,
    "speed": 78,
    "intelligence": 80,
    "durability": 90,
    "energy": 88,
    "specialAbility": {
      "id": "bleach-pernida-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 88,
    "intelligence": 90,
    "durability": 91,
    "energy": 89,
    "specialAbility": {
      "id": "bleach-unohana-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 88,
    "intelligence": 92,
    "durability": 86,
    "energy": 92,
    "specialAbility": {
      "id": "bleach-senjumaru-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 78,
    "speed": 92,
    "intelligence": 80,
    "durability": 74,
    "energy": 78,
    "specialAbility": {
      "id": "bleach-soifon-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 82,
    "speed": 82,
    "intelligence": 80,
    "durability": 82,
    "energy": 84,
    "specialAbility": {
      "id": "bleach-harribel-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 86,
    "speed": 87,
    "intelligence": 92,
    "durability": 83,
    "energy": 88,
    "specialAbility": {
      "id": "bleach-uryu-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 72,
    "speed": 64,
    "intelligence": 66,
    "durability": 78,
    "energy": 66,
    "specialAbility": {
      "id": "bleach-chad-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 97,
    "speed": 94,
    "intelligence": 95,
    "durability": 96,
    "energy": 98,
    "specialAbility": {
      "id": "bleach-yhwach-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 96,
    "intelligence": 85,
    "durability": 80,
    "energy": 85,
    "specialAbility": {
      "id": "bleach-yoruichi-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 93,
    "intelligence": 99,
    "durability": 97,
    "energy": 97,
    "specialAbility": {
      "id": "bleach-aizen-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 96,
    "speed": 96,
    "intelligence": 80,
    "durability": 93,
    "energy": 96,
    "specialAbility": {
      "id": "bleach-ichigo-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 86,
    "speed": 89,
    "intelligence": 88,
    "durability": 84,
    "energy": 88,
    "specialAbility": {
      "id": "bleach-byakuya-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 83,
    "speed": 85,
    "intelligence": 70,
    "durability": 82,
    "energy": 82,
    "specialAbility": {
      "id": "bleach-grimmjow-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 86,
    "speed": 88,
    "intelligence": 84,
    "durability": 82,
    "energy": 90,
    "specialAbility": {
      "id": "bleach-starrk-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 72,
    "speed": 74,
    "intelligence": 76,
    "durability": 74,
    "energy": 72,
    "specialAbility": {
      "id": "bleach-hisagi-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 85,
    "speed": 87,
    "intelligence": 99,
    "durability": 82,
    "energy": 88,
    "specialAbility": {
      "id": "bleach-urahara-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 80,
    "speed": 81,
    "intelligence": 82,
    "durability": 78,
    "energy": 84,
    "specialAbility": {
      "id": "bleach-rukia-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 90,
    "intelligence": 91,
    "durability": 92,
    "energy": 96,
    "specialAbility": {
      "id": "bleach-yamamoto-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 89,
    "intelligence": 91,
    "durability": 78,
    "energy": 84,
    "specialAbility": {
      "id": "bleach-gin-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 86,
    "speed": 87,
    "intelligence": 84,
    "durability": 88,
    "energy": 92,
    "specialAbility": {
      "id": "db-android17-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 80,
    "speed": 82,
    "intelligence": 80,
    "durability": 82,
    "energy": 86,
    "specialAbility": {
      "id": "db-android18-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 42,
    "speed": 46,
    "intelligence": 82,
    "durability": 40,
    "energy": 74,
    "specialAbility": {
      "id": "db-babidi-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 78,
    "speed": 78,
    "intelligence": 74,
    "durability": 78,
    "energy": 76,
    "specialAbility": {
      "id": "db-bardock-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 96,
    "speed": 92,
    "intelligence": 58,
    "durability": 96,
    "energy": 95,
    "specialAbility": {
      "id": "db-broly-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 22,
    "speed": 32,
    "intelligence": 99,
    "durability": 25,
    "energy": 18,
    "specialAbility": {
      "id": "db-bulma-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 89,
    "speed": 86,
    "intelligence": 91,
    "durability": 90,
    "energy": 89,
    "specialAbility": {
      "id": "db-piccolo-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 87,
    "speed": 88,
    "intelligence": 84,
    "durability": 85,
    "energy": 88,
    "specialAbility": {
      "id": "db-trunks-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 95,
    "intelligence": 82,
    "durability": 96,
    "energy": 95,
    "specialAbility": {
      "id": "db-jiren-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 99,
    "speed": 99,
    "intelligence": 98,
    "durability": 99,
    "energy": 99,
    "specialAbility": {
      "id": "db-grandpriest-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 86,
    "speed": 84,
    "intelligence": 86,
    "durability": 95,
    "energy": 88,
    "specialAbility": {
      "id": "db-zamasu-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 99,
    "speed": 94,
    "intelligence": 65,
    "durability": 99,
    "energy": 99,
    "specialAbility": {
      "id": "db-zeno-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 86,
    "speed": 86,
    "intelligence": 89,
    "durability": 88,
    "energy": 88,
    "specialAbility": {
      "id": "db-cell-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 94,
    "speed": 94,
    "intelligence": 76,
    "durability": 90,
    "energy": 93,
    "specialAbility": {
      "id": "db-gas-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 93,
    "speed": 94,
    "intelligence": 86,
    "durability": 88,
    "energy": 92,
    "specialAbility": {
      "id": "db-granolah-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 83,
    "speed": 84,
    "intelligence": 64,
    "durability": 80,
    "energy": 86,
    "specialAbility": {
      "id": "db-gotenks-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 98,
    "speed": 97,
    "intelligence": 88,
    "durability": 96,
    "energy": 98,
    "specialAbility": {
      "id": "db-gogeta-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 90,
    "intelligence": 86,
    "durability": 88,
    "energy": 91,
    "specialAbility": {
      "id": "db-gokublack-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 96,
    "speed": 98,
    "intelligence": 82,
    "durability": 95,
    "energy": 96,
    "specialAbility": {
      "id": "db-goku-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 93,
    "intelligence": 90,
    "durability": 92,
    "energy": 94,
    "specialAbility": {
      "id": "db-gohan-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 94,
    "intelligence": 91,
    "durability": 92,
    "energy": 94,
    "specialAbility": {
      "id": "db-frieza-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 96,
    "speed": 95,
    "intelligence": 89,
    "durability": 96,
    "energy": 95,
    "specialAbility": {
      "id": "db-vegeta-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 48,
    "speed": 52,
    "intelligence": 86,
    "durability": 50,
    "energy": 66,
    "specialAbility": {
      "id": "db-kingkai-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 86,
    "speed": 86,
    "intelligence": 52,
    "durability": 94,
    "energy": 90,
    "specialAbility": {
      "id": "db-kidbuu-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 90,
    "intelligence": 74,
    "durability": 85,
    "energy": 90,
    "specialAbility": {
      "id": "db-kefla-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 50,
    "speed": 56,
    "intelligence": 74,
    "durability": 54,
    "energy": 58,
    "specialAbility": {
      "id": "db-popo-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 93,
    "speed": 90,
    "intelligence": 92,
    "durability": 91,
    "energy": 95,
    "specialAbility": {
      "id": "db-moro-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 95,
    "intelligence": 90,
    "durability": 86,
    "energy": 89,
    "specialAbility": {
      "id": "db-merus-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 89,
    "speed": 95,
    "intelligence": 92,
    "durability": 86,
    "energy": 88,
    "specialAbility": {
      "id": "db-hit-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 97,
    "speed": 99,
    "intelligence": 97,
    "durability": 97,
    "energy": 96,
    "specialAbility": {
      "id": "db-whis-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 44,
    "speed": 46,
    "intelligence": 54,
    "durability": 52,
    "energy": 34,
    "specialAbility": {
      "id": "db-yajirobe-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 72,
    "speed": 72,
    "intelligence": 76,
    "durability": 72,
    "energy": 70,
    "specialAbility": {
      "id": "naruto-asuma-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 90,
    "intelligence": 88,
    "durability": 90,
    "energy": 91,
    "specialAbility": {
      "id": "naruto-obito-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 82,
    "speed": 82,
    "intelligence": 96,
    "durability": 88,
    "energy": 86,
    "specialAbility": {
      "id": "naruto-orochimaru-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 87,
    "speed": 90,
    "intelligence": 97,
    "durability": 78,
    "energy": 89,
    "specialAbility": {
      "id": "naruto-itachi-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 52,
    "speed": 62,
    "intelligence": 78,
    "durability": 56,
    "energy": 66,
    "specialAbility": {
      "id": "naruto-ino-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 91,
    "speed": 86,
    "intelligence": 90,
    "durability": 88,
    "energy": 93,
    "specialAbility": {
      "id": "naruto-pain-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 86,
    "intelligence": 76,
    "durability": 88,
    "energy": 91,
    "specialAbility": {
      "id": "naruto-bee-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 76,
    "intelligence": 86,
    "durability": 91,
    "energy": 84,
    "specialAbility": {
      "id": "naruto-tsunade-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 60,
    "speed": 68,
    "intelligence": 70,
    "durability": 58,
    "energy": 60,
    "specialAbility": {
      "id": "naruto-tenten-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 93,
    "intelligence": 94,
    "durability": 85,
    "energy": 89,
    "specialAbility": {
      "id": "naruto-tobirama-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 87,
    "speed": 84,
    "intelligence": 88,
    "durability": 86,
    "energy": 90,
    "specialAbility": {
      "id": "naruto-jiraiya-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 78,
    "speed": 76,
    "intelligence": 88,
    "durability": 76,
    "energy": 80,
    "specialAbility": {
      "id": "naruto-danzo-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 91,
    "intelligence": 66,
    "durability": 82,
    "energy": 54,
    "specialAbility": {
      "id": "naruto-rocklee-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 48,
    "speed": 58,
    "intelligence": 72,
    "durability": 52,
    "energy": 60,
    "specialAbility": {
      "id": "naruto-rin-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 76,
    "speed": 78,
    "intelligence": 78,
    "durability": 76,
    "energy": 72,
    "specialAbility": {
      "id": "naruto-zabuza-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 58,
    "speed": 64,
    "intelligence": 86,
    "durability": 66,
    "energy": 68,
    "specialAbility": {
      "id": "naruto-zetsu-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 94,
    "speed": 95,
    "intelligence": 92,
    "durability": 90,
    "energy": 94,
    "specialAbility": {
      "id": "naruto-sasuke-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 78,
    "speed": 76,
    "intelligence": 88,
    "durability": 78,
    "energy": 78,
    "specialAbility": {
      "id": "naruto-sasori-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 76,
    "intelligence": 84,
    "durability": 84,
    "energy": 78,
    "specialAbility": {
      "id": "naruto-sakura-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 66,
    "speed": 72,
    "intelligence": 78,
    "durability": 64,
    "energy": 68,
    "specialAbility": {
      "id": "naruto-sai-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 64,
    "speed": 70,
    "intelligence": 98,
    "durability": 65,
    "energy": 72,
    "specialAbility": {
      "id": "naruto-shikamaru-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 78,
    "intelligence": 86,
    "durability": 90,
    "energy": 88,
    "specialAbility": {
      "id": "naruto-gaara-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 82,
    "speed": 82,
    "intelligence": 92,
    "durability": 84,
    "energy": 86,
    "specialAbility": {
      "id": "naruto-kabuto-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 96,
    "speed": 92,
    "intelligence": 76,
    "durability": 96,
    "energy": 99,
    "specialAbility": {
      "id": "naruto-kaguya-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 85,
    "speed": 88,
    "intelligence": 95,
    "durability": 80,
    "energy": 84,
    "specialAbility": {
      "id": "naruto-kakashi-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 78,
    "speed": 80,
    "intelligence": 84,
    "durability": 76,
    "energy": 82,
    "specialAbility": {
      "id": "naruto-konan-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 93,
    "intelligence": 94,
    "durability": 94,
    "energy": 96,
    "specialAbility": {
      "id": "naruto-madara-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 96,
    "intelligence": 72,
    "durability": 84,
    "energy": 70,
    "specialAbility": {
      "id": "naruto-guy-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 97,
    "intelligence": 94,
    "durability": 82,
    "energy": 88,
    "specialAbility": {
      "id": "naruto-minato-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 95,
    "intelligence": 82,
    "durability": 95,
    "energy": 97,
    "specialAbility": {
      "id": "naruto-naruto-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 76,
    "speed": 82,
    "intelligence": 84,
    "durability": 74,
    "energy": 74,
    "specialAbility": {
      "id": "naruto-neji-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 93,
    "speed": 89,
    "intelligence": 87,
    "durability": 94,
    "energy": 95,
    "specialAbility": {
      "id": "naruto-hashirama-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 86,
    "speed": 80,
    "intelligence": 78,
    "durability": 86,
    "energy": 90,
    "specialAbility": {
      "id": "naruto-kisame-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 74,
    "speed": 74,
    "intelligence": 58,
    "durability": 90,
    "energy": 70,
    "specialAbility": {
      "id": "naruto-hidan-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 68,
    "speed": 74,
    "intelligence": 76,
    "durability": 70,
    "energy": 74,
    "specialAbility": {
      "id": "naruto-hinata-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 72,
    "speed": 72,
    "intelligence": 80,
    "durability": 76,
    "energy": 76,
    "specialAbility": {
      "id": "naruto-yamato-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 94,
    "speed": 80,
    "intelligence": 72,
    "durability": 96,
    "energy": 92,
    "specialAbility": {
      "id": "op-bigmom-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 76,
    "intelligence": 84,
    "durability": 88,
    "energy": 80,
    "specialAbility": {
      "id": "op-jinbe-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 91,
    "speed": 86,
    "intelligence": 76,
    "durability": 90,
    "energy": 88,
    "specialAbility": {
      "id": "op-oden-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 86,
    "intelligence": 86,
    "durability": 90,
    "energy": 91,
    "specialAbility": {
      "id": "op-kuzan-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 84,
    "intelligence": 78,
    "durability": 80,
    "energy": 86,
    "specialAbility": {
      "id": "op-ace-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 93,
    "speed": 84,
    "intelligence": 86,
    "durability": 92,
    "energy": 92,
    "specialAbility": {
      "id": "op-akainu-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 87,
    "speed": 80,
    "intelligence": 74,
    "durability": 86,
    "energy": 85,
    "specialAbility": {
      "id": "op-kid-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 46,
    "speed": 58,
    "intelligence": 82,
    "durability": 56,
    "energy": 48,
    "specialAbility": {
      "id": "op-usopp-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 96,
    "speed": 90,
    "intelligence": 96,
    "durability": 94,
    "energy": 98,
    "specialAbility": {
      "id": "op-imu-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 44,
    "speed": 54,
    "intelligence": 72,
    "durability": 64,
    "energy": 42,
    "specialAbility": {
      "id": "op-buggy-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 93,
    "speed": 78,
    "intelligence": 90,
    "durability": 92,
    "energy": 94,
    "specialAbility": {
      "id": "op-blackbeard-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 92,
    "speed": 90,
    "intelligence": 95,
    "durability": 90,
    "energy": 92,
    "specialAbility": {
      "id": "op-dragon-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 85,
    "speed": 84,
    "intelligence": 90,
    "durability": 84,
    "energy": 85,
    "specialAbility": {
      "id": "op-doflamingo-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 90,
    "intelligence": 92,
    "durability": 86,
    "energy": 92,
    "specialAbility": {
      "id": "op-rayleigh-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 83,
    "speed": 88,
    "intelligence": 80,
    "durability": 82,
    "energy": 78,
    "specialAbility": {
      "id": "op-lucci-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 72,
    "speed": 72,
    "intelligence": 92,
    "durability": 70,
    "energy": 76,
    "specialAbility": {
      "id": "op-robin-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 97,
    "speed": 92,
    "intelligence": 89,
    "durability": 94,
    "energy": 96,
    "specialAbility": {
      "id": "op-roger-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 91,
    "speed": 89,
    "intelligence": 76,
    "durability": 93,
    "energy": 90,
    "specialAbility": {
      "id": "op-zoro-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 88,
    "intelligence": 86,
    "durability": 84,
    "energy": 89,
    "specialAbility": {
      "id": "op-sabo-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 93,
    "intelligence": 84,
    "durability": 89,
    "energy": 85,
    "specialAbility": {
      "id": "op-sanji-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 94,
    "intelligence": 92,
    "durability": 90,
    "energy": 97,
    "specialAbility": {
      "id": "op-shanks-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 66,
    "speed": 62,
    "intelligence": 82,
    "durability": 68,
    "energy": 58,
    "specialAbility": {
      "id": "op-chopper-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 95,
    "speed": 90,
    "intelligence": 84,
    "durability": 93,
    "energy": 92,
    "specialAbility": {
      "id": "op-garp-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 89,
    "intelligence": 90,
    "durability": 88,
    "energy": 88,
    "specialAbility": {
      "id": "op-katakuri-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 96,
    "speed": 89,
    "intelligence": 82,
    "durability": 98,
    "energy": 93,
    "specialAbility": {
      "id": "op-kaido-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 80,
    "speed": 76,
    "intelligence": 90,
    "durability": 78,
    "energy": 82,
    "specialAbility": {
      "id": "op-crocodile-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 76,
    "speed": 78,
    "intelligence": 76,
    "durability": 74,
    "energy": 74,
    "specialAbility": {
      "id": "op-koby-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 90,
    "speed": 97,
    "intelligence": 84,
    "durability": 88,
    "energy": 91,
    "specialAbility": {
      "id": "op-kizaru-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 86,
    "intelligence": 94,
    "durability": 84,
    "energy": 90,
    "specialAbility": {
      "id": "op-law-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 94,
    "speed": 94,
    "intelligence": 74,
    "durability": 95,
    "energy": 94,
    "specialAbility": {
      "id": "op-luffy-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 91,
    "speed": 84,
    "intelligence": 82,
    "durability": 92,
    "energy": 89,
    "specialAbility": {
      "id": "op-loki-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 88,
    "intelligence": 86,
    "durability": 92,
    "energy": 86,
    "specialAbility": {
      "id": "op-marco-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 94,
    "speed": 92,
    "intelligence": 90,
    "durability": 89,
    "energy": 92,
    "specialAbility": {
      "id": "op-mihawk-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 44,
    "speed": 60,
    "intelligence": 88,
    "durability": 46,
    "energy": 68,
    "specialAbility": {
      "id": "op-nami-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 84,
    "speed": 84,
    "intelligence": 82,
    "durability": 80,
    "energy": 86,
    "specialAbility": {
      "id": "op-hancock-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 97,
    "speed": 86,
    "intelligence": 88,
    "durability": 96,
    "energy": 95,
    "specialAbility": {
      "id": "op-whitebeard-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
    "power": 88,
    "speed": 86,
    "intelligence": 78,
    "durability": 89,
    "energy": 86,
    "specialAbility": {
      "id": "op-yamato-ab",
      "name": "Total Power",
      "nameAr": "القوة الإجمالية",
      "description": "Pure canonical power rating.",
      "descriptionAr": "تقييم القوة الحقيقي للشخصية.",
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
  }
];

export function getCardById(id: string): AnimeCard {
  return ANIME_CHARACTERS.find((c) => c.id === id) ?? ANIME_CHARACTERS[0];
}
