/* ═══════════════════════════════════════════════════════
   js/words.js — Word banks & test content
   ─────────────────────────────────────────────────────
   HOW TO EDIT WORD LISTS:
   - WORDS_LOWER  → normal lowercase words
   - WORDS_CAPS   → capitalized versions (mixed into test)
   - PUNCT_WORDS  → words with punctuation (punct mode)
   - CODE_LINES   → code snippets (code mode)

   To add new words: just add them to the array.
   To change how often capitals appear:
     → change the (i % 4 === 2) line in genWords()
       e.g. (i % 2 === 0) = every 2nd word capitalized
            (i % 6 === 0) = every 6th word capitalized
═══════════════════════════════════════════════════════ */

// ── Lowercase word bank ─────────────────────────────────
const WORDS_LOWER = [
  "the","be","to","of","and","a","in","that","have","it","for","not","on","with","he",
  "as","you","do","at","this","but","his","by","from","they","we","say","her","she","or",
  "an","will","my","one","all","would","there","their","what","so","up","out","if","about",
  "who","get","which","go","me","when","make","can","like","time","no","just","him","know",
  "take","people","into","year","your","good","some","could","them","see","other","than",
  "then","now","look","only","come","its","over","think","also","back","after","use","two",
  "how","our","work","first","well","way","even","new","want","because","any","these","give",
  "day","most","us","great","between","need","large","often","hand","high","place","hold",
  "free","real","life","few","open","seem","together","next","white","children","begin","got",
  "walk","example","ease","paper","group","always","music","those","both","mark","book",
  "letter","until","mile","river","car","feet","care","second","enough","plain","girl","usual",
  "young","ready","above","ever","red","list","though","feel","talk","bird","soon","body",
  "dog","family","direct","leave","song","measure","door","product","black","short","class",
  "wind","question","happen","complete","ship","area","half","rock","order","fire","south",
  "problem","piece","top","whole","king","space","heard","best","hour","better","true",
  "during","hundred","five","remember","step","early","west","ground","interest","reach",
  "fast","sing","listen","table","travel","less","morning","ten","simple","several","toward",
  "war","lay","against","pattern","slow","center","love","person","money","serve","appear",
  "road","map","rain","rule","pull","cold","notice","voice","unit","power","town","fine",
  "drive","contain","front","teach","week","final","gave","green","quick","develop","ocean",
  "warm","minute","strong","special","behind","clear","tail","produce","fact","street","inch",
  "nothing","course","stay","wheel","full","force","blue","object","decide","surface","deep",
  "moon","island","foot","system","busy","test","record","boat","common","gold","possible",
  "plane","dry","wonder","laugh","thousand","ago","ran","check","game","shape","hot","miss",
  "brought","heat","tire","bring","fill","east","paint","language","among","grand","ball",
  "wave","drop","heart","heavy","dance","engine","arm","wide","sail","size","vary","speak",
  "weight","ice","matter","circle","pair","include","felt","perhaps","pick","count","square",
  "reason","length","art","subject","region","energy","bed","brother","egg","ride","cell",
  "believe","forest","sit","race","window","store","summer","train","sleep","leg","wall",
  "catch","wish","sky","board","joy","winter","glass","grass","job","edge","sign","visit",
  "past","soft","fun","bright","gas","weather","month","bear","finish","happy","hope",
  "flower","gone","jump","baby","village","meet","root","buy","raise","solve","metal","push",
  "held","hair","cook","floor","result","burn","hill","safe","century","type","law","coast",
  "copy","phrase","tall","sand","soil","finger","value","fight","view","sense","ear","else",
  "broke","case","middle","lake","moment","scale","loud","spring","child","straight","speed",
  "method","pay","age","section","cloud","quiet","stone","tiny","climb","cool","design",
  "poor","bottom","key","iron","single","flat","skin","smile","hole","trade","trip","office",
  "receive","row","mouth","exact","symbol","die","least","trouble","shout","wrote","seed",
  "tone","join","suggest","clean","break","lady","yard","rise","bad","blow","blood","touch",
  "grew","mix","team","cost","lost","brown","wear","garden","equal","sent","choose","fell",
  "fit","flow","fair","bank","save","woman","captain","practice","difficult","doctor",
  "please","protect","ring","character","caught","period","radio","spoke","human","history",
  "effect","expect","crop","modern","element","student","corner","party","supply","bone",
  "rail","provide","agree","capital","opposite","useful"
];

