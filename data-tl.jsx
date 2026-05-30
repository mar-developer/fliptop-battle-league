// data-tl.jsx — TAGALOG (Filipino) na bersyon ng nilalaman ng FlipTop.
// Kaparehong istraktura ng data.jsx; isinalin ang mga UI string at deskripsyon.
// Pareho ang mga pangalan, taon, view count, at YouTube ID sa Ingles na bersyon.
// Ang win-loss sa roster ay placeholder lamang.

const ytSearch = (q) =>
  "https://www.youtube.com/results?search_query=" + encodeURIComponent("FlipTop " + q);

const BATTLES = [
  { id:"b1", a:"Loonie & Abra", b:"Shehyee & Smugglaz", event:"Dos Por Dos", year:"2012", views:"10M+",
    tag:"PINAKAPANOOD", blurb:"Ang tag-team na semis na itinuturing na pinakapanood na video ng FlipTop — apat na alamat, isang entablado.", yt:"gyIxD5K4lUo" },
  { id:"b2", a:"BLKD", b:"Aklas", event:"Isabuhay Finals", year:"2013", views:"Klasiko",
    tag:"BANGGAAN NG ESTILO", blurb:"Teknikal na husay laban sa kakaibang lirisismo. Ganap na halimbawa ng banggaan ng estilo — pinagdedebatehan hanggang ngayon.", yt:"qQPTSgWVb7M" },
  { id:"b3", a:"Loonie", b:"Tipsy D", event:"Bwelta Balentong 3", year:"2016", views:"Laban ng Taon",
    tag:"BETERANO vs PRODIGY", blurb:"Pareho silang may iisang talo nang pumasok dito. Ang diskarte ni Loonie ang lumamang sa isa sa pinakamatalas na panulat ng liga.", yt:"TdUeQZpzrmY" },
  { id:"b4", a:"Shehyee", b:"Pistolero", event:"Isabuhay Finals", year:"2018", views:"Finals",
    tag:"REBANSA", blurb:"Muling nagliyab ang giyera mula 2015 — ngayon, para sa korona. Walang-takas na anggulo at matapang na halo ng written at freestyle.", yt: "mnHMQjFccX8" },
  { id:"b5", a:"Sayadd", b:"Lanzeta", event:"Isabuhay", year:"2019", views:"Instant Classic",
    tag:"AGRESYON", blurb:"Isang first-round na napakabangis at komplikado kaya tinatawag itong isa sa pinakamagaling sa kasaysayan ng FlipTop.", yt: "6xpS4wcNePw" },
  { id:"b6", a:"Zaito", b:"Bassilyo", event:"Unibersikulo", year:"2012", views:"Komedya Klasiko",
    tag:"PUNCHLINES", blurb:"Purong nakakatawang tapatan — sinalubong ang barrage ni Zaito ng tila tailored na mga sagot. Sinisipi pa rin hanggang ngayon.", yt: "6zDkRsAAtbw" },
  { id:"b7", a:"Sinio", b:"Andy G", event:"Isabuhay QF", year:"2013", views:"Katatawanan",
    tag:"TALAS NG ISIP", blurb:"Dalawang hari ng katatawanan na nagpalitan ng matalas, nakakatawang bar nang hindi isinasakripisyo ang lirisismo.", yt: "BqSn7mbHiyc" },
  { id:"b8", a:"Lhipkram", b:"M Zhayt", event:"Isabuhay Finals", year:"—", views:"Pinakamagaling na Finals",
    tag:"DIGMAANG MAGKAKAMPI", blurb:"Dalawa mula sa iisang kampo, dapat sana'y 'friendly battle.' Naging giyera — tinawag ng fans na pinakamagaling na finals.", yt: "YNUAQhjOmpU" },
  { id:"b9", a:"Mhot", b:"Sur Henyo", event:"Isabuhay Finals", year:"2017", views:"Palitan",
    tag:"WALANG-TALONG TAKBO", blurb:"Ang hantungan ng walang-talong takbo ni Mhot noong 2017 — walang-tigil na palitan mula unang bar hanggang huli.", yt: "JWJz_MS1-I8" },
];
BATTLES.forEach((x) => (x.search = ytSearch(x.a + " vs " + x.b + " " + x.event)));

