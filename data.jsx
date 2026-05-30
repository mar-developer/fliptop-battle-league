// data.jsx — all FlipTop content. Facts sourced from FlipTop history (founded 2010
// by Alaric "Anygma" Yuson) and public Isabuhay champion records / VerseTracker view counts.
// Win-loss records on the roster are illustrative placeholders — edit freely.

const ytSearch = (q) =>
  "https://www.youtube.com/results?search_query=" + encodeURIComponent("FlipTop " + q);

// ---- MARQUEE BATTLES ---------------------------------------------------------
// `yt` = YouTube video id. Leave "" to fall back to an official-channel search link.
const BATTLES = [
  {
    id: "b1",
    a: "Loonie & Abra",
    b: "Shehyee & Smugglaz",
    event: "Dos Por Dos",
    year: "2012",
    views: "10M+",
    tag: "MOST WATCHED",
    blurb: "The semifinal tag-team clash widely cited as FlipTop's most-watched video — four titans, one stage.",
    yt: "gyIxD5K4lUo",
  },
  {
    id: "b2",
    a: "BLKD",
    b: "Aklas",
    event: "Isabuhay Finals",
    year: "2013",
    views: "Classic",
    tag: "STYLE CLASH",
    blurb: "Technical precision against unorthodox lyricism. The perfect definition of a style clash — debated to this day.",
    yt: "qQPTSgWVb7M",
  },
  {
    id: "b3",
    a: "Loonie",
    b: "Tipsy D",
    event: "Bwelta Balentong 3",
    year: "2016",
    views: "Battle of the Year",
    tag: "VETERAN vs PRODIGY",
    blurb: "Both men carried a single loss into this one. Loonie's strategy edged out one of the league's whip-smart pens.",
    yt: "TdUeQZpzrmY",
  },
  {
    id: "b4",
    a: "Shehyee",
    b: "Pistolero",
    event: "Isabuhay Finals",
    year: "2018",
    views: "Finals",
    tag: "GRUDGE REMATCH",
    blurb: "A 2015 war reignited — this time for the title. In-your-face angles and a fearless mix of writtens and freestyle.",
    yt: "mnHMQjFccX8",
  },
  {
    id: "b5",
    a: "Sayadd",
    b: "Lanzeta",
    event: "Isabuhay",
    year: "2019",
    views: "Instant Classic",
    tag: "AGGRESSION",
    blurb: "A first-round encounter so menacing and complex many call it one of the greatest matches in FlipTop history.",
    yt: "6xpS4wcNePw",
  },
  {
    id: "b6",
    a: "Zaito",
    b: "Bassilyo",
    event: "Unibersikulo",
    year: "2012",
    views: "Comedy Classic",
    tag: "PUNCHLINES",
    blurb: "A pure comedic showdown — Zaito's barrage met with tailored, surgical responses. Still quoted years later.",
    yt: "6zDkRsAAtbw",
  },
  {
    id: "b7",
    a: "Sinio",
    b: "Andy G",
    event: "Isabuhay QF",
    year: "2013",
    views: "Laugh Riot",
    tag: "WIT",
    blurb: "Two masters of humor trading sharp, laugh-out-loud bars without ever abandoning the lyricism.",
    yt: "BqSn7mbHiyc",
  },
  {
    id: "b8",
    a: "Lhipkram",
    b: "M Zhayt",
    event: "Isabuhay Finals",
    year: "—",
    views: "Greatest Finals",
    tag: "3GS CIVIL WAR",
    blurb: "Two from the same camp, supposedly a 'friendly battle.' It became a fight — called by fans the greatest finals ever.",
    yt: "YNUAQhjOmpU",
  },
  {
    id: "b9",
    a: "Mhot",
    b: "Sur Henyo",
    event: "Isabuhay Finals",
    year: "2017",
    views: "Back-and-forth",
    tag: "UNDEFEATED RUN",
    blurb: "The cap to Mhot's flawless 2017 run — a relentless back-and-forth from the opening bar to the last.",
    yt: "JWJz_MS1-I8",
  },
];
BATTLES.forEach((x) => (x.search = ytSearch(x.a + " vs " + x.b + " " + x.event)));

