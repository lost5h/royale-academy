
import { useMemo, useState } from "react";
import { cards } from "./data";
import CardImage from "./CardImage";
import {
  Swords, Search, RefreshCw, Trophy, Target,
  Shield, Crown, Zap, BarChart3, Medal
} from "lucide-react";

type Props = { lang: "ar" | "en" };

const normalizeTag = (tag = "") => tag.replace(/^#/, "").toUpperCase();

function BattleAnalyzer({ lang }: Props) {
  const ar = lang === "ar";

  const [tag, setTag] = useState("");
  const [player, setPlayer] = useState<any>(null);
  const [battles, setBattles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyze = async () => {
    if (!tag.trim() || loading) return;

    setLoading(true);
    setError("");
    setPlayer(null);
    setBattles([]);

    try {
      const playerResponse = await fetch(
        "/api/player?tag=" + encodeURIComponent(tag.trim())
      );
      const playerData = await playerResponse.json();

      if (!playerResponse.ok) {
        throw new Error(playerData.error || "Player lookup failed.");
      }

      const battleResponse = await fetch(
        "/api/battlelog?tag=" + encodeURIComponent(tag.trim())
      );
      const battleData = await battleResponse.json();

      if (!battleResponse.ok) {
        throw new Error(battleData.error || "Battle history unavailable.");
      }

      setPlayer(playerData);
      setBattles(Array.isArray(battleData) ? battleData : []);
    } catch (err: any) {
      setError(
        err.message ||
        (ar ? "تعذر تحليل المعارك حالياً." : "Could not analyze battles.")
      );
    } finally {
      setLoading(false);
    }
  };

  const analysis = useMemo(() => {
    if (!player || battles.length === 0) return null;

    let wins = 0;
    let losses = 0;
    let draws = 0;
    let crownsFor = 0;
    let crownsAgainst = 0;

    const cardUsage: Record<string, number> = {};
    const modeUsage: Record<string, number> = {};

    const records = battles.slice(0, 25).map((battle: any) => {
      const ownTag = normalizeTag(player.tag);

      const ownTeam =
        battle.team?.find(
          (member: any) => normalizeTag(member.tag) === ownTag
        ) || battle.team?.[0];

      const opponents = battle.opponent || [];
      const ownCrowns = Number(ownTeam?.crowns || 0);
      const opponentCrowns = opponents.reduce(
        (sum: number, member: any) => sum + Number(member.crowns || 0),
        0
      );

      const result =
        ownCrowns > opponentCrowns
          ? "win"
          : ownCrowns < opponentCrowns
            ? "loss"
            : "draw";

      if (result === "win") wins++;
      else if (result === "loss") losses++;
      else draws++;

      crownsFor += ownCrowns;
      crownsAgainst += opponentCrowns;

      (ownTeam?.cards || []).forEach((card: any) => {
        const name = card.name || "Unknown";
        cardUsage[name] = (cardUsage[name] || 0) + 1;
      });

      const mode =
        battle.gameMode?.name ||
        battle.type ||
        (ar ? "غير معروف" : "Unknown");

      modeUsage[mode] = (modeUsage[mode] || 0) + 1;

      return {
        result,
        ownCrowns,
        opponentCrowns,
        mode,
        opponentName: opponents.map((p: any) => p.name).filter(Boolean).join(", ")
      };
    });

    const total = records.length;

    const topCards = Object.entries(cardUsage)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    const topModes = Object.entries(modeUsage)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    return {
      total,
      wins,
      losses,
      draws,
      winRate: total ? Math.round((wins / total) * 100) : 0,
      crownsFor,
      crownsAgainst,
      averageCrownsFor: total ? (crownsFor / total).toFixed(1) : "0",
      averageCrownsAgainst: total ? (crownsAgainst / total).toFixed(1) : "0",
      topCards,
      topModes,
      records
    };
  }, [player, battles, ar]);

  return (
    <section className="section battle-analyzer-section" id="battle-analyzer">
      <div className="section-heading">
        <div>
          <div className="eyebrow">BATTLE INTELLIGENCE</div>
          <h2>{ar ? "محلّل المعارك" : "Battle Analyzer"}</h2>
          <p>
            {ar
              ? "افهم أداءك واكتشف نقاط قوتك من خلال معاركك الأخيرة."
              : "Understand your performance and discover your strengths through recent battles."}
          </p>
        </div>
        <span className="section-index">05 / ANALYTICS</span>
      </div>

      <div className="battle-analyzer-panel">
        <div className="analyzer-intro">
          <div className="tool-icon purple"><BarChart3 /></div>
          <div>
            <h3>{ar ? "تحليل أداء اللاعب" : "Player Performance Analysis"}</h3>
            <p>
              {ar
                ? "أدخل رمز حسابك لتحليل آخر المعارك التي توفرها اللعبة."
                : "Enter your player tag to analyze the recent battles available from the game."}
            </p>
          </div>
        </div>

        <div className="input-row analyzer-search">
          <input
            value={tag}
            onChange={e => setTag(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") analyze();
            }}
            placeholder={ar ? "رمز اللاعب مثل #ABC123" : "Player tag, e.g. #ABC123"}
          />
          <button
            className="btn-primary"
            onClick={analyze}
            disabled={loading || !tag.trim()}
          >
            {loading
              ? <RefreshCw className="spin-icon" size={15} />
              : <Search size={15} />}
            {loading
              ? (ar ? "جارٍ التحليل..." : "Analyzing...")
              : (ar ? "حلّل معاركي" : "Analyze Battles")}
          </button>
        </div>

        {error && <div className="notice error">{error}</div>}

        {player && analysis && (
          <div className="analyzer-results">
            <div className="analyzer-player">
              <div className="analyzer-avatar"><Crown /></div>
              <div>
                <strong>{player.name}</strong>
                <span>#{normalizeTag(player.tag)}</span>
              </div>
              <div className="analyzer-battle-count">
                <small>{ar ? "المعارك المحللة" : "BATTLES ANALYZED"}</small>
                <b>{analysis.total}</b>
              </div>
            </div>

            <div className="analyzer-stat-grid">
              <div className="analyzer-stat">
                <Trophy />
                <strong>{analysis.winRate}%</strong>
                <span>{ar ? "معدل الفوز" : "Win rate"}</span>
              </div>
              <div className="analyzer-stat">
                <Medal />
                <strong>{analysis.wins}</strong>
                <span>{ar ? "الانتصارات" : "Wins"}</span>
              </div>
              <div className="analyzer-stat">
                <Shield />
                <strong>{analysis.losses}</strong>
                <span>{ar ? "الخسائر" : "Losses"}</span>
              </div>
              <div className="analyzer-stat">
                <Swords />
                <strong>{analysis.draws}</strong>
                <span>{ar ? "التعادلات" : "Draws"}</span>
              </div>
            </div>

            <div className="analyzer-block">
              <div className="analyzer-block-heading">
                <h4><Target /> {ar ? "مؤشر الأداء" : "Performance Overview"}</h4>
                <strong>{analysis.winRate}%</strong>
              </div>

              <div className="analyzer-win-track">
                <div style={{ width: `${analysis.winRate}%` }} />
              </div>

              <div className="analyzer-legend">
                <span>{ar ? "فوز" : "Wins"}: {analysis.wins}</span>
                <span>{ar ? "خسارة" : "Losses"}: {analysis.losses}</span>
                <span>{ar ? "تعادل" : "Draws"}: {analysis.draws}</span>
              </div>
            </div>

            <div className="analyzer-two-columns">
              <div className="analyzer-block">
                <h4><Zap /> {ar ? "تحليل التيجان" : "Crown Analysis"}</h4>
                <div className="analyzer-metric-row">
                  <span>{ar ? "إجمالي التيجان المكتسبة" : "Crowns earned"}</span>
                  <strong>{analysis.crownsFor}</strong>
                </div>
                <div className="analyzer-metric-row">
                  <span>{ar ? "تيجان الخصوم" : "Opponent crowns"}</span>
                  <strong>{analysis.crownsAgainst}</strong>
                </div>
                <div className="analyzer-metric-row">
                  <span>{ar ? "متوسط تيجانك لكل معركة" : "Your average crowns"}</span>
                  <strong>{analysis.averageCrownsFor}</strong>
                </div>
                <div className="analyzer-metric-row">
                  <span>{ar ? "متوسط تيجان الخصم" : "Opponent average crowns"}</span>
                  <strong>{analysis.averageCrownsAgainst}</strong>
                </div>
              </div>

              <div className="analyzer-block">
                <h4><Medal /> {ar ? "أنماط المعارك" : "Battle Modes"}</h4>
                {analysis.topModes.map(([mode, count]) => (
                  <div className="analyzer-mode-row" key={mode}>
                    <span>{mode}</span>
                    <strong>{count}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="analyzer-block">
              <h4><Zap /> {ar ? "أكثر البطاقات استخداماً في المعارك" : "Most Used Battle Cards"}</h4>
              {analysis.topCards.length ? (
                <div className="analyzer-card-list">
                  {analysis.topCards.map(([name, count]) => (
                    <div className="analyzer-card-item" key={name}>
                      <span className="analyzer-card-name">
                        {cards.some(card => card.name === name) && <CardImage name={name} className="analyzer-card-image" />}
                        {cards.find(card => card.name === name)?.[ar ? "ar" : "name"] || name}
                      </span>
                      <div className="analyzer-card-bar">
                        <div
                          style={{
                            width: `${(count / analysis.total) * 100}%`
                          }}
                        />
                      </div>
                      <strong>{count}</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="profile-muted">
                  {ar ? "لا تتوفر بيانات البطاقات." : "Card usage data is unavailable."}
                </p>
              )}
            </div>

            <div className="analyzer-block">
              <h4><Swords /> {ar ? "نتائج آخر المعارك" : "Recent Battle Results"}</h4>
              <div className="analyzer-history">
                {analysis.records.map((record, index) => (
                  <div className="analyzer-history-row" key={index}>
                    <span className={`battle-result ${record.result}`}>
                      {record.result === "win" ? "✓" : record.result === "loss" ? "×" : "—"}
                    </span>
                    <div>
                      <strong>
                        {record.result === "win"
                          ? (ar ? "فوز" : "Victory")
                          : record.result === "loss"
                            ? (ar ? "خسارة" : "Defeat")
                            : (ar ? "تعادل" : "Draw")}
                      </strong>
                      <small>{record.mode}</small>
                    </div>
                    <b>{record.ownCrowns} - {record.opponentCrowns}</b>
                  </div>
                ))}
              </div>
            </div>

            <p className="analyzer-disclaimer">
              {ar
                ? "التحليل مبني على المعارك التي توفرها واجهة اللعبة، وقد لا يمثل تاريخ الحساب بالكامل."
                : "Analysis is based on battles returned by the game API and may not represent the account's entire history."}
            </p>
          </div>
        )}

        {player && !analysis && (
          <p className="profile-muted">
            {ar
              ? "لم تتوفر معارك حديثة لتحليلها لهذا الحساب."
              : "No recent battles were available to analyze for this account."}
          </p>
        )}

        <div className="tool-footnote">
          {ar
            ? "يعتمد المحلّل على آخر المعارك التي توفرها Clash Royale API."
            : "The analyzer uses recent battles provided by the Clash Royale API."}
        </div>
      </div>
    </section>
  );
}

export default BattleAnalyzer;