// ── Capitalized word bank (same words, Title Case) ──────
const WORDS_CAPS = [
  "The","In","That","Have","For","Not","With","As","You","Do","This","But","His","From",
  "They","We","Say","Her","She","Or","Will","My","One","All","Would","There","Their","What",
  "So","Up","Out","If","About","Who","Get","Which","Go","Me","When","Make","Can","Like",
  "Time","No","Just","Him","Know","Take","People","Into","Year","Your","Good","Some","Could",
  "Them","See","Other","Than","Then","Now","Look","Only","Come","Its","Over","Think","Also",
  "Back","After","Use","Two","How","Our","Work","First","Well","Way","Even","New","Want",
  "Because","Any","These","Give","Day","Most","Us","Great","Between","Need","Large","Often",
  "Hand","High","Place","Hold","Free","Real","Life","Few","Open","Seem","Together","Next",
  "White","Children","Begin","Got","Walk","Example","Ease","Paper","Group","Always","Music",
  "Those","Both","Mark","Book","Letter","Until","Mile","River","Car","Feet","Care","Second",
  "Enough","Plain","Girl","Usual","Young","Ready","Above","Ever","Red","List","Though","Feel",
  "Talk","Bird","Soon","Body","Dog","Family","Direct","Leave","Song","Measure","Door",
  "Product","Black","Short","Class","Wind","Question","Happen","Complete","Ship","Area",
  "Half","Rock","Order","Fire","South","Problem","Piece","Top","Whole","King","Space",
  "Heard","Best","Hour","Better","True","During","Hundred","Five","Remember","Step","Early",
  "West","Ground","Interest","Reach","Fast","Sing","Listen","Table","Travel","Less","Morning",
  "Ten","Simple","Several","Toward","War","Lay","Against","Pattern","Slow","Center","Love",
  "Person","Money","Serve","Appear","Road","Map","Rain","Rule","Pull","Cold","Notice","Voice",
  "Unit","Power","Town","Fine","Drive","Contain","Front","Teach","Week","Final","Gave",
  "Green","Quick","Develop","Ocean","Warm","Minute","Strong","Special","Behind","Clear",
  "Tail","Produce","Fact","Street","Inch","Nothing","Course","Stay","Wheel","Full","Force",
  "Blue","Object","Decide","Surface","Deep","Moon","Island","Foot","System","Busy","Test",
  "Record","Boat","Common","Gold","Possible","Plane","Dry","Wonder","Laugh","Thousand","Ago",
  "Ran","Check","Game","Shape","Hot","Miss","Brought","Heat","Tire","Bring","Fill","East",
  "Paint","Language","Among","Grand","Ball","Wave","Drop","Heart","Heavy","Dance","Engine",
  "Arm","Wide","Sail","Size","Vary","Speak","Weight","Ice","Matter","Circle","Pair","Include",
  "Felt","Perhaps","Pick","Count","Square","Reason","Length","Art","Subject","Region",
  "Energy","Bed","Brother","Egg","Ride","Cell","Believe","Forest","Sit","Race","Window",
  "Store","Summer","Train","Sleep","Leg","Wall","Catch","Wish","Sky","Board","Joy","Winter",
  "Glass","Grass","Job","Edge","Sign","Visit","Past","Soft","Fun","Bright","Gas","Weather",
  "Month","Bear","Finish","Happy","Hope","Flower","Gone","Jump","Baby","Village","Meet",
  "Root","Buy","Raise","Solve","Metal","Push","Held","Hair","Cook","Floor","Result","Burn",
  "Hill","Safe","Century","Type","Law","Coast","Copy","Phrase","Tall","Sand","Soil","Finger",
  "Value","Fight","View","Sense","Ear","Else","Broke","Case","Middle","Lake","Moment","Scale",
  "Loud","Spring","Child","Straight","Speed","Method","Pay","Age","Section","Cloud","Quiet",
  "Stone","Tiny","Climb","Cool","Design","Poor","Bottom","Key","Iron","Single","Flat","Skin",
  "Smile","Hole","Trade","Trip","Office","Receive","Row","Mouth","Exact","Symbol","Die",
  "Least","Trouble","Shout","Wrote","Seed","Tone","Join","Suggest","Clean","Break","Lady",
  "Yard","Rise","Bad","Blow","Blood","Touch","Grew","Mix","Team","Cost","Lost","Brown","Wear",
  "Garden","Equal","Sent","Choose","Fell","Fit","Flow","Fair","Bank","Save","Woman","Captain",
  "Practice","Difficult","Doctor","Please","Protect","Ring","Character","Caught","Period",
  "Radio","Spoke","Human","History","Effect","Expect","Crop","Modern","Element","Student",
  "Corner","Party","Supply","Bone","Rail","Provide","Agree","Capital","Opposite","Useful"
];

