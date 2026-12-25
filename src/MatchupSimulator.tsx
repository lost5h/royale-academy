
import { useMemo, useState } from "react";
import {
  Swords,
  Shield,
  Zap,
  Target,
  Sparkles,
  ArrowLeftRight,
  Check,
  AlertTriangle
} from "lucide-react";
import { cards } from "./data";
import CardImage from "./CardImage";

type SavedDeck = {
  id: string;
  name: string;
  cards: string[];
};

type Props = {
  lang: "ar" | "en";
  currentDeck: string[];
  savedDecks: SavedDeck[];
};

const counterMap: Record<string, string[]> = {
  "Hog Rider": ["Cannon", "Tesla", "Goblin Cage", "Bomb Tower", "Inferno Tower", "Tornado"],
  "Giant": ["Inferno Tower", "Inferno Dragon", "Mini P.E.K.K.A", "P.E.K.K.A"],
  "Mega Knight": ["Inferno Tower", "P.E.K.K.A", "Mini P.E.K.K.A", "Knight"],
  "Balloon": ["Musketeer", "Archers", "Tesla", "Inferno Dragon", "Mega Minion"],
  "Graveyard": ["Poison", "Valkyrie", "Baby Dragon", "Mother Witch"],
  "Goblin Barrel": ["The Log", "Arrows", "Barbarian Barrel", "Zap"],
  "X-Bow": ["Rocket", "Earthquake", "Lightning", "Royal Giant"],
  "Lava Hound": ["Inferno Dragon", "Musketeer", "Mega Minion", "Fireball"],
  "Royal Giant": ["Inferno Tower", "Mini P.E.K.K.A", "P.E.K.K.A", "Hunter"],
  "Mortar": ["Earthquake", "Rocket", "Fireball", "Poison"],
  "Wall Breakers": ["The Log", "Arrows", "Zap", "Barbarian Barrel"],
  "Ram Rider": ["Cannon", "Tesla", "Inferno Tower", "Mini P.E.K.K.A"],
  "Golem": ["Inferno Tower", "Inferno Dragon", "P.E.K.K.A", "Mini P.E.K.K.A"],
  "Sparky": ["Zap", "Electro Wizard", "Lightning", "Rocket"],
  "Goblin Drill": ["Valkyrie", "Bomber", "Bomb Tower", "The Log"]
};

function getMetrics(names: string[]) {
  const selected = names
    .map(name => cards.find(card => card.name === name))
    .filter(Boolean) as typeof cards;

  const roles = selected.map(card => card.role.toLowerCase());

  return {
    count: selected.length,
    average: selected.length
      ? selected.reduce((sum, card) => sum + card.elixir, 0) / selected.length
      : 0,
    spells: roles.filter(role => role.includes("spell")).length,
    air: roles.filter(role =>
      role.includes("air") ||
      role.includes("ranged") ||
      role.includes("anti-air")
    ).length,
    buildings: roles.filter(role => role.includes("building")).length,
    winConditions: roles.filter(role => role.includes("win condition")).length,
    tankKillers: roles.filter(role => role.includes("tank killer")).length,
    cycle: selected.filter(card => card.elixir > 0 && card.elixir <= 2).length
  };
}

function getCounters(attackingDeck: string[], defendingDeck: string[]) {
  return attackingDeck
    .filter(name => counterMap[name]?.some(counter => defendingDeck.includes(counter)))
    .map(name => ({
      card: name,
      counters: counterMap[name].filter(counter => defendingDeck.includes(counter))
    }));
}

