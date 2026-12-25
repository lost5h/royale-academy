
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
  { title: "Hog Control", subtitle: "Fast cycle • Pressure", cards: ["Hog Rider", "Musketeer", "Knight", "Skeleton Army", "Fireball", "The Log", "Archers", "Ice Spirit"], avg: 3.0, tag: "CONTROL" },
  { title: "Giant Double Support", subtitle: "Beatdown • Counterpush", cards: ["Giant", "Mini P.E.K.K.A", "Musketeer", "Baby Dragon", "Prince", "Fireball", "Arrows", "Archers"], avg: 4.0, tag: "BEATDOWN" },
  { title: "Mega Knight Miner", subtitle: "Bridge pressure • Control", cards: ["Mega Knight", "Miner", "Inferno Dragon", "Princess", "Goblin Barrel", "The Log", "Bats", "Fireball"], avg: 3.5, tag: "MID-LADDER" },
  { title: "Log Bait", subtitle: "Bait • Spell pressure", cards: ["Goblin Barrel", "Princess", "Knight", "Inferno Tower", "Rocket", "The Log", "Goblin Gang", "Ice Spirit"], avg: 3.3, tag: "BAIT" },
  { title: "LavaLoon", subtitle: "Air beatdown • Heavy push", cards: ["Lava Hound", "Balloon", "Mega Minion", "Minions", "Tombstone", "Fireball", "Arrows", "Skeleton Dragons"], avg: 4.1, tag: "AIR" },
  { title: "X-Bow Siege", subtitle: "Siege • Lane control", cards: ["X-Bow", "Tesla", "Archers", "Knight", "Fireball", "The Log", "Skeletons", "Ice Spirit"], avg: 3.0, tag: "SIEGE" },
  { title: "Royal Giant Control", subtitle: "Control • Counterpush", cards: ["Royal Giant", "Fisherman", "Hunter", "Phoenix", "Fireball", "The Log", "Skeletons", "Electro Spirit"], avg: 3.5, tag: "CONTROL" },
  { title: "Graveyard Control", subtitle: "Control • Defensive pressure", cards: ["Graveyard", "Poison", "Baby Dragon", "Knight", "Tombstone", "Ice Wizard", "Tornado", "Barbarian Barrel"], avg: 3.6, tag: "CONTROL" },
  { title: "Miner Wall Breakers", subtitle: "Fast pressure • Split threats", cards: ["Miner", "Wall Breakers", "Bomb Tower", "Magic Archer", "Knight", "The Log", "Poison", "Bats"], avg: 3.0, tag: "CYCLE" },
  { title: "Golem Beatdown", subtitle: "Heavy beatdown • Support", cards: ["Golem", "Night Witch", "Baby Dragon", "Lumberjack", "Tornado", "Lightning", "Mega Minion", "Barbarian Barrel"], avg: 4.5, tag: "BEATDOWN" }
];