// ---- CURRENT ROSTER (Tekken-style select) ------------------------------------
// Pulled from the Isabuhay 2026 line-up + the league's "current gods" and recent champs.
// `record` is illustrative — swap in real numbers. `tier`: GOD / CHAMP / RISING / VET
const ROSTER = [
  { id: "r1", img: "https://i.ytimg.com/vi/mnHMQjFccX8/hqdefault.jpg", name: "Shehyee", tier: "GOD", style: "Jokes + Bars", home: "Manila", record: "—", sig: "Isabuhay '18 & Dos Por Dos champ — banners the '26 field." },
  { id: "r2", img: "https://i.ytimg.com/vi/2Bp7TcNO-CY/hqdefault.jpg", name: "Loonie", tier: "GOD", style: "Death Threat", home: "Las Piñas", record: "—", sig: "Isabuhay '16. The standard for league judging itself." },
  { id: "r3", img: "https://i.ytimg.com/vi/o1t_Dr3s864/hqdefault.jpg", name: "Batas", tier: "VET", style: "Crowd Control", home: "Metro Manila", record: "—", sig: "The only back-to-back Isabuhay champion ('14, '15)." },
  { id: "r4", img: "https://i.ytimg.com/vi/JWJz_MS1-I8/hqdefault.jpg", name: "Mhot", tier: "GOD", style: "Rebuttal King", home: "Metro Manila", record: "—", sig: "Maintains an undefeated Isabuhay record ('17)." },
  { id: "r5", img: "https://i.ytimg.com/vi/PcrQ8ajVNPw/hqdefault.jpg", name: "GL", tier: "CHAMP", style: "Technician", home: "Metro Manila", record: "—", sig: "Isabuhay 2024 champion. Cold, surgical pen." },
  { id: "r6", img: "https://i.ytimg.com/vi/tK1X1rfEuRg/hqdefault.jpg", name: "Sixth Threat", tier: "GOD", style: "Punchline Barrage", home: "Metro Manila", record: "—", sig: "Isabuhay '19 — aggressive, relentless punchlines." },
  { id: "r7", img: "https://i.ytimg.com/vi/WJiSYDu5ato/hqdefault.jpg", name: "Katana", tier: "CHAMP", style: "Slugger", home: "Metro Manila", record: "—", sig: "Isabuhay 2025 champion in only his 2nd year." },
  { id: "r8", img: "https://i.ytimg.com/vi/LlbgujCVl60/hqdefault.jpg", name: "Pistolero", tier: "CHAMP", style: "Angle Specialist", home: "Metro Manila", record: "—", sig: "Isabuhay 2022. 'FlipTop can change your life.'" },
  { id: "r9", img: "https://i.ytimg.com/vi/1nzfB0KCKN4/hqdefault.jpg", name: "Invictus", tier: "CHAMP", style: "Tactician", home: "Metro Manila", record: "—", sig: "Isabuhay 2023 champion." },
  { id: "r10", img: "https://i.ytimg.com/vi/lQMljr0xaC4/hqdefault.jpg", name: "J-Blaque", tier: "CHAMP", style: "Wordsmith", home: "Metro Manila", record: "—", sig: "Isabuhay 2021 champion." },
  { id: "r11", img: "https://i.ytimg.com/vi/YNUAQhjOmpU/hqdefault.jpg", name: "M-Zhayt", tier: "CHAMP", style: "Versatile", home: "Provincial", record: "—", sig: "Isabuhay '20 + Dos Por Dos — regional appeal." },
  { id: "r12", img: "https://i.ytimg.com/vi/zaSmqfbCZ8I/hqdefault.jpg", name: "Lhipkram", tier: "VET", style: "Aggression", home: "Metro Manila", record: "—", sig: "3GS staple — finals-tested grinder." },
  { id: "r13", img: "https://i.ytimg.com/vi/PcrQ8ajVNPw/hqdefault.jpg", name: "Poison13", tier: "RISING", style: "Momentum", home: "Metro Manila", record: "—", sig: "Took down GL in Ahon 16 — sixth Isabuhay try." },
  { id: "r14", img: "https://i.ytimg.com/vi/zaSmqfbCZ8I/hqdefault.jpg", name: "Sak Maestro", tier: "RISING", style: "Lyrical Powerhouse", home: "Mindanao", record: "—", sig: "When fully prepared, one of the best in the league." },
  { id: "r15", img: "https://i.ytimg.com/vi/WVdTtw8tkQs/hqdefault.jpg", name: "Frooz", tier: "VET", style: "Wildcard", home: "Metro Manila", record: "—", sig: "2013 Dos Por Dos champ — third Isabuhay run." },
  { id: "r16", img: "https://i.ytimg.com/vi/M7kbMc8jB8w/hqdefault.jpg", name: "Harlem", tier: "VET", style: "Old-school", home: "Metro Manila", record: "—", sig: "Dos Por Dos pioneer entering his third Isabuhay." },
];