const ROSTER = [
  { id:"r1", img: "https://i.ytimg.com/vi/mnHMQjFccX8/hqdefault.jpg", name:"Shehyee", tier:"GOD", style:"Biro + Bars", home:"Maynila", record:"—", sig:"Kampeon ng Isabuhay '18 at Dos Por Dos — bandila ng laban ngayong '26." },
  { id:"r2", img: "https://i.ytimg.com/vi/2Bp7TcNO-CY/hqdefault.jpg", name:"Loonie", tier:"GOD", style:"Death Threat", home:"Las Piñas", record:"—", sig:"Isabuhay '16. Ang mismong pamantayan kung paano huhusgahan ang liga." },
  { id:"r3", img: "https://i.ytimg.com/vi/o1t_Dr3s864/hqdefault.jpg", name:"Batas", tier:"VET", style:"Kontrol sa Madla", home:"Kalakhang Maynila", record:"—", sig:"Tanging back-to-back na kampeon ng Isabuhay ('14, '15)." },
  { id:"r4", img: "https://i.ytimg.com/vi/JWJz_MS1-I8/hqdefault.jpg", name:"Mhot", tier:"GOD", style:"Hari ng Rebuttal", home:"Kalakhang Maynila", record:"—", sig:"Walang talo sa rekord ng Isabuhay ('17)." },
  { id:"r5", img: "https://i.ytimg.com/vi/PcrQ8ajVNPw/hqdefault.jpg", name:"GL", tier:"CHAMP", style:"Teknisyan", home:"Kalakhang Maynila", record:"—", sig:"Kampeon ng Isabuhay 2024. Malamig, tiyak na panulat." },
  { id:"r6", img: "https://i.ytimg.com/vi/tK1X1rfEuRg/hqdefault.jpg", name:"Sixth Threat", tier:"GOD", style:"Barrage ng Punchline", home:"Kalakhang Maynila", record:"—", sig:"Isabuhay '19 — agresibo, walang-tigil na punchlines." },
  { id:"r7", img: "https://i.ytimg.com/vi/WJiSYDu5ato/hqdefault.jpg", name:"Katana", tier:"CHAMP", style:"Mambubuno", home:"Kalakhang Maynila", record:"—", sig:"Kampeon ng Isabuhay 2025 sa ikalawang taon pa lang." },
  { id:"r8", img: "https://i.ytimg.com/vi/LlbgujCVl60/hqdefault.jpg", name:"Pistolero", tier:"CHAMP", style:"Espesyalista sa Anggulo", home:"Kalakhang Maynila", record:"—", sig:"Isabuhay 2022. 'Mababago ng FlipTop ang buhay mo.'" },
  { id:"r9", img: "https://i.ytimg.com/vi/1nzfB0KCKN4/hqdefault.jpg", name:"Invictus", tier:"CHAMP", style:"Taktiko", home:"Kalakhang Maynila", record:"—", sig:"Kampeon ng Isabuhay 2023." },
  { id:"r10", img: "https://i.ytimg.com/vi/lQMljr0xaC4/hqdefault.jpg", name:"J-Blaque", tier:"CHAMP", style:"Manunula", home:"Kalakhang Maynila", record:"—", sig:"Kampeon ng Isabuhay 2021." },
  { id:"r11", img: "https://i.ytimg.com/vi/YNUAQhjOmpU/hqdefault.jpg", name:"M-Zhayt", tier:"CHAMP", style:"Bihasa sa Lahat", home:"Probinsiya", record:"—", sig:"Isabuhay '20 + Dos Por Dos — panrehiyong apela." },
  { id:"r12", img: "https://i.ytimg.com/vi/zaSmqfbCZ8I/hqdefault.jpg", name:"Lhipkram", tier:"VET", style:"Agresyon", home:"Kalakhang Maynila", record:"—", sig:"Staple ng 3GS — subok-na-finals na manlalaban." },
  { id:"r13", img: "https://i.ytimg.com/vi/PcrQ8ajVNPw/hqdefault.jpg", name:"Poison13", tier:"RISING", style:"Momentum", home:"Kalakhang Maynila", record:"—", sig:"Tinalo si GL sa Ahon 16 — ikaanim na subok sa Isabuhay." },
  { id:"r14", img: "https://i.ytimg.com/vi/zaSmqfbCZ8I/hqdefault.jpg", name:"Sak Maestro", tier:"RISING", style:"Makapangyarihang Liriko", home:"Mindanao", record:"—", sig:"Kapag handa, isa sa pinakamagaling sa buong liga." },
  { id:"r15", img: "https://i.ytimg.com/vi/WVdTtw8tkQs/hqdefault.jpg", name:"Frooz", tier:"VET", style:"Wildcard", home:"Kalakhang Maynila", record:"—", sig:"2013 Dos Por Dos champ — ikatlong takbo sa Isabuhay." },
  { id:"r16", img: "https://i.ytimg.com/vi/M7kbMc8jB8w/hqdefault.jpg", name:"Harlem", tier:"VET", style:"Old-school", home:"Kalakhang Maynila", record:"—", sig:"Pioneer ng Dos Por Dos, papasok sa ikatlong Isabuhay." },
];

