
import { useState } from "react";
import {
  Crown, Trophy, Star, Swords, Shield, Target,
  Search, RefreshCw, Users, CalendarDays, Zap
} from "lucide-react";

type Props = { lang: "ar" | "en" };

const normalizeTag = (tag = "") => tag.replace(/^#/, "").toUpperCase();

function formatBattleTime(value: string, ar: boolean) {
  if (!value) return "—";

  const match = value.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/);
  const date = match
    ? new Date(`${match[1]}-${match[2]}-${match[3]}T${match[4]}:${match[5]}:${match[6]}Z`)
    : new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat(ar ? "ar-IQ" : "en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

export default function PlayerProfile({ lang }: Props) {
  const ar = lang === "ar";

  const [tag, setTag] = useState("");
  const [player, setPlayer] = useState<any>(null);
  const [battles, setBattles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [battleError, setBattleError] = useState("");
  const [error, setError] = useState("");

  const lookup = async () => {
    if (!tag.trim() || loading) return;

    setLoading(true);
    setError("");
    setBattleError("");
    setPlayer(null);
    setBattles([]);

    try {
      const response = await fetch(
        "/api/player?tag=" + encodeURIComponent(tag.trim())
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || (ar ? "تعذر العثور على اللاعب." : "Player lookup failed."));
      }

      setPlayer(data);

      try {
        const battleResponse = await fetch(
          "/api/battlelog?tag=" + encodeURIComponent(tag.trim())
        );
        const battleData = await battleResponse.json();

        if (!battleResponse.ok) {
          throw new Error(battleData.error || "Battle log unavailable.");
        }

        setBattles(Array.isArray(battleData) ? battleData : []);
      } catch {
        setBattleError(
          ar
            ? "تعذر تحميل سجل المعارك حالياً."
            : "Battle history is currently unavailable."
        );
      }
    } catch (err: any) {
      setError(err.message || (ar ? "حدث خطأ أثناء البحث." : "An error occurred."));
    } finally {
      setLoading(false);
    }
  };

  const wins = Number(player?.wins || 0);
  const losses = Number(player?.losses || 0);
  const totalBattles = Number(player?.battleCount || wins + losses);
  const winRate = wins + losses > 0
    ? Math.round((wins / (wins + losses)) * 100)
    : 0;

  const stats = [
    { icon: Trophy, label: ar ? "الكؤوس" : "Trophies", value: player?.trophies ?? "—" },
    { icon: Crown, label: ar ? "أعلى كؤوس" : "Best trophies", value: player?.bestTrophies ?? "—" },
    { icon: Star, label: ar ? "مستوى الملك" : "King level", value: player?.expLevel ?? "—" },
    { icon: Swords, label: ar ? "المعارك" : "Battles", value: totalBattles },
    { icon: Target, label: ar ? "الانتصارات" : "Wins", value: wins },
    { icon: Shield, label: ar ? "الخسائر" : "Losses", value: losses }
  ];

  return (
    <section className="tool-panel player-profile-panel">
      <div className="tool-icon"><Crown /></div>

      <div className="profile-heading">
        <div>
          <span className="eyebrow">PLAYER INTELLIGENCE</span>
          <h3>{ar ? "ملف اللاعب الاحترافي" : "Player Profile"}</h3>
          <p>
            {ar
              ? "اكتشف إحصائيات حسابك وسجل معاركك."
              : "Explore your account statistics and recent battles."}
          </p>
        </div>
      </div>

      <div className="input-row profile-search">
        <input
          value={tag}
          onChange={e => setTag(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") lookup();
          }}
          placeholder={ar ? "أدخل رمز اللاعب مثل #ABC123" : "Player tag, e.g. #ABC123"}
        />
        <button className="btn-primary" onClick={lookup} disabled={loading || !tag.trim()}>
          {loading ? <RefreshCw className="spin-icon" size={15} /> : <Search size={15} />}
          {loading ? (ar ? "جارٍ البحث..." : "Loading...") : (ar ? "بحث" : "Search")}
        </button>
      </div>

      {error && <div className="notice error">{error}</div>}

      {player && (
        <div className="profile-content">
          <div className="profile-identity">
            <div className="profile-avatar"><Crown size={30} /></div>
            <div className="profile-identity-info">
              <h2>{player.name}</h2>
              <span>#{normalizeTag(player.tag)}</span>
              <div className="profile-meta">
                {player.arena?.name && <span>🏟️ {player.arena.name}</span>}
                {player.clan?.name && <span><Users size={13} /> {player.clan.name}</span>}
              </div>
            </div>
            <div className="profile-level">
              <small>{ar ? "مستوى الملك" : "KING LEVEL"}</small>
              <strong>{player.expLevel ?? "—"}</strong>
            </div>
          </div>

          <div className="profile-stats-grid">
            {stats.map(item => {
              const Icon = item.icon;
              return (
                <div className="profile-stat-card" key={item.label}>
                  <Icon size={18} />
                  <strong>{Number(item.value).toLocaleString(ar ? "ar-IQ" : "en")}</strong>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          <div className="profile-performance">
            <div className="performance-top">
              <div>
                <span>{ar ? "نسبة الفوز" : "WIN RATE"}</span>
                <strong>{winRate}%</strong>
              </div>
              <div className="performance-record">
                <span>{ar ? "الانتصارات" : "Wins"}: {wins}</span>
                <span>{ar ? "الخسائر" : "Losses"}: {losses}</span>
              </div>
            </div>
            <div className="performance-track">
              <div style={{ width: `${winRate}%` }} />
            </div>
            <div className="performance-footer">
              <span>{ar ? "الانتصارات الثلاثية" : "Three-crown wins"}</span>
              <strong>{player.threeCrownWins ?? "—"}</strong>
            </div>
          </div>

          <div className="profile-subsection">
            <div className="profile-section-title">
              <h4><Zap size={17} /> {ar ? "التشكيلة الحالية" : "Current Deck"}</h4>
              <span>{player.currentDeck?.length || 0} / 8</span>
            </div>

            {player.currentDeck?.length > 0 ? (
              <div className="profile-current-deck">
                {player.currentDeck.map((card: any, index: number) => (
                  <div className="profile-deck-card" key={`${card.id || card.name}-${index}`}>
                    {card.iconUrls?.medium ? (
                      <img src={card.iconUrls.medium} alt={card.name} />
                    ) : (
                      <span>🃏</span>
                    )}
                    <small>{card.name}</small>
                    <b>{ar ? "مستوى" : "Lv."} {card.level ?? "—"}</b>
                  </div>
                ))}
              </div>
            ) : (
              <p className="profile-muted">
                {ar ? "بيانات التشكيلة الحالية غير متاحة." : "Current deck data is unavailable."}
              </p>
            )}
          </div>

          <div className="profile-subsection">
            <div className="profile-section-title">
              <h4><CalendarDays size={17} /> {ar ? "آخر المعارك" : "Recent Battles"}</h4>
              <span>{battles.length}</span>
            </div>

            {battleError && <p className="profile-muted">{battleError}</p>}

            {!battleError && battles.length === 0 && (
              <p className="profile-muted">
                {ar ? "لا توجد معارك متاحة للعرض." : "No battles available to display."}
              </p>
            )}

            <div className="battle-list">
              {battles.slice(0, 10).map((battle: any, index: number) => {
                const ownTag = normalizeTag(player.tag);
                const ownTeam =
                  battle.team?.find((member: any) => normalizeTag(member.tag) === ownTag) ||
                  battle.team?.[0];

                const opponent = battle.opponent?.[0];
                const ownCrowns = Number(ownTeam?.crowns ?? 0);
                const opponentCrowns = Number(opponent?.crowns ?? 0);

                const result = ownCrowns > opponentCrowns
                  ? "win"
                  : ownCrowns < opponentCrowns
                    ? "loss"
                    : "draw";

                const resultLabel = result === "win"
                  ? (ar ? "فوز" : "Victory")
                  : result === "loss"
                    ? (ar ? "خسارة" : "Defeat")
                    : (ar ? "تعادل" : "Draw");

                return (
                  <article className="battle-row" key={`${battle.battleTime || "battle"}-${index}`}>
                    <div className={`battle-result ${result}`}>
                      {result === "win" ? "✓" : result === "loss" ? "×" : "—"}
                    </div>

                    <div className="battle-details">
                      <strong>{resultLabel}</strong>
                      <span>
                        {battle.gameMode?.name || battle.type || (ar ? "معركة" : "Battle")}
                        {" · "}
                        {formatBattleTime(battle.battleTime, ar)}
                      </span>
                      <div className="battle-score">
                        {ownTeam?.name || player.name} {ownCrowns}
                        <span>—</span>
                        {opponent?.name || (ar ? "الخصم" : "Opponent")} {opponentCrowns}
                      </div>
                      {ownTeam?.cards?.length > 0 && (
                        <div className="battle-cards">
                          {ownTeam.cards.slice(0, 8).map((card: any, cardIndex: number) => (
                            <span key={`${card.id || card.name}-${cardIndex}`}>
                              {card.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="tool-footnote">
        {ar
          ? "تعتمد المعلومات على البيانات التي توفرها Clash Royale API."
          : "Information depends on the data provided by the Clash Royale API."}
      </div>
    </section>
  );
}
