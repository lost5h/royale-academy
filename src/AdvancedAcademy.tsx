import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, ArrowRight, BookOpen, CheckCircle2, ChevronRight, CircleHelp, Crosshair, GraduationCap, HeartPulse, Lightbulb, Search, Shield, Sparkles, Swords, Target, Trophy, XCircle, Zap } from "lucide-react";
import { cards, sampleDecks, type Card } from "./data";
import CardImage from "./CardImage";

type Lang = "ar" | "en";
const tx = (lang: Lang, ar: string, en: string) => lang === "ar" ? ar : en;

function Heading({ lang, eyebrow, title, description, icon: Icon }: { lang: Lang; eyebrow: string; title: string; description: string; icon: any }) {
  return <div className="advanced-heading"><div className="advanced-heading-icon"><Icon size={23}/></div><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div></div>;
}

const tactics = [
  { id:"tank", group:"Defense", title:"Stop a heavy tank", arTitle:"إيقاف الدبابات الثقيلة", threat:"Golem / Giant", arThreat:"الغولم / العملاق", cards:["Mini P.E.K.K.A","Inferno Tower","Inferno Dragon","Hunter"], arText:"لا تضع كل وحداتك خلف بعضها. اسحب الدبابة نحو الوسط، ثم استخدم ضررًا مركزًا أو بطاقة قاتلة للدبابات. عالج وحدات الدعم بشكل منفصل متى أمكن.", enText:"Pull the tank toward the middle, then focus high single-target damage on it. Avoid stacking every defender where one spell can hit them; handle support troops separately.", steps:["اسحب الدبابة بعيداً عن برجك باستخدام مبنى أو وحدة مناسبة.","وجّه ضرراً مركزاً إلى الدبابة.","راقب وحدات الدعم ولا تمنح الخصم قيمة تعويذة مجانية."], enSteps:["Pull the tank away from your tower with a building or suitable unit.","Focus concentrated damage on the tank.","Track support troops and avoid giving away spell value."] },
  { id:"swarm", group:"Defense", title:"Answer a swarm", arTitle:"التعامل مع الحشود", threat:"Skeleton Army / Minion Horde", arThreat:"جيش الهياكل / حشد المينيون", cards:["The Log","Arrows","Valkyrie","Baby Dragon"], arText:"اختر إجابة تناسب نوع الحشد وموقعه. لا تستخدم تعويذتك الصغيرة بلا داعٍ إذا كان الخصم يستطيع بعدها الضغط ببطاقة تعتمد على الحشود.", enText:"Choose an answer that matches the swarm and its position. Do not spend your small spell casually if the opponent can punish you with another swarm threat.", steps:["حدد إن كان التهديد أرضياً أم جوياً.","استخدم ضرراً جماعياً أو تعويذة مناسبة.","احتفظ بإجابة ثانية إذا كان الخصم يعتمد على الاستدراج."], enSteps:["Identify whether the threat is ground or air.","Use suitable splash damage or a spell.","Keep a second answer if the opponent plays bait."] },
  { id:"hog", group:"Matchups", title:"Defend a fast win condition", arTitle:"الدفاع ضد شرط فوز سريع", threat:"Hog Rider", arThreat:"راكب الخنزير", cards:["Cannon","Tesla","Tornado","Mini P.E.K.K.A"], arText:"ضع المبنى في توقيت وموقع يجذبان راكب الخنزير إلى الوسط. تجنب وضعه مبكراً جداً أو متأخراً، وانتبه إلى تعويذات الخصم الداعمة.", enText:"Place your building where it pulls the Hog Rider toward the center. Avoid placing it too early or too late, and account for the opponent's supporting spells.", steps:["تأكد من وجود مبنى أو إجابة دفاعية في دورة يدك.","اجذب راكب الخنزير بعيداً عن البرج.","استفد من الوحدة الناجية لبناء هجوم مضاد."], enSteps:["Keep a building or defensive answer in cycle.","Pull the Hog Rider away from your tower.","Use surviving defenders to form a counterpush."] },
  { id:"air", group:"Defense", title:"Prepare for an air push", arTitle:"الاستعداد لهجوم جوي", threat:"Lava Hound / Balloon", arThreat:"كلب الحمم / المنطاد", cards:["Musketeer","Archers","Mega Minion","Inferno Dragon"], arText:"لا تنفق كل دفاعك الجوي على كلب الحمم وحده إذا كان المنطاد قادماً خلفه. احتفظ بوحدة قادرة على إصابة المنطاد ووزّع دفاعك لتقليل قيمة التعويذات.", enText:"Do not spend every air defender on the Lava Hound if a Balloon may follow. Keep a reliable answer for the Balloon and space defenders to reduce spell value.", steps:["حدد مصدر الضرر الأساسي في الدفعة الجوية.","احتفظ بوحدة تستهدف المنطاد.","باعد بين وحداتك لتقليل قيمة التعويذات."], enSteps:["Identify the main damage threat in the air push.","Keep a unit that can target the Balloon.","Space your defenders to reduce spell value."] },
  { id:"bait", group:"Matchups", title:"Play patiently against bait", arTitle:"اللعب بصبر ضد الاستدراج", threat:"Goblin Barrel / Log Bait", arThreat:"برميل الغوبلن / تشكيلات الاستدراج", cards:["The Log","Arrows","Barbarian Barrel","Valkyrie"], arText:"تعرف على التعويذة التي يعتمد عليها الخصم، ولا تمنحها لهدف ثانوي. غيّر توقيت ومكان دفاعك ضد البرميل، وراقب دورة البطاقات.", enText:"Track the opponent's key spell and avoid spending it on a low-value target. Vary your Barrel defense timing and placement, and count the opponent's cycle.", steps:["حدد التعويذة الأساسية التي يعتمد عليها الخصم.","تجنب استخدامها على هدف غير مهم.","غيّر توقيت وموقع دفاعك حتى لا تصبح متوقعاً."], enSteps:["Identify the opponent's key spell.","Avoid spending it on an unimportant target.","Vary your defense timing and placement."] },
  { id:"counterpush", group:"Attack", title:"Build a counterpush", arTitle:"بناء هجوم مضاد", threat:"Surviving defenders", arThreat:"الوحدات الناجية بعد الدفاع", cards:["Giant","Miner","Lumberjack","Baby Dragon"], arText:"أفضل الهجمات المضادة تبدأ غالباً من دفاع ناجح. أضف شرط الفوز أو وحدة دعم أمام الوحدات الناجية فقط عندما يسمح الإكسير بذلك.", enText:"Strong counterpushes often begin with a successful defense. Add a win condition or support in front of surviving troops only when your elixir allows it.", steps:["دافع بأقل تكلفة موثوقة.","قيّم الوحدات التي نجت وموقعها.","أضف دعماً أو شرط فوز دون استنزاف الإكسير."], enSteps:["Defend with the lowest reliable cost.","Assess which troops survived and where they are.","Add support or a win condition without overspending."] },
  { id:"spell", group:"Attack", title:"Get value from spells", arTitle:"تحقيق قيمة من التعويذات", threat:"Grouped support troops", arThreat:"وحدات دعم متجمعة", cards:["Fireball","Poison","Lightning","The Log"], arText:"ابحث عن إصابة أكثر من هدف مهم، لكن لا تؤخر التعويذة حتى تخسر برجك أو تسمح للخصم بتكوين دفعة أقوى. احسب قيمة الضرر على البرج والوحدات معاً.", enText:"Look for multiple valuable targets, but do not delay a spell so long that your tower takes avoidable damage or the opponent builds a stronger push. Weigh troop and tower value together.", steps:["حدد الأهداف ذات القيمة الحقيقية.","تحقق من إمكانية إصابة البرج معها.","وازن بين الانتظار للحصول على قيمة إضافية وخطر التأخير."], enSteps:["Identify genuinely valuable targets.","Check whether tower damage can be included.","Balance extra value against the risk of waiting."] }
];

