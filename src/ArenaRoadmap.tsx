import { useMemo, useState } from "react";
import { ChevronRight, LockKeyhole, MapPinned, Trophy, Zap } from "lucide-react";
import { cards, sampleDecks } from "./data";
import CardImage from "./CardImage";

type ArenaRoadmapProps = { lang: "ar" | "en" };

const arenas = [
  { number: 1, name: "Goblin Stadium", ar: "ملعب الغوبلن", trophies: 0 },
  { number: 2, name: "Bone Pit", ar: "حفرة العظام", trophies: 300 },
  { number: 3, name: "Barbarian Bowl", ar: "حلبة البرابرة", trophies: 600 },
  { number: 4, name: "Spell Valley", ar: "وادي التعويذات", trophies: 1000 },
  { number: 5, name: "Builder's Workshop", ar: "ورشة البنّاء", trophies: 1300 },
  { number: 6, name: "P.E.K.K.A's Playhouse", ar: "ساحة بيكا", trophies: 1600 },
  { number: 7, name: "Royal Arena", ar: "الساحة الملكية", trophies: 2000 },
  { number: 8, name: "Frozen Peak", ar: "القمة المتجمدة", trophies: 2300 },
  { number: 9, name: "Jungle Arena", ar: "ساحة الأدغال", trophies: 2600 },
  { number: 10, name: "Hog Mountain", ar: "جبل راكب الخنزير", trophies: 3000 },
  { number: 11, name: "Electro Valley", ar: "وادي الكهرباء", trophies: 3400 },
  { number: 12, name: "Spooky Town", ar: "المدينة المسكونة", trophies: 3800 },
  { number: 13, name: "Rascal's Hideout", ar: "مخبأ المشاغبين", trophies: 4200 },
  { number: 14, name: "Serenity Peak", ar: "قمة السكينة", trophies: 4600 },
  { number: 15, name: "Miner's Mine", ar: "منجم عامل المنجم", trophies: 5000 },
  { number: 16, name: "Executioner's Kitchen", ar: "مطبخ الجلاد", trophies: 5500 },
  { number: 17, name: "Royal Crypt", ar: "السرداب الملكي", trophies: 6000 },
  { number: 18, name: "Silent Sanctuary", ar: "المحراب الصامت", trophies: 6500 },
  { number: 19, name: "Dragon Spa", ar: "منتجع التنين", trophies: 7000 },
  { number: 20, name: "Boot Camp", ar: "معسكر التدريب", trophies: 7500 },
  { number: 21, name: "Clash Fest", ar: "مهرجان كلاش", trophies: 8000 },
  { number: 22, name: "PANCAKES!", ar: "الفطائر!", trophies: 8500 },
  { number: 23, name: "Valkalla", ar: "فالكالا", trophies: 9000 },
  { number: 24, name: "Legendary Arena", ar: "الساحة الأسطورية", trophies: 9500 },
  { number: 25, name: "Lumberlove Cabin", ar: "كوخ حب الحطّاب", trophies: 10000 },
  { number: 26, name: "Royal Road", ar: "الطريق الملكي", trophies: 10500 },
  { number: 27, name: "Musketeer Street", ar: "شارع الفارسة", trophies: 11000 },
  { number: 28, name: "Summit of Heroes", ar: "قمة الأبطال", trophies: 11500 },
  { number: 29, name: "Magic Academy", ar: "أكاديمية السحر", trophies: 12000 },
  { number: 30, name: "Ultimate Clash Pit", ar: "حفرة كلاش النهائية", trophies: 12500 },
  { number: 31, name: "Little Prince's Tavern", ar: "حانة الأمير الصغير", trophies: 13000 },
  { number: 32, name: "Spirit Square", ar: "ساحة الأرواح", trophies: 13500 }
];

const arabicDeckTitles: Record<string, string> = {
  "Hog Control": "تحكم راكب الخنزير",
  "Giant Double Support": "العملاق والدعم المزدوج",
  "Mega Knight Miner": "ميغا نايت وعامل المنجم",
  "Log Bait": "استدراج الجذع",
  "LavaLoon": "لافا لون",
  "X-Bow Siege": "حصار القوس X",
  "Royal Giant Control": "تحكم العملاق الملكي",
  "Graveyard Control": "تحكم المقبرة",
  "Miner Wall Breakers": "عامل المنجم وكاسرو الجدران",
  "Golem Beatdown": "هجوم الغولم الثقيل"
};

