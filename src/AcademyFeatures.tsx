import { useMemo, useState } from "react";
import { BookOpen, Crown, Shield, Sparkles, Swords, Target, Zap, ChevronDown, CheckCircle2, AlertTriangle } from "lucide-react";
import { cards, sampleDecks, type Card } from "./data";
import CardImage from "./CardImage";

type Lang = "ar" | "en";
const copyText = (lang: Lang, ar: string, en: string) => lang === "ar" ? ar : en;

const metaNotes = [
{title:"Hog 2.6 Cycle",arTitle:"هوغ رايدر تدوير سريع",subtitle:"Fast cycle • Tower pressure",arSubtitle:"تدوير سريع • ضغط على الأبراج",style:"Cycle",focus:"Defend with low-cost cards, track the opponent counter, then pressure when it is out of cycle.",arFocus:"دافع ببطاقات منخفضة التكلفة، وراقب بطاقة الخصم المضادة للهوغ رايدر، ثم هاجم عندما تخرج من دورة يده.",cards:["Hog Rider","Musketeer","Cannon","Fireball","The Log","Ice Golem","Skeletons","Ice Spirit"]},
{title:"Giant Double Support",arTitle:"العملاق مع الدعم المزدوج",subtitle:"Beatdown • Counterpush",arSubtitle:"هجوم ثقيل • هجوم مضاد",style:"Beatdown",focus:"Defend first, then place Giant in front of surviving support troops.",arFocus:"ابدأ بالدفاع، ثم ضع العملاق أمام وحدات الدعم التي نجت لتكوين هجوم مضاد قوي.",cards:["Giant","Mini P.E.K.K.A","Musketeer","Baby Dragon","Prince","Fireball","Arrows","Archers"]},
{title:"Mega Knight Miner",arTitle:"ميغا نايت مع عامل المنجم",subtitle:"Bridge pressure • Control",arSubtitle:"ضغط عند الجسر • تحكم",style:"Control",focus:"Use Mega Knight to punish grouped troops, then apply steady Miner pressure.",arFocus:"استخدم ميغا نايت لمعاقبة تجمع وحدات الخصم، ثم واصل الضغط بعامل المنجم.",cards:["Mega Knight","Miner","Inferno Dragon","Princess","Goblin Barrel","The Log","Bats","Fireball"]},
{title:"Log Bait",arTitle:"استدراج سجل الأخشاب",subtitle:"Bait • Spell pressure",arSubtitle:"استدراج • إجبار الخصم على استخدام التعويذة",style:"Bait",focus:"Force out the opponent small spell, then punish with Goblin Barrel or Goblin Gang.",arFocus:"اجعل الخصم يستخدم تعويذته الصغيرة ضد بطاقة استدراج، ثم عاقبه ببرميل الغوبلن أو عصابة الغوبلن.",cards:["Goblin Barrel","Princess","Knight","Inferno Tower","Rocket","The Log","Goblin Gang","Ice Spirit"]},
{title:"LavaLoon",arTitle:"كلب الحمم والمنطاد",subtitle:"Air beatdown • Heavy push",arSubtitle:"هجوم جوي ثقيل • دفعة قوية",style:"Air",focus:"Build an air push behind Lava Hound and keep answers ready for enemy air counters.",arFocus:"ابنِ هجوماً جوياً خلف كلب الحمم، واحتفظ بإجابات دفاعية لمواجهة وحدات الخصم المضادة للطيران.",cards:["Lava Hound","Balloon","Mega Minion","Minions","Tombstone","Fireball","Arrows","Skeleton Dragons"]},
{title:"X-Bow Siege",arTitle:"القوس إكس الدفاعي",subtitle:"Siege • Lane control",arSubtitle:"حصار • السيطرة على المسار",style:"Siege",focus:"Protect X-Bow with defensive placements and use cheap cycle cards to return to it quickly.",arFocus:"احمِ القوس إكس بتمركزات دفاعية صحيحة، واستخدم بطاقات التدوير الرخيصة للعودة إليه بسرعة.",cards:["X-Bow","Tesla","Archers","Knight","Fireball","The Log","Skeletons","Ice Spirit"]},
{title:"Royal Giant Control",arTitle:"العملاق الملكي والتحكم",subtitle:"Control • Counterpush",arSubtitle:"تحكم • هجوم مضاد",style:"Control",focus:"Defend with Fisherman and Hunter, then support Royal Giant when the opponent is low on elixir.",arFocus:"دافع باستخدام الصياد البحري والصياد، ثم ادعم العملاق الملكي عندما ينخفض إكسير الخصم.",cards:["Royal Giant","Fisherman","Hunter","Phoenix","Fireball","The Log","Skeletons","Electro Spirit"]},
{title:"Graveyard Control",arTitle:"المقبرة والتحكم",subtitle:"Control • Defensive pressure",arSubtitle:"تحكم • ضغط دفاعي",style:"Control",focus:"Defend patiently, then use Graveyard when a surviving tank or defender can protect it.",arFocus:"دافع بصبر، ثم استخدم المقبرة عندما تستطيع وحدة دفاعية أو دبابة ناجية حمايتها.",cards:["Graveyard","Poison","Baby Dragon","Knight","Tombstone","Ice Wizard","Tornado","Barbarian Barrel"]},
{title:"Miner Wall Breakers",arTitle:"عامل المنجم ومحطمو الجدران",subtitle:"Fast pressure • Split threats",arSubtitle:"ضغط سريع • تهديدات متعددة",style:"Cycle",focus:"Make the opponent answer two threats and use Miner to tank for Wall Breakers.",arFocus:"أجبر الخصم على التعامل مع تهديدين مختلفين، واستخدم عامل المنجم لامتصاص الضرر عن محطمي الجدران.",cards:["Miner","Wall Breakers","Bomb Tower","Magic Archer","Knight","The Log","Poison","Bats"]},
{title:"Golem Beatdown",arTitle:"الغولم والهجوم الثقيل",subtitle:"Heavy beatdown • Support",arSubtitle:"هجوم ثقيل • وحدات مساندة",style:"Beatdown",focus:"Avoid expensive pushes without an elixir advantage; build behind Golem and protect support.",arFocus:"لا تبدأ هجوماً مكلفاً دون أفضلية في الإكسير؛ كوّن الدفعة خلف الغولم واحمِ وحدات الدعم.",cards:["Golem","Night Witch","Baby Dragon","Lumberjack","Tornado","Lightning","Mega Minion","Barbarian Barrel"]}
];