// ---- HALL OF FAME ------------------------------------------------------------
// Ordered by VerseTracker all-time views where known.
const HOF = [
  { id: "h1", img: "https://i.ytimg.com/vi/BqSn7mbHiyc/hqdefault.jpg", name: "Sinio", rank: "01", views: "313M", title: "The Gossip King", note: "Most-viewed battle rapper on earth — humor weaponized." },
  { id: "h2", img: "https://i.ytimg.com/vi/TdUeQZpzrmY/hqdefault.jpg", name: "Loonie", rank: "02", views: "213M", title: "Death Threat", note: "Veteran multilingual flow; the league's living benchmark." },
  { id: "h3", img: "https://i.ytimg.com/vi/1GtRT0z4iyg/hqdefault.jpg", name: "Tipsy D", rank: "03", views: "199M", title: "The Whip-smart", note: "Recent high-impact runs across solo and team formats." },
  { id: "h4", img: "https://i.ytimg.com/vi/ksVYzeMPeCU/hqdefault.jpg", name: "Shernan", rank: "04", views: "189M", title: "The Storyteller", done: true, note: "Trailblazing performer — narrative battles that went viral." },
  { id: "h5", img: "https://i.ytimg.com/vi/6zDkRsAAtbw/hqdefault.jpg", name: "Zaito", rank: "05", views: "186M", title: "Punchline God", note: "Comedy-classic pedigree dating back to early Unibersikulo." },
  { id: "h6", img: "https://i.ytimg.com/vi/mnHMQjFccX8/hqdefault.jpg", name: "Shehyee", rank: "06", views: "160M", title: "The Double Crown", note: "Isabuhay + Dos Por Dos champion. Jokes and bars in equal measure." },
  { id: "h7", img: "https://i.ytimg.com/vi/gyIxD5K4lUo/hqdefault.jpg", name: "Abra", rank: "07", views: "145M", title: "Lyricista", note: "LDP's lyrical engine — a generational pen." },
  { id: "h8", img: "https://i.ytimg.com/vi/gyIxD5K4lUo/hqdefault.jpg", name: "Smugglaz", rank: "08", views: "126M", title: "The Closer", note: "Inaugural Dos Por Dos champion (2012)." },
  { id: "h9", img: "https://i.ytimg.com/vi/NxM__Gyzd74/hqdefault.jpg", name: "Dello", rank: "09", views: "102M", title: "The Veteran", note: "Top-ten most-viewed — a fixture of the golden era." },
  { id: "h10", img: "https://i.ytimg.com/vi/o1t_Dr3s864/hqdefault.jpg", name: "Batas", rank: "10", views: "Legend", title: "Back-to-Back", note: "The first and only consecutive Isabuhay champion ('14–'15)." },
  { id: "h11", img: "https://i.ytimg.com/vi/qQPTSgWVb7M/hqdefault.jpg", name: "BLKD", rank: "11", views: "Legend", title: "The Technician", note: "Among the most respected technical emcees in the league." },
  { id: "h12", img: "https://i.ytimg.com/vi/qQPTSgWVb7M/hqdefault.jpg", name: "Aklas", rank: "12", views: "Legend", title: "The First", note: "Inaugural Isabuhay champion (2013)." },
];

// ---- SEASON / CHAMPION TIMELINE ---------------------------------------------
const TIMELINE = [
  { year: "2010", kind: "ORIGIN", event: "Grain Assault", champ: "Anygma hosts the first event", note: "200 people gather in a Makati café. Acapella. No beat. The first organized Filipino rap battle league is born." },
  { year: "2012", kind: "FORMAT", event: "Dos Por Dos debuts", champ: "Shehyee & Smugglaz", note: "The tag-team format arrives. The inaugural champions' run produces FlipTop's most-watched video." },
  { year: "2013", kind: "ISABUHAY", event: "Isabuhay begins", champ: "Aklas", note: "16 emcees, one title, a 100k prize. The inaugural champion is crowned." },
  { year: "2014", kind: "ISABUHAY", event: "Isabuhay", champ: "Batas", note: "Batas takes the crown for the first time." },
  { year: "2015", kind: "ISABUHAY", event: "Isabuhay", champ: "Batas", note: "Back-to-back. Still the only emcee to ever defend the title." },
  { year: "2016", kind: "ISABUHAY", event: "Isabuhay", champ: "Loonie", note: "The veteran's veteran-status pays off — multilingual flows over the field." },
  { year: "2017", kind: "ISABUHAY", event: "Isabuhay", champ: "Mhot", note: "An undefeated run capped by a finals war with Sur Henyo." },
  { year: "2018", kind: "ISABUHAY", event: "Isabuhay", champ: "Shehyee", note: "Technical precision — and a finals grudge settled against Pistolero." },
  { year: "2019", kind: "ISABUHAY", event: "Isabuhay", champ: "Sixth Threat", note: "Aggressive punchline barrages carry him to the title." },
  { year: "2020", kind: "ISABUHAY", event: "Isabuhay", champ: "M-Zhayt", note: "Versatile regional appeal claims the crown." },
  { year: "2021", kind: "ISABUHAY", event: "Isabuhay", champ: "J-Blaque", note: "A new name etched into the championship lineage." },
  { year: "2022", kind: "ISABUHAY", event: "Isabuhay", champ: "Pistolero", note: "'Once you make it here, FlipTop can change your life.'" },
  { year: "2023", kind: "ISABUHAY", event: "Isabuhay", champ: "Invictus", note: "Tactical, composed, undeniable." },
  { year: "2024", kind: "ISABUHAY", event: "Isabuhay", champ: "GL", note: "A semifinal win over EJ Power sets up the title run." },
  { year: "2025", kind: "ISABUHAY", event: "Isabuhay", champ: "Katana", note: "Champion in only his second year — over veteran Lhipkram at Ahon 16." },
  { year: "2026", kind: "NOW", event: "Isabuhay 2026", champ: "Ongoing", note: "A stacked 16-man field bannered by Shehyee. Old gods, current gods, new blood. Game?" },
];

