import { useMemo, useState } from "react";
import { BookOpen, Crown, Shield, Sparkles, Swords, Target, Zap, ChevronDown, CheckCircle2, AlertTriangle } from "lucide-react";
import { cards, sampleDecks, type Card } from "./data";

type Lang = "ar" | "en";
const copyText = (lang: Lang, ar: string, en: string) => lang === "ar" ? ar : en;

const metaNotes = [
  { title: "Hog Control", subtitle: "Fast cycle • Pressure", style: "Cycle", focus: "Defend efficiently, then pressure with repeated win-condition cycles.", cards: ["Hog Rider", "Musketeer", "Knight", "Fireball"] },
  { title: "Giant Beatdown", subtitle: "Beatdown • Counterpush", style: "Beatdown", focus: "Build a supported push after defending and avoid overspending in the opposite lane.", cards: ["Giant", "Mini P.E.K.K.A", "Musketeer", "Baby Dragon"] },
  { title: "Miner Control", subtitle: "Control • Chip damage", style: "Control", focus: "Use safe chip damage, spell value and patient defensive trades.", cards: ["Miner", "Princess", "The Log", "Inferno Dragon"] },
  { title: "Siege / Building", subtitle: "Siege • Lane control", style: "Siege", focus: "Protect your siege threat and use defensive placements to control the lane.", cards: ["Mortar", "Knight", "Archers", "Fireball"] }
];

const lessons = [
  { id: "cycle", category: "Fundamentals", title: "Master your card cycle", arTitle: "أتقن دورة بطاقاتك", level: "Beginner", minutes: 4, body: "Track the four cards your opponent has played. Your next rotation can create a window when their key counter is out of hand.", arBody: "راقب البطاقات الأربع التي لعبها خصمك. معرفة دورة بطاقاته تساعدك على استغلال اللحظة التي تكون فيها بطاقة التصدي الأساسية خارج يده.", steps: ["Identify the opponent's main counter.", "Count the cards played after it.", "Pressure when that counter is unavailable."] },
  { id: "elixir", category: "Fundamentals", title: "Trade elixir efficiently", arTitle: "بادل الإكسير بذكاء", level: "Beginner", minutes: 5, body: "A positive trade means spending less elixir to stop a larger investment. Defend with the minimum reliable answer, then turn surviving troops into pressure.", arBody: "التبادل الإيجابي يعني إنفاق إكسير أقل لإيقاف استثمار أكبر. دافع بأقل تكلفة موثوقة، ثم حوّل الوحدات الناجية إلى ضغط هجومي.", steps: ["Avoid stacking support troops into one spell.", "Choose counters that survive when possible.", "Do not spend your full bar without a clear payoff."] },
  { id: "lanes", category: "Matchups", title: "Choose the correct lane", arTitle: "اختر المسار المناسب", level: "Intermediate", minutes: 6, body: "When the opponent invests heavily in one lane, consider applying opposite-lane pressure only if your defense remains stable.", arBody: "عندما يستثمر الخصم كثيراً في مسار واحد، فكّر بالضغط في المسار المقابل بشرط أن يبقى دفاعك مستقراً.", steps: ["Estimate the opponent's remaining elixir.", "Check whether your defensive answer is in cycle.", "Pressure opposite lane only when it forces a meaningful response."] },
  { id: "spells", category: "Advanced", title: "Get spell value", arTitle: "احصل على قيمة أكبر من التعويذات", level: "Advanced", minutes: 7, body: "Look for spell value across multiple targets, but do not wait so long that you lose tempo or allow a dangerous support unit to remain.", arBody: "ابحث عن إصابة أكثر من هدف بالتعويذة، لكن لا تنتظر طويلاً حتى تخسر إيقاع اللعب أو تسمح لوحدة دعم خطرة بالبقاء.", steps: ["Identify high-value targets.", "Check whether the tower can be included safely.", "Balance value against the risk of delaying your response."] },
  { id: "defense", category: "Matchups", title: "Defend before counter-pushing", arTitle: "دافع قبل الهجوم المضاد", level: "Intermediate", minutes: 5, body: "Separate the opponent's win condition from its support. Remove or distract the support where possible, then use surviving defenders to build a counter-push.", arBody: "افصل شرط فوز الخصم عن وحدات الدعم. حاول التعامل مع الدعم أو تشتيته، ثم استثمر الوحدات الدفاعية الناجية لبناء هجوم مضاد.", steps: ["Identify the win condition and support.", "Place your answer to pull or isolate the threat.", "Counter-push with surviving troops instead of starting from zero."] }
];