const masteryNotes: Record<string, { useAr:string; useEn:string; strengthAr:string; strengthEn:string; weaknessAr:string; weaknessEn:string; synergy:string[]; counters:string[] }> = {
  "Hog Rider": { useAr:"استخدمه للضغط المباشر على الأبراج، وراقب مبنى الخصم أو وحدته الأساسية المضادة قبل تكرار الهجوم.",useEn:"Use it for direct tower pressure and track the opponent's main building or counter before repeating the attack.",strengthAr:"ضغط سريع ومباشر على البرج.",strengthEn:"Fast, direct tower pressure.",weaknessAr:"يتأثر بالمباني الدفاعية والوحدات التي تعطل وصوله للبرج.",weaknessEn:"Buildings and defenders can prevent it from reaching the tower.",synergy:["Ice Spirit","Fireball","The Log"],counters:["Cannon","Tesla","Mini P.E.K.K.A"] },
  "Musketeer": { useAr:"ضعها خلف الدبابة أو في موضع آمن للدفاع الجوي والأرضي، وتجنب تجميعها مع وحدات أخرى ضد التعويذات.",useEn:"Place it behind a tank or in a safe position for air and ground defense; avoid stacking it with other spell-vulnerable units.",strengthAr:"ضرر بعيد المدى ضد الجو والأرض.",strengthEn:"Reliable ranged damage against air and ground.",weaknessAr:"يمكن إزالتها أو إضعافها بالتعاويذ والضغط المباشر.",weaknessEn:"Spells and direct pressure can remove or weaken it.",synergy:["Hog Rider","Giant","Ice Golem"],counters:["Fireball","Lightning","Fireball"] },
  "The Log": { useAr:"احتفظ به للحشود الأرضية أو عندما تحقق إصابة وحدات وبرج معاً. راقب تعويذة الخصم الصغيرة في تشكيلات الاستدراج.",useEn:"Save it for ground swarms or when it can hit troops and tower together. Track the opponent's small spell in bait matchups.",strengthAr:"إزالة الحشود الأرضية والضغط على المسار.",strengthEn:"Clears ground swarms and controls a lane.",weaknessAr:"لا يصيب الوحدات الجوية ولا يوقف كل التهديدات.",weaknessEn:"Cannot hit air troops and does not answer every threat.",synergy:["Princess","Goblin Barrel","Knight"],counters:["Minions","Minion Horde","Balloon"] },
  "Fireball": { useAr:"استهدف وحدات الدعم المهمة، وحاول الجمع بين إصابة الوحدات والبرج عندما يكون ذلك آمناً.",useEn:"Target valuable support troops and combine troop and tower damage when it is safe.",strengthAr:"ضرر فوري مرن ضد الوحدات والتجمعات.",strengthEn:"Flexible burst damage against troops and groups.",weaknessAr:"استخدامها على هدف منخفض القيمة قد يفتح نافذة هجوم للخصم.",weaknessEn:"Low-value use can open a counterattack window.",synergy:["Hog Rider","Musketeer","Royal Giant"],counters:["Fireball","Lightning","Rocket"] },
  "Knight": { useAr:"استخدمه كدبابة صغيرة للدفاع عن وحدات الدعم أو امتصاص الضرر، ثم استثمر بقاءه في هجوم مضاد.",useEn:"Use it as a mini tank to protect support units or absorb damage, then turn its survival into a counterpush.",strengthAr:"تكلفة معتدلة وقدرة جيدة على امتصاص الضرر.",strengthEn:"Moderate cost and useful damage absorption.",weaknessAr:"لا يقدم ضرراً جماعياً ولا يهاجم الوحدات الجوية.",weaknessEn:"No splash damage and cannot attack air.",synergy:["Archers","Goblin Barrel","X-Bow"],counters:["Valkyrie","Mini P.E.K.K.A","Mega Knight"] }
};

function cardLabel(card: Card, lang: Lang) { return lang === "ar" ? card.ar : card.name; }

