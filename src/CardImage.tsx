import { useEffect, useState } from "react";

type CardImageProps = {
  name: string;
  className?: string;
};

const imageKeyOverrides: Record<string, string> = {
  "P.E.K.K.A": "pekka",
  "Mini P.E.K.K.A": "mini-pekka",
  "The Log": "the-log",
  "X-Bow": "x-bow",
  "Three Musketeers": "three-musketeers",
  "Royal Delivery": "royal-delivery",
  "Giant Snowball": "giant-snowball",
  "Barbarian Barrel": "barbarian-barrel",
  "Skeleton Army": "skeleton-army",
  "Skeleton Dragons": "skeleton-dragons",
  "Royal Giant": "royal-giant",
  "Mega Knight": "mega-knight",
  "Electro Wizard": "electro-wizard",
  "Electro Dragon": "electro-dragon",
  "Inferno Dragon": "inferno-dragon",
  "Baby Dragon": "baby-dragon",
  "Dark Prince": "dark-prince",
  "Night Witch": "night-witch",
  "Royal Ghost": "royal-ghost",
  "Ram Rider": "ram-rider",
  "Battle Ram": "battle-ram",
  "Elixir Golem": "elixir-golem",
  "Goblin Giant": "goblin-giant",
  "Goblin Cage": "goblin-cage",
  "Goblin Drill": "goblin-drill",
  "Elixir Collector": "elixir-collector",
  "Inferno Tower": "inferno-tower",
  "Bomb Tower": "bomb-tower",
  "Barbarian Hut": "barbarian-hut",
  "Goblin Hut": "goblin-hut",
  "Ice Spirit": "ice-spirit",
  "Fire Spirit": "fire-spirit",
  "Heal Spirit": "heal-spirit",
  "Electro Spirit": "electro-spirit",
  "Wall Breakers": "wall-breakers",
  "Goblin Gang": "goblin-gang",
  "Minion Horde": "minion-horde",
  "Mega Minion": "mega-minion",
  "Spear Goblins": "spear-goblins",
  "Elite Barbarians": "elite-barbarians",
  "Royal Recruits": "royal-recruits",
  "Cannon Cart": "cannon-cart",
  "Flying Machine": "flying-machine",
  "Royal Hogs": "royal-hogs",
  "Magic Archer": "magic-archer",
  "Mother Witch": "mother-witch",
  "Lava Hound": "lava-hound",
  "Golden Knight": "golden-knight",
  "Mighty Miner": "mighty-miner",
  "Archer Queen": "archer-queen",
  "Skeleton King": "skeleton-king",
  "Goblin Demolisher": "goblin-demolisher",
  "Suspicious Bush": "suspicious-bush",
  "Minion Giant": "minion-giant",
  "Goblinstein": "goblinstein",
  "Boss Bandit": "boss-bandit",
  "Spirit Empress": "spirit-empress",
  "Rune Giant": "rune-giant"
};

function getImageKey(name: string) {
  return imageKeyOverrides[name] || name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function CardImage({ name, className = "" }: CardImageProps) {
  const key = getImageKey(name);
  const sources = [
    `https://cdn.royaleapi.com/static/img/cards-150/${key}.png`,
    `https://cdn.royaleapi.com/static/img/cards-150/${key}.webp`,
    `https://cdn.royaleapi.com/static/img/cards/${key}.png`,
    `https://cdn.jsdelivr.net/gh/RoyaleAPI/cr-api-assets@master/cards-150/${key}.png`,
    `https://www.clashapi.xyz/images/cards/${key}.png`
  ];
  const [sourceIndex, setSourceIndex] = useState(0);

  useEffect(() => {
    setSourceIndex(0);
  }, [name]);

  if (sourceIndex >= sources.length) {
    return <span className={`card-image-fallback ${className}`} aria-label={name}>CR</span>;
  }

  return (
    <img
      className={className}
      src={sources[sourceIndex]}
      alt={name}
      referrerPolicy="no-referrer"
      loading="lazy"
      decoding="async"
      onError={() => setSourceIndex(current => current + 1)}
    />
  );
}