const evolutionOptions = [
  { name: "Knight", ar: "الفارس", role: "Flexible defense", arRole: "دفاع مرن", reason: "A flexible defensive option for decks that need a sturdy low-cost front line.", arReason: "خيار دفاعي مرن للتشكيلات التي تحتاج إلى وحدة متينة بتكلفة منخفضة." },
  { name: "Archers", ar: "الرماة", role: "Air & ranged support", arRole: "دعم جوي وبعيد المدى", reason: "Useful when your deck needs dependable ranged support against air and ground threats.", arReason: "مفيد عندما تحتاج تشكيلتك إلى دعم بعيد المدى ضد التهديدات الجوية والأرضية." },
  { name: "Skeletons", ar: "الهياكل العظمية", role: "Fast cycle", arRole: "تدوير سريع", reason: "Fits low-cost cycle plans and can create efficient defensive interactions when timed well.", arReason: "يناسب خطط التدوير السريع ويساعد في الدفاع بتوقيت صحيح." },
  { name: "Firecracker", ar: "مفرقعة الألعاب النارية", role: "Ranged splash", arRole: "ضرر جماعي بعيد المدى", reason: "Consider it when your strategy benefits from ranged splash support and lane pressure.", arReason: "فكّر بها عندما تستفيد استراتيجيتك من الضرر الجماعي بعيد المدى والضغط على المسار." },
  { name: "Royal Giant", ar: "العملاق الملكي", role: "Win condition", arRole: "شرط فوز", reason: "A candidate for decks built around a direct tower-pressure win condition.", arReason: "مرشح للتشكيلات التي تعتمد على ضغط مباشر للوصول إلى الأبراج." },
  { name: "Bats", ar: "الخفافيش", role: "Air pressure", arRole: "ضغط جوي", reason: "Can support fast pressure plans, provided your deck can protect fragile air units.", arReason: "تدعم خطط الضغط السريع بشرط قدرة تشكيلتك على حماية الوحدات الجوية الضعيفة." }
];

function PageHeading({ lang, eyebrow, title, description, icon: Icon }: { lang: Lang; eyebrow: string; title: string; description: string; icon: any }) {
  return <div className="academy-feature-heading"><div className="academy-feature-icon"><Icon size={22} /></div><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2><p>{description}</p></div></div>;
}

