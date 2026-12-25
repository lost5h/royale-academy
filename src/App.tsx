
import { useEffect, useMemo, useState } from "react";
import {
  Swords, Crown, Shield, Sparkles, Search, Menu, X, Globe2,
  ChevronRight, Zap, Trophy, Target, BookOpen, WandSparkles,
  ExternalLink, Plus, Trash2, Copy, Check, UserRound, Star,
  Heart, HeartPulse, Info, Bookmark, BookmarkCheck
} from "lucide-react";
import { cards, sampleDecks } from "./data";
import PlayerProfile from "./PlayerProfile";
import BattleAnalyzer from "./BattleAnalyzer";
import MatchupSimulator from "./MatchupSimulator";
import { MetaIntelligence, StrategyAcademy, EvolutionAdvisor, DeckMatchupChecker } from "./AcademyFeatures";
import CardImage from "./CardImage";
import ArenaRoadmap from "./ArenaRoadmap";
import { BattleTactics, DeckDoctor, CardMastery, ProTraining } from "./AdvancedAcademy";

type Lang = "en" | "ar";
type ChatMessage = { role: "user" | "assistant"; content: string };
type SavedDeck = { id: string; name: string; cards: string[] };

const copy = {
  en: {
    nav: ["Home", "Decks", "Cards", "Arena Guide", "Tools"],
    heroKicker: "YOUR STRATEGY STARTS HERE",
    heroTitle: "Master the Arena.",
    heroText: "Build smarter decks, understand every card, and turn every battle into progress.",
    explore: "Explore decks",
    analyze: "Analyze my deck",
    live: "YOUR NEXT WIN STARTS WITH A BETTER PLAN",
    stats: [["8", "Cards in every deck"], ["4.0", "Average elixir target"], ["∞", "Ways to improve"]],
    featuresTitle: "Everything you need to climb",
    featuresSub: "One academy. Every strategy. A smarter way to play.",
    features: [
      ["Deck library", "Discover strategic deck ideas for different play styles.", "🃏"],
      ["Card encyclopedia", "Learn card roles, elixir costs, strengths and counters.", "📚"],
      ["Arena roadmap", "Plan your progression and understand your next goals.", "🏰"],
      ["AI strategy coach", "Ask for matchup advice and practical battle tips.", "✨"]
    ],
    decksTitle: "Featured deck ideas",
    decksSub: "Starter examples — adapt them to your card levels and current balance.",
    viewAll: "View deck builder",
    builderTitle: "Build your 8-card deck",
    builderSub: "Choose up to eight cards to calculate elixir and review your composition.",
    search: "Search cards...",
    selected: "Selected cards",
    average: "Average elixir",
    clear: "Clear deck",
    copy: "Copy deck",
    copied: "Copied!",
    analyzeTitle: "Deck check",
    need: "Add 8 cards to unlock the full deck check.",
    good: "Your deck has a complete 8-card lineup.",
    high: "High average elixir: consider adding cheaper cycle options.",
    low: "Low average elixir: make sure you have enough defensive power.",
    profileTitle: "Look up a player",
    profileSub: "Enter a public Clash Royale player tag to retrieve available profile statistics.",
    tag: "Player tag (example: #ABC123)",
    lookup: "Find player",
    loading: "Loading...",
    question: "Ask a Clash Royale question...",
    ask: "Ask coach",
    footer: "An independent fan project. Not affiliated with or endorsed by Supercell.",
    disclaimer: "Game data and balance can change. Verify card availability and current balance in-game.",
    error: "Something went wrong. Check your settings and try again.",
    wins: "Wins",
    losses: "Losses",
    trophies: "Trophies",
    king: "King level",
    guide: "Learn. Adapt. Win.",
    language: "العربية",
    cardsTitle: "Card encyclopedia",
    cardsSub: "Explore the cards currently included in this academy catalogue.",
    all: "All",
    favorites: "Favorites",
    rarity: "Rarity",
    details: "Card details",
    role: "Role",
    elixirCost: "Elixir cost",
    addToDeck: "Add to deck",
    savedDecks: "Saved decks",
    saveDeck: "Save current deck",
    deckName: "Deck name",
    save: "Save",
    remove: "Remove",
    noFavorites: "No favorite cards yet.",
    noSaved: "No saved decks yet.",
    favorite: "Add to favorites",
    unfavorite: "Remove from favorites",
    fullDeck: "Your deck already has 8 cards.",
    emptyDeck: "Choose cards from the library to start building."
  },
  ar: {
    nav: ["الرئيسية", "التشكيلات", "البطاقات", "دليل الساحات", "الأدوات"],
    heroKicker: "استراتيجيتك تبدأ من هنا",
    heroTitle: "سيطر على الساحة.",
    heroText: "ابنِ تشكيلات أذكى، وافهم كل بطاقة، وحوّل كل معركة إلى خطوة نحو التقدم.",
    explore: "اكتشف التشكيلات",
    analyze: "حلّل تشكيلتي",
    live: "فوزك القادم يبدأ بخطة أفضل",
    stats: [["8", "بطاقات في كل تشكيلة"], ["4.0", "متوسط إكسير مقترح"], ["∞", "طرق للتطور"]],
    featuresTitle: "كل ما تحتاجه للتقدم",
    featuresSub: "أكاديمية واحدة. استراتيجيات متعددة. أسلوب لعب أذكى.",
    features: [
      ["مكتبة التشكيلات", "اكتشف أفكار تشكيلات تناسب أساليب لعب مختلفة.", "🃏"],
      ["موسوعة البطاقات", "تعرف على أدوار البطاقات وتكلفتها ونقاط قوتها.", "📚"],
      ["خارطة الساحات", "خطط لتقدمك وحدد أهدافك القادمة.", "🏰"],
      ["مدرب الاستراتيجيات", "اطلب نصائح للمواجهات وتحسين أدائك.", "✨"]
    ],
    decksTitle: "تشكيلات مقترحة",
    decksSub: "أمثلة للانطلاق — عدّلها وفق مستويات بطاقاتك وتوازن اللعبة الحالي.",
    viewAll: "افتح منشئ التشكيلات",
    builderTitle: "أنشئ تشكيلتك من 8 بطاقات",
    builderSub: "اختر حتى ثماني بطاقات لحساب الإكسير ومراجعة تشكيلتك.",
    search: "ابحث عن بطاقة...",
    selected: "البطاقات المختارة",
    average: "متوسط الإكسير",
    clear: "مسح التشكيلة",
    copy: "نسخ التشكيلة",
    copied: "تم النسخ!",
    analyzeTitle: "فحص التشكيلة",
    need: "أضف 8 بطاقات لإظهار الفحص الكامل.",
    good: "تشكيلتك تحتوي على 8 بطاقات.",
    high: "متوسط الإكسير مرتفع: فكّر بإضافة بطاقات أرخص لتسريع الدورة.",
    low: "متوسط الإكسير منخفض: تأكد من امتلاك دفاع كافٍ.",
    profileTitle: "ابحث عن لاعب",
    profileSub: "أدخل رمز لاعب عام لجلب إحصائيات الحساب المتاحة.",
    tag: "رمز اللاعب (مثال: #ABC123)",
    lookup: "بحث عن اللاعب",
    loading: "جارٍ البحث...",
    question: "اكتب سؤالك عن كلاش رويال...",
    ask: "اسأل المدرب",
    footer: "مشروع جماهيري مستقل، غير تابع لشركة Supercell أو معتمد منها.",
    disclaimer: "قد تتغير بيانات اللعبة وتوازن البطاقات. تحقق من التحديثات داخل اللعبة.",
    error: "حدث خطأ. تحقق من الإعدادات وحاول مجدداً.",
    wins: "الانتصارات",
    losses: "الخسائر",
    trophies: "الكؤوس",
    king: "مستوى الملك",
    guide: "تعلّم. تكيف. انتصر.",
    language: "English",
    cardsTitle: "موسوعة البطاقات",
    cardsSub: "تصفح البطاقات الموجودة حالياً في مكتبة الأكاديمية.",
    all: "الكل",
    favorites: "المفضلة",
    rarity: "الندرة",
    details: "تفاصيل البطاقة",
    role: "الدور",
    elixirCost: "تكلفة الإكسير",
    addToDeck: "أضف إلى التشكيلة",
    savedDecks: "التشكيلات المحفوظة",
    saveDeck: "احفظ التشكيلة الحالية",
    deckName: "اسم التشكيلة",
    save: "حفظ",
    remove: "حذف",
    noFavorites: "لا توجد بطاقات مفضلة بعد.",
    noSaved: "لا توجد تشكيلات محفوظة بعد.",
    favorite: "أضف إلى المفضلة",
    unfavorite: "إزالة من المفضلة",
    fullDeck: "تشكيلتك تحتوي بالفعل على 8 بطاقات.",
    emptyDeck: "اختر البطاقات من المكتبة لبدء البناء."
  }
};

