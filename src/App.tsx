import { useMemo, useState } from "react";
import { Swords, Crown, Shield, Sparkles, Search, Menu, X, Globe2, ChevronRight, Zap, Trophy, Target, BookOpen, WandSparkles, BarChart3, ExternalLink, Plus, Trash2, Copy, Check, UserRound, Flame, Star } from "lucide-react";
import { cards, sampleDecks } from "./data";

type Lang = "en" | "ar";
type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};
const copy = {
 en: {
  nav:["Home","Decks","Cards","Arena Guide","Tools"],heroKicker:"YOUR STRATEGY STARTS HERE",heroTitle:"Master the Arena.",heroText:"Build smarter decks, understand every card, and turn every battle into progress.",explore:"Explore decks",analyze:"Analyze my deck",live:"YOUR NEXT WIN STARTS WITH A BETTER PLAN",
  stats:[["8","Cards in every deck"],["4.0","Average elixir target"],["∞","Ways to improve"]],
  featuresTitle:"Everything you need to climb",featuresSub:"One academy. Every strategy. A smarter way to play.",
  features:[["Deck library","Discover strategic deck ideas for different play styles.","🃏"],["Card encyclopedia","Learn card roles, elixir costs, strengths and counters.","📚"],["Arena roadmap","Plan your progression and understand your next goals.","🏰"],["AI strategy coach","Ask for matchup advice and practical battle tips.","✨"]],
  decksTitle:"Featured deck ideas",decksSub:"Starter examples — adapt them to your card levels and current balance.",
  viewAll:"View deck builder",builderTitle:"Build your 8-card deck",builderSub:"Choose up to eight cards to calculate elixir and review your composition.",search:"Search cards...",selected:"Selected cards",average:"Average elixir",clear:"Clear deck",copy:"Copy deck",copied:"Copied!",empty:"Choose cards from the library to start building.",analyzeTitle:"Deck check",analyzeSub:"A quick composition check based on the cards you selected.",need:"Add 8 cards to unlock the full deck check.",good:"Your deck has a complete 8-card lineup.",high:"High average elixir: consider adding cheaper cycle options.",low:"Low average elixir: make sure you have enough defensive power.",profileTitle:"Look up a player",profileSub:"Enter a public Clash Royale player tag to retrieve available profile statistics.",tag:"Player tag (example: #ABC123)",lookup:"Find player",loading:"Loading...",coachTitle:"Ask the strategy coach",coachSub:"Get general strategy guidance. For accurate current-meta advice, include your arena, card levels and matchup.",question:"Ask a Clash Royale question...",ask:"Ask coach",footer:"An independent fan project. Not affiliated with or endorsed by Supercell.",disclaimer:"Game data and balance can change. Verify card availability and current balance in-game.",apiMissing:"Player lookup is not configured yet. Add your Supercell API token in Netlify environment variables.",error:"Something went wrong. Check your settings and try again.",wins:"Wins",losses:"Losses",trophies:"Trophies",king:"King level",guide:"Learn. Adapt. Win.",language:"العربية"
 },
 ar: {
  nav:["الرئيسية","التشكيلات","البطاقات","دليل الساحات","الأدوات"],heroKicker:"استراتيجيتك تبدأ من هنا",heroTitle:"سيطر على الساحة.",heroText:"ابنِ تشكيلات أذكى، وافهم كل بطاقة، وحوّل كل معركة إلى خطوة نحو التقدم.",explore:"اكتشف التشكيلات",analyze:"حلّل تشكيلتي",live:"فوزك القادم يبدأ بخطة أفضل",
  stats:[["8","بطاقات في كل تشكيلة"],["4.0","متوسط إكسير مقترح"],["∞","طرق للتطور"]],
  featuresTitle:"كل ما تحتاجه للتقدم",featuresSub:"أكاديمية واحدة. استراتيجيات متعددة. أسلوب لعب أذكى.",
  features:[["مكتبة التشكيلات","اكتشف أفكار تشكيلات تناسب أساليب لعب مختلفة.","🃏"],["موسوعة البطاقات","تعرف على أدوار البطاقات وتكلفتها ونقاط قوتها ومواجهاتها.","📚"],["خارطة الساحات","خطط لتقدمك وحدد أهدافك القادمة.","🏰"],["مدرب الاستراتيجيات","اطلب نصائح للمواجهات وتحسين أدائك في المعارك.","✨"]],
  decksTitle:"تشكيلات مقترحة",decksSub:"أمثلة للانطلاق — عدّلها وفق مستويات بطاقاتك وتوازن اللعبة الحالي.",
  viewAll:"افتح منشئ التشكيلات",builderTitle:"أنشئ تشكيلتك من 8 بطاقات",builderSub:"اختر حتى ثماني بطاقات لحساب الإكسير ومراجعة تشكيلتك.",search:"ابحث عن بطاقة...",selected:"البطاقات المختارة",average:"متوسط الإكسير",clear:"مسح التشكيلة",copy:"نسخ التشكيلة",copied:"تم النسخ!",empty:"اختر البطاقات من المكتبة لبدء البناء.",analyzeTitle:"فحص التشكيلة",analyzeSub:"مراجعة سريعة لتكوين البطاقات التي اخترتها.",need:"أضف 8 بطاقات لإظهار الفحص الكامل.",good:"تشكيلتك تحتوي على 8 بطاقات.",high:"متوسط الإكسير مرتفع: فكّر بإضافة بطاقات أرخص لتسريع الدورة.",low:"متوسط الإكسير منخفض: تأكد من امتلاك دفاع كافٍ.",profileTitle:"ابحث عن لاعب",profileSub:"أدخل رمز لاعب عام لجلب إحصائيات الحساب المتاحة.",tag:"رمز اللاعب (مثال: #ABC123)",lookup:"بحث عن اللاعب",loading:"جارٍ البحث...",coachTitle:"اسأل المدرب الاستراتيجي",coachSub:"احصل على إرشادات عامة. للحصول على نصيحة أدق، اذكر ساحتك ومستويات بطاقاتك والخصم.",question:"اكتب سؤالك عن كلاش رويال...",ask:"اسأل المدرب",footer:"مشروع جماهيري مستقل، غير تابع لشركة Supercell أو معتمد منها.",disclaimer:"قد تتغير بيانات اللعبة وتوازن البطاقات. تحقق من التحديثات داخل اللعبة.",apiMissing:"ميزة البحث عن اللاعبين غير مهيأة بعد. أضف مفتاح Supercell API في متغيرات Netlify.",error:"حدث خطأ. تحقق من الإعدادات وحاول مجدداً.",wins:"الانتصارات",losses:"الخسائر",trophies:"الكؤوس",king:"مستوى الملك",guide:"تعلّم. تكيف. انتصر.",language:"English"
 }
};
const icons = [Swords, BookOpen, Shield, Sparkles];
function App() {
 const [lang,setLang] = useState<Lang>("ar");
 const [mobile,setMobile] = useState(false);
 const [query,setQuery] = useState("");
 const [deck,setDeck] = useState<string[]>([]);
 const [copied,setCopied] = useState(false);
 const [playerTag,setPlayerTag] = useState("");
 const [player,setPlayer] = useState<any>(null);
 const [playerLoading,setPlayerLoading] = useState(false);
 const [playerError,setPlayerError] = useState("");
 const [question,setQuestion] = useState("");
 const [coachMessages, setCoachMessages] = useState<ChatMessage[]>([]);
const [coachLoading, setCoachLoading] = useState(false);
 const t = copy[lang], ar = lang==="ar";
 const selectedCards = useMemo(()=>deck.map(n=>cards.find(c=>c.name===n)).filter(Boolean) as typeof cards,[deck]);
 const avg = selectedCards.length ? selectedCards.reduce((s,c)=>s+c.elixir,0)/selectedCards.length : 0;
 const filtered = cards.filter(c=>(c.name+" "+c.ar).toLowerCase().includes(query.toLowerCase()));
 const addCard=(name:string)=>setDeck(d=>d.includes(name)?d:d.length<8?[...d,name]:d);
 const useDeck=(names:string[])=>{setDeck(names.filter(n=>cards.some(c=>c.name===n)).slice(0,8));document.getElementById("builder")?.scrollIntoView({behavior:"smooth"});};
 const lookupPlayer=async()=>{
  setPlayerLoading(true);setPlayerError("");setPlayer(null);
  try { const r=await fetch("/api/player?tag="+encodeURIComponent(playerTag)); const data=await r.json(); if(!r.ok) throw new Error(data.error||t.error); setPlayer(data); }
  catch(e:any){setPlayerError(e.message||t.error);} finally{setPlayerLoading(false);}
 };
 
const askCoach = async (customQuestion?: string) => {
  const prompt = (customQuestion ?? question).trim();
  if (!prompt || coachLoading) return;

  const nextMessages: ChatMessage[] = [
    ...coachMessages,
    { role: "user", content: prompt }
  ];

  setCoachMessages(nextMessages);
  setQuestion("");
  setCoachLoading(true);

  try {
    const conversation = nextMessages
      .map(m => `${m.role === "user" ? "Player" : "Coach"}: ${m.content}`)
      .join("\n");

    const deckContext = deck.length
      ? `\nCurrent player deck: ${deck.join(", ")}. Average elixir: ${avg.toFixed(1)}.`
      : "";

    const r = await fetch("/api/coach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: `You are an expert Clash Royale strategy coach.
Stay strictly focused on Clash Royale.
Give accurate and practical answers.
Do not invent current balance or meta facts.
If information is uncertain, say so.
Reply in ${lang === "ar" ? "Arabic" : "English"}.
Use the conversation history for follow-up questions.
${deckContext}
Conversation:
${conversation}
Answer the latest player message clearly.`,
        language: lang
      })
    });

    const data = await r.json();

    if (!r.ok) {
      throw new Error(data.error || "Request failed");
    }

    setCoachMessages(prev => [
      ...prev,
      {
        role: "assistant",
        content: data.answer || (lang === "ar"
          ? "لم يصل رد من المدرب."
          : "The coach returned an empty response.")
      }
    ]);
  } catch (error: any) {
    setCoachMessages(prev => [
      ...prev,
      {
        role: "assistant",
        content: error.message || (lang === "ar"
          ? "حدث خطأ أثناء الاتصال."
          : "A connection error occurred.")
      }
    ]);
  } finally {
    setCoachLoading(false);
  }
};

 
const copyDeck=async()=>{await navigator.clipboard?.writeText(deck.join(", "));setCopied(true);setTimeout(()=>setCopied(false),1600);};

return <div className={ar?"app rtl":"app"} dir={ar?"rtl":"ltr"}>
  <header className="topbar">
    <a className="brand" href="#">
      <span className="brand-mark"><Crown size={23}/></span>
      <span>ROYALE <b>ACADEMY</b><small>MASTER THE ARENA</small></span>
    </a>
    <nav className="desktop-nav">
      {t.nav.map((n,i)=><a key={n} href={["#home","#decks","#builder","#arena","#tools"][i]}>{n}</a>)}
    </nav>
    <div className="header-actions">
      <button className="lang-btn" onClick={()=>setLang(ar?"en":"ar")}><Globe2 size={16}/>{t.language}</button>
      <a className="top-cta" href="#builder">{t.analyze}<ChevronRight size={15}/></a>
      <button className="mobile-menu" onClick={()=>setMobile(!mobile)} aria-label="Toggle menu">{mobile?<X/>:<Menu/>}</button>
    </div>
  </header>

  {mobile&&<nav className="mobile-nav">{t.nav.map((n,i)=><a onClick={()=>setMobile(false)} key={n} href={["#home","#decks","#builder","#arena","#tools"][i]}>{n}</a>)}</nav>}

  <main>
    <section className="hero" id="home">
      <div className="hero-bg-orb orb-one"/>
      <div className="hero-bg-orb orb-two"/>
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"/>{t.heroKicker}</div>
        <h1>{ar?<>سيطر على<br/><em>الساحة.</em></>:<>Master the<br/><em>Arena.</em></>}</h1>
        <p>{t.heroText}</p>
        <div className="hero-buttons">
          <a className="btn-primary" href="#decks"><Swords size={17}/>{t.explore}</a>
          <a className="btn-secondary" href="#builder">{t.analyze}<ChevronRight size={16}/></a>
        </div>
        <div className="hero-proof"><div className="proof-avatars"><span>👑</span><span>⚔️</span><span>🏆</span></div><span>{t.live}</span></div>
      </div>
      <div className="hero-art">
        <div className="arena-ring ring-a"/>
        <div className="arena-ring ring-b"/>
        <div className="hero-card card-back">⚡<small>ELIXIR</small></div>
        <div className="hero-card card-front">
          <div className="card-shine"/>
          <span className="hero-crown">♛</span>
          <div className="hero-knight">🛡️</div>
          <strong>ROYAL<br/>STRATEGY</strong>
          <small>LEGENDARY GUIDE</small>
          <span className="card-cost">4</span>
        </div>
        <div className="floating-stat stat-top"><Zap size={15}/><span>SMART<br/><b>STRATEGY</b></span></div>
        <div className="floating-stat stat-bottom"><Trophy size={17}/><span>CLIMB<br/><b>THE LADDER</b></span></div>
      </div>
    </section>

    <section className="stat-strip">{t.stats.map((s,i)=><div className="stat-item" key={i}><strong>{s[0]}</strong><span>{s[1]}</span></div>)}</section>

    <section className="section" id="arena">
      <div className="section-heading">
        <div><div className="eyebrow">{t.guide}</div><h2>{t.featuresTitle}</h2><p>{t.featuresSub}</p></div>
        <span className="section-index">01 / ACADEMY</span>
      </div>
      <div className="feature-grid">
        {t.features.map((f,i)=>{const I=icons[i];return <a className="feature-card" href={["#decks","#builder","#arena","#tools"][i]} key={f[0]}>
          <div className="feature-top"><span className="feature-icon"><I size={21}/></span><span className="feature-number">0{i+1}</span></div>
          <div className="feature-emoji">{f[2]}</div><h3>{f[0]}</h3><p>{f[1]}</p>
          <span className="feature-link">{ar?"اكتشف المزيد":"EXPLORE"} <ChevronRight size={14}/></span>
        </a>})}
      </div>
    </section>

    <section className="section decks-section" id="decks">
      <div className="section-heading">
        <div><div className="eyebrow">PICK YOUR PLAYSTYLE</div><h2>{t.decksTitle}</h2><p>{t.decksSub}</p></div>
        <a className="text-link" href="#builder">{t.viewAll}<ChevronRight size={16}/></a>
      </div>
      <div className="deck-grid">
        {sampleDecks.map((d,i)=><article className="deck-card" key={d.title}>
          <div className={"deck-visual deck-v"+i}>
            <span className="deck-tag">{d.tag}</span>
            <div className="deck-emojis">{d.cards.slice(0,4).map((n,j)=><span key={n}>{cards.find(c=>c.name===n)?.emoji||"✨"}</span>)}</div>
            <div className="deck-visual-bottom"><span>ROYAL ACADEMY</span><Crown size={18}/></div>
          </div>
          <div className="deck-info"><div><h3>{d.title}</h3><p>{d.subtitle}</p></div><div className="elixir-pill"><Zap size={13}/>{d.avg.toFixed(1)}</div></div>
          <div className="deck-card-footer"><span>{d.cards.length} CARDS</span><button onClick={()=>useDeck(d.cards)}>{ar?"جرّب التشكيلة":"TRY THIS DECK"} <ChevronRight size={14}/></button></div>
        </article>)}
      </div>
    </section>

    <section className="section builder-section" id="builder">
      <div className="section-heading">
        <div><div className="eyebrow">YOUR CARDS. YOUR STRATEGY.</div><h2>{t.builderTitle}</h2><p>{t.builderSub}</p></div>
        <span className="section-index">02 / DECK LAB</span>
      </div>
      <div className="builder-layout">
        <div className="builder-main">
          <div className="builder-toolbar">
            <div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></div>
            <span className="card-count">{deck.length} / 8</span>
          </div>
          <div className="card-library">
            {filtered.map(c=><button key={c.name} className={"game-card "+(deck.includes(c.name)?"chosen":"")} onClick={()=>addCard(c.name)} disabled={!deck.includes(c.name)&&deck.length>=8}>
              <span className="game-card-emoji">{c.emoji}</span>
              <span className="game-card-name">{ar?c.ar:c.name}</span>
              <span className="game-card-meta"><span className="elixir-dot">{c.elixir}</span>{c.rarity}</span>
              {deck.includes(c.name)&&<span className="chosen-check"><Check size={12}/></span>}
            </button>)}
          </div>
        </div>
        <aside className="deck-sidebar">
          <div className="sidebar-title"><h3>{t.selected}</h3><span>{deck.length}/8</span></div>
          <div className="selected-grid">
            {Array.from({length:8},(_,i)=>{const c=selectedCards[i];return <div className={"selected-slot "+(c?"filled":"")} key={i}>
              {c?<><span>{c.emoji}</span><small>{ar?c.ar:c.name}</small><button aria-label="Remove card" onClick={()=>setDeck(d=>d.filter(n=>n!==c.name))}><X size={12}/></button></>:<span className="slot-plus"><Plus size={17}/></span>}
            </div>})}
          </div>
          <div className="avg-row"><span>{t.average}</span><strong><Zap size={16}/>{avg.toFixed(1)}</strong></div>
          <div className="sidebar-actions">
            <button className="btn-primary full" onClick={()=>setDeck([])}><Trash2 size={15}/>{t.clear}</button>
            <button className="btn-secondary full" onClick={copyDeck} disabled={!deck.length}>{copied?<Check size={15}/>:<Copy size={15}/>} {copied?t.copied:t.copy}</button>
          </div>
          <div className="analysis-box">
            <div className="analysis-title"><Sparkles size={16}/>{t.analyzeTitle}</div>
            <p>{deck.length<8?t.need:t.good}</p>
            {deck.length===8&&<p>{avg>4.4?t.high:avg<2.7?t.low:(ar?"متوسط الإكسير ضمن نطاق معقول، لكن الأداء يعتمد على التآزر وطريقة اللعب.":"Elixir average looks balanced; synergy and execution matter most.")}</p>}
          </div>
        </aside>
      </div>
    </section>

    <section className="section tools-section" id="tools">
      <div className="section-heading">
        <div><div className="eyebrow">PLAYER UTILITIES</div><h2>{ar?"أدوات اللاعب":"Tools for every player"}</h2><p>{ar?"حلّل حسابك واطلب نصيحة استراتيجية.":"Look up your profile and get strategy guidance."}</p></div>
        <span className="section-index">03 / PLAYER TOOLS</span>
      </div>

      <div className="tools-grid">
        <div className="tool-panel">
          <div className="tool-icon"><UserRound/></div>
          <h3>{t.profileTitle}</h3>
          <p>{t.profileSub}</p>
          <div className="input-row">
            <input value={playerTag} onChange={e=>setPlayerTag(e.target.value)} placeholder={t.tag}/>
            <button className="btn-primary" onClick={lookupPlayer} disabled={playerLoading||!playerTag.trim()}>{playerLoading?t.loading:t.lookup}</button>
          </div>
          {playerError&&<div className="notice error">{playerError}</div>}
          {player&&<div className="player-result">
            <div className="player-name"><Crown/><strong>{player.name}</strong><span>#{player.tag}</span></div>
            <div className="player-stats">
              <div><Trophy/><b>{player.trophies??"—"}</b><small>{t.trophies}</small></div>
              <div><Star/><b>{player.expLevel??"—"}</b><small>{t.king}</small></div>
              <div><Target/><b>{player.wins??"—"}</b><small>{t.wins}</small></div>
              <div><Shield/><b>{player.losses??"—"}</b><small>{t.losses}</small></div>
            </div>
          </div>}
          <div className="tool-footnote">{ar?"يتطلب مفتاح Clash Royale API في إعدادات Cloudflare.":"Requires a Clash Royale API token in Cloudflare environment variables."}</div>
        </div>

        <div className="tool-panel coach-panel">
          <div className="tool-icon purple"><WandSparkles/></div>
          <h3>{ar?"مدربك الذكي":"Your AI Strategy Coach"}</h3>
          <p>{ar?"اسأل عن التشكيلات والبطاقات والاستراتيجيات والمواجهات.":"Ask about decks, cards, strategies and matchups."}</p>

          <div className="coach-suggestions">
            {[
              ar?"كيف أحسن تشكيلتي؟":"How can I improve my deck?",
              ar?"كيف أواجه ميغا نايت؟":"How do I counter Mega Knight?",
              ar?"ما أفضل استراتيجية للهجوم؟":"What is a good attack strategy?"
            ].map(q=><button key={q} onClick={()=>askCoach(q)} disabled={coachLoading}>{q}</button>)}
          </div>

          <div className="coach-chat">
            {coachMessages.length===0&&<div className="coach-empty">
              <span>✨</span>
              <strong>{ar?"مرحباً بك في أكاديمية Royale!":"Welcome to Royale Academy!"}</strong>
              <p>{ar?"أنا مدربك الاستراتيجي. ابدأ بسؤالي عن أي شيء في كلاش رويال.":"I'm your strategy coach. Ask me anything about Clash Royale."}</p>
            </div>}

            {coachMessages.map((message,index)=><div key={index} className={`chat-message ${message.role==="user"?"user-message":"ai-message"}`}>
              <div className="chat-avatar">{message.role==="user"?"👑":"✨"}</div>
              <div className="chat-bubble">
                <small>{message.role==="user"?(ar?"أنت":"You"):"Royale Coach"}</small>
                <p>{message.content}</p>
              </div>
            </div>)}

            {coachLoading&&<div className="chat-message ai-message">
              <div className="chat-avatar">✨</div>
              <div className="chat-bubble"><p>{ar?"المدرب يفكر...":"Coach is thinking..."}</p></div>
            </div>}
          </div>

          <div className="coach-input-area">
            <textarea
              value={question}
              onChange={e=>setQuestion(e.target.value)}
              onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();askCoach();}}}
              placeholder={ar?"اكتب سؤالك هنا...":"Ask your question here..."}
              disabled={coachLoading}
            />
            <button className="btn-primary coach-submit" onClick={()=>askCoach()} disabled={coachLoading||!question.trim()}>
              {ar?"إرسال":"Send"} <Sparkles size={16}/>
            </button>
          </div>

          <button className="coach-clear" onClick={()=>setCoachMessages([])} disabled={coachLoading||!coachMessages.length}>
            {ar?"مسح المحادثة":"Clear conversation"}
          </button>
          <div className="tool-footnote">{ar?"مدرب متخصص في Clash Royale ويستخدم Gemini AI.":"An AI coach specialized in Clash Royale using Gemini AI."}</div>
        </div>
      </div>
    </section>

    <section className="closing-banner">
      <div className="closing-crown">♛</div>
      <div><div className="eyebrow">{t.live}</div><h2>{ar?"كل معركة فرصة للتطور.":"Every battle is a chance to improve."}</h2><p>{ar?"ابدأ ببناء تشكيلتك واكتشف أسلوب لعبك.":"Start building your deck and find your winning style."}</p></div>
      <a className="btn-primary" href="#builder">{t.analyze}<ChevronRight size={16}/></a>
    </section>
  </main>

  <footer>
    <a className="brand footer-brand" href="#"><span className="brand-mark"><Crown size={20}/></span><span>ROYALE <b>ACADEMY</b><small>MASTER THE ARENA</small></span></a>
    <p>{t.footer}<br/><small>{t.disclaimer}</small></p>
    <div className="footer-links">
      <a href="https://developer.clashroyale.com/" target="_blank" rel="noreferrer">Developer API <ExternalLink size={12}/></a>
      <a href="https://supercell.com/" target="_blank" rel="noreferrer">Supercell <ExternalLink size={12}/></a>
    </div>
    <div className="lost-credit">© 2026 LOST. All rights reserved.</div>
  </footer>
</div>;
}
export default App;