// ── Punctuation mode word bank ──────────────────────────
const PUNCT_WORDS = [
  "The,","be.","to!","In,","and.","a?","That.","Have,","it!","For.","With,","You!","This?",
  "But.","From.","They,","We!","Will.","One!","All.","Would,","What,","So!","About?","Get!",
  "Make.","Like!","Time.","Know?","Take.","Into!","Good,","Them,","See!","Than,","Now,",
  "Look!","Come,","Think,","Back!","How?","Work.","Well.","Even!","Want,","Give.","Most!",
  "Great.","Real!","Life.","Next!","Music.","Book.","Feel.","Song!","Black.","Question?",
  "Area,","Order!","Fire.","Top,","Space.","Best!","True,","Reach.","Fast!","Love.","Road.",
  "Rain,","Cold.","Power!","Week.","Final!","Green.","Quick,","Strong.","Clear.","Nothing!",
  "Full.","Blue.","Moon.","Test!","Check,","Game.","Heat,","Ball!","Wave.","Heart.","Dance.",
  "Speak.","Ice!","Count.","Art.","Ride.","Sit,","Race!","Train,","Wall.","Wish!","Sky.",
  "Joy,","Sign.","Fun,","Bright!","Month.","Happy,","Hope.","Jump!","Meet,","Push,","Result,",
  "Safe!","Type,","Law.","Value.","Case.","Speed,","Age.","Stone.","Climb!","Cool.","Bottom.",
  "Row.","Join.","Break,","Rise.","Mix.","Cost.","Choose,","Practice.","Doctor.","Protect.",
  "Ring,","Human.","History,","Effect.","Modern,","Agree.","Useful."
];

// ── Code mode snippets ──────────────────────────────────
const CODE_LINES = [
  "const x = 0;",
  "let name = '';",
  "if (x > 0) {",
  "return true;",
  "function add(a, b) {",
  "const arr = [];",
  "for (let i = 0; i < n; i++) {",
  "console.log(x);",
  "import React from 'react';",
  "arr.push(val);",
  "x += 1;",
  "while (x < 10) {",
  "async function fetchData() {",
  "await getData();",
  "try { } catch (e) { }",
  "throw new Error('fail');",
  "return null;",
  "const result = x === y ? a : b;",
  "Math.floor(Math.random());",
  "parseInt(str, 10);",
  "Object.keys(obj);",
  "arr.filter(x => x > 0);",
  "arr.map(x => x * 2);",
  "JSON.parse(data);",
  "JSON.stringify(obj);",
  "setTimeout(() => {}, 1000);",
  "event.preventDefault();",
  "typeof x === 'string';",
  "Array.isArray(arr);",
  "const copy = [...arr];",
  "export default function App() {",
  "process.env.NODE_ENV;"
];

// ── Utility: shuffle an array ───────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * genWords(mode, customWords)
 * Returns an array of words for the current test mode.
 *
 * In "words" mode, every 4th word (index % 4 === 2) is
 * a capitalized word — this trains Shift key usage.
 * Change the 4 to any other number to adjust frequency.
 */
function genWords(mode, customWords = []) {

  if (mode === 'numbers') {
    const nums = [];
    for (let i = 0; i < 100; i++) {
      nums.push(String(Math.floor(Math.random() * 9000 + 100)));
    }
    return nums;
  }

  if (mode === 'punct') {
    let a = shuffle(PUNCT_WORDS);
    while (a.length < 100) a = [...a, ...shuffle(PUNCT_WORDS)];
    return a.slice(0, 100);
  }

  if (mode === 'code') {
    let a = shuffle(CODE_LINES);
    while (a.length < 60) a = [...a, ...shuffle(CODE_LINES)];
    return a.slice(0, 60);
  }

  if (mode === 'custom' && customWords.length > 0) {
    let a = customWords.slice();
    while (a.length < 80) a = [...a, ...customWords];
    return a.slice(0, 80);
  }

  // Default: "words" mode — mix of lowercase + capitalized
  let lo = shuffle(WORDS_LOWER);
  let ca = shuffle(WORDS_CAPS);
  const mixed = [];
  let li = 0, ci = 0;

  for (let i = 0; i < 120; i++) {
    // Every 4th position → use a capitalized word
    if (i % 4 === 2 && ci < ca.length) {
      mixed.push(ca[ci++]);
    } else if (li < WORDS_LOWER.length) {
      mixed.push(lo[li++]);
    } else {
      mixed.push(ca[ci++] || 'word');
    }
  }

  return mixed;
}