export function MetaIntelligence({ lang }: { lang: Lang }) {
  const [style, setStyle] = useState("All");
  const visible = metaNotes.filter(item => style === "All" || item.style === style);
  return <section className="section academy-feature-page meta-intelligence-section">
    <PageHeading lang={lang} eyebrow="META INTELLIGENCE" icon={Target} title={copyText(lang, "ذكاء الميتا", "Meta Intelligence")} description={copyText(lang, "استكشف أنماط اللعب والتشكيلات النموذجية، ثم اختر ما يناسب أسلوبك.", "Explore strategic archetypes and example decks, then choose what fits your play style.")} />
    <div className="academy-notice"><AlertTriangle size={17}/><span>{copyText(lang, "هذه لوحة إرشادية مبنية على أمثلة الأكاديمية وليست إحصاءات مباشرة أو ترتيباً حياً لنسب الفوز. تحقق من توازن الموسم داخل اللعبة.", "Curated academy examples — not a live win-rate ranking. Always verify the current season balance in-game.")}</span></div>
    <div className="academy-filter-row"><strong>{copyText(lang, "أنماط اللعب", "Play styles")}</strong><select value={style} onChange={e=>setStyle(e.target.value)}><option value="All">{copyText(lang, "كل الأنماط", "All styles")}</option><option value="Cycle">Cycle</option><option value="Beatdown">Beatdown</option><option value="Control">Control</option><option value="Siege">Siege</option></select></div>
    <div className="academy-feature-grid">{visible.map((item,index)=><article className="academy-feature-card" key={item.title}><div className="academy-card-top"><span className="academy-card-number">0{index+1}</span><span className="academy-tag">{item.style}</span></div><h3>{item.title}</h3><p className="academy-muted">{item.subtitle}</p><div className="academy-mini-cards">{item.cards.map(name=><span key={name}>{cards.find(c=>c.name===name)?.emoji || "🃏"} {name}</span>)}</div><p>{item.focus}</p><button className="academy-inline-action" onClick={()=>window.dispatchEvent(new CustomEvent("academy-use-deck",{detail:item.cards}))}>{copyText(lang, "استخدم البطاقات في المنشئ", "Use cards in builder")} →</button></article>)}</div>
    <p className="academy-footnote">{copyText(lang, "التشكيلات المعروضة أمثلة تعليمية قابلة للتعديل وليست توصية مضمونة للفوز.", "Decks shown are educational examples, not guaranteed winning recommendations.")}</p>
  </section>;
}

export function StrategyAcademy({ lang }: { lang: Lang }) {
  const [category,setCategory]=useState("All");
  const [expanded,setExpanded]=useState("cycle");
  const categories=["All","Fundamentals","Matchups","Advanced"];
  const filtered=lessons.filter(item=>category==="All"||item.category===category);
  return <section className="section academy-feature-page strategy-academy-section">
    <PageHeading lang={lang} eyebrow="STRATEGY ACADEMY" icon={BookOpen} title={copyText(lang,"أكاديمية الاستراتيجيات","Strategy Academy")} description={copyText(lang,"دروس قصيرة وعملية تساعدك على اتخاذ قرارات أفضل داخل الساحة.","Short, practical lessons to help you make better decisions in the arena.")}/>
    <div className="academy-filter-row"><strong>{copyText(lang,"مسارات التعلم","Learning paths")}</strong><div className="academy-filter-pills">{categories.map(item=><button key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{item==="All"?copyText(lang,"الكل","All"):item}</button>)}</div></div>
    <div className="academy-lesson-list">{filtered.map((lesson,index)=><article className={"academy-lesson "+(expanded===lesson.id?"expanded":"")} key={lesson.id}><button className="academy-lesson-toggle" onClick={()=>setExpanded(expanded===lesson.id?"":lesson.id)}><span className="academy-lesson-index">0{index+1}</span><span className="academy-lesson-title"><strong>{copyText(lang,lesson.arTitle,lesson.title)}</strong><small>{lesson.category} • {lesson.minutes} {copyText(lang,"دقائق","min")} • {lesson.level}</small></span><ChevronDown size={18}/></button>{expanded===lesson.id&&<div className="academy-lesson-body"><p>{copyText(lang,lesson.arBody,lesson.body)}</p><ol>{lesson.steps.map((step,i)=><li key={i}>{step}</li>)}</ol></div>}</article>)}</div>
  </section>;
}