function getCardGuidance(card: Card, lang: Lang) {
  const role = card.role.toLowerCase();
  let useAr = "استخدم البطاقة وفق دورها الأساسي، ونسّق توقيتها مع بقية وحداتك بدلاً من لعبها تلقائياً.";
  let useEn = "Use the card for its primary role and coordinate its timing with your other troops instead of playing it automatically.";
  let strengthAr = "يضيف دوراً متخصصاً يمكن أن يكمل بقية أدوار التشكيلة.";
  let strengthEn = "Adds a specialized role that can complement the rest of the deck.";
  let weaknessAr = "قد يفقد قيمته إذا استُخدم خارج دوره أو دون دعم مناسب.";
  let weaknessEn = "Can lose value when used outside its role or without suitable support.";
  let synergyCandidates = ["Knight","Musketeer","Fireball"];
  let counterCandidates = ["Fireball","Valkyrie","Mini P.E.K.K.A"];

  if (/win condition/.test(role)) {
    useAr = "استخدمها كوسيلة أساسية للضغط على البرج. راقب إجابة الخصم المضادة، وحاول إخراجها من الدورة قبل تكرار الهجوم.";
    useEn = "Use it as your main tower-pressure tool. Track the opponent's answer and try to draw it out of cycle before committing again.";
    strengthAr = "توفر خطة واضحة للوصول إلى برج الخصم وفرض رد دفاعي.";
    strengthEn = "Provides a clear route to tower damage and forces a defensive response.";
    weaknessAr = "قد تتوقف أمام المباني أو وحدات السحب أو الدفاع المناسب.";
    weaknessEn = "Can be stopped by buildings, pull effects or suitable defensive units.";
    synergyCandidates = ["Knight","Musketeer","Fireball","Ice Spirit"];
    counterCandidates = ["Cannon","Tesla","Inferno Tower","Tornado"];
  } else if (/tank killer|heavy tank/.test(role)) {
    useAr = "احتفظ بها للدبابات والوحدات مرتفعة الصحة، وحاول حمايتها من الحشود أو التعويذات التي تعطل ضررها.";
    useEn = "Save it for tanks and high-health units, and protect it from swarms or spells that interrupt its damage.";
    strengthAr = "ضرر مركز يساعد على إزالة الوحدات مرتفعة الصحة.";
    strengthEn = "Focused damage helps remove high-health units.";
    weaknessAr = "قد تتعطل أمام الحشود أو الوحدات التي تشغلها أو تعاكسها.";
    weaknessEn = "Can be distracted or overwhelmed by swarms and suitable counters.";
    synergyCandidates = ["The Log","Zap","Valkyrie","Musketeer"];
    counterCandidates = ["Skeleton Army","Guards","Goblin Gang","The Log"];
  } else if (/building/.test(role)) {
    useAr = "ضعها في موقع يسحب التهديدات إلى الوسط، ولا تكشفها مبكراً إذا كان الخصم يستطيع استغلال انتهاء عمرها أو استهدافها.";
    useEn = "Place it to pull threats toward the center. Avoid revealing it too early if the opponent can exploit its lifetime or target it.";
    strengthAr = "تساعد على التحكم بمسار الوحدات وتخفيف الضغط عن الأبراج.";
    strengthEn = "Helps control troop paths and reduce pressure on your towers.";
    weaknessAr = "يمكن استهدافها بتعاويذ أو بطاقات مخصصة لمواجهة المباني.";
    weaknessEn = "Can be targeted by spells or cards designed to counter buildings.";
    synergyCandidates = ["Hog Rider","X-Bow","Knight","Archers"];
    counterCandidates = ["Earthquake","Lightning","Miner","Rocket"];
  } else if (/spell/.test(role)) {
    useAr = "استخدمها في اللحظة التي تحقق فيها قيمة واضحة، واحتفظ بها إذا كانت إجابتك الوحيدة على تهديد مهم لدى الخصم.";
    useEn = "Use it when it creates clear value, and preserve it if it is your only answer to an important opponent threat.";
    strengthAr = "تمنحك تأثيراً فورياً يمكن أن يغير التبادل أو يزيل تهديداً.";
    strengthEn = "Provides immediate impact that can swing a trade or remove a threat.";
    weaknessAr = "قد يؤدي استخدامها بتوقيت خاطئ إلى تركك بلا رد مناسب.";
    weaknessEn = "Poor timing can leave you without a suitable answer.";
    synergyCandidates = ["Hog Rider","Goblin Barrel","Miner","Musketeer"];
    counterCandidates = ["Knight","Musketeer","Miner","Goblin Gang"];
  } else if (/air/.test(role)) {
    useAr = "استفد من قدرتها على مهاجمة الجو، وراقب وحدات الخصم التي تستهدف الطيران أو التعويذات التي قد تصيبها.";
    useEn = "Use its air-targeting role while tracking enemy anti-air units and spells that can hit it.";
    strengthAr = "تضيف تغطية جوية أو ضغطاً من الجو بحسب وظيفتها.";
    strengthEn = "Adds air coverage or aerial pressure depending on its role.";
    weaknessAr = "قد تتأثر بوحدات الدفاع الجوي أو التعويذات المناسبة.";
    weaknessEn = "Can be checked by anti-air troops or suitable spells.";
    synergyCandidates = ["Lava Hound","Balloon","Baby Dragon","Arrows"];
    counterCandidates = ["Musketeer","Archers","Fireball","Mega Minion"];
  } else if (/swarm|splash/.test(role)) {
    useAr = "اختر توقيتها ضد تجمعات الوحدات، وتجنب إرسالها منفردة إلى ضرر جماعي أو تعويذة جاهزة.";
    useEn = "Time it against groups of troops and avoid sending it alone into splash damage or a ready spell.";
    strengthAr = "تساعد على التعامل مع عدة وحدات أو فرض ضغط جماعي.";
    strengthEn = "Helps handle groups of troops or apply multi-target pressure.";
    weaknessAr = "قد تتأثر بالضرر الجماعي والتعاويذ أو الوحدات ذات الهجوم الواسع.";
    weaknessEn = "Can be vulnerable to splash damage, spells or wide-area attackers.";
    synergyCandidates = ["Knight","Miner","Giant","Freeze"];
    counterCandidates = ["Valkyrie","Baby Dragon","Arrows","The Log"];
  } else if (/ranged|support/.test(role)) {
    useAr = "ضعها خلف وحدة تتحمل الضرر أو في مسافة آمنة، واستفد من مداها دون تجميعها مع وحدات أخرى.";
    useEn = "Place it behind a durable unit or at a safe distance. Use its range without stacking it with other troops.";
    strengthAr = "توفر دعماً من مسافة وتساعد على استمرار الهجوم أو الدفاع.";
    strengthEn = "Provides ranged support that can sustain an attack or defense.";
    weaknessAr = "قد تصبح هدفاً سهلاً للتعاويذ أو الضغط المباشر إذا عُزلت.";
    weaknessEn = "Can become an easy spell or pressure target when isolated.";
    synergyCandidates = ["Giant","Knight","Hog Rider","Tornado"];
    counterCandidates = ["Fireball","Poison","Lightning","Miner"];
  } else if (/cycle|spirit/.test(role)) {
    useAr = "استخدمها لتدوير يدك أو إيقاف التهديد للحظة مناسبة، ولا تهدرها إذا كنت تحتاجها لإعادة الوصول إلى بطاقة أساسية.";
    useEn = "Use it to cycle your hand or briefly interrupt a threat. Do not waste it if you need it to return to a key card.";
    strengthAr = "تكلفة منخفضة تساعد على مرونة الدورة والتوقيت.";
    strengthEn = "Low cost improves cycle flexibility and timing.";
    weaknessAr = "قد لا تصمد طويلاً أمام الضرر أو الوحدات الثقيلة.";
    weaknessEn = "May not last long against damage or heavy units.";
    synergyCandidates = ["Hog Rider","Miner","X-Bow","Goblin Barrel"];
    counterCandidates = ["The Log","Arrows","Zap","Fireball"];
  }

  const sample = sampleDecks.find(deck => deck.cards.includes(card.name));
  const synergies = [...new Set([...(sample?.cards.filter(name => name !== card.name) || []), ...synergyCandidates])]
    .filter(name => name !== card.name && cards.some(item => item.name === name)).slice(0,3);
  const counters = [...new Set(counterCandidates)].filter(name => name !== card.name && cards.some(item => item.name === name)).slice(0,3);
  return {
    use: tx(lang,useAr,useEn),
    strength: tx(lang,strengthAr,strengthEn),
    weakness: tx(lang,weaknessAr,weaknessEn),
    synergies,
    counters
  };
}