cards.push(
  // Common
  { name: "Electro Spirit", ar: "روح الكهرباء", elixir: 1, rarity: "Common", role: "Chain stun / cycle", emoji: "⚡" },
  { name: "Fire Spirit", ar: "روح النار", elixir: 1, rarity: "Common", role: "Splash / cycle", emoji: "🔥" },
  { name: "Bomber", ar: "قاذف القنابل", elixir: 2, rarity: "Common", role: "Ground splash", emoji: "💣" },
  { name: "Goblins", ar: "الغوبلن", elixir: 2, rarity: "Common", role: "Fast swarm", emoji: "👺" },
  { name: "Spear Goblins", ar: "غوبلن الرماح", elixir: 2, rarity: "Common", role: "Air / ground support", emoji: "🗡️" },
  { name: "Firecracker", ar: "مفرقعة الألعاب النارية", elixir: 3, rarity: "Common", role: "Ranged splash", emoji: "🎆" },
  { name: "Mega Minion", ar: "الميغا مينيون", elixir: 3, rarity: "Rare", role: "Air defense", emoji: "👾" },
  { name: "Minions", ar: "المينيون", elixir: 3, rarity: "Common", role: "Air swarm", emoji: "🦇" },
  { name: "Royal Delivery", ar: "الإمداد الملكي", elixir: 3, rarity: "Common", role: "Defensive spell", emoji: "📦" },
  { name: "Skeleton Barrel", ar: "برميل الهياكل العظمية", elixir: 3, rarity: "Common", role: "Air win condition", emoji: "🎈" },
  { name: "Mortar", ar: "الهاون", elixir: 4, rarity: "Common", role: "Building / win condition", emoji: "🎯" },
  { name: "Skeleton Dragons", ar: "تنانين الهياكل العظمية", elixir: 4, rarity: "Common", role: "Air splash", emoji: "🐲" },
  { name: "Barbarians", ar: "البرابرة", elixir: 5, rarity: "Common", role: "Ground defense", emoji: "⚔️" },
  { name: "Minion Horde", ar: "حشد المينيون", elixir: 5, rarity: "Common", role: "Air swarm", emoji: "🦇" },
  { name: "Rascals", ar: "المشاغبون", elixir: 5, rarity: "Common", role: "Mixed support", emoji: "🧒" },
  { name: "Elite Barbarians", ar: "البرابرة النخبة", elixir: 6, rarity: "Common", role: "Fast pressure", emoji: "🪓" },
  { name: "Royal Recruits", ar: "المجندون الملكيون", elixir: 7, rarity: "Common", role: "Lane control", emoji: "🛡️" },

  // Rare
  { name: "Heal Spirit", ar: "روح الشفاء", elixir: 1, rarity: "Rare", role: "Healing / cycle", emoji: "💚" },
  { name: "Ice Golem", ar: "غولم الجليد", elixir: 2, rarity: "Rare", role: "Kiting / tank", emoji: "🧊" },
  { name: "Dart Goblin", ar: "غوبلن السهام", elixir: 3, rarity: "Rare", role: "Ranged support", emoji: "🎯" },
  { name: "Earthquake", ar: "الزلزال", elixir: 3, rarity: "Rare", role: "Building counter", emoji: "🌋" },
  { name: "Elixir Golem", ar: "غولم الإكسير", elixir: 3, rarity: "Rare", role: "Win condition", emoji: "🟣" },
  { name: "Tombstone", ar: "شاهد القبر", elixir: 3, rarity: "Rare", role: "Building / distraction", emoji: "🪦" },
  { name: "Battle Healer", ar: "معالجة المعركة", elixir: 4, rarity: "Rare", role: "Healing support", emoji: "💚" },
  { name: "Bomb Tower", ar: "برج القنابل", elixir: 4, rarity: "Rare", role: "Ground defense", emoji: "💣" },
  { name: "Flying Machine", ar: "الآلة الطائرة", elixir: 4, rarity: "Rare", role: "Air ranged support", emoji: "🚁" },
  { name: "Furnace", ar: "الفرن", elixir: 4, rarity: "Rare", role: "Building / pressure", emoji: "🔥" },
  { name: "Goblin Demolisher", ar: "مدمر الغوبلن", elixir: 4, rarity: "Rare", role: "Ground pressure", emoji: "💥" },
  { name: "Goblin Hut", ar: "كوخ الغوبلن", elixir: 4, rarity: "Rare", role: "Building / spawner", emoji: "🏚️" },
  { name: "Hunter", ar: "الصياد", elixir: 4, rarity: "Epic", role: "Close-range defense", emoji: "🔫" },
  { name: "Zappies", ar: "زابيز", elixir: 4, rarity: "Rare", role: "Stun / defense", emoji: "⚡" },
  { name: "Inferno Tower", ar: "برج الجحيم", elixir: 5, rarity: "Rare", role: "Tank killer", emoji: "🔥" },
  { name: "Royal Hogs", ar: "الخنازير الملكية", elixir: 5, rarity: "Rare", role: "Split-lane pressure", emoji: "🐗" },
  { name: "Elixir Collector", ar: "جامع الإكسير", elixir: 6, rarity: "Rare", role: "Elixir generation", emoji: "🧪" },
  { name: "Barbarian Hut", ar: "كوخ البرابرة", elixir: 6, rarity: "Rare", role: "Building / spawner", emoji: "🏚️" },
  { name: "Three Musketeers", ar: "الفرسان الثلاثة", elixir: 9, rarity: "Rare", role: "Split-lane support", emoji: "🎯" },

  // Epic
  { name: "Barbarian Barrel", ar: "برميل البرابرة", elixir: 2, rarity: "Epic", role: "Ground spell / control", emoji: "🛢️" },
  { name: "Giant Snowball", ar: "كرة الثلج العملاقة", elixir: 2, rarity: "Common", role: "Spell / knockback", emoji: "❄️" },
  { name: "Goblin Curse", ar: "لعنة الغوبلن", elixir: 2, rarity: "Epic", role: "Area control spell", emoji: "☠️" },
  { name: "Rage", ar: "الغضب", elixir: 2, rarity: "Epic", role: "Troop boost spell", emoji: "💢" },
  { name: "Wall Breakers", ar: "محطمو الجدران", elixir: 2, rarity: "Epic", role: "Fast win condition", emoji: "💣" },
  { name: "Clone", ar: "الاستنساخ", elixir: 3, rarity: "Epic", role: "Troop duplication", emoji: "👥" },
  { name: "Balloon", ar: "المنطاد", elixir: 5, rarity: "Epic", role: "Air win condition", emoji: "🎈" },
  { name: "Bowler", ar: "رامي الصخور", elixir: 5, rarity: "Epic", role: "Ground splash", emoji: "🪨" },
  { name: "Cannon Cart", ar: "عربة المدفع", elixir: 5, rarity: "Epic", role: "Ranged ground support", emoji: "💣" },
  { name: "Electro Dragon", ar: "التنين الكهربائي", elixir: 5, rarity: "Epic", role: "Chain stun / air", emoji: "🐉" },
  { name: "Executioner", ar: "الجلاد", elixir: 5, rarity: "Epic", role: "Ranged splash", emoji: "🪓" },
  { name: "Graveyard", ar: "المقبرة", elixir: 5, rarity: "Legendary", role: "Spell / win condition", emoji: "⚰️" },
  { name: "Goblin Giant", ar: "غولم الغوبلن", elixir: 6, rarity: "Epic", role: "Win condition / tank", emoji: "👹" },
  { name: "Lightning", ar: "البرق", elixir: 6, rarity: "Epic", role: "Heavy spell", emoji: "🌩️" },
  { name: "X-Bow", ar: "القوس إكس", elixir: 6, rarity: "Epic", role: "Building / win condition", emoji: "🏹" },
  { name: "Electro Giant", ar: "العملاق الكهربائي", elixir: 7, rarity: "Epic", role: "Win condition / tank", emoji: "⚡" },
  { name: "Golem", ar: "الغولم", elixir: 8, rarity: "Epic", role: "Heavy win condition", emoji: "🗿" },
  { name: "Mirror", ar: "المرآة", elixir: 0, rarity: "Epic", role: "Copies the previous card; variable cost", emoji: "🪞" },

  // Legendary
  { name: "Bandit", ar: "اللصّة", elixir: 3, rarity: "Legendary", role: "Dash / pressure", emoji: "🥷" },
  { name: "Fisherman", ar: "الصياد البحري", elixir: 3, rarity: "Legendary", role: "Hook / control", emoji: "🎣" },
  { name: "Ice Wizard", ar: "ساحر الجليد", elixir: 3, rarity: "Legendary", role: "Slow / support", emoji: "❄️" },
  { name: "Royal Ghost", ar: "الشبح الملكي", elixir: 3, rarity: "Legendary", role: "Stealth / pressure", emoji: "👻" },
  { name: "Magic Archer", ar: "رامي السهام السحري", elixir: 4, rarity: "Legendary", role: "Piercing ranged support", emoji: "🏹" },
  { name: "Mother Witch", ar: "الساحرة الأم", elixir: 4, rarity: "Legendary", role: "Curse / counter-swarm", emoji: "🧙‍♀️" },
  { name: "Night Witch", ar: "ساحرة الليل", elixir: 4, rarity: "Legendary", role: "Air / ground support", emoji: "🦇" },
  { name: "Phoenix", ar: "العنقاء", elixir: 4, rarity: "Legendary", role: "Air support / rebirth", emoji: "🔥" },
  { name: "Ram Rider", ar: "راكبة الكبش", elixir: 5, rarity: "Legendary", role: "Win condition / control", emoji: "🐏" },
  { name: "Ronin", ar: "رونين", elixir: 5, rarity: "Legendary", role: "Ground pressure", emoji: "⚔️" },
  { name: "Sparky", ar: "سباركي", elixir: 6, rarity: "Legendary", role: "Heavy ranged damage", emoji: "🔋" },
  { name: "Spirit Empress", ar: "إمبراطورة الأرواح", elixir: 6, rarity: "Legendary", role: "Ground form: 3 elixir / Air form: 6 elixir", emoji: "👑" },
  { name: "Lava Hound", ar: "كلب الحمم", elixir: 7, rarity: "Legendary", role: "Air win condition", emoji: "🌋" },

  // Champions
  { name: "Golden Knight", ar: "الفارس الذهبي", elixir: 4, rarity: "Champion", role: "Dash / counterpush", emoji: "👑" },
  { name: "Mighty Miner", ar: "عامل المنجم القوي", elixir: 4, rarity: "Champion", role: "Tank killer / lane switch", emoji: "⛏️" },
  { name: "Monk", ar: "الراهب", elixir: 5, rarity: "Champion", role: "Damage reflection / tank", emoji: "🥋" },
  { name: "Goblinstein", ar: "غوبلنشتاين", elixir: 5, rarity: "Champion", role: "Dual-unit pressure", emoji: "🧟" },
  { name: "Boss Bandit", ar: "زعيمة اللصوص", elixir: 6, rarity: "Champion", role: "Dash / pressure", emoji: "🥷" },
  { name: "Barbarian King", ar: "ملك البرابرة", elixir: 7, rarity: "Champion", role: "Champion / frontline", emoji: "👑" },
    // Additional Common
  { name: "Berserker", ar: "المحاربة الشرسة", elixir: 2, rarity: "Common", role: "Fast ground pressure", emoji: "⚔️" },

  // Additional Rare
  { name: "Suspicious Bush", ar: "الشجيرة المشبوهة", elixir: 2, rarity: "Rare", role: "Ambush / surprise pressure", emoji: "🌿" },
  { name: "Minion Giant", ar: "عملاق المينيون", elixir: 4, rarity: "Rare", role: "Tank / air support", emoji: "👹" },

  // Additional Epic
  { name: "Freeze", ar: "التجميد", elixir: 4, rarity: "Epic", role: "Freeze spell / control", emoji: "🧊" },
  { name: "Goblin Drill", ar: "حفّارة الغوبلن", elixir: 4, rarity: "Epic", role: "Burrowing win condition", emoji: "⛏️" },
  { name: "Vines", ar: "الكروم", elixir: 3, rarity: "Epic", role: "Area control / root", emoji: "🌿" },
  { name: "Rune Giant", ar: "العملاق الروني", elixir: 4, rarity: "Epic", role: "Support tank", emoji: "🔮" },
  { name: "Void", ar: "الفراغ", elixir: 5, rarity: "Epic", role: "Damage spell", emoji: "🌌" },
  { name: "Giant Skeleton", ar: "الهيكل العظمي العملاق", elixir: 6, rarity: "Epic", role: "Tank / death bomb", emoji: "💀" },

  // Additional Legendary
  { name: "Goblin Machine", ar: "آلة الغوبلن", elixir: 5, rarity: "Legendary", role: "Armored pressure / ranged support", emoji: "🤖" },

  // Additional Champion
  { name: "Little Prince", ar: "الأمير الصغير", elixir: 3, rarity: "Champion", role: "Ranged support / ability", emoji: "🤴" },
);