export function EvolutionAdvisor({ lang }: { lang: Lang }) {
  const [playStyle,setPlayStyle]=useState("balanced");
  const [priority,setPriority]=useState("Knight");
  const chosen=evolutionOptions.find(item=>item.name===priority)||evolutionOptions[0];
  const rationale=playStyle==="cycle"?"Skeletons":playStyle==="air"?"Archers":playStyle==="pressure"?"Royal Giant":"Knight";
  const suggested=evolutionOptions.find(item=>item.name===rationale)||chosen;
  return <section className="section academy-feature-page evolution-advisor-section">
    <PageHeading lang={lang} eyebrow="EVOLUTION ADVISOR" icon={Sparkles} title={copyText(lang,"مستشار التطورات","Evolution Advisor")} description={copyText(lang,"اختر أسلوب لعبك والبطاقة التي تفكر بتطويرها للحصول على توجيه استراتيجي.","Choose your play style and a card you are considering evolving for strategic guidance.")}/>
    <div className="academy-advisor-layout"><div className="academy-advisor-controls"><label>{copyText(lang,"أسلوب اللعب الأساسي","Primary play style")}<select value={playStyle} onChange={e=>setPlayStyle(e.target.value)}><option value="balanced">{copyText(lang,"متوازن","Balanced")}</option><option value="cycle">{copyText(lang,"تدوير سريع","Fast cycle")}</option><option value="air">{copyText(lang,"دفاع جوي","Air defense")}</option><option value="pressure">{copyText(lang,"ضغط هجومي","Tower pressure")}</option></select></label><label>{copyText(lang,"البطاقة التي تفكر بتطويرها","Card you are considering")}<select value={priority} onChange={e=>setPriority(e.target.value)}>{evolutionOptions.map(item=><option key={item.name} value={item.name}>{copyText(lang,item.ar,item.name)}</option>)}</select></label><div className="academy-notice"><InfoIcon/><span>{copyText(lang,"تأكد من أن التطور متاح لحسابك حالياً ومن متطلبات فتحه داخل اللعبة؛ قائمة التطورات والتوازن قد تتغير.", "Check in-game that the evolution is currently available to your account and review its unlock requirements. Availability and balance can change.")}</span></div></div><div className="academy-advisor-result"><span className="academy-result-kicker">{copyText(lang,"اقتراح الأكاديمية","ACADEMY SUGGESTION")}</span><div className="academy-result-symbol">✦</div><h3>{copyText(lang,suggested.ar,suggested.name)}</h3><strong>{copyText(lang,suggested.arRole,suggested.role)}</strong><p>{copyText(lang,suggested.arReason,suggested.reason)}</p><div className="academy-result-divider"/><small>{copyText(lang,"اختيارك الحالي","Your selected card")}: {copyText(lang,chosen.ar,chosen.name)}</small></div></div>
    <div className="academy-footnote">{copyText(lang,"هذا المستشار يقدم ترشيحاً استراتيجياً اعتماداً على أسلوب اللعب، وليس ترتيباً مباشراً لقوة التطورات في آخر تحديث.", "This advisor offers play-style guidance, not a live ranking of evolution strength for the latest patch.")}</div>
  </section>;
}

function InfoIcon() { return <AlertTriangle size={17}/>; }