const HOF = [
  { id:"h1", img: "https://i.ytimg.com/vi/BqSn7mbHiyc/hqdefault.jpg", name:"Sinio", rank:"01", views:"313M", title:"Hari ng Tsismis", note:"Pinakapanood na battle rapper sa mundo — sandata ang katatawanan." },
  { id:"h2", img: "https://i.ytimg.com/vi/TdUeQZpzrmY/hqdefault.jpg", name:"Loonie", rank:"02", views:"213M", title:"Death Threat", note:"Beteranong multilingguwal na daloy; ang buhay na pamantayan ng liga." },
  { id:"h3", img: "https://i.ytimg.com/vi/1GtRT0z4iyg/hqdefault.jpg", name:"Tipsy D", rank:"03", views:"199M", title:"Ang Matalas", note:"Mga kamakailang mataas-impaktong takbo sa solo at team." },
  { id:"h4", img: "https://i.ytimg.com/vi/ksVYzeMPeCU/hqdefault.jpg", name:"Shernan", rank:"04", views:"189M", title:"Ang Mananalaysay", note:"Nangunguna sa pagtatanghal — mga kuwentong naging viral." },
  { id:"h5", img: "https://i.ytimg.com/vi/6zDkRsAAtbw/hqdefault.jpg", name:"Zaito", rank:"05", views:"186M", title:"Diyos ng Punchline", note:"Klasikong komedya mula pa sa unang Unibersikulo." },
  { id:"h6", img: "https://i.ytimg.com/vi/mnHMQjFccX8/hqdefault.jpg", name:"Shehyee", rank:"06", views:"160M", title:"Ang Dobleng Korona", note:"Kampeon ng Isabuhay at Dos Por Dos. Biro at bars nang pantay." },
  { id:"h7", img: "https://i.ytimg.com/vi/gyIxD5K4lUo/hqdefault.jpg", name:"Abra", rank:"07", views:"145M", title:"Lyricista", note:"Makina ng lirika ng LDP — henerasyong panulat." },
  { id:"h8", img: "https://i.ytimg.com/vi/gyIxD5K4lUo/hqdefault.jpg", name:"Smugglaz", rank:"08", views:"126M", title:"Ang Tagatapos", note:"Unang kampeon ng Dos Por Dos (2012)." },
  { id:"h9", img: "https://i.ytimg.com/vi/NxM__Gyzd74/hqdefault.jpg", name:"Dello", rank:"09", views:"102M", title:"Ang Beterano", note:"Top-ten pinakapanood — saksi ng ginintuang panahon." },
  { id:"h10", img: "https://i.ytimg.com/vi/o1t_Dr3s864/hqdefault.jpg", name:"Batas", rank:"10", views:"Alamat", title:"Back-to-Back", note:"Una at tanging sunod-sunod na kampeon ng Isabuhay ('14–'15)." },
  { id:"h11", img: "https://i.ytimg.com/vi/qQPTSgWVb7M/hqdefault.jpg", name:"BLKD", rank:"11", views:"Alamat", title:"Ang Teknisyan", note:"Isa sa pinakaiginagalang na teknikal na emcee sa liga." },
  { id:"h12", img: "https://i.ytimg.com/vi/qQPTSgWVb7M/hqdefault.jpg", name:"Aklas", rank:"12", views:"Alamat", title:"Ang Una", note:"Unang kampeon ng Isabuhay (2013)." },
];

