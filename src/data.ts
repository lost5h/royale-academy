
export type Card = {
  name: string;
  ar: string;
  elixir: number;
  rarity: string;
  role: string;
  emoji: string;
};

export const cards: Card[] = [
  { name: "Knight", ar: "الفارس", elixir: 3, rarity: "Common", role: "Tank / support", emoji: "🛡️" },
  { name: "Archers", ar: "الرماة", elixir: 3, rarity: "Common", role: "Air & ground", emoji: "🏹" },
  { name: "Arrows", ar: "السهام", elixir: 3, rarity: "Common", role: "Spell", emoji: "☄️" },
  { name: "Skeletons", ar: "الهياكل العظمية", elixir: 1, rarity: "Common", role: "Cycle / distraction", emoji: "💀" },
  { name: "Ice Spirit", ar: "روح الجليد", elixir: 1, rarity: "Common", role: "Cycle / freeze", emoji: "❄️" },
  { name: "Bats", ar: "الخفافيش", elixir: 2, rarity: "Common", role: "Air swarm", emoji: "🦇" },
  { name: "Zap", ar: "الصاعقة", elixir: 2, rarity: "Common", role: "Spell / reset", emoji: "⚡" },
  { name: "Fireball", ar: "كرة النار", elixir: 4, rarity: "Rare", role: "Spell", emoji: "🔥" },
  { name: "Giant", ar: "العملاق", elixir: 5, rarity: "Rare", role: "Win condition", emoji: "🗿" },
  { name: "Mini P.E.K.K.A", ar: "ميني بيكا", elixir: 4, rarity: "Rare", role: "Tank killer", emoji: "🤖" },
  { name: "Musketeer", ar: "الفارسة", elixir: 4, rarity: "Rare", role: "Ranged support", emoji: "🎯" },
  { name: "Valkyrie", ar: "الفالكيري", elixir: 4, rarity: "Rare", role: "Splash damage", emoji: "🪓" },
  { name: "Hog Rider", ar: "راكب الخنزير", elixir: 4, rarity: "Rare", role: "Win condition", emoji: "🐗" },
  { name: "Wizard", ar: "الساحر", elixir: 5, rarity: "Rare", role: "Splash support", emoji: "🧙" },
  { name: "Cannon", ar: "المدفع", elixir: 3, rarity: "Common", role: "Building / defense", emoji: "💣" },
  { name: "Tesla", ar: "تيسلا", elixir: 4, rarity: "Common", role: "Building / defense", emoji: "🔋" },
  { name: "Goblin Cage", ar: "قفص الغوبلن", elixir: 4, rarity: "Rare", role: "Building / defense", emoji: "🔒" },
  { name: "Baby Dragon", ar: "التنين الصغير", elixir: 4, rarity: "Epic", role: "Air splash", emoji: "🐉" },
  { name: "Prince", ar: "الأمير", elixir: 5, rarity: "Epic", role: "Charge / pressure", emoji: "🐎" },
  { name: "Witch", ar: "الساحرة", elixir: 5, rarity: "Epic", role: "Support / swarm", emoji: "🧙‍♀️" },
  { name: "P.E.K.K.A", ar: "بيكا", elixir: 7, rarity: "Epic", role: "Heavy tank killer", emoji: "⚔️" },
  { name: "Goblin Barrel", ar: "برميل الغوبلن", elixir: 3, rarity: "Epic", role: "Win condition", emoji: "🛢️" },
  { name: "Skeleton Army", ar: "جيش الهياكل", elixir: 3, rarity: "Epic", role: "Swarm defense", emoji: "💀" },
  { name: "Poison", ar: "السم", elixir: 4, rarity: "Epic", role: "Spell / area control", emoji: "☠️" },
  { name: "Tornado", ar: "الإعصار", elixir: 3, rarity: "Epic", role: "Spell / control", emoji: "🌪️" },
  { name: "Mega Knight", ar: "ميغا نايت", elixir: 7, rarity: "Legendary", role: "Splash tank", emoji: "🥊" },
  { name: "Princess", ar: "الأميرة", elixir: 3, rarity: "Legendary", role: "Long range", emoji: "👸" },
  { name: "The Log", ar: "الجذع", elixir: 2, rarity: "Legendary", role: "Spell", emoji: "🪵" },
  { name: "Miner", ar: "عامل المنجم", elixir: 3, rarity: "Legendary", role: "Chip / support", emoji: "⛏️" },
  { name: "Inferno Dragon", ar: "تنين الجحيم", elixir: 4, rarity: "Legendary", role: "Tank killer", emoji: "🐲" },
  { name: "Electro Wizard", ar: "الساحر الكهربائي", elixir: 4, rarity: "Legendary", role: "Reset / support", emoji: "⚡" },
  { name: "Lumberjack", ar: "الحطاب", elixir: 4, rarity: "Legendary", role: "Fast pressure", emoji: "🪓" },
  { name: "Skeleton King", ar: "ملك الهياكل", elixir: 4, rarity: "Champion", role: "Counterpush", emoji: "👑" },
  { name: "Archer Queen", ar: "ملكة الرماة", elixir: 5, rarity: "Champion", role: "Ranged DPS", emoji: "🏹" },
  { name: "Royal Giant", ar: "العملاق الملكي", elixir: 6, rarity: "Common", role: "Win condition", emoji: "🎯" },
  { name: "Battle Ram", ar: "كبش المعركة", elixir: 4, rarity: "Rare", role: "Win condition", emoji: "🐏" },
  { name: "Goblin Gang", ar: "عصابة الغوبلن", elixir: 3, rarity: "Common", role: "Swarm / defense", emoji: "👺" },
  { name: "Guards", ar: "الحراس", elixir: 3, rarity: "Epic", role: "Ground defense", emoji: "🛡️" },
  { name: "Dark Prince", ar: "الأمير المظلم", elixir: 4, rarity: "Epic", role: "Splash / pressure", emoji: "🐴" },
  { name: "Rocket", ar: "الصاروخ", elixir: 6, rarity: "Rare", role: "Spell / damage", emoji: "🚀" }
];

export const sampleDecks = [
  {
    title: "Hog Control",
    subtitle: "Fast cycle • Pressure",
    cards: ["Hog Rider", "Musketeer", "Knight", "Skeleton Army", "Fireball", "The Log", "Archers", "Ice Spirit"],
    avg: 3.0,
    tag: "CONTROL"
  },
  {
    title: "Giant Double Support",
    subtitle: "Beatdown • Counterpush",
    cards: ["Giant", "Mini P.E.K.K.A", "Musketeer", "Baby Dragon", "Prince", "Fireball", "Arrows", "Archers"],
    avg: 4.0,
    tag: "BEATDOWN"
  },
  {
    title: "Mega Knight Miner",
    subtitle: "Bridge pressure • Control",
    cards: ["Mega Knight", "Miner", "Inferno Dragon", "Princess", "Goblin Barrel", "The Log", "Bats", "Fireball"],
    avg: 3.5,
    tag: "MID-LADDER"
  }
];