const lessons = [
{id:"cycle",category:"Fundamentals",title:"Master your card cycle",arTitle:"أتقن دورة بطاقاتك",level:"Beginner",minutes:4,body:"Track the four cards your opponent has played.",arBody:"راقب البطاقات الأربع التي يلعبها خصمك بعد استخدام بطاقة مهمة. عندما تعرف متى ستعود بطاقة التصدي إلى يده، يمكنك اختيار اللحظة المناسبة للهجوم.",steps:[],arSteps:["حدد البطاقة الأساسية التي يستخدمها خصمك لإيقاف شرط فوزك.","احسب أربع بطاقات يلعبها الخصم بعد استخدام بطاقة التصدي.","هاجم عندما تصبح بطاقة التصدي خارج يده."]},
{id:"elixir",category:"Fundamentals",title:"Trade elixir efficiently",arTitle:"بادل الإكسير بذكاء",level:"Beginner",minutes:5,body:"Spend less elixir to stop a larger investment.",arBody:"التبادل الإيجابي يعني إنفاق إكسير أقل لإيقاف هجوم أعلى تكلفة. دافع بأقل تكلفة موثوقة، ثم حوّل الوحدات الناجية إلى ضغط هجومي.",steps:[],arSteps:["لا تجمع وحدات الدعم في مكان واحد حتى لا تصيبها تعويذة واحدة.","اختر بطاقات دفاع يمكنها البقاء بعد صد الهجوم متى أمكن.","لا تنفق الإكسير كله دون فائدة واضحة."]},
{id:"lanes",category:"Matchups",title:"Choose the correct lane",arTitle:"اختر المسار المناسب",level:"Intermediate",minutes:6,body:"Apply opposite-lane pressure only when your defense remains stable.",arBody:"عندما يستثمر الخصم كثيراً في مسار واحد، فكّر بالضغط في المسار المقابل بشرط أن يبقى دفاعك مستقراً وألا تترك برجك مكشوفاً.",steps:[],arSteps:["قدّر كمية الإكسير المتبقية لدى الخصم.","تأكد من أن بطاقة الدفاع المناسبة متاحة في دورة يدك.","اضغط في المسار المقابل عندما يجبر ذلك الخصم على رد مكلف."]},
{id:"spells",category:"Advanced",title:"Get spell value",arTitle:"احصل على قيمة أكبر من التعويذات",level:"Advanced",minutes:7,body:"Look for spell value across multiple targets.",arBody:"ابحث عن إصابة أكثر من هدف بالتعويذة، لكن لا تنتظر طويلاً حتى تخسر إيقاع اللعب أو تسمح لوحدة دعم خطرة بالبقاء.",steps:[],arSteps:["حدد الوحدات المهمة التي يمكن إصابتها بالتعويذة.","تحقق مما إذا كان بإمكانك إصابة البرج معها دون مخاطرة.","وازن بين قيمة التعويذة وخطر تأخير الدفاع."]},
{id:"defense",category:"Matchups",title:"Defend before counter-pushing",arTitle:"دافع قبل الهجوم المضاد",level:"Intermediate",minutes:5,body:"Turn surviving defenders into a counter-push.",arBody:"افصل شرط فوز الخصم عن وحدات الدعم. حاول التعامل مع الدعم أو تشتيته، ثم استثمر الوحدات الدفاعية الناجية لبناء هجوم مضاد.",steps:[],arSteps:["حدد شرط فوز الخصم ووحدات الدعم التي ترافقه.","ضع بطاقة الدفاع في موقع يسحب التهديد أو يفصله عن الدعم.","حوّل وحداتك الناجية إلى هجوم مضاد بدلاً من بدء هجوم جديد من الصفر."]}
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
  const [style,setStyle]=useState("All");
  const visible=metaNotes.filter(item=>style==="All"||item.style===style);
  const labels: Record<string,string>={All:"كل الأنماط",Cycle:"التدوير السريع",Beatdown:"الهجوم الثقيل",Control:"التحكم",Siege:"الحصار",Bait:"الاستدراج",Air:"الهجوم الجوي"};
  return <section className="section academy-feature-page meta-intelligence-section">
    <PageHeading lang={lang} eyebrow={copyText(lang,"مكتبة التشكيلات والاستراتيجيات","DECK STRATEGY LIBRARY")} icon={Target} title={copyText(lang,"ذكاء الميتا","Meta Intelligence")} description={copyText(lang,"تصفح تشكيلات كاملة من ثماني بطاقات، واختر النمط الذي يناسب طريقة لعبك.","Explore complete eight-card decks and choose the archetype that fits your play style.")}/>
    <div className="academy-notice"><AlertTriangle size={17}/><span>{copyText(lang,"هذه تشكيلات تعليمية مقترحة وليست ترتيباً مباشراً أو إحصاءات فوز حية. راجع توازن الموسم ومستويات بطاقاتك قبل اعتماد أي تشكيلة.","These are curated learning examples, not live rankings or win-rate statistics.")}</span></div>
    <div className="academy-filter-row"><strong>{copyText(lang,"تصفية حسب أسلوب اللعب","Filter by play style")}</strong><select value={style} onChange={e=>setStyle(e.target.value)}>{Object.keys(labels).map(key=><option key={key} value={key}>{lang==="ar"?labels[key]:key==="All"?"All styles":key}</option>)}</select></div>
    <div className="academy-deck-count">{copyText(lang,"عدد التشكيلات المعروضة","Decks shown")}: <strong>{visible.length}</strong> / {metaNotes.length}</div>
    <div className="academy-feature-grid">{visible.map((item,index)=><article className="academy-feature-card" key={item.title}>
      <div className="academy-card-top"><span className="academy-card-number">{String(index+1).padStart(2,"0")}</span><span className="academy-tag">{lang==="ar"?labels[item.style]:item.style}</span></div>
      <h3>{lang==="ar"?item.arTitle:item.title}</h3><p className="academy-muted">{lang==="ar"?item.arSubtitle:item.subtitle}</p>
      <div className="academy-mini-cards">{item.cards.map(name=><span className="academy-card-chip" key={name}><CardImage name={name} className="academy-card-image" /><span>{lang==="ar"?cards.find(c=>c.name===name)?.ar||name:name}</span></span>)}</div>
      <p>{lang==="ar"?item.arFocus:item.focus}</p>
      <div className="academy-deck-card-footer"><span>{copyText(lang,"٨ بطاقات كاملة","8 cards complete")}</span><button className="academy-inline-action" onClick={()=>window.dispatchEvent(new CustomEvent("academy-use-deck",{detail:item.cards}))}>{copyText(lang,"استخدم التشكيلة كاملة","Load full deck")} →</button></div>
    </article>)}</div>
    <p className="academy-footnote">{copyText(lang,"عند الضغط على زر الاستخدام ستُنقل البطاقات الثماني إلى منشئ التشكيلات، ويمكنك تعديلها وحفظها.","Load all eight cards into Deck Builder, where you can edit and save the deck.")}</p>
  </section>;
}