export default function ArenaRoadmap({ lang }: ArenaRoadmapProps) {
  const ar = lang === "ar";
  const [trophyInput, setTrophyInput] = useState("0");
  const trophyCount = Math.max(0, Math.min(14000, Number(trophyInput) || 0));
  const currentArena = useMemo(
    () => arenas.reduce((current, arena) => trophyCount >= arena.trophies ? arena.number : current, 1),
    [trophyCount]
  );
  const [selectedNumber, setSelectedNumber] = useState(1);
  const selected = arenas.find(arena => arena.number === selectedNumber) || arenas[0];
  const nextArena = arenas.find(arena => arena.number === selected.number + 1);
  const deck = sampleDecks[(selected.number - 1) % sampleDecks.length];
  const progress = nextArena
    ? Math.max(0, Math.min(100, ((trophyCount - selected.trophies) / (nextArena.trophies - selected.trophies)) * 100))
    : 100;
  const remaining = nextArena ? Math.max(0, nextArena.trophies - trophyCount) : 0;

  const useDeck = () => {
    window.dispatchEvent(new CustomEvent("academy-use-deck", { detail: deck.cards }));
  };

  return (
    <section className="section arena-roadmap-section" id="arena-roadmap">
      <div className="section-heading">
        <div>
          <div className="eyebrow">{ar ? "رحلتك عبر طريق الكؤوس" : "YOUR TROPHY ROAD JOURNEY"}</div>
          <h2>{ar ? "خريطة الساحات" : "Arena Roadmap"}</h2>
          <p>{ar ? "تابع تقدمك بين الساحات الـ32 واختر أي ساحة لاستعراض تشكيلة مقترحة لها." : "Track your progress through all 32 arenas and choose an arena to see a suggested deck."}</p>
        </div>
        <span className="section-index">32 ARENAS</span>
      </div>

      <div className="arena-progress-panel">
        <div className="arena-trophy-input">
          <label htmlFor="arena-trophies">{ar ? "أدخل عدد كؤوسك" : "Enter your trophies"}</label>
          <div className="arena-trophy-field">
            <Trophy size={17} />
            <input
              id="arena-trophies"
              type="number"
              min="0"
              max="14000"
              value={trophyInput}
              onChange={event => {
                const nextValue = event.target.value;
                const nextTrophies = Math.max(0, Math.min(14000, Number(nextValue) || 0));
                const nextArena = arenas.reduce((current, arena) => nextTrophies >= arena.trophies ? arena.number : current, 1);
                setTrophyInput(nextValue);
                setSelectedNumber(nextArena);
              }}
              inputMode="numeric"
            />
          </div>
        </div>
        <div className="arena-current-summary">
          <span>{ar ? "ساحتك الحالية حسب الكؤوس" : "ARENA AT THIS TROPHY COUNT"}</span>
          <strong>{ar ? arenas[currentArena - 1].ar : arenas[currentArena - 1].name}</strong>
          <small>{ar ? `الساحة ${currentArena} من 32` : `Arena ${currentArena} of 32`}</small>
        </div>
      </div>

      <div className="arena-roadmap-grid" aria-label={ar ? "خريطة الساحات" : "Arena progression map"}>
        {arenas.map(arena => {
          const status = arena.number < currentArena ? "completed" : arena.number === currentArena ? "current" : "upcoming";
          const isSelected = arena.number === selectedNumber;
          return (
            <button
              key={arena.number}
              type="button"
              className={`arena-roadmap-node ${status} ${isSelected ? "selected" : ""}`}
              onClick={() => setSelectedNumber(arena.number)}
              aria-pressed={isSelected}
            >
              <span className="arena-node-top">
                <span className="arena-node-number">{String(arena.number).padStart(2, "0")}</span>
                {status === "completed" ? <span className="arena-node-status">✓</span> : status === "upcoming" ? <LockKeyhole size={13} /> : <MapPinned size={14} />}
              </span>
              <strong>{ar ? arena.ar : arena.name}</strong>
              <small>{arena.trophies.toLocaleString()} <span>{ar ? "كأس" : "trophies"}</span></small>
              {status === "current" && <em>{ar ? "ساحتك الحالية" : "CURRENT ARENA"}</em>}
            </button>
          );
        })}
      </div>

      <div className="arena-selected-panel">
        <div className="arena-selected-heading">
          <div>
            <span className="eyebrow">{ar ? `الساحة ${selected.number}` : `ARENA ${selected.number}`}</span>
            <h3>{ar ? selected.ar : selected.name}</h3>
            <p>{ar ? `تبدأ هذه الساحة من ${selected.trophies.toLocaleString()} كأس.` : `This arena starts at ${selected.trophies.toLocaleString()} trophies.`}</p>
          </div>
          <div className="arena-selected-trophy"><Trophy size={19} /><strong>{selected.trophies.toLocaleString()}</strong></div>
        </div>

        <div className="arena-next-progress">
          <div className="arena-next-labels">
            <span>{ar ? "التقدم نحو الساحة التالية" : "PROGRESS TO NEXT ARENA"}</span>
            <strong>{nextArena ? (ar ? `${remaining.toLocaleString()} كأس متبقية` : `${remaining.toLocaleString()} trophies left`) : (ar ? "وصلت إلى نهاية طريق الكؤوس" : "Trophy Road completed")}</strong>
          </div>
          <div className="arena-progress-track"><span style={{ width: `${progress}%` }} /></div>
          <small>{nextArena ? (ar ? nextArena.ar : nextArena.name) : (ar ? "ساحة الأرواح" : "Spirit Square")}</small>
        </div>

        <div className="arena-deck-heading">
          <div>
            <div className="eyebrow">{ar ? "اقتراح الأكاديمية" : "ACADEMY RECOMMENDATION"}</div>
            <h3>{ar ? "تشكيلة مقترحة لهذه الساحة" : "Suggested deck for this arena"}</h3>
          </div>
          <span className="arena-deck-count">8 {ar ? "بطاقات" : "CARDS"}</span>
        </div>

        <div className="arena-recommended-deck">
          <div className="arena-recommended-deck-top">
            <div>
              <strong>{ar ? (arabicDeckTitles[deck.title] || deck.title) : deck.title}</strong>
              <small>{ar ? "تشكيلة تدريبية مقترحة" : deck.subtitle}</small>
            </div>
            <span><Zap size={14} />{deck.avg.toFixed(1)}</span>
          </div>
          <div className="arena-recommended-cards">
            {deck.cards.map(name => {
              const card = cards.find(item => item.name === name);
              return (
                <div className="arena-recommended-card" key={name} title={ar ? (card?.ar || name) : name}>
                  <CardImage name={name} className="arena-recommended-card-image" />
                  <small>{ar ? (card?.ar || name) : name}</small>
                </div>
              );
            })}
          </div>
          <button type="button" className="btn-primary arena-use-deck" onClick={useDeck}>
            {ar ? "استخدم التشكيلة في المنشئ" : "Use this deck in Builder"}
            <ChevronRight size={16} />
          </button>
          <p className="arena-deck-note">
            {ar
              ? "هذه تشكيلة تدريبية من مكتبة الأكاديمية وليست ضماناً بأن جميع بطاقاتها مفتوحة في هذه الساحة. استبدل أي بطاقة لم تفتحها بعد."
              : "This is a practice suggestion from the Academy library, not a guarantee that every card is unlocked in this arena. Replace any card you have not unlocked yet."}
          </p>
        </div>
      </div>
      <p className="arena-roadmap-footnote">
        {ar
          ? "ملاحظة: أدخل كؤوسك يدوياً. قد تؤثر متطلبات مستوى برج الملك في دخول بعض الساحات داخل اللعبة."
          : "Note: Enter your trophies manually. King Tower level gates may also affect arena access in-game."}
      </p>
    </section>
  );
}