export function BattleTactics({ lang }: { lang: Lang }) {
  const [group,setGroup]=useState("All");
  const [open,setOpen]=useState("tank");
  const groups=["All","Defense","Attack","Matchups"];
  const visible=tactics.filter(item=>group==="All"||item.group===group);
  return <section className="section advanced-page battle-tactics-section">
    <Heading lang={lang} eyebrow="TACTICAL FIELD GUIDE" title={tx(lang,"دليل تكتيكات المعارك","Battle Tactics")} description={tx(lang,"خطط عملية للتعامل مع التهديدات الشائعة وتحويل الدفاع الناجح إلى فرصة هجومية.","Practical playbooks for common threats and turning solid defense into pressure.")} icon={Swords}/>
    <div className="advanced-callout"><Lightbulb size={18}/><span>{tx(lang,"التكتيكات إرشادات تعليمية عامة. اختر الرد وفق بطاقاتك ومستوياتها والإكسير المتاح وموقع الوحدات.","These are learning guidelines. Adapt each response to your cards, levels, available elixir and troop positions.")}</span></div>
    <div className="advanced-toolbar"><div className="advanced-pills">{groups.map(g=><button key={g} className={group===g?"active":""} onClick={()=>setGroup(g)}>{tx(lang,g==="All"?"الكل":g==="Defense"?"الدفاع":g==="Attack"?"الهجوم":"المواجهات",g==="All"?"All":g)}</button>)}</div><span>{visible.length} {tx(lang,"تكتيكات","playbooks")}</span></div>
    <div className="tactics-grid">{visible.map(item=><article className={"tactic-card "+(open===item.id?"is-open":"")} key={item.id}>
      <button className="tactic-toggle" onClick={()=>setOpen(open===item.id?"":item.id)}><span className="tactic-icon"><Shield size={19}/></span><span className="tactic-title"><small>{tx(lang,item.group==="Defense"?"الدفاع":item.group==="Attack"?"الهجوم":"المواجهات",item.group)}</small><strong>{tx(lang,item.arTitle,item.title)}</strong><em>{tx(lang,item.arThreat,item.threat)}</em></span><ChevronRight size={18}/></button>
      {open===item.id&&<div className="tactic-content"><p>{tx(lang,item.arText,item.enText)}</p><ol>{(lang==="ar"?item.steps:item.enSteps).map((step,i)=><li key={i}>{step}</li>)}</ol><div className="tactic-card-row"><span>{tx(lang,"بطاقات مفيدة","Useful cards")}</span><div>{item.cards.map(name=><span className="tactic-chip" key={name}><CardImage name={name}/><small>{cardLabel(cards.find(c=>c.name===name)!,lang)}</small></span>)}</div></div></div>}
    </article>)}</div>
  </section>;
}