const META = {
  founded: "2010",
  founder: 'Alaric "Anygma" Yuson',
  stats: [
    { k: "2B+", v: "YouTube views" },
    { k: "16", v: "years running" },
    { k: "13", v: "Isabuhay champions" },
    { k: "#1", v: "battle league on earth" },
  ],
};

// ---- HERO MAIN EVENT (face-off poster) --------------------------------------
const MAIN_EVENT = {
  tag: "MAIN EVENT · 2026",
  billing: "WINNER TAKES ALL",
  event: "The Decade Rematch",
  date: "ISABUHAY 2026",
  venue: "Metro Manila",
  yt: "TdUeQZpzrmY",
  a: {
    name: "LOONIE",
    img: "2Bp7TcNO-CY", pos: "30% center", slot: "fighter-loonie",
    accolades: ["ISABUHAY 2016 CHAMPION", "#2 MOST-VIEWED ON EARTH", "213M CAREER VIEWS", "DEATH THREAT", "LAS PIÑAS"],
  },
  b: {
    name: "TIPSY D",
    img: "1GtRT0z4iyg", pos: "center", slot: "fighter-tipsy",
    accolades: ["#3 MOST-VIEWED ON EARTH", "199M CAREER VIEWS", "THE WHIP-SMART PEN", "ONE LOSS ON RECORD", "METRO MANILA"],
  },
  sponsors: ["UPRISING", "ISABUHAY", "DOS POR DOS", "AHON", "ANYGMA"],
};

// ---- UI COPY (swap this object to translate the whole site) -----------------
const COPY = {
  lang: "en",
  altHref: "index.html",
  nav: { battles: "Battles", roster: "Roster", hof: "Hall of Fame", seasons: "Seasons" },
  hero: {
    kicker: "The first Filipino rap battle league · est. 2010",
    tagline: "Acapella. No beat. Pure bars.",
    vs: "VS",
    watch: "Watch the war",
    scout: "Choose your emcee",
    taleOfTape: "Tale of the Tape",
  },
  battles: {
    kicker: "Relive the wars",
    title: "Legendary Battles",
    lead: "From the most-watched tag-team in league history to the finals that still spark arguments. Tap any card to roll the tape.",
    watchYt: "Watch on YouTube ↗",
    embedNote: "Drop this battle's YouTube ID into the data file to embed it inline — or watch the official upload now.",
  },
  roster: {
    kicker: "Choose your emcee",
    title: "The Roster",
    lead: "The current gods, reigning champions and rising blood of the Isabuhay field. Hover a portrait to scout the fighter.",
    select: "Select", hover: "hover to scout",
    record: "Record", style: "Style", home: "Hometown",
    tiers: { GOD: "Current God", CHAMP: "Past Champion", VET: "Veteran", RISING: "Rising" },
  },
  hof: {
    kicker: "Immortalized",
    title: "Hall of Fame",
    lead: "The most-watched battle rappers on earth. Ranked by all-time views — nine of the global top ten speak Filipino.",
    views: "views",
  },
  timeline: {
    kicker: "15 years of katay",
    title: "The Seasons",
    lead: "From a Makati café in 2010 to the world's most-viewed battle league. Every Isabuhay champion, in order.",
    champion: "CHAMPION", host: "HOST", status: "STATUS",
  },
  foot: {
    tagline: "Isang tapatan.<br/>Walang takas.",
    disc: "Fan-made showcase. FlipTop, Isabuhay, Dos Por Dos, and all emcee names belong to FlipTop Battle League and the respective artists. Battle footage links resolve to the official FlipTop YouTube channel. Win-loss records shown on the roster are illustrative placeholders — drop in real photos and stats anytime.",
  },
  tapeText: "ISANG TAPATAN · WALANG TAKAS · ACAPELLA · NO BEAT · PURE BARS · KATAY · ",
};

Object.assign(window, { BATTLES, ROSTER, HOF, TIMELINE, META, MAIN_EVENT, COPY });