export default function MatchupSimulator({
  lang,
  currentDeck,
  savedDecks
}: Props) {
  const ar = lang === "ar";

  const [leftDeck, setLeftDeck] = useState<string[]>(
    () => currentDeck.slice(0, 8)
  );
  const [rightDeck, setRightDeck] = useState<string[]>([]);
  const [leftPreset, setLeftPreset] = useState("");
  const [rightPreset, setRightPreset] = useState("");

  const leftMetrics = useMemo(() => getMetrics(leftDeck), [leftDeck]);
  const rightMetrics = useMemo(() => getMetrics(rightDeck), [rightDeck]);

  const sharedCards = leftDeck.filter(name => rightDeck.includes(name));

  const leftCounters = useMemo(
    () => getCounters(leftDeck, rightDeck),
    [leftDeck, rightDeck]
  );

  const rightCounters = useMemo(
    () => getCounters(rightDeck, leftDeck),
    [rightDeck, leftDeck]
  );

  const updateCard = (
    side: "left" | "right",
    index: number,
    name: string
  ) => {
    const current = side === "left" ? leftDeck : rightDeck;

    if (name && current.some((item, i) => item === name && i !== index)) {
      return;
    }

    const next = [...current];
    next[index] = name;

    if (side === "left") {
      setLeftDeck(next);
      setLeftPreset("");
    } else {
      setRightDeck(next);
      setRightPreset("");
    }
  };

  const loadSavedDeck = (side: "left" | "right", id: string) => {
    const saved = savedDecks.find(item => item.id === id);
    if (!saved) return;

    const next = saved.cards.slice(0, 8);

    if (side === "left") {
      setLeftDeck(next);
      setLeftPreset(id);
    } else {
      setRightDeck(next);
      setRightPreset(id);
    }
  };

  const loadCurrentDeck = (side: "left" | "right") => {
    const next = currentDeck.slice(0, 8);

    if (side === "left") {
      setLeftDeck(next);
      setLeftPreset("");
    } else {
      setRightDeck(next);
      setRightPreset("");
    }
  };

  const clearDeck = (side: "left" | "right") => {
    if (side === "left") {
      setLeftDeck([]);
      setLeftPreset("");
    } else {
      setRightDeck([]);
      setRightPreset("");
    }
  };

  const renderDeckEditor = (
    side: "left" | "right",
    names: string[],
    preset: string
  ) => {
    const isLeft = side === "left";

    return (
      <div className={`matchup-team ${isLeft ? "team-left" : "team-right"}`}>
        <div className="matchup-team-heading">
          <div className="matchup-team-icon">
            {isLeft ? <Shield size={20} /> : <Swords size={20} />}
          </div>
          <div>
            <span>{isLeft ? (ar ? "الطرف الأول" : "SIDE A") : (ar ? "الطرف الثاني" : "SIDE B")}</span>
            <h3>{isLeft ? (ar ? "تشكيلتك" : "Your Deck") : (ar ? "تشكيلة الخصم" : "Opponent Deck")}</h3>
          </div>
          <strong>{names.filter(Boolean).length}/8</strong>
        </div>

        <div className="matchup-presets">
          <button
            type="button"
            className="matchup-load-current"
            onClick={() => loadCurrentDeck(side)}
          >
            {ar ? "تشكيلتي الحالية" : "Current deck"}
          </button>

          <select
            value={preset}
            onChange={event => loadSavedDeck(side, event.target.value)}
            aria-label={ar ? "التشكيلات المحفوظة" : "Saved decks"}
          >
            <option value="">
              {ar ? "اختر تشكيلة محفوظة" : "Load saved deck"}
            </option>
            {savedDecks.map(item => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="matchup-slots">
          {Array.from({ length: 8 }, (_, index) => (
            <label className="matchup-slot" key={index}>
              <span className="matchup-slot-number">{index + 1}</span>
              <select
                value={names[index] || ""}
                onChange={event => updateCard(side, index, event.target.value)}
                aria-label={`${isLeft ? "Side A" : "Side B"} card ${index + 1}`}
              >
                <option value="">
                  {ar ? "اختر بطاقة" : "Choose card"}
                </option>
                {cards.map(card => (
                  <option
                    key={card.name}
                    value={card.name}
                    disabled={names.some((name, i) => name === card.name && i !== index)}
                  >
                    {ar ? card.ar : card.name} · {card.elixir}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>

        <div className="matchup-card-preview">
          {names.filter(Boolean).map(name => {
            const card = cards.find(item => item.name === name);
            return card ? (
              <div className="matchup-card-preview-item" key={name} title={ar ? card.ar : card.name}>
                <CardImage name={name} className="matchup-card-preview-image" />
                <small>{ar ? card.ar : card.name}</small>
              </div>
            ) : null;
          })}
        </div>

        <div className="matchup-team-footer">
          <span>
            <Zap size={14} />
            {ar ? "متوسط الإكسير" : "Average elixir"}
          </span>
          <strong>{names.length ? getMetrics(names).average.toFixed(1) : "—"}</strong>
          <button type="button" onClick={() => clearDeck(side)}>
            {ar ? "مسح" : "Clear"}
          </button>
        </div>
      </div>
    );
  };

  const complete = leftMetrics.count === 8 && rightMetrics.count === 8;

  return (
    <section className="section matchup-section" id="matchup-simulator">
      <div className="section-heading">
        <div>
          <div className="eyebrow">HEAD TO HEAD ANALYSIS</div>
          <h2>{ar ? "محاكي المواجهات" : "Matchup Simulator"}</h2>
          <p>
            {ar
              ? "قارن تشكيلتين واكتشف التهديدات والفرص التكتيكية."
              : "Compare two decks and discover tactical threats and opportunities."}
          </p>
        </div>
        <span className="section-index">05 / MATCHUP LAB</span>
      </div>

      <div className="matchup-panel">
        <div className="matchup-intro">
          <div>
            <span>{ar ? "ساحة المواجهة" : "BATTLE ARENA"}</span>
            <h3>{ar ? "من يمتلك أفضلية التشكيلة؟" : "Which deck has the matchup edge?"}</h3>
            <p>
              {ar
                ? "أدخل 8 بطاقات لكل طرف للحصول على مقارنة تكتيكية."
                : "Enter 8 cards for each side to generate a tactical comparison."}
            </p>
          </div>
          <div className="matchup-versus">
            <span>A</span>
            <strong>VS</strong>
            <span>B</span>
          </div>
        </div>

        <div className="matchup-editors">
          {renderDeckEditor("left", leftDeck, leftPreset)}

          <div className="matchup-center-mark">
            <ArrowLeftRight size={23} />
          </div>

          {renderDeckEditor("right", rightDeck, rightPreset)}
        </div>

        {!complete ? (
          <div className="matchup-empty">
            <Target size={25} />
            <strong>
              {ar ? "أكمل التشكيلتين لبدء التحليل" : "Complete both decks to start"}
            </strong>
            <p>
              {ar
                ? `المتبقي: ${8 - leftMetrics.count} بطاقة للطرف الأول و${8 - rightMetrics.count} للطرف الثاني.`
                : `Remaining: ${8 - leftMetrics.count} cards for Side A and ${8 - rightMetrics.count} for Side B.`}
            </p>
          </div>
        ) : (
          <div className="matchup-results">
            <div className="matchup-results-heading">
              <div>
                <span>{ar ? "تقرير المواجهة" : "MATCHUP REPORT"}</span>
                <h3>{ar ? "المقارنة التكتيكية" : "Tactical Comparison"}</h3>
              </div>
              <span className="matchup-ready">
                <Check size={14} />
                {ar ? "اكتمل التحليل" : "ANALYSIS READY"}
              </span>
            </div>

            <div className="matchup-metrics">
              {[
                {
                  label: ar ? "متوسط الإكسير" : "AVG ELIXIR",
                  left: leftMetrics.average.toFixed(1),
                  right: rightMetrics.average.toFixed(1),
                  icon: <Zap size={17} />
                },
                {
                  label: ar ? "شروط الفوز" : "WIN CONDITIONS",
                  left: leftMetrics.winConditions,
                  right: rightMetrics.winConditions,
                  icon: <Target size={17} />
                },
                {
                  label: ar ? "التعاويذ" : "SPELLS",
                  left: leftMetrics.spells,
                  right: rightMetrics.spells,
                  icon: <Sparkles size={17} />
                },
                {
                  label: ar ? "الدفاع الجوي" : "AIR COVERAGE",
                  left: leftMetrics.air,
                  right: rightMetrics.air,
                  icon: <Shield size={17} />
                },
                {
                  label: ar ? "المباني" : "BUILDINGS",
                  left: leftMetrics.buildings,
                  right: rightMetrics.buildings,
                  icon: <Swords size={17} />
                },
                {
                  label: ar ? "مضادات الدبابات" : "TANK KILLERS",
                  left: leftMetrics.tankKillers,
                  right: rightMetrics.tankKillers,
                  icon: <Target size={17} />
                }
              ].map(item => (
                <div className="matchup-metric" key={item.label}>
                  <span>{item.icon}{item.label}</span>
                  <div>
                    <strong>{item.left}</strong>
                    <small>VS</small>
                    <strong>{item.right}</strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="matchup-shared">
              <span>{ar ? "البطاقات المشتركة" : "SHARED CARDS"}</span>
              <strong>{sharedCards.length}</strong>
              <p>
                {sharedCards.length
                  ? sharedCards.map(name => {
                      const card = cards.find(item => item.name === name);
                      return ar ? card?.ar : name;
                    }).join("، ")
                  : (ar ? "لا توجد بطاقات مشتركة بين التشكيلتين." : "No shared cards between the decks.")}
              </p>
            </div>

            <div className="matchup-counter-grid">
              <div className="matchup-counter-card">
                <h4><Check size={17} />{ar ? "تهديدات الطرف الأول التي يمكنه التعامل معها" : "Side A has potential answers to"}</h4>
                {leftCounters.length ? leftCounters.map(item => (
                  <p key={item.card}>
                    <strong>{cards.find(card => card.name === item.card)?.[ar ? "ar" : "name"]}</strong>
                    <span>
                      {ar ? "تواجهها:" : "answered by:"}{" "}
                      {item.counters.map(name => {
                        const card = cards.find(item => item.name === name);
                        return ar ? card?.ar : name;
                      }).join("، ")}
                    </span>
                  </p>
                )) : (
                  <p className="matchup-no-data">
                    {ar ? "لم يتم رصد تطابق مباشر من قائمة المواجهات المعروفة." : "No direct match found in the built-in matchup list."}
                  </p>
                )}
              </div>

              <div className="matchup-counter-card">
                <h4><AlertTriangle size={17} />{ar ? "تهديدات الطرف الثاني التي يمكنه التعامل معها" : "Side B has potential answers to"}</h4>
                {rightCounters.length ? rightCounters.map(item => (
                  <p key={item.card}>
                    <strong>{cards.find(card => card.name === item.card)?.[ar ? "ar" : "name"]}</strong>
                    <span>
                      {ar ? "تواجهها:" : "answered by:"}{" "}
                      {item.counters.map(name => {
                        const card = cards.find(item => item.name === name);
                        return ar ? card?.ar : name;
                      }).join("، ")}
                    </span>
                  </p>
                )) : (
                  <p className="matchup-no-data">
                    {ar ? "لم يتم رصد تطابق مباشر من قائمة المواجهات المعروفة." : "No direct match found in the built-in matchup list."}
                  </p>
                )}
              </div>
            </div>

            <div className="matchup-advice">
              <Sparkles size={20} />
              <div>
                <strong>{ar ? "ملاحظات تكتيكية" : "TACTICAL NOTES"}</strong>
                <p>
                  {leftMetrics.average > rightMetrics.average + 0.6
                    ? (ar
                      ? "الطرف الأول أعلى في متوسط الإكسير؛ انتبه إلى توقيت الإنفاق وتجنب وضع بطاقات كثيرة في هجمة واحدة."
                      : "Side A has a higher elixir average. Manage spending carefully and avoid overcommitting.")
                    : rightMetrics.average > leftMetrics.average + 0.6
                      ? (ar
                        ? "الطرف الثاني أعلى في متوسط الإكسير؛ قد يستفيد الطرف الأول من الضغط السريع وتدوير البطاقات."
                        : "Side B has a higher elixir average. Side A may benefit from faster pressure and cycling.")
                      : (ar
                        ? "متوسط الإكسير متقارب؛ ركّز على التوقيت والتدوير واستغلال البطاقات المضادة."
                        : "Elixir averages are close. Focus on timing, cycling, and making use of counter cards.")}
                </p>
                <p>
                  {leftMetrics.cycle > rightMetrics.cycle
                    ? (ar ? "الطرف الأول يمتلك بطاقات دورة أرخص أكثر." : "Side A has more low-cost cycle cards.")
                    : rightMetrics.cycle > leftMetrics.cycle
                      ? (ar ? "الطرف الثاني يمتلك بطاقات دورة أرخص أكثر." : "Side B has more low-cost cycle cards.")
                      : (ar ? "عدد بطاقات الدورة الرخيصة متساوٍ بين الطرفين." : "Both sides have the same number of low-cost cycle cards.")}
                </p>
              </div>
            </div>

            <p className="matchup-disclaimer">
              {ar
                ? "هذه مقارنة إرشادية مبنية على أدوار البطاقات وقائمة مضادات مدمجة، وليست توقعاً مؤكداً لنتيجة المعركة."
                : "This is an indicative comparison based on card roles and a built-in counter list, not a guaranteed battle prediction."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