const featureIcons = [Swords, BookOpen, Shield, Sparkles];

function App() {
  const [lang, setLang] = useState<Lang>("ar");
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState("");
  const [deck, setDeck] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [playerTag, setPlayerTag] = useState("");
  const [player, setPlayer] = useState<any>(null);
  const [playerLoading, setPlayerLoading] = useState(false);
  const [playerError, setPlayerError] = useState("");
  const [question, setQuestion] = useState("");
  const [coachMessages, setCoachMessages] = useState<ChatMessage[]>([]);
  const [coachLoading, setCoachLoading] = useState(false);
  const [rarityFilter, setRarityFilter] = useState("All");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const [favoriteCards, setFavoriteCards] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("royale-favorite-cards") || "[]");
    } catch {
      return [];
    }
  });

  const [savedDecks, setSavedDecks] = useState<SavedDeck[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("royale-saved-decks") || "[]");
    } catch {
      return [];
    }
  });

  const [selectedCard, setSelectedCard] = useState<(typeof cards)[number] | null>(null);
  const [deckName, setDeckName] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const pageFromPath = (path: string) => {
    const routes: Record<string, string> = {
      "/": "home",
      "/guide": "guide",
      "/decks": "decks",
      "/cards": "cards",
      "/deck-builder": "builder",
      "/player": "tools",
      "/battle-analyzer": "battle-analyzer",
      "/matchup-simulator": "matchup-simulator",
      "/meta-intelligence": "meta-intelligence",
      "/strategy-academy": "strategy-academy",
      "/evolution-advisor": "evolution-advisor",
      "/deck-matchup-checker": "deck-matchup-checker",
      "/battle-tactics": "battle-tactics",
      "/deck-doctor": "deck-doctor",
      "/card-mastery": "card-mastery",
      "/pro-training": "pro-training"
    };
    const normalizedPath = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
    return routes[normalizedPath] || "home";
  };

  const [activePage, setActivePage] = useState(() => pageFromPath(window.location.pathname));

  const navigateTo = (page: string) => {
    const routes: Record<string, string> = {
      home: "/", guide: "/guide", decks: "/decks", cards: "/cards", builder: "/deck-builder",
      tools: "/player", "battle-analyzer": "/battle-analyzer",
      "matchup-simulator": "/matchup-simulator",
      "meta-intelligence": "/meta-intelligence",
      "strategy-academy": "/strategy-academy",
      "evolution-advisor": "/evolution-advisor",
      "deck-matchup-checker": "/deck-matchup-checker",
      "battle-tactics": "/battle-tactics",
      "deck-doctor": "/deck-doctor",
      "card-mastery": "/card-mastery",
      "pro-training": "/pro-training"
    };
    const path = routes[page] || "/";
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    setActivePage(page);
    setMobile(false);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  useEffect(() => {
    const handlePopState = () => setActivePage(pageFromPath(window.location.pathname));
    const handleNavigation = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!link) return;
      const id = link.getAttribute("href")?.slice(1) || "";
      if (id === "arena-roadmap") {
        event.preventDefault();
        navigateTo("guide");
        window.setTimeout(() => {
          const roadmap = document.getElementById("arena-roadmap");
          if (roadmap) {
            window.history.replaceState(null, "", "#arena-roadmap");
            roadmap.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 80);
        return;
      }
      const pages: Record<string, string> = {
        home: "home", arena: "guide", decks: "decks", cards: "cards",
        builder: "builder", tools: "tools", "battle-analyzer": "battle-analyzer",
        "matchup-simulator": "matchup-simulator",
        "meta-intelligence": "meta-intelligence",
        "strategy-academy": "strategy-academy",
        "evolution-advisor": "evolution-advisor",
        "deck-matchup-checker": "deck-matchup-checker",
        "battle-tactics": "battle-tactics", "deck-doctor": "deck-doctor",
        "card-mastery": "card-mastery", "pro-training": "pro-training"
      };
      if (!pages[id]) return;
      event.preventDefault();
      navigateTo(pages[id]);
    };
    window.addEventListener("popstate", handlePopState);
    const handleAcademyDeck = (event: Event) => {
      const names = (event as CustomEvent<string[]>).detail || [];
      setDeck(names.filter(name => cards.some(card => card.name === name)).slice(0, 8));
      navigateTo("builder");
    };
    document.addEventListener("click", handleNavigation);
    window.addEventListener("academy-use-deck", handleAcademyDeck);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("click", handleNavigation);
      window.removeEventListener("academy-use-deck", handleAcademyDeck);
    };
  }, []);

  const t = copy[lang];
  const ar = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.title = ar ? "Royale Academy — أكاديمية كلاش رويال" : "Royale Academy — Master the Arena";
  }, [lang, ar]);

  useEffect(() => {
    localStorage.setItem("royale-favorite-cards", JSON.stringify(favoriteCards));
  }, [favoriteCards]);

  useEffect(() => {
    localStorage.setItem("royale-saved-decks", JSON.stringify(savedDecks));
  }, [savedDecks]);

  const selectedCards = useMemo(
    () => deck.map(n => cards.find(c => c.name === n)).filter(Boolean) as typeof cards,
    [deck]
  );

  const avg = selectedCards.length
    ? selectedCards.reduce((sum, card) => sum + card.elixir, 0) / selectedCards.length
    : 0;

  const deckAnalysis = useMemo(() => {
    const roles = selectedCards.map(card => card.role.toLowerCase());

    const winConditions = roles.filter(role =>
      role.includes("win condition")
    ).length;

    const spells = roles.filter(role =>
      role.includes("spell")
    ).length;

    const airDefense = roles.filter(role =>
      role.includes("air") ||
      role.includes("ranged") ||
      role.includes("anti-air")
    ).length;

    const buildings = roles.filter(role =>
      role.includes("building")
    ).length;

    const cycleCards = selectedCards.filter(card => card.elixir <= 2).length;

    const strengths: string[] = [];
    const weaknesses: string[] = [];

    if (winConditions > 0) {
      strengths.push(ar ? "تمتلك شرط فوز واضحاً" : "Has a clear win condition");
    } else {
      weaknesses.push(ar ? "لا تحتوي على شرط فوز واضح" : "No clear win condition");
    }

    if (airDefense >= 2) {
      strengths.push(ar ? "دفاع جوي جيد" : "Good air defense");
    } else {
      weaknesses.push(ar ? "الدفاع الجوي يحتاج إلى تحسين" : "Air defense needs improvement");
    }

    if (spells >= 2) {
      strengths.push(ar ? "تنوع جيد في التعاويذ" : "Good spell coverage");
    } else {
      weaknesses.push(ar ? "خيارات التعاويذ محدودة" : "Limited spell options");
    }

    if (cycleCards >= 2) {
      strengths.push(ar ? "إمكانية تدوير سريعة" : "Good cycle potential");
    } else {
      weaknesses.push(ar ? "دورة البطاقات بطيئة نسبياً" : "Relatively slow card cycle");
    }

    if (buildings === 0) {
      weaknesses.push(ar ? "لا توجد مبانٍ دفاعية" : "No defensive building");
    }

    const score = Math.max(0, Math.min(100,
      45 +
      (winConditions > 0 ? 15 : 0) +
      (airDefense >= 2 ? 15 : 0) +
      (spells >= 2 ? 10 : 0) +
      (cycleCards >= 2 ? 10 : 0) +
      (buildings > 0 ? 5 : 0)
    ));

    return {
      strengths,
      weaknesses,
      score,
      winConditions,
      spells,
      airDefense,
      cycleCards
    };
  }, [selectedCards, ar]);

  const rarities = ["All", ...Array.from(new Set(cards.map(card => card.rarity)))];

  const matchesSearch = (card: (typeof cards)[number]) =>
    (card.name + " " + card.ar + " " + card.role)
      .toLowerCase()
      .includes(query.toLowerCase());

  const filteredCards = cards.filter(card => {
    const matchesRarity = rarityFilter === "All" || card.rarity === rarityFilter;
    const matchesFavorite = !showFavoritesOnly || favoriteCards.includes(card.name);
    return matchesSearch(card) && matchesRarity && matchesFavorite;
  });

  const builderCards = cards.filter(matchesSearch);

  const addCard = (name: string) => {
    setDeck(current =>
      current.includes(name)
        ? current
        : current.length < 8
          ? [...current, name]
          : current
    );
  };

  const useDeck = (names: string[]) => {
    setDeck(names.filter(name => cards.some(card => card.name === name)).slice(0, 8));
    navigateTo("builder");
  };

  const toggleFavorite = (name: string) => {
    setFavoriteCards(current =>
      current.includes(name)
        ? current.filter(item => item !== name)
        : [...current, name]
    );
  };

  const saveCurrentDeck = () => {
    if (deck.length !== 8) {
      setSaveMessage(ar ? "أكمل 8 بطاقات أولاً." : "Choose all 8 cards first.");
      return;
    }

    const name = deckName.trim() || `${ar ? "تشكيلة" : "Deck"} ${savedDecks.length + 1}`;

    setSavedDecks(current => [
      { id: `${Date.now()}`, name, cards: [...deck] },
      ...current
    ]);

    setDeckName("");
    setSaveMessage(ar ? "تم حفظ التشكيلة على هذا الجهاز." : "Deck saved on this device.");
  };

  const copyDeck = async () => {
    try {
      await navigator.clipboard?.writeText(deck.join(", "));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const lookupPlayer = async () => {
    setPlayerLoading(true);
    setPlayerError("");
    setPlayer(null);

    try {
      const response = await fetch("/api/player?tag=" + encodeURIComponent(playerTag));
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || t.error);
      setPlayer(data);
    } catch (error: any) {
      setPlayerError(error.message || t.error);
    } finally {
      setPlayerLoading(false);
    }
  };

  const askCoach = async (customQuestion?: string) => {
    const prompt = (customQuestion ?? question).trim();

    if (!prompt || coachLoading) return;

    const nextMessages = [
      ...coachMessages,
      { role: "user" as const, content: prompt }
    ];

    setCoachMessages(nextMessages);
    setQuestion("");
    setCoachLoading(true);

    try {
      const conversation = nextMessages
        .map(message => `${message.role === "user" ? "Player" : "Coach"}: ${message.content}`)
        .join("\n");

      const deckContext = deck.length
        ? `\nCurrent player deck: ${deck.join(", ")}. Average elixir: ${avg.toFixed(1)}.`
        : "";

      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: `You are an expert Clash Royale strategy coach. Stay strictly focused on Clash Royale. Give accurate and practical answers. Do not invent current balance or meta facts. If information is uncertain, say so. Reply in ${ar ? "Arabic" : "English"}. Use the conversation history for follow-up questions.${deckContext}\nConversation:\n${conversation}\nAnswer the latest player message clearly.`,
          language: lang
        })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Request failed");

      setCoachMessages(current => [
        ...current,
        {
          role: "assistant",
          content: data.answer || (ar ? "لم يصل رد من المدرب." : "The coach returned an empty response.")
        }
      ]);
    } catch (error: any) {
      setCoachMessages(current => [
        ...current,
        {
          role: "assistant",
          content: error.message || (ar ? "حدث خطأ أثناء الاتصال." : "A connection error occurred.")
        }
      ]);
    } finally {
      setCoachLoading(false);
    }
  };

  return (
    <div className={ar ? "app rtl" : "app"} dir={ar ? "rtl" : "ltr"} data-page={activePage}>
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark"><Crown size={23} /></span>
          <span>ROYALE <b>ACADEMY</b><small>MASTER THE ARENA</small></span>
        </a>

        <nav className="desktop-nav" aria-label={ar ? "التنقل الرئيسي" : "Main navigation"}>
          {t.nav.map((label, index) => (
            <a
              key={label}
              href={["#home", "#decks", "#cards", "#arena", "#tools"][index]}
              aria-current={(["home", "decks", "cards", "guide", "tools"][index] === activePage) ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button className="lang-btn" onClick={() => setLang(ar ? "en" : "ar")}>
            <Globe2 size={16} />{t.language}
          </button>
          <a className="top-cta" href="#builder">
            {t.analyze}<ChevronRight size={15} />
          </a>
          <button
            className="mobile-menu"
            onClick={() => setMobile(!mobile)}
            aria-label="Toggle menu"
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {mobile && (
        <nav className="mobile-nav" aria-label={ar ? "التنقل الرئيسي" : "Main navigation"}>
          {t.nav.map((label, index) => (
            <a
              onClick={() => setMobile(false)}
              key={label}
              href={["#home", "#decks", "#cards", "#arena", "#tools"][index]}
              aria-current={(["home", "decks", "cards", "guide", "tools"][index] === activePage) ? "page" : undefined}
            >
              {label}
            </a>
          ))}
          {[
            ["meta-intelligence", ar ? "ذكاء الميتا" : "Meta Intelligence"],
            ["strategy-academy", ar ? "أكاديمية الاستراتيجيات" : "Strategy Academy"],
            ["evolution-advisor", ar ? "مستشار التطورات" : "Evolution Advisor"],
            ["deck-matchup-checker", ar ? "فاحص المواجهات" : "Deck Matchup Checker"],
            ["battle-tactics", ar ? "تكتيكات المعارك" : "Battle Tactics"],
            ["deck-doctor", ar ? "طبيب التشكيلات" : "Deck Doctor"],
            ["card-mastery", ar ? "إتقان البطاقات" : "Card Mastery"],
            ["pro-training", ar ? "التدريب الاحترافي" : "Pro Training"]
          ].map(([page, label]) => <a key={page} href={"#" + page} onClick={() => setMobile(false)} aria-current={activePage === page ? "page" : undefined}>{label}</a>)}
        </nav>
      )}

      <aside className="dashboard-sidebar">
        <div className="sidebar-heading">
          <div className="sidebar-heading-icon"><Crown size={19} /></div>
          <div>
            <strong>ROYale <b>ACADEMY</b></strong>
            <small>{ar ? "مركز قيادة اللاعب" : "PLAYER COMMAND CENTER"}</small>
          </div>
        </div>

        <div className="sidebar-label">
          {ar ? "القائمة الرئيسية" : "MAIN MENU"}
        </div>

        <a className={`sidebar-link ${activePage === "home" ? "active" : ""}`} href="#home">
          <Crown size={18} />
          <span>{ar ? "الرئيسية" : "Dashboard"}</span>
        </a>

        <a className={`sidebar-link ${activePage === "decks" ? "active" : ""}`} href="#decks">
          <Swords size={18} />
          <span>{ar ? "التشكيلات" : "Deck Library"}</span>
        </a>

        <a className={`sidebar-link ${activePage === "cards" ? "active" : ""}`} href="#cards">
          <BookOpen size={18} />
          <span>{ar ? "مكتبة البطاقات" : "Card Library"}</span>
        </a>

        <a className={`sidebar-link ${activePage === "guide" ? "active" : ""}`} href="#arena">
          <Shield size={18} />
          <span>{ar ? "دليل الأكاديمية" : "Academy Guide"}</span>
        </a>

        <a className={`sidebar-link ${activePage === "builder" ? "active" : ""}`} href="#builder">
          <Plus size={18} />
          <span>{ar ? "منشئ التشكيلات" : "Deck Builder"}</span>
        </a>

        <div className="sidebar-label">
          {ar ? "أدوات اللاعب" : "PLAYER TOOLS"}
        </div>

        <a className={`sidebar-link ${activePage === "tools" ? "active" : ""}`} href="#tools">
          <UserRound size={18} />
          <span>{ar ? "ملف اللاعب والمدرب" : "Player & AI Coach"}</span>
        </a>

        <a className={`sidebar-link ${activePage === "battle-analyzer" ? "active" : ""}`} href="#battle-analyzer">
          <Trophy size={18} />
          <span>{ar ? "محلل المعارك" : "Battle Analyzer"}</span>
        </a>

        <a className={`sidebar-link ${activePage === "matchup-simulator" ? "active" : ""}`}href="#matchup-simulator">
          <Swords size={18} />
          <span>{ar ? "محاكي المواجهات" : "Matchup Simulator"}</span>
        </a>

        

        <div className="sidebar-label">{ar ? "مركز الاستراتيجية" : "STRATEGY CENTER"}</div>
        <a className={`sidebar-link ${activePage === "meta-intelligence" ? "active" : ""}`} href="#meta-intelligence"><Target size={18}/><span>{ar ? "ذكاء الميتا" : "Meta Intelligence"}</span></a>
        <a className={`sidebar-link ${activePage === "strategy-academy" ? "active" : ""}`} href="#strategy-academy"><BookOpen size={18}/><span>{ar ? "أكاديمية الاستراتيجيات" : "Strategy Academy"}</span></a>
        <a className={`sidebar-link ${activePage === "evolution-advisor" ? "active" : ""}`} href="#evolution-advisor"><Sparkles size={18}/><span>{ar ? "مستشار التطورات" : "Evolution Advisor"}</span></a>
        <a className={`sidebar-link ${activePage === "deck-matchup-checker" ? "active" : ""}`} href="#deck-matchup-checker"><Swords size={18}/><span>{ar ? "فاحص المواجهات" : "Deck Matchup Checker"}</span></a>
        <a className={`sidebar-link ${activePage === "battle-tactics" ? "active" : ""}`} href="#battle-tactics"><Swords size={18}/><span>{ar ? "تكتيكات المعارك" : "Battle Tactics"}</span></a>
        <a className={`sidebar-link ${activePage === "deck-doctor" ? "active" : ""}`} href="#deck-doctor"><HeartPulse size={18}/><span>{ar ? "طبيب التشكيلات" : "Deck Doctor"}</span></a>
        <a className={`sidebar-link ${activePage === "card-mastery" ? "active" : ""}`} href="#card-mastery"><BookOpen size={18}/><span>{ar ? "إتقان البطاقات" : "Card Mastery"}</span></a>
        <a className={`sidebar-link ${activePage === "pro-training" ? "active" : ""}`} href="#pro-training"><Trophy size={18}/><span>{ar ? "التدريب الاحترافي" : "Pro Training"}</span></a>

        <details className="sidebar-help">
          <summary>{ar ? "شرح القوائم وكيفية استخدامها" : "How to use each menu"}</summary>
          <div className="sidebar-help-content">
            <p><strong>{ar ? "الرئيسية:" : "Home:"}</strong> {ar ? "نظرة عامة وروابط سريعة إلى أهم أقسام الأكاديمية." : "Overview and quick links to the academy's main areas."}</p>
            <p><strong>{ar ? "التشكيلات:" : "Deck Library:"}</strong> {ar ? "استعرض التشكيلات الجاهزة، ثم افتح أي تشكيلة لتجربتها أو تعديلها." : "Browse ready-made decks and load one to try or edit."}</p>
            <p><strong>{ar ? "مكتبة البطاقات:" : "Card Library:"}</strong> {ar ? "ابحث عن البطاقات وتعرّف على تكلفتها وندرتها ودورها." : "Search cards and review their cost, rarity and role."}</p>
            <p><strong>{ar ? "دليل الأكاديمية:" : "Academy Guide:"}</strong> {ar ? "تعرف على أساسيات اللعب ومفاهيم التقدم في الساحات." : "Learn core gameplay concepts and arena progression."}</p>
            <p><strong>{ar ? "منشئ التشكيلات:" : "Deck Builder:"}</strong> {ar ? "اختر ثماني بطاقات، راقب متوسط الإكسير، ثم حلّل تشكيلتك واحفظها." : "Choose eight cards, check average elixir, analyze and save your deck."}</p>
            <p><strong>{ar ? "ملف اللاعب والمدرب:" : "Player & AI Coach:"}</strong> {ar ? "ابحث عن ملف لاعب باستخدام رمزه، أو اطرح سؤالاً على المدرب." : "Look up a player by tag or ask the strategy coach a question."}</p>
            <p><strong>{ar ? "محلل المعارك:" : "Battle Analyzer:"}</strong> {ar ? "راجع بيانات المعارك المتاحة لفهم نتائجك وأدائك." : "Review available battle data to understand your performance."}</p>
            <p><strong>{ar ? "محاكي المواجهات:" : "Matchup Simulator:"}</strong> {ar ? "تدرّب على مواجهة تشكيلات أخرى وافهم خيارات الرد المناسبة." : "Practice against other deck archetypes and explore responses."}</p>
            <p><strong>{ar ? "ذكاء الميتا:" : "Meta Intelligence:"}</strong> {ar ? "تصفح تشكيلات كاملة من ثماني بطاقات حسب أسلوب اللعب وحمّلها إلى المنشئ." : "Browse full eight-card archetypes by play style and load them into the builder."}</p>
            <p><strong>{ar ? "أكاديمية الاستراتيجيات:" : "Strategy Academy:"}</strong> {ar ? "افتح الدروس المصنفة وشاهد الفيديوهات لتطوير قراراتك." : "Open categorized lessons and watch videos to improve your decisions."}</p>
            <p><strong>{ar ? "مستشار التطورات:" : "Evolution Advisor:"}</strong> {ar ? "اختر أسلوب لعبك وبطاقة التطور للحصول على اقتراح إرشادي." : "Choose your play style and an evolution card for guidance."}</p>
            <p><strong>{ar ? "فاحص المواجهات:" : "Deck Matchup Checker:"}</strong> {ar ? "قارن تشكيلتك بتشكيلة خصم وافحص نقاط القوة والضعف بصورة إرشادية." : "Compare your deck with an opponent archetype and review indicative strengths and weaknesses."}</p>
            <p><strong>{ar ? "تكتيكات المعارك:" : "Battle Tactics:"}</strong> {ar ? "تعلم خطط الهجوم والدفاع والتعامل مع التهديدات الشائعة." : "Learn attack, defense and common threat response playbooks."}</p>
            <p><strong>{ar ? "طبيب التشكيلات:" : "Deck Doctor:"}</strong> {ar ? "افحص تشكيلتك وعدّل بطاقاتها ثم انقلها إلى المنشئ." : "Review and edit your deck, then load it into the builder."}</p>
            <p><strong>{ar ? "إتقان البطاقات:" : "Card Mastery:"}</strong> {ar ? "استعرض طريقة استخدام البطاقات ونقاط القوة والضعف والتآزر." : "Explore card usage, strengths, weaknesses and synergies."}</p>
            <p><strong>{ar ? "التدريب الاحترافي:" : "Pro Training:"}</strong> {ar ? "حل سيناريوهات تفاعلية وتعلم من شرح الإجابات." : "Solve interactive scenarios and learn from answer explanations."}</p>
          </div>
        </details>
        <div className="sidebar-bottom">
          <div className="sidebar-mini-logo"><Crown size={22} /></div>
          <strong>ROYALE ACADEMY</strong>
          <small>DESIGNED BY LOST</small>
          <div className="sidebar-version">STRATEGY • SKILL • VICTORY</div>
        </div>
      </aside>

      <main>
        <section className="dashboard-home" id="home">
          <div className="dashboard-welcome">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                {ar ? "مركز قيادة اللاعب" : "PLAYER COMMAND CENTER"}
              </div>

              <h1>
                {ar ? <>مرحباً بك في<br /><em>الأكاديمية.</em></> : <>Welcome to<br /><em>the Academy.</em></>}
              </h1>

              <p>
                {ar
                  ? "تابع تقدمك، طوّر تشكيلاتك، واستعد لمعركتك القادمة."
                  : "Track your progress, refine your decks, and prepare for your next battle."}
              </p>

              <div className="dashboard-welcome-actions">
                <a className="btn-primary" href="#builder">
                  <Swords size={16} />
                  {ar ? "أنشئ تشكيلة" : "Build a deck"}
                </a>
                <a className="btn-secondary" href="#cards">
                  <BookOpen size={16} />
                  {ar ? "استكشف البطاقات" : "Explore cards"}
                </a>
              </div>
            </div>

            <div className="dashboard-emblem">
              <div className="dashboard-arena-orbit" aria-hidden="true"><i /><i /><i /></div>
              <div className="dashboard-arena-art" aria-hidden="true">
                <CardImage name="P.E.K.K.A" className="arena-character arena-character-main" />
                <CardImage name="Princess" className="arena-character arena-character-side" />
                <CardImage name="Knight" className="arena-character arena-character-front" />
              </div>
              <div className="dashboard-emblem-caption">
                <span><Crown size={15} /> ROYALE ACADEMY</span>
                <small>STRATEGY • SKILL • VICTORY</small>
              </div>
            </div>
          </div>

          <div className="dashboard-stats">
            <div className="dashboard-stat">
              <span className="dashboard-stat-icon"><Swords size={19} /></span>
              <div>
                <strong>{savedDecks.length}</strong>
                <small>{ar ? "تشكيلات محفوظة" : "Saved decks"}</small>
              </div>
            </div>

            <div className="dashboard-stat">
              <span className="dashboard-stat-icon"><Heart size={19} /></span>
              <div>
                <strong>{favoriteCards.length}</strong>
                <small>{ar ? "بطاقات مفضلة" : "Favorite cards"}</small>
              </div>
            </div>

            <div className="dashboard-stat">
              <span className="dashboard-stat-icon"><Target size={19} /></span>
              <div>
                <strong>{deck.length}/8</strong>
                <small>{ar ? "بطاقات تشكيلتك الحالية" : "Current deck cards"}</small>
              </div>
            </div>

            <div className="dashboard-stat">
              <span className="dashboard-stat-icon"><BookOpen size={19} /></span>
              <div>
                <strong>{cards.length}</strong>
                <small>{ar ? "بطاقات في المكتبة" : "Cards in library"}</small>
              </div>
            </div>
          </div>

          <div className="dashboard-home-grid">
            <div className="dashboard-quick-panel">
              <div className="dashboard-panel-heading">
                <div>
                  <span>{ar ? "ابدأ من هنا" : "GET STARTED"}</span>
                  <h3>{ar ? "الوصول السريع" : "Quick Access"}</h3>
                </div>
                <Zap size={20} />
              </div>

              <div className="dashboard-quick-grid">
                <a href="#builder" className="dashboard-quick-link">
                  <span><Plus size={20} /></span>
                  <strong>{ar ? "منشئ التشكيلات" : "Deck Builder"}</strong>
                  <small>{ar ? "أنشئ تشكيلتك" : "Create your deck"}</small>
                </a>

                <a href="#cards" className="dashboard-quick-link">
                  <span><BookOpen size={20} /></span>
                  <strong>{ar ? "مكتبة البطاقات" : "Card Library"}</strong>
                  <small>{ar ? "اكتشف البطاقات" : "Explore cards"}</small>
                </a>

                <a href="#tools" className="dashboard-quick-link">
                  <span><UserRound size={20} /></span>
                  <strong>{ar ? "ملف اللاعب" : "Player Profile"}</strong>
                  <small>{ar ? "تابع إحصائياتك" : "View your stats"}</small>
                </a>

                <a href="#battle-analyzer" className="dashboard-quick-link">
                  <span><Trophy size={20} /></span>
                  <strong>{ar ? "محلل المعارك" : "Battle Analyzer"}</strong>
                  <small>{ar ? "حلّل أداءك" : "Analyze battles"}</small>
                </a>
              </div>
            </div>

            <div className="dashboard-recent-panel">
              <div className="dashboard-panel-heading">
                <div>
                  <span>{ar ? "مكتبتك الشخصية" : "YOUR COLLECTION"}</span>
                  <h3>{ar ? "آخر التشكيلات" : "Recent Decks"}</h3>
                </div>
                <a href="#decks">
                  {ar ? "عرض الكل" : "Explore"} <ChevronRight size={15} />
                </a>
              </div>

              {savedDecks.length > 0 ? (
                <div className="dashboard-recent-list">
                  {savedDecks.slice(0, 3).map(item => (
                    <button
                      className="dashboard-recent-item"
                      key={item.id}
                      onClick={() => useDeck(item.cards)}
                    >
                      <span className="dashboard-recent-emojis">
                        {item.cards.slice(0, 4).map(name => (
                          <span key={name}>
                            <CardImage name={name} className="dashboard-recent-card-image" />
                          </span>
                        ))}
                      </span>
                      <span className="dashboard-recent-info">
                        <strong>{item.name}</strong>
                        <small>{item.cards.length} {ar ? "بطاقات" : "cards"}</small>
                      </span>
                      <ChevronRight size={17} />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="dashboard-empty">
                  <span><Swords size={27} /></span>
                  <strong>{ar ? "لا توجد تشكيلات محفوظة بعد" : "No saved decks yet"}</strong>
                  <p>{ar ? "أنشئ تشكيلتك الأولى وستظهر هنا." : "Build your first deck and it will appear here."}</p>
                  <a href="#builder">
                    {ar ? "ابدأ الآن" : "Get started"} <ChevronRight size={14} />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="section" id="arena">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{t.guide}</div>
              <h2>{t.featuresTitle}</h2>
              <p>{t.featuresSub}</p>
            </div>
            <span className="section-index">01 / ACADEMY</span>
          </div>

          <div className="feature-grid">
            {t.features.map((feature, index) => {
              const Icon = featureIcons[index];

              return (
                <a
                  className="feature-card"
                  href={["#decks", "#cards", "#arena-roadmap", "#tools"][index]}
                  key={feature[0]}
                >
                  <div className="feature-top">
                    <span className="feature-icon"><Icon size={21} /></span>
                    <span className="feature-number">0{index + 1}</span>
                  </div>
                  <div className="feature-emoji">{feature[2]}</div>
                  <h3>{feature[0]}</h3>
                  <p>{feature[1]}</p>
                  <span className="feature-link">
                    {ar ? "اكتشف المزيد" : "EXPLORE"}<ChevronRight size={14} />
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        <ArenaRoadmap lang={lang} />

        <section className="section decks-section" id="decks">
          <div className="section-heading">
            <div>
              <div className="eyebrow">PICK YOUR PLAYSTYLE</div>
              <h2>{t.decksTitle}</h2>
              <p>{t.decksSub}</p>
            </div>
            <a className="text-link" href="#builder">
              {t.viewAll}<ChevronRight size={16} />
            </a>
          </div>

          <div className="deck-grid">
            {sampleDecks.map((item, index) => (
              <article className="deck-card" key={item.title}>
                <div className={`deck-visual deck-v${index}`}>
                  <span className="deck-tag">{item.tag}</span>
                  <div className="deck-emojis">
                    {item.cards.slice(0, 4).map(name => (
                      <span key={name}>
                        <CardImage name={name} className="deck-card-image" />
                      </span>
                    ))}
                  </div>
                  <div className="deck-visual-bottom">
                    <span>ROYALE ACADEMY</span>
                    <Crown size={18} />
                  </div>
                </div>

                <div className="deck-info">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                  </div>
                  <div className="elixir-pill">
                    <Zap size={13} />{item.avg.toFixed(1)}
                  </div>
                </div>

                <div className="deck-card-footer">
                  <span>{item.cards.length} CARDS</span>
                  <button onClick={() => useDeck(item.cards)}>
                    {ar ? "جرّب التشكيلة" : "TRY THIS DECK"}<ChevronRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section cards-section card-vault-section" id="cards">
          <div className="section-heading">
            <div>
              <div className="eyebrow">THE ROYALE COLLECTION</div>
              <h2>{t.cardsTitle}</h2>
              <p>{t.cardsSub}</p>
            </div>
            <span className="section-index">02 / CARD VAULT</span>
          </div>

          <div className="card-vault-panel">
            <div className="card-vault-toolbar">
              <div className="card-vault-search">
                <Search size={17} />
                <input
                  value={query}
                  onChange={event => setQuery(event.target.value)}
                  placeholder={t.search}
                />
              </div>

              <select
                value={rarityFilter}
                onChange={event => setRarityFilter(event.target.value)}
                aria-label={t.rarity}
              >
                {rarities.map(rarity => (
                  <option key={rarity} value={rarity}>
                    {rarity === "All" ? t.all : rarity}
                  </option>
                ))}
              </select>

              <button
                className={`card-vault-filters ${showFavoritesOnly ? "active" : ""}`}
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              >
                <Heart size={15} />
                {t.favorites}
              </button>
            </div>

            <div className="card-vault-count">
              <span>{ar ? "البطاقات المتاحة" : "AVAILABLE CARDS"}</span>
              <strong>{filteredCards.length}</strong>
            </div>

            <div className="card-vault-grid">
              {filteredCards.map(card => (
                <article className="vault-card" key={card.name}>
                  <button
                    className="vault-card-button"
                    onClick={() => setSelectedCard(card)}
                  >
                    <span className="vault-card-top">
                      <span className="vault-elixir">{card.elixir}</span>
                      <span className="vault-card-rarity">{card.rarity}</span>
                    </span>

                    <span className="vault-card-art">
                      <CardImage name={card.name} className="vault-card-image" />
                    </span>

                    <span className="vault-card-title">
                      {ar ? card.ar : card.name}
                    </span>

                    <span className="vault-card-action">
                      {ar ? "عرض التفاصيل" : "VIEW CARD"}
                    </span>
                  </button>

                  <button
                    className={`vault-favorite ${favoriteCards.includes(card.name) ? "is-favorite" : ""}`}
                    aria-label={favoriteCards.includes(card.name) ? t.unfavorite : t.favorite}
                    onClick={() => toggleFavorite(card.name)}
                  >
                    <Heart
                      size={15}
                      fill={favoriteCards.includes(card.name) ? "currentColor" : "none"}
                    />
                  </button>
                </article>
              ))}
            </div>

            {filteredCards.length === 0 && (
              <p className="empty-state">
                {showFavoritesOnly
                  ? t.noFavorites
                  : (ar ? "لا توجد بطاقات تطابق البحث." : "No cards match your search.")}
              </p>
            )}
          </div>
        </section>

        <section className="section builder-section" id="builder">
          <div className="section-heading">
            <div>
              <div className="eyebrow">YOUR CARDS. YOUR STRATEGY.</div>
              <h2>{t.builderTitle}</h2>
              <p>{t.builderSub}</p>
            </div>
            <span className="section-index">03 / DECK LAB</span>
          </div>

          <div className="builder-layout">
            <div className="builder-main">
              <div className="builder-toolbar">
                <div className="search-box">
                  <Search size={17} />
                  <input
                    value={query}
                    onChange={event => setQuery(event.target.value)}
                    placeholder={t.search}
                  />
                </div>
                <span className="card-count">{deck.length} / 8</span>
              </div>

              <div className="card-library">
                {builderCards.map(card => (
                  <button
                    key={card.name}
                    className={`game-card ${deck.includes(card.name) ? "chosen" : ""}`}
                    onClick={() => addCard(card.name)}
                    disabled={!deck.includes(card.name) && deck.length >= 8}
                  >
                    <span className="game-card-emoji"><CardImage name={card.name} className="game-card-image" /></span>
                    <span className="game-card-name">{ar ? card.ar : card.name}</span>
                    <span className="game-card-meta">
                      <span className="elixir-dot">{card.elixir}</span>
                      {card.rarity}
                    </span>
                    {deck.includes(card.name) && (
                      <span className="chosen-check"><Check size={12} /></span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <aside className="deck-sidebar">
              <div className="sidebar-title">
                <h3>{t.selected}</h3>
                <span className="deck-progress-count">{deck.length}/8</span>
              </div>

              <div className="deck-progress">
                <div
                  className="deck-progress-fill"
                  style={{ width: `${(deck.length / 8) * 100}%` }}
                />
              </div>

              <div className="deck-progress-label">
                <span>{ar ? "اكتمال التشكيلة" : "DECK COMPLETION"}</span>
                <strong>{Math.round((deck.length / 8) * 100)}%</strong>
              </div>

              <div className="selected-grid">
                {Array.from({ length: 8 }, (_, index) => {
                  const card = selectedCards[index];

                  return (
                    <div className={`selected-slot ${card ? "filled" : ""}`} key={index}>
                      {card ? (
                        <>
                          <span className="selected-card-art"><CardImage name={card.name} className="selected-card-image" /></span>
                          <small>{ar ? card.ar : card.name}</small>
                          <button
                            aria-label="Remove card"
                            onClick={() => setDeck(current => current.filter(name => name !== card.name))}
                          >
                            <X size={12} />
                          </button>
                        </>
                      ) : (
                        <span className="slot-plus"><Plus size={17} /></span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="avg-row">
                <span>{t.average}</span>
                <strong><Zap size={16} />{avg.toFixed(1)}</strong>
              </div>

              <div className="sidebar-actions">
                <button className="btn-primary full" onClick={() => setDeck([])}>
                  <Trash2 size={15} />{t.clear}
                </button>
                <button className="btn-secondary full" onClick={copyDeck} disabled={!deck.length}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? t.copied : t.copy}
                </button>
              </div>

              <div className="analysis-box">
                <div className="analysis-title">
                  <Sparkles size={16} />{t.analyzeTitle}
                </div>
                <p>{deck.length < 8 ? t.need : t.good}</p>
                {deck.length === 8 && (
                  <p>
                    {avg > 4.4
                      ? t.high
                      : avg < 2.7
                        ? t.low
                        : (ar
                          ? "متوسط الإكسير مناسب مبدئياً؛ لكن التآزر وطريقة اللعب مهمان."
                          : "Elixir average looks balanced; synergy and execution matter most.")}
                  </p>
                )}
              </div>

              <div className="save-deck-box">
                <h4><Bookmark size={15} />{t.saveDeck}</h4>
                <input
                  value={deckName}
                  onChange={event => setDeckName(event.target.value)}
                  placeholder={t.deckName}
                />
                <button className="btn-secondary full" onClick={saveCurrentDeck}>
                  <BookmarkCheck size={15} />{t.save}
                </button>
                {saveMessage && <small>{saveMessage}</small>}
              </div>

              <div className="saved-decks">
                <h4>{t.savedDecks}</h4>
                {savedDecks.length === 0 ? (
                  <p>{t.noSaved}</p>
                ) : (
                  savedDecks.map(saved => (
                    <div className="saved-deck-row" key={saved.id}>
                      <button onClick={() => useDeck(saved.cards)}>{saved.name}</button>
                      <button
                        aria-label={t.remove}
                        onClick={() => setSavedDecks(current => current.filter(item => item.id !== saved.id))}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </aside>
          </div>
        </section>

        {/* DECK STRATEGY ANALYZER */}
        <section className="deck-strategy-panel">
          <div className="strategy-heading">
            <div>
              <div className="eyebrow">SMART DECK INTELLIGENCE</div>
              <h3>{ar ? "تحليل استراتيجية التشكيلة" : "Deck Strategy Analyzer"}</h3>
              <p>
                {ar
                  ? "تحليل تلقائي لنقاط القوة والضعف وتوازن البطاقات."
                  : "Automatic analysis of deck balance, strengths and weaknesses."}
              </p>
            </div>

            <div className="strategy-score">
              <span>{ar ? "التقييم" : "SCORE"}</span>
              <strong>
                {deck.length === 8 ? deckAnalysis.score : "--"}
                <small>/100</small>
              </strong>
            </div>
          </div>

          {deck.length < 8 ? (
            <div className="strategy-empty">
              <Sparkles size={25} />
              <p>
                {ar
                  ? "أكمل اختيار 8 بطاقات لبدء التحليل."
                  : "Choose all 8 cards to unlock the analysis."}
              </p>
              <span>{deck.length}/8</span>
            </div>
          ) : (
            <>
              <div className="strategy-metrics">
                <div className="strategy-metric">
                  <span>{ar ? "متوسط الإكسير" : "AVG ELIXIR"}</span>
                  <strong>{avg.toFixed(1)}</strong>
                  <Zap size={17} />
                </div>

                <div className="strategy-metric">
                  <span>{ar ? "شروط الفوز" : "WIN CONDITIONS"}</span>
                  <strong>{deckAnalysis.winConditions}</strong>
                  <Target size={17} />
                </div>

                <div className="strategy-metric">
                  <span>{ar ? "التعاويذ" : "SPELLS"}</span>
                  <strong>{deckAnalysis.spells}</strong>
                  <Sparkles size={17} />
                </div>

                <div className="strategy-metric">
                  <span>{ar ? "الدفاع الجوي" : "AIR DEFENSE"}</span>
                  <strong>{deckAnalysis.airDefense}</strong>
                  <Shield size={17} />
                </div>
              </div>

              <div className="strategy-results">
                <div className="strategy-result-card">
                  <h4><Check size={17} />{ar ? "نقاط القوة" : "STRENGTHS"}</h4>
                  {deckAnalysis.strengths.map((item, index) => (
                    <p key={index}><Check size={14} />{item}</p>
                  ))}
                </div>

                <div className="strategy-result-card">
                  <h4><Target size={17} />{ar ? "نقاط تحتاج للتحسين" : "AREAS TO IMPROVE"}</h4>
                  {deckAnalysis.weaknesses.map((item, index) => (
                    <p key={index}><Info size={14} />{item}</p>
                  ))}
                </div>
              </div>

              <div className="strategy-advice">
                <Sparkles size={19} />
                <div>
                  <strong>{ar ? "نصيحة استراتيجية" : "STRATEGY TIP"}</strong>
                  <p>
                    {deckAnalysis.score >= 85
                      ? (ar
                        ? "تشكيلة متوازنة مبدئياً. ركّز على التوقيت والتآزر بين البطاقات."
                        : "A promising balanced deck. Focus on timing and card synergy.")
                      : deckAnalysis.score >= 65
                        ? (ar
                          ? "تشكيلتك تمتلك أساساً جيداً، لكن حاول معالجة نقاط الضعف قبل اعتمادها."
                          : "Your deck has a good foundation, but address its weaknesses.")
                        : (ar
                          ? "تحتاج التشكيلة إلى مراجعة. جرّب إضافة شرط فوز وتحسين خيارات الدفاع."
                          : "Your deck needs review. Consider adding a win condition and improving defense.")}
                  </p>
                </div>
              </div>
            </>
          )}
        </section>
        <MatchupSimulator
  lang={lang}
  currentDeck={deck}
  savedDecks={savedDecks}
/>

        <MetaIntelligence lang={lang} />
        <StrategyAcademy lang={lang} />
        <EvolutionAdvisor lang={lang} />
        <DeckMatchupChecker lang={lang} currentDeck={deck} />
        <BattleTactics lang={lang} />
        <DeckDoctor lang={lang} currentDeck={deck} />
        <CardMastery lang={lang} />
        <ProTraining lang={lang} />

        <section className="section tools-section" id="tools">
          <div className="section-heading">
            <div>
              <div className="eyebrow">PLAYER UTILITIES</div>
              <h2>{ar ? "أدوات اللاعب" : "Tools for every player"}</h2>
              <p>
                {ar
                  ? "حلّل حسابك واطلب نصيحة استراتيجية."
                  : "Look up your profile and get strategy guidance."}
              </p>
            </div>
            <span className="section-index">04 / PLAYER TOOLS</span>
          </div>

          <div className="tools-grid">
            <PlayerProfile lang={lang} />

            <div className="tool-panel coach-panel">
              <div className="tool-icon purple"><WandSparkles /></div>
              <h3>{ar ? "مدربك الذكي" : "Your AI Strategy Coach"}</h3>
              <p>
                {ar
                  ? "اسأل عن التشكيلات والبطاقات والاستراتيجيات والمواجهات."
                  : "Ask about decks, cards, strategies and matchups."}
              </p>

              <div className="coach-suggestions">
                {[
                  ar ? "كيف أحسن تشكيلتي؟" : "How can I improve my deck?",
                  ar ? "كيف أواجه ميغا نايت؟" : "How do I counter Mega Knight?",
                  ar ? "ما أفضل استراتيجية للهجوم؟" : "What is a good attack strategy?"
                ].map(prompt => (
                  <button
                    key={prompt}
                    onClick={() => askCoach(prompt)}
                    disabled={coachLoading}
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <div className="coach-chat">
                {coachMessages.length === 0 && (
                  <div className="coach-empty">
                    <span>✨</span>
                    <strong>
                      {ar
                        ? "مرحباً بك في أكاديمية Royale!"
                        : "Welcome to Royale Academy!"}
                    </strong>
                    <p>
                      {ar
                        ? "أنا مدربك الاستراتيجي. ابدأ بسؤالي عن أي شيء في كلاش رويال."
                        : "I'm your strategy coach. Ask me anything about Clash Royale."}
                    </p>
                  </div>
                )}

                {coachMessages.map((message, index) => (
                  <div
                    key={index}
                    className={`chat-message ${message.role === "user" ? "user-message" : "ai-message"}`}
                  >
                    <div className="chat-avatar">
                      {message.role === "user" ? "👑" : "✨"}
                    </div>
                    <div className="chat-bubble">
                      <small>
                        {message.role === "user" ? (ar ? "أنت" : "You") : "Royale Coach"}
                      </small>
                      <p>{message.content}</p>
                    </div>
                  </div>
                ))}

                {coachLoading && (
                  <div className="chat-message ai-message">
                    <div className="chat-avatar">✨</div>
                    <div className="chat-bubble">
                      <p>{ar ? "المدرب يفكر..." : "Coach is thinking..."}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="coach-input-area">
                <textarea
                  value={question}
                  onChange={event => setQuestion(event.target.value)}
                  onKeyDown={event => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      askCoach();
                    }
                  }}
                  placeholder={t.question}
                  disabled={coachLoading}
                />
                <button
                  className="btn-primary coach-submit"
                  onClick={() => askCoach()}
                  disabled={coachLoading || !question.trim()}
                >
                  {ar ? "إرسال" : "Send"}<Sparkles size={16} />
                </button>
              </div>

              <button
                className="coach-clear"
                onClick={() => setCoachMessages([])}
                disabled={coachLoading || !coachMessages.length}
              >
                {ar ? "مسح المحادثة" : "Clear conversation"}
              </button>

              <div className="tool-footnote">
                {ar
                  ? "مدرب متخصص في Clash Royale ويستخدم Gemini AI."
                  : "An AI coach specialized in Clash Royale using Gemini AI."}
              </div>
            </div>
          </div>
        </section>

        <BattleAnalyzer lang={lang} />

        <section className="closing-banner">
          <div className="closing-crown">♛</div>
          <div>
            <div className="eyebrow">{t.live}</div>
            <h2>
              {ar
                ? "كل معركة فرصة للتطور."
                : "Every battle is a chance to improve."}
            </h2>
            <p>
              {ar
                ? "ابدأ ببناء تشكيلتك واكتشف أسلوب لعبك."
                : "Start building your deck and find your winning style."}
            </p>
          </div>
          <a className="btn-primary" href="#builder">
            {t.analyze}<ChevronRight size={16} />
          </a>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark"><Crown size={20} /></span>
          <span>ROYALE <b>ACADEMY</b><small>MASTER THE ARENA</small></span>
        </a>

        <p>
          {t.footer}
          <br />
          <small>{t.disclaimer}</small>
        </p>

        <div className="footer-links">
          <a href="https://developer.clashroyale.com/" target="_blank" rel="noreferrer">
            Developer API <ExternalLink size={12} />
          </a>
          <a href="https://supercell.com/" target="_blank" rel="noreferrer">
            Supercell <ExternalLink size={12} />
          </a>
        </div>

        <div className="lost-credit">© 2026 LOST. All rights reserved.</div>
      </footer>

      {selectedCard && (
        <div
          className="card-modal-backdrop"
          role="presentation"
          onClick={() => setSelectedCard(null)}
        >
          <section
            className="card-modal"
            role="dialog"
            aria-modal="true"
            aria-label={t.details}
            onClick={event => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedCard(null)}
              aria-label="Close"
            >
              <X />
            </button>

            <div className="modal-card-emoji"><CardImage name={selectedCard.name} className="modal-card-image" /></div>
            <h3>{ar ? selectedCard.ar : selectedCard.name}</h3>
            <p className="modal-rarity">{selectedCard.rarity}</p>

            <div className="modal-stat">
              <span>{t.elixirCost}</span>
              <strong><Zap size={16} />{selectedCard.elixir}</strong>
            </div>

            <div className="modal-stat">
              <span>{t.role}</span>
              <strong>{selectedCard.role}</strong>
            </div>

            <div className="modal-actions">
              <button
                className="btn-primary"
                onClick={() => {
                  addCard(selectedCard.name);
                  setSelectedCard(null);
                }}
              >
                <Plus size={15} />{t.addToDeck}
              </button>

              <button
                className="btn-secondary"
                onClick={() => toggleFavorite(selectedCard.name)}
              >
                <Heart
                  size={15}
                  fill={favoriteCards.includes(selectedCard.name) ? "currentColor" : "none"}
                />
                {favoriteCards.includes(selectedCard.name) ? t.unfavorite : t.favorite}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