const TIMELINE = [
  { year:"2010", kind:"ORIGIN", event:"Grain Assault", champ:"Si Anygma ang host ng unang event", note:"200 katao ang nagtipon sa isang cafe sa Makati. Acapella. Walang beat. Isinilang ang unang organisadong liga ng rap battle sa Pilipinas." },
  { year:"2012", kind:"FORMAT", event:"Pasinaya ng Dos Por Dos", champ:"Shehyee & Smugglaz", note:"Dumating ang tag-team format. Ang takbo ng unang kampeon ang nagbigay sa FlipTop ng pinakapanood na video." },
  { year:"2013", kind:"ISABUHAY", event:"Simula ng Isabuhay", champ:"Aklas", note:"16 emcee, isang titulo, 100k na premyo. Kinoronahan ang unang kampeon." },
  { year:"2014", kind:"ISABUHAY", event:"Isabuhay", champ:"Batas", note:"Unang beses na kinuha ni Batas ang korona." },
  { year:"2015", kind:"ISABUHAY", event:"Isabuhay", champ:"Batas", note:"Back-to-back. Tanging emcee pa ring nakapagtanggol ng titulo." },
  { year:"2016", kind:"ISABUHAY", event:"Isabuhay", champ:"Loonie", note:"Lumamang ang beterano — multilingguwal na daloy laban sa buong field." },
  { year:"2017", kind:"ISABUHAY", event:"Isabuhay", champ:"Mhot", note:"Walang-talong takbo na hinantungan ng giyera sa finals laban kay Sur Henyo." },
  { year:"2018", kind:"ISABUHAY", event:"Isabuhay", champ:"Shehyee", note:"Teknikal na husay — at nasingil na grudge laban kay Pistolero sa finals." },
  { year:"2019", kind:"ISABUHAY", event:"Isabuhay", champ:"Sixth Threat", note:"Agresibong barrage ng punchline ang nagdala sa kaniya sa titulo." },
  { year:"2020", kind:"ISABUHAY", event:"Isabuhay", champ:"M-Zhayt", note:"Panrehiyong apela ang kumuha ng korona." },
  { year:"2021", kind:"ISABUHAY", event:"Isabuhay", champ:"J-Blaque", note:"Bagong pangalan sa lipi ng mga kampeon." },
  { year:"2022", kind:"ISABUHAY", event:"Isabuhay", champ:"Pistolero", note:"'Kapag nakarating ka rito, mababago ng FlipTop ang buhay mo.'" },
  { year:"2023", kind:"ISABUHAY", event:"Isabuhay", champ:"Invictus", note:"Taktikal, kalmado, hindi maikakaila." },
  { year:"2024", kind:"ISABUHAY", event:"Isabuhay", champ:"GL", note:"Panalo sa semis laban kay EJ Power ang nagbukas ng daan sa titulo." },
  { year:"2025", kind:"ISABUHAY", event:"Isabuhay", champ:"Katana", note:"Kampeon sa ikalawang taon pa lang — laban kay beteranong Lhipkram sa Ahon 16." },
  { year:"2026", kind:"NOW", event:"Isabuhay 2026", champ:"Kasalukuyan", note:"Matinding 16-man field na binabandila ni Shehyee. Lumang diyos, kasalukuyang diyos, bagong dugo. Game?" },
];

const META = {
  founded: "2010",
  founder: 'Alaric "Anygma" Yuson',
  stats: [
    { k: "2B+", v: "panonood sa YouTube" },
    { k: "16", v: "taóng tumatakbo" },
    { k: "13", v: "kampeon ng Isabuhay" },
    { k: "#1", v: "battle league sa mundo" },
  ],
};