export function DeckMatchupChecker({ lang, currentDeck }: { lang: Lang; currentDeck: string[] }) {
  const [opponent,setOpponent]=useState(sampleDecks[0].title);
  const ownDeck=currentDeck.length===8?currentDeck:sampleDecks[1].cards;
  const enemy=sampleDecks.find(item=>item.title===opponent)||sampleDecks[0];
  const summarize=(names:string[])=>{
    const selected=names.map(name=>cards.find(card=>card.name===name)).filter(Boolean) as Card[];
    const roles=selected.map(card=>card.role.toLowerCase());
    const avg=selected.length?selected.reduce((sum,card)=>sum+card.elixir,0)/selected.length:0;
    const air=roles.filter(role=>/air|ranged/.test(role)).length;
    const spells=roles.filter(role=>role.includes("spell")).length;
    const win=roles.filter(role=>role.includes("win condition")).length;
    const buildings=roles.filter(role=>role.includes("building")).length;
    return {avg,air,spells,win,buildings};
  };
  const mine=summarize(ownDeck), theirs=summarize(enemy.cards);
  const score=Math.max(25,Math.min(75,50+(mine.air-theirs.air)*3+(mine.spells-theirs.spells)*3+(mine.buildings-theirs.buildings)*4+(mine.win-theirs.win)*2+(theirs.avg-mine.avg)*4));
  const edge=score>=56?"you":score<=44?"opponent":"even";
  return <section className="section academy-feature-page deck-matchup-checker-section">
    <PageHeading lang={lang} eyebrow="DECK MATCHUP CHECKER" icon={Swords} title={copyText(lang,"فاحص مواجهات التشكيلات","Deck Matchup Checker")} description={copyText(lang,"قارن تشكيلتك بتشكيلة خصم محتملة واكتشف الجوانب التي تحتاج إلى انتباه.","Compare your deck with a possible opponent and identify areas that need attention.")}/>
    <div className="academy-notice"><AlertTriangle size={17}/><span>{copyText(lang,"النتيجة تقدير تعليمي مبسط يعتمد على أدوار البطاقات وتكلفة الإكسير، وليست توقعاً إحصائياً لنتيجة المعركة.", "This is a simplified educational estimate based on card roles and elixir cost, not a statistical battle prediction.")}</span></div>
    <div className="academy-matchup-select"><label>{copyText(lang,"اختر تشكيلة الخصم","Choose opponent deck")}<select value={opponent} onChange={e=>setOpponent(e.target.value)}>{sampleDecks.map(item=><option key={item.title} value={item.title}>{item.title}</option>)}</select></label><div className="academy-matchup-versus"><div><small>{copyText(lang,"تشكيلتك","YOUR DECK")}</small><strong>{currentDeck.length===8?copyText(lang,"التشكيلة الحالية","Current deck"):copyText(lang,"مثال متوازن","Example deck")}</strong><span>{mine.avg.toFixed(1)} {copyText(lang,"إكسير","elixir")}</span></div><b>VS</b><div><small>{copyText(lang,"الخصم","OPPONENT")}</small><strong>{enemy.title}</strong><span>{theirs.avg.toFixed(1)} {copyText(lang,"إكسير","elixir")}</span></div></div></div>
    <div className="academy-matchup-result"><div className="academy-matchup-score"><span>{copyText(lang,"مؤشر المواجهة","MATCHUP INDICATOR")}</span><strong>{Math.round(score)}<small>/100</small></strong><div className="academy-score-track"><i style={{width:score+"%"}}/></div><p>{edge==="you"?copyText(lang,"مؤشرات التشكيلة تميل لصالحك.","Your deck has a slight structural edge."):edge==="opponent"?copyText(lang,"تشكيلة الخصم تبدو مريحة نسبياً أمام أدوارك الحالية.","The opponent's archetype may be comfortable against your current roles."):copyText(lang,"المواجهة تبدو متقاربة وفق المؤشرات المتاحة.","The matchup looks close based on the available indicators.")}</p></div><div className="academy-matchup-stats"><div><span>{copyText(lang,"الدفاع الجوي","Air support")}</span><strong>{mine.air} / 8</strong></div><div><span>{copyText(lang,"التعاويذ","Spells")}</span><strong>{mine.spells} / 8</strong></div><div><span>{copyText(lang,"المباني الدفاعية","Buildings")}</span><strong>{mine.buildings} / 8</strong></div><div><span>{copyText(lang,"شروط الفوز","Win conditions")}</span><strong>{mine.win} / 8</strong></div></div></div>
    <div className="academy-feature-grid academy-matchup-tips"><article className="academy-feature-card"><h3>{copyText(lang,"تشكيلتك","Your deck")}</h3><p>{ownDeck.map(name=>cards.find(card=>card.name===name)?.[lang==="ar"?"ar":"name"]||name).join(" • ")}</p></article><article className="academy-feature-card"><h3>{copyText(lang,"تشكيلة الخصم","Opponent deck")}</h3><p>{enemy.cards.map(name=>cards.find(card=>card.name===name)?.[lang==="ar"?"ar":"name"]||name).join(" • ")}</p></article></div>
    <div className="academy-footnote">{copyText(lang,"للحصول على قراءة أدق، استخدم تشكيلتك المكتملة في منشئ التشكيلات. لا تتضمن هذه النسخة بيانات معارك مباشرة.", "For a more relevant reading, load your complete deck in Deck Builder. This version does not use live battle data.")}</div>
  </section>;
}