export function StrategyAcademy({ lang }: { lang: Lang }) {
  const [category,setCategory]=useState("الكل");
  const [expanded,setExpanded]=useState("cycle");
  const categories=["الكل","أساسيات اللعب","المواجهات","المستوى المتقدم"];
  const categoryFor=(item: typeof lessons[number])=>item.category==="Fundamentals"?"أساسيات اللعب":item.category==="Matchups"?"المواجهات":"المستوى المتقدم";
  const filtered=lessons.filter(item=>category==="الكل"||categoryFor(item)===category);
  const videos=[
    {id:"AgeAcXkscNI",title:"كيف تبني تشكيلتك الأولى؟",detail:"شرح رسمي من قناة كلاش رويال حول بناء التشكيلة.",source:"Clash Royale"},
    {id:"OBbfsOR0XaI",title:"عدّ الإكسير ودورة البطاقات",detail:"نصائح لفهم الإكسير وتتبع بطاقات الخصم.",source:"Morten Royale"},
    {id:"Bu1SjS0L4b8",title:"دليل بناء تشكيلة للمبتدئين",detail:"اختيار شرط الفوز وتحقيق التوازن بين الهجوم والدفاع.",source:"Ochoochogift"},
    {id:"G1IYjaGURyg",title:"تعلم كلاش رويال من الصفر",detail:"شرح عربي للمبتدئين مع أفكار لتشكيلات تناسب الساحات المختلفة.",source:"elkan"}
  ];
  return <section className="section academy-feature-page strategy-academy-section">
    <PageHeading lang="ar" eyebrow="التعلّم والتدريب" icon={BookOpen} title="أكاديمية الاستراتيجيات" description="دروس عربية مختصرة تساعدك على فهم قرارات اللعب وتحسين أدائك داخل الساحة."/>
    <div className="academy-howto"><strong>كيف تستخدم الأكاديمية؟</strong><p>اختر مجالاً من مجالات التعلم، ثم افتح الدرس لقراءة الشرح والخطوات العملية. شاهد الفيديوهات أسفل الدروس لتطبيق الأفكار داخل المعركة.</p></div>
    <div className="academy-filter-row"><strong>مسارات التعلم</strong><div className="academy-filter-pills">{categories.map(item=><button key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{item}</button>)}</div></div>
    <div className="academy-lesson-list">{filtered.map((lesson,index)=><article className={"academy-lesson "+(expanded===lesson.id?"expanded":"")} key={lesson.id}>
      <button className="academy-lesson-toggle" onClick={()=>setExpanded(expanded===lesson.id?"":lesson.id)}><span className="academy-lesson-index">{String(index+1).padStart(2,"0")}</span><span className="academy-lesson-title"><strong>{lesson.arTitle}</strong><small>{categoryFor(lesson)} • {lesson.minutes} دقائق • {lesson.level==="Beginner"?"مبتدئ":lesson.level==="Intermediate"?"متوسط":"متقدم"}</small></span><ChevronDown size={18}/></button>
      {expanded===lesson.id&&<div className="academy-lesson-body"><p>{lesson.arBody}</p><ol>{lesson.arSteps.map((step,i)=><li key={i}>{step}</li>)}</ol></div>}
    </article>)}</div>
    <div className="academy-video-heading"><div><span className="eyebrow">مكتبة المشاهدة</span><h3>فيديوهات تعليمية</h3><p>شاهد الشروحات ثم جرّب ما تعلمته في مبارياتك.</p></div></div>
    <div className="academy-video-grid">{videos.map(video=><article className="academy-video-card" key={video.id}><div className="academy-video-frame"><iframe src={"https://www.youtube-nocookie.com/embed/"+video.id} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><div className="academy-video-info"><h4>{video.title}</h4><p>{video.detail}</p><small>القناة: {video.source} • بعض الفيديوهات باللغة الإنجليزية؛ يمكنك تفعيل الترجمة التلقائية إلى العربية.</small><a className="academy-video-link" href={"https://www.youtube.com/watch?v="+video.id} target="_blank" rel="noreferrer">مشاهدة الفيديو على يوتيوب ↗</a></div></article>)}</div>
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