const MAIN_EVENT = {
  tag: "MAIN EVENT · 2026",
  billing: "PANALO KUKUHA NG LAHAT",
  event: "Rebansa Pagkalipas ng Dekada",
  date: "ISABUHAY 2026",
  venue: "Kalakhang Maynila",
  yt: "TdUeQZpzrmY",
  a: {
    name: "LOONIE",
    img: "2Bp7TcNO-CY", pos: "30% center", slot: "fighter-loonie",
    accolades: ["KAMPEON NG ISABUHAY 2016", "#2 PINAKAPANOOD SA MUNDO", "213M PANONOOD", "DEATH THREAT", "LAS PIÑAS"],
  },
  b: {
    name: "TIPSY D",
    img: "1GtRT0z4iyg", pos: "center", slot: "fighter-tipsy",
    accolades: ["#3 PINAKAPANOOD SA MUNDO", "199M PANONOOD", "ANG MATALAS NA PANULAT", "IISANG TALO LANG", "KALAKHANG MAYNILA"],
  },
  sponsors: ["UPRISING", "ISABUHAY", "DOS POR DOS", "AHON", "ANYGMA"],
};

const COPY = {
  lang: "fil",
  altHref: "en.html",
  nav: { battles: "Mga Laban", roster: "Roster", hof: "Hall of Fame", seasons: "Mga Season" },
  hero: {
    kicker: "Ang unang Filipino rap battle league · est. 2010",
    tagline: "Acapella. Walang beat. Purong bars.",
    vs: "VS",
    watch: "Panoorin ang giyera",
    scout: "Piliin ang emcee mo",
    taleOfTape: "Tale of the Tape",
  },
  battles: {
    kicker: "Balikan ang mga giyera",
    title: "Mga Alamat na Laban",
    lead: "Mula sa pinakapanood na tag-team sa kasaysayan ng liga hanggang sa finals na pinagdedebatehan pa rin. Pindutin ang kahit aling card para panoorin.",
    watchYt: "Panoorin sa YouTube ↗",
    embedNote: "Ilagay ang YouTube ID ng laban na ito sa data file para mag-embed inline — o panoorin ang opisyal na upload ngayon.",
  },
  roster: {
    kicker: "Piliin ang emcee mo",
    title: "Ang Roster",
    lead: "Ang kasalukuyang mga diyos, naghaharing kampeon at bagong dugo ng Isabuhay field. I-hover ang larawan para tingnan ang manlalaban.",
    select: "Piliin", hover: "i-hover para tingnan",
    record: "Rekord", style: "Estilo", home: "Pinagmulan",
    tiers: { GOD: "Kasalukuyang Diyos", CHAMP: "Dating Kampeon", VET: "Beterano", RISING: "Umuusbong" },
  },
  hof: {
    kicker: "Iniukit sa Kawalang-hanggan",
    title: "Hall of Fame",
    lead: "Ang pinakapanood na battle rapper sa mundo. Nakaayos ayon sa kabuuang panonood — siyam sa global top ten ay nagsasalita ng Filipino.",
    views: "panonood",
  },
  timeline: {
    kicker: "15 taon ng katay",
    title: "Ang mga Season",
    lead: "Mula sa isang cafe sa Makati noong 2010 hanggang sa pinakapinanonood na battle league sa mundo. Bawat kampeon ng Isabuhay, ayon sa pagkakasunod.",
    champion: "KAMPEON", host: "HOST", status: "KALAGAYAN",
  },
  foot: {
    tagline: "Isang tapatan.<br/>Walang takas.",
    disc: "Fan-made na showcase. Ang FlipTop, Isabuhay, Dos Por Dos, at lahat ng pangalan ng emcee ay pag-aari ng FlipTop Battle League at ng kani-kanilang artista. Ang mga link ng footage ay tumutungo sa opisyal na YouTube channel ng FlipTop. Ang mga win-loss sa roster ay halimbawang placeholder lamang — magdagdag ng totoong larawan at stats anumang oras.",
  },
  tapeText: "ISANG TAPATAN · WALANG TAKAS · ACAPELLA · WALANG BEAT · PURONG BARS · KATAY · ",
};

Object.assign(window, { BATTLES, ROSTER, HOF, TIMELINE, META, MAIN_EVENT, COPY });