export function DeckDoctor({ lang, currentDeck }: { lang: Lang; currentDeck: string[] }) {
  const initial= currentDeck.length>0 ? currentDeck.slice(0,8) : sampleDecks[0].cards;
  const [selected,setSelected]=useState<string[]>(initial);
  const [search,setSearch]=useState("");
  const [showPicker,setShowPicker]=useState(false);
  useEffect(()=>{ if(currentDeck.length>0) setSelected(currentDeck.slice(0,8)); },[currentDeck]);
  const active=selected.map(name=>cards.find(c=>c.name===name)).filter(Boolean) as Card[];
  const roles=active.map(c=>c.role.toLowerCase());
  const analysis=useMemo(()=>{
    const win=roles.filter(r=>r.includes("win condition")).length;
    const air=roles.filter(r=>/air|ranged|anti-air/.test(r)).length;
    const spells=roles.filter(r=>r.includes("spell")).length;
    const buildings=roles.filter(r=>r.includes("building")).length;
    const cheap=active.filter(c=>c.elixir>0&&c.elixir<=2).length;
    const avg=active.length?active.reduce((sum,c)=>sum+c.elixir,0)/active.length:0;
    const issues:string[]=[]; const positives:string[]=[]; const advice:string[]=[];
    if(win) positives.push(tx(lang,"يوجد شرط فوز واضح","A clear win condition is present")); else {issues.push(tx(lang,"لا يظهر شرط فوز واضح في أدوار البطاقات","No clear win condition detected"));advice.push(tx(lang,"أضف شرط فوز يناسب أسلوب لعبك، ثم أعد تقييم التشكيلة.","Add a win condition that fits your play style, then reassess the deck."));}
    if(air>=2) positives.push(tx(lang,"تغطية جيدة نسبياً ضد الوحدات الجوية","Reasonable air coverage")); else {issues.push(tx(lang,"قد تكون خيارات الدفاع الجوي محدودة","Air defense may be limited"));advice.push(tx(lang,"أضف بطاقة موثوقة تستهدف الجو، ويفضل ألا تعتمد على إجابة واحدة فقط.","Add a reliable air-targeting card; avoid relying on a single answer."));}
    if(spells>=2) positives.push(tx(lang,"تنوع مقبول في التعاويذ","Useful spell coverage")); else {issues.push(tx(lang,"تنوع التعاويذ محدود","Limited spell coverage"));advice.push(tx(lang,"فكر بتعويذة صغيرة أو كبيرة تكمل دور التشكيلة، دون التضحية بأدوار أساسية.","Consider a small or big spell that complements the deck without sacrificing a core role."));}
    if(cheap<2) {issues.push(tx(lang,"قد تكون دورة البطاقات بطيئة","Cycle may be slow"));advice.push(tx(lang,"جرّب إضافة بطاقة أو اثنتين منخفضتي التكلفة لتحسين مرونة الدورة.","Try one or two low-cost cards to improve cycle flexibility."));} else positives.push(tx(lang,"توجد خيارات لتدوير البطاقات","Cycle options are present"));
    if(buildings===0) advice.push(tx(lang,"إذا كانت تشكيلتك تعاني أمام شروط الفوز الأرضية، اختبر مبنى دفاعياً مناسباً.","If ground win conditions are a problem, test a suitable defensive building."));
    if(avg>4.2) {issues.push(tx(lang,"متوسط الإكسير مرتفع","Average elixir is high"));advice.push(tx(lang,"راجع البطاقات مرتفعة التكلفة وتأكد من وجود دفاع اقتصادي.","Review expensive cards and ensure you have efficient defensive answers."));}
    if(active.length!==8) issues.push(tx(lang,"يجب أن تحتوي التشكيلة على 8 بطاقات للتحليل الكامل","Exactly 8 cards are required for a complete deck"));
    const score=Math.max(0,Math.min(100,Math.round((positives.length*18)+(active.length===8?10:0)-(issues.length*7))));
    return {win,air,spells,buildings,cheap,avg,issues,positives,advice,score};
  },[selected,lang]);
  const toggle=(name:string)=>setSelected(old=>old.includes(name)?old.filter(x=>x!==name):old.length<8?[...old,name]:old);
  const filtered=cards.filter(c=>(c.name+" "+c.ar+" "+c.role).toLowerCase().includes(search.toLowerCase()));
  return <section className="section advanced-page deck-doctor-section">
    <Heading lang={lang} eyebrow="DECK HEALTH LAB" title={tx(lang,"طبيب التشكيلات","Deck Doctor")} description={tx(lang,"افحص أدوار بطاقاتك واكتشف الثغرات المحتملة واحصل على خطوات تحسين قابلة للتطبيق.","Inspect your card roles, uncover potential gaps and get practical improvement steps.")} icon={HeartPulse}/>
    <div className="advanced-callout"><AlertTriangle size={18}/><span>{tx(lang,"التحليل يعتمد على بيانات الأدوار والتكلفة في كتالوج الأكاديمية، وهو فحص إرشادي وليس حكماً تنافسياً أو توقعاً للفوز.","This role-and-cost analysis is a coaching aid, not a competitive rating or win prediction.")}</span></div>
    <div className="doctor-layout"><div className="doctor-main">
      <div className="advanced-panel"><div className="advanced-panel-head"><div><span className="eyebrow">{tx(lang,"التشكيلة قيد الفحص","DECK UNDER REVIEW")}</span><h3>{tx(lang,"بطاقاتك","Your cards")} <small>{selected.length}/8</small></h3></div><button className="advanced-outline-btn" onClick={()=>setShowPicker(v=>!v)}>{showPicker?tx(lang,"إغلاق الاختيار","Close picker"):tx(lang,"تعديل البطاقات","Edit cards")}</button></div>
      <div className="doctor-deck-cards">{selected.map(name=><div className="doctor-card" key={name}><CardImage name={name}/><span>{cardLabel(cards.find(c=>c.name===name)!,lang)}</span>{showPicker&&<button aria-label={tx(lang,"إزالة","Remove")} onClick={()=>toggle(name)}><XCircle size={15}/></button>}</div>)}</div>
      {showPicker&&<div className="doctor-picker"><label className="advanced-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={tx(lang,"ابحث عن بطاقة...","Search cards...")}/></label><div className="doctor-picker-grid">{filtered.map(card=><button key={card.name} className={selected.includes(card.name)?"chosen":""} disabled={!selected.includes(card.name)&&selected.length>=8} onClick={()=>toggle(card.name)}><CardImage name={card.name}/><span>{cardLabel(card,lang)}</span></button>)}</div><small>{tx(lang,"اختر أو أزل البطاقات حتى تصل إلى ثماني بطاقات.","Add or remove cards until you have eight.")}</small></div>}
      <div className="doctor-metrics"><div><span>{tx(lang,"متوسط الإكسير","AVG. ELIXIR")}</span><strong>{analysis.avg.toFixed(2)}</strong></div><div><span>{tx(lang,"الدفاع الجوي","AIR SUPPORT")}</span><strong>{analysis.air}</strong></div><div><span>{tx(lang,"التعاويذ","SPELLS")}</span><strong>{analysis.spells}</strong></div><div><span>{tx(lang,"المباني","BUILDINGS")}</span><strong>{analysis.buildings}</strong></div></div>
      </div>
      <div className="advanced-panel doctor-findings"><h3>{tx(lang,"نتيجة الفحص","DIAGNOSTIC REPORT")}</h3><div className="doctor-score"><div className="doctor-score-ring"><strong>{analysis.score}</strong><small>/100</small></div><div><b>{tx(lang,"مؤشر اكتمال الأدوار","Role coverage indicator")}</b><p>{tx(lang,"مؤشر مبسط لمساعدتك على المراجعة، وليس تقييماً لقوة التشكيلة أو فرص الفوز.","A simplified review indicator, not a deck-strength or win-probability rating.")}</p></div></div>
      <div className="doctor-columns"><div><h4><CheckCircle2 size={16}/>{tx(lang,"نقاط إيجابية","What looks covered")}</h4>{analysis.positives.map((x,i)=><p className="doctor-note good" key={i}>{x}</p>)}</div><div><h4><AlertTriangle size={16}/>{tx(lang,"ما يحتاج مراجعة","Needs attention")}</h4>{analysis.issues.length?analysis.issues.map((x,i)=><p className="doctor-note warn" key={i}>{x}</p>):<p className="doctor-note good">{tx(lang,"لا توجد فجوات أساسية وفق الفحص الحالي.","No major gaps detected by this check.")}</p>}</div></div>
      <h4 className="doctor-advice-title"><Lightbulb size={16}/>{tx(lang,"خطوات التحسين المقترحة","Suggested improvements")}</h4><ol className="doctor-advice">{analysis.advice.length?analysis.advice.map((x,i)=><li key={i}>{x}</li>):<li>{tx(lang,"اختبر التشكيلة في مباريات ودية وراقب البطاقات التي تسبب لك صعوبة فعلية.","Test the deck in friendly matches and track the matchups that genuinely cause trouble.")}</li>}</ol>
      <button className="advanced-primary-btn" onClick={()=>window.dispatchEvent(new CustomEvent("academy-use-deck",{detail:selected}))} disabled={selected.length!==8}>{tx(lang,"نقل التشكيلة إلى المنشئ","Load deck in Builder")} <ArrowRight size={16}/></button>
      </div>
    </div></div>
  </section>;
}

export function CardMastery({ lang }: { lang: Lang }) {
  const [query,setQuery]=useState("");
  const [rarity,setRarity]=useState("All");
  const [selected,setSelected]=useState("Hog Rider");
  const filtered=useMemo(()=>cards.filter(c=>(rarity==="All"||c.rarity===rarity)&&(c.name+" "+c.ar+" "+c.role).toLowerCase().includes(query.toLowerCase())),[query,rarity]);
  const card=cards.find(c=>c.name===selected)||filtered[0]||cards[0];
  const notes=masteryNotes[card.name];
  const guide=getCardGuidance(card,lang);
  const use=notes?(lang==="ar"?notes.useAr:notes.useEn):guide.use;
  const strength=notes?(lang==="ar"?notes.strengthAr:notes.strengthEn):guide.strength;
  const weakness=notes?(lang==="ar"?notes.weaknessAr:notes.weaknessEn):guide.weakness;
  const synergies=notes?.synergy||guide.synergies;
  const counters=notes?.counters||guide.counters;
  return <section className="section advanced-page card-mastery-section">
    <Heading lang={lang} eyebrow="CARD KNOWLEDGE BASE" title={tx(lang,"إتقان البطاقات","Card Mastery")} description={tx(lang,"موسوعة تفاعلية لفهم دور كل بطاقة واستخدامها وتآزرها والطرق الشائعة للتعامل معها.","An interactive encyclopedia for card roles, usage, synergies and common answers.")} icon={GraduationCap}/>
    <div className="mastery-layout"><aside className="mastery-library"><label className="advanced-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={tx(lang,"ابحث باسم البطاقة أو دورها...","Search by card or role...")}/></label><select className="advanced-select" value={rarity} onChange={e=>setRarity(e.target.value)}><option value="All">{tx(lang,"كل الندرات","All rarities")}</option>{["Common","Rare","Epic","Legendary","Champion"].map(r=><option key={r}>{r}</option>)}</select><div className="mastery-card-list">{filtered.map(item=><button key={item.name} className={card.name===item.name?"selected":""} onClick={()=>setSelected(item.name)}><CardImage name={item.name}/><span><strong>{cardLabel(item,lang)}</strong><small>{tx(lang,"إكسير","Elixir")} {item.elixir} • {item.rarity}</small></span></button>)}{filtered.length===0&&<p className="advanced-empty">{tx(lang,"لا توجد بطاقات مطابقة.","No matching cards.")}</p>}</div><small className="mastery-count">{filtered.length} / {cards.length} {tx(lang,"بطاقة","cards")}</small></aside>
      <article className="mastery-detail"><div className="mastery-hero"><div className="mastery-art"><CardImage name={card.name}/></div><div><span className="eyebrow">{card.rarity.toUpperCase()} • {tx(lang,"تكلفة الإكسير","ELIXIR COST")} {card.elixir}</span><h3>{cardLabel(card,lang)}</h3><p>{card.role}</p></div></div>
        <div className="mastery-info-grid"><section><h4><Target size={16}/>{tx(lang,"الدور الأساسي","Primary role")}</h4><p>{card.role}</p></section><section><h4><Zap size={16}/>{tx(lang,"كيفية الاستخدام","How to use")}</h4><p>{use}</p></section><section><h4><CheckCircle2 size={16}/>{tx(lang,"نقاط القوة","Strengths")}</h4><p>{strength}</p></section><section><h4><AlertTriangle size={16}/>{tx(lang,"نقاط الضعف","Weaknesses")}</h4><p>{weakness}</p></section></div>
        <div className="mastery-relations"><div><h4>{tx(lang,"تآزرات مقترحة","Suggested synergies")}</h4><div>{synergies.map(name=><button key={name} onClick={()=>setSelected(name)}><CardImage name={name}/>{cardLabel(cards.find(c=>c.name===name)!,lang)}</button>)}</div></div><div><h4>{tx(lang,"إجابات شائعة","Common answers")}</h4><div>{counters.map(name=><button key={name} onClick={()=>setSelected(name)}><CardImage name={name}/>{cardLabel(cards.find(c=>c.name===name)!,lang)}</button>)}</div></div></div>
        <p className="mastery-disclaimer">{tx(lang,"الأدوار والتآزرات أمثلة تعليمية عامة؛ تختلف النتيجة باختلاف المستويات والتوقيت والتشكيلة والموازنة الحالية.","Roles and synergies are general learning examples; outcomes vary with levels, timing, deck composition and current balance.")}</p>
      </article>
    </div>
  </section>;
}

type Scenario = { level:string; title:string; arTitle:string; situation:string; arSituation:string; options:{label:string;arLabel:string;correct:boolean;why:string;arWhy:string}[]; lesson:string; arLesson:string };
const scenarios:Scenario[]=[
 {level:"Beginner",title:"A Hog Rider is approaching",arTitle:"راكب الخنزير يتجه نحو برجك",situation:"Your opponent plays Hog Rider at the bridge. You have Cannon, Fireball and several cycle cards available. What is the safest first response?",arSituation:"لعب خصمك راكب الخنزير عند الجسر. لديك المدفع وكرة النار وبطاقات تدوير أخرى. ما أول رد أكثر منطقية؟",options:[{label:"Place Cannon to pull it toward the center",arLabel:"ضع المدفع لسحبه نحو وسط الساحة",correct:true,why:"A well-timed central building can pull the Hog Rider away from the Princess Tower and let the tower help defend.",arWhy:"يمكن لمبنى في موقع مركزي وتوقيت مناسب أن يسحب راكب الخنزير بعيداً عن البرج ويسمح للبرج بالمساعدة في الدفاع."},{label:"Fireball the Hog Rider immediately",arLabel:"استخدم كرة النار عليه فوراً",correct:false,why:"A Fireball is usually an expensive answer to a single Hog Rider and may leave you without a spell for support troops.",arWhy:"كرة النار غالباً رد مكلف على راكب الخنزير وحده، وقد تحتاجها لاحقاً ضد وحدات الدعم."},{label:"Ignore it and start a large push",arLabel:"تجاهله وابدأ هجوماً كبيراً",correct:false,why:"Ignoring a direct win condition can concede avoidable tower damage and make your next defense harder.",arWhy:"تجاهل شرط فوز يتجه مباشرة إلى البرج قد يسبب ضرراً يمكن تجنبه ويصعّب دفاعك التالي."}],lesson:"Defend efficiently first; turn surviving troops into pressure only after checking your elixir.",arLesson:"ابدأ بدفاع اقتصادي، ثم حوّل الوحدات الناجية إلى ضغط بعد التأكد من رصيد الإكسير."},
 {level:"Beginner",title:"The opponent groups support troops",arTitle:"الخصم يجمع وحدات الدعم",situation:"A medium tank is walking with two support troops close together. Your Fireball is in hand. What should you look for?",arSituation:"تتقدم دبابة متوسطة ومعها وحدتا دعم متقاربتان. كرة النار في يدك. ما الذي تبحث عنه؟",options:[{label:"Hit valuable support troops, ideally with tower value too",arLabel:"استهدف وحدات الدعم المهمة، ومعها البرج إن أمكن",correct:true,why:"A spell is most useful when it removes or weakens meaningful support and gains extra value without compromising your defense.",arWhy:"تكون التعويذة أكثر فائدة عندما تضعف وحدات دعم مهمة وتحقق قيمة إضافية دون إفساد دفاعك."},{label:"Wait until the tank reaches your tower",arLabel:"انتظر حتى تصل الدبابة إلى برجك",correct:false,why:"Waiting too long can allow the support troops to deal unnecessary damage or build momentum.",arWhy:"الانتظار طويلاً قد يسمح لوحدات الدعم بإحداث ضرر غير ضروري أو زيادة قوة الهجوم."},{label:"Fireball the empty lane",arLabel:"استخدم كرة النار في المسار الفارغ",correct:false,why:"This spends a key resource without addressing the immediate threat.",arWhy:"هذا يهدر مورداً مهماً دون التعامل مع التهديد الحالي."}],lesson:"Look for meaningful spell value, but do not delay a necessary defensive response.",arLesson:"ابحث عن قيمة حقيقية للتعويذة، لكن لا تؤخر رداً دفاعياً ضرورياً."},
 {level:"Intermediate",title:"Your opponent invests a Golem",arTitle:"الخصم يستثمر بالغولم",situation:"The opponent places Golem in the back. Your deck has a fast win condition and a reliable defense. What is a sensible plan?",arSituation:"وضع الخصم الغولم في الخلف. تشكيلتك تحتوي على شرط فوز سريع ودفاع موثوق. ما الخطة المنطقية؟",options:[{label:"Consider opposite-lane pressure while keeping enough elixir to defend",arLabel:"فكّر بالضغط في المسار المقابل مع الاحتفاظ بإكسير كافٍ للدفاع",correct:true,why:"A heavy back investment can create a temporary window, but pressure is only safe if you can still answer the resulting push.",arWhy:"الاستثمار الثقيل في الخلف قد يفتح نافذة مؤقتة، لكن الضغط آمن فقط إذا بقي لديك رد على الهجوم الناتج."},{label:"Spend all your elixir in the same lane",arLabel:"أنفق كل إكسيرك في المسار نفسه",correct:false,why:"Matching a heavy push with an uncontrolled commitment can leave you unable to defend.",arWhy:"مجاراة الهجوم الثقيل بإنفاق غير محسوب قد تتركك بلا دفاع."},{label:"Ignore the push for the entire match",arLabel:"تجاهل الهجوم طوال المباراة",correct:false,why:"You must prepare a defense for the Golem and its support rather than surrendering the lane.",arWhy:"يجب أن تجهز دفاعاً للغولم ووحدات دعمه بدلاً من التخلي عن المسار."}],lesson:"Punish investments only when your defensive resources and cycle remain healthy.",arLesson:"عاقب استثمارات الخصم فقط عندما تبقى مواردك الدفاعية ودورة بطاقاتك بحالة جيدة."},
 {level:"Intermediate",title:"Your Log is out of cycle",arTitle:"الجذع خارج دورة يدك",situation:"You used The Log on a low-value target. The opponent still has Goblin Barrel available. What should change?",arSituation:"استخدمت الجذع ضد هدف قليل القيمة، وما زال برميل الغوبلن متاحاً لدى الخصم. ماذا ينبغي أن تغيّر؟",options:[{label:"Track the Barrel cycle and use another defensive answer carefully",arLabel:"راقب دورة البرميل واستخدم إجابة دفاعية أخرى بحذر",correct:true,why:"Once your primary answer is unavailable, track the opponent's cycle and avoid wasting the backup response.",arWhy:"عندما تصبح إجابتك الأساسية غير متاحة، راقب دورة الخصم ولا تهدر الرد الاحتياطي."},{label:"Assume the opponent cannot play Barrel",arLabel:"افترض أن الخصم لن يستطيع لعب البرميل",correct:false,why:"The opponent can still cycle back to the card; ignoring it is not a plan.",arWhy:"يمكن للخصم العودة إلى البطاقة عبر الدورة؛ تجاهلها ليس خطة."},{label:"Use every spell on the next troop",arLabel:"استخدم كل تعويذاتك ضد الوحدة التالية",correct:false,why:"Overspending spells can leave the Barrel unanswered and create a negative trade.",arWhy:"إنفاق التعويذات بإفراط قد يترك البرميل بلا رد ويؤدي إلى تبادل إكسير سيئ."}],lesson:"Track key counters and preserve backup answers when your main response is unavailable.",arLesson:"راقب البطاقات المضادة الأساسية واحتفظ بإجابة احتياطية عندما يغيب ردك الرئيسي."},
 {level:"Advanced",title:"A surviving defender can counterpush",arTitle:"وحدة دفاعية نجت ويمكن استثمارها",situation:"You defended a push and your Knight and Musketeer survived near the bridge. Your Giant is available and you have enough elixir for a measured follow-up. What is the best concept?",arSituation:"دافعت عن هجوم ونجا الفارس والفارسة قرب الجسر. العملاق متاح ولديك إكسير يكفي لمتابعة محسوبة. ما الفكرة الأفضل؟",options:[{label:"Support the surviving troops with Giant when the timing is safe",arLabel:"ادعم الوحدات الناجية بالعملاق عندما يكون التوقيت آمناً",correct:true,why:"A counterpush reuses surviving defensive value. Adding a tank can protect the troops, provided you retain enough elixir to respond.",arWhy:"يعيد الهجوم المضاد استثمار قيمة الوحدات الناجية. إضافة دبابة قد تحميها بشرط الاحتفاظ بإكسير كافٍ للرد."},{label:"Let the surviving troops walk alone every time",arLabel:"دع الوحدات الناجية تتقدم وحدها دائماً",correct:false,why:"Sometimes that is fine, but ignoring a safe support opportunity can waste the defensive advantage.",arWhy:"قد يكون ذلك مناسباً أحياناً، لكن تجاهل فرصة دعم آمنة قد يهدر أفضلية الدفاع."},{label:"Start a second push in the opposite lane with all your elixir",arLabel:"ابدأ دفعة ثانية في المسار المقابل بكل الإكسير",correct:false,why:"Splitting your resources without a clear reason can weaken both attacks and your defense.",arWhy:"تقسيم الموارد دون سبب واضح قد يضعف الهجومين والدفاع معاً."}],lesson:"A counterpush should build on surviving troops, not start an expensive attack without a plan.",arLesson:"يجب أن يبني الهجوم المضاد على الوحدات الناجية، لا أن يبدأ هجوماً مكلفاً بلا خطة."},
 {level:"Advanced",title:"The opponent has a strong air push",arTitle:"الخصم يبني هجوماً جوياً قوياً",situation:"Lava Hound is followed by Balloon. Your deck has Musketeer and Mega Minion, but one is out of cycle. What matters most?",arSituation:"يتبع المنطاد كلب الحمم. لديك الفارسة والميغا مينيون، لكن إحداهما خارج دورة يدك. ما الأهم؟",options:[{label:"Prioritize a reliable answer for Balloon and manage spacing",arLabel:"أعطِ الأولوية لرد موثوق على المنطاد ووزّع وحداتك",correct:true,why:"The Balloon is often the immediate tower-damage threat. Preserve an air-targeting answer and avoid giving spell value through tight spacing.",arWhy:"غالباً ما يكون المنطاد هو التهديد المباشر لبرجك. احتفظ بوحدة تستهدف الجو وتجنب تجميع وحداتك بما يمنح الخصم قيمة تعويذة."},{label:"Use all defenders on the Lava Hound only",arLabel:"استخدم كل المدافعين ضد كلب الحمم فقط",correct:false,why:"This can leave the Balloon free to reach the tower.",arWhy:"قد يترك هذا المنطاد حراً للوصول إلى البرج."},{label:"Place all air defenders together",arLabel:"ضع كل المدافعين الجويين في مكان واحد",correct:false,why:"Grouping defenders can make them vulnerable to one spell or splash effect.",arWhy:"تجميع المدافعين قد يجعلهم عرضة لتعويذة واحدة أو ضرر جماعي."}],lesson:"Identify the most dangerous part of the push and protect your remaining defensive answers.",arLesson:"حدد أخطر جزء في الهجوم واحمِ إجاباتك الدفاعية المتبقية."}
];

const answerRotation = [1, 2, 1, 2, 1, 2];
scenarios.forEach((scenario, index) => {
  const shift = answerRotation[index] % scenario.options.length;
  scenario.options = [...scenario.options.slice(shift), ...scenario.options.slice(0, shift)];
});

export function ProTraining({ lang }: { lang: Lang }) {
  const [level,setLevel]=useState("All");
  const [index,setIndex]=useState(0);
  const [answers,setAnswers]=useState<Record<string,number>>({});
  const list=scenarios.filter(s=>level==="All"||s.level===level);
  const scenario=list[Math.min(index,Math.max(0,list.length-1))]||scenarios[0];
  const answerIndex=answers[scenario.title];
  const answered=answerIndex!==undefined;
  const correct=answered&&scenario.options[answerIndex]?.correct;
  const completed=Object.entries(answers).filter(([title,option])=>scenarios.find(item=>item.title===title)?.options[option]?.correct).length;
  const choose=(option:number)=>{if(!answered)setAnswers(old=>({...old,[scenario.title]:option}));};
  const move=(step:number)=>{setIndex(i=>Math.max(0,Math.min(list.length-1,i+step)));};
  const reset=()=>{setAnswers({});setIndex(0);};
  return <section className="section advanced-page pro-training-section">
    <Heading lang={lang} eyebrow="INTERACTIVE BATTLE LAB" title={tx(lang,"التدريب الاحترافي","Pro Training")} description={tx(lang,"اختبر قراراتك في مواقف معارك واقعية وتعلّم من تفسير كل اختيار.","Practice decisions in battle scenarios and learn from every explanation.")} icon={Trophy}/>
    <div className="training-topline"><div className="advanced-pills">{["All","Beginner","Intermediate","Advanced"].map(item=><button key={item} className={level===item?"active":""} onClick={()=>{setLevel(item);setIndex(0);setAnswers({});}}>{tx(lang,item==="All"?"كل المستويات":item==="Beginner"?"مبتدئ":item==="Intermediate"?"متوسط":"متقدم",item==="All"?"All levels":item)}</button>)}</div><div className="training-progress"><span>{tx(lang,"إجابات صحيحة","Correct answers")}</span><strong>{completed}</strong></div></div>
    <div className="training-layout"><article className="training-question-card"><div className="training-question-head"><span className="academy-tag">{scenario.level==="Beginner"?tx(lang,"مبتدئ","BEGINNER"):scenario.level==="Intermediate"?tx(lang,"متوسط","INTERMEDIATE"):tx(lang,"متقدم","ADVANCED")}</span><span>{tx(lang,"سيناريو","SCENARIO")} {index+1} / {list.length}</span></div><h3>{tx(lang,scenario.arTitle,scenario.title)}</h3><p className="training-situation">{tx(lang,scenario.arSituation,scenario.situation)}</p><div className="training-options">{scenario.options.map((option,i)=><button key={i} disabled={answered} className={answered?(option.correct?"correct":answerIndex===i?"incorrect":""):""} onClick={()=>choose(i)}><span>{String.fromCharCode(65+i)}</span>{tx(lang,option.arLabel,option.label)}{answered&&option.correct&&<CheckCircle2 size={17}/>}{answered&&answerIndex===i&&!option.correct&&<XCircle size={17}/>}</button>)}</div>
      {answered&&<div className={"training-feedback "+(correct?"is-correct":"is-wrong")}><strong>{correct?tx(lang,"إجابة صحيحة!","Correct!"):tx(lang,"ليست أفضل إجابة","Not the best answer")}</strong><p>{tx(lang,scenario.options[answerIndex!].arWhy,scenario.options[answerIndex!].why)}</p>{!correct&&<p>{tx(lang,"الإجابة الأفضل: ","Best answer: ")+tx(lang,scenario.options.find(o=>o.correct)!.arLabel,scenario.options.find(o=>o.correct)!.label)}</p>}<div><Lightbulb size={16}/>{tx(lang,scenario.arLesson,scenario.lesson)}</div></div>}
      <div className="training-controls"><button className="advanced-outline-btn" onClick={()=>move(-1)} disabled={index===0}>{tx(lang,"السابق","Previous")}</button><button className="advanced-primary-btn" onClick={()=>move(1)} disabled={!answered||index===list.length-1}>{tx(lang,"التالي","Next scenario")} <ChevronRight size={16}/></button></div>
    </article><aside className="training-side-panel"><div className="training-side-icon"><Crosshair size={26}/></div><h3>{tx(lang,"فكّر قبل أن تلعب","Think before you play")}</h3><p>{tx(lang,"في كل موقف، راجع الإكسير ودورة البطاقات والتهديد الأكثر خطورة قبل اختيار ردك.","For every situation, consider elixir, card cycle and the most dangerous threat before choosing a response.")}</p><div className="training-stat"><span>{tx(lang,"السيناريوهات","Scenarios")}</span><strong>{list.length}</strong></div><div className="training-stat"><span>{tx(lang,"تمت الإجابة","Answered")}</span><strong>{Object.keys(answers).length}</strong></div><button className="advanced-reset-btn" onClick={reset}>{tx(lang,"إعادة التدريب","Reset training")}</button></aside></div>
  </section>;
}
