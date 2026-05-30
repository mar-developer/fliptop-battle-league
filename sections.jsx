// sections.jsx — Nav, Hero (face-off poster), TapeBanner, Battles (+lightbox),
// Hall of Fame, Timeline, Footer. All UI strings come from window.COPY so the
// whole site can be re-skinned into another language by swapping the data file.
const { useState: useStateS, useEffect: useEffectS } = React;

const yt = (id, q="maxresdefault") => "https://i.ytimg.com/vi/"+id+"/"+q+".jpg";
const ytFallback = (e) => { e.target.onerror=null; e.target.src = e.target.src.replace("maxresdefault","hqdefault"); };

function Nav(){
  const C = window.COPY.nav;
  const lang = window.COPY.lang;
  const alt = window.COPY.altHref;
  return (
    <nav className="nav">
      <a className="logo" href="#top">FLIP<b>TOP</b></a>
      <div className="nav-links">
        <a href="#roster">{C.roster}</a>
        <a href="#battles">{C.battles}</a>
        <a href="#hof">{C.hof}</a>
        <a href="#timeline">{C.seasons}</a>
        <div className="lang-switch">
          <a className={lang==='en'?'on':''} href={lang==='en'?'#top':alt}>EN</a>
          <span className="sep">/</span>
          <a className={lang==='fil'?'on':''} href={lang==='fil'?'#top':alt}>FIL</a>
        </div>
      </div>
    </nav>
  );
}

/* ---------- HERO : FACE-OFF FIGHT POSTER ---------- */
function Fighter({ data, side }){
  return (
    <div className={"fighter fighter-"+side}>
      <image-slot class="fighter-slot" id={data.slot} shape="rect" fit="cover"
        src={yt(data.img)} placeholder={"Drop "+data.name+" photo"}></image-slot>
      <div className="fighter-fade"></div>
      <div className="fighter-acc">
        {data.accolades.map((a,i)=>(
          <div className="acc-line" key={i}><span className="tick">|||</span> {a}</div>
        ))}
      </div>
      <div className="fighter-name display">{data.name}</div>
    </div>
  );
}

function Hero(){
  const E = window.MAIN_EVENT;
  const C = window.COPY.hero;
  const M = window.META;
  const [play, setPlay] = useStateS(false);
  useEffectS(()=>{
    const k = (e)=>{ if(e.key==='Escape') setPlay(false); };
    window.addEventListener('keydown', k); return ()=>window.removeEventListener('keydown', k);
  },[]);

  const embers = Array.from({length:22}).map((_,i)=>{
    const s = { left:(Math.random()*100)+'%', animationDelay:(Math.random()*8)+'s',
      animationDuration:(5+Math.random()*7)+'s', width:(2+Math.random()*4)+'px' };
    s.height = s.width;
    return <span className="ember" key={i} style={s}></span>;
  });

  return (
    <header className="hero" id="top">
      <div className="hero-bg"></div>
      <div className="embers">{embers}</div>

      <Fighter data={E.a} side="l"/>

      <div className="hero-center">
        <div className="he-logo display">FLIP<span className="red">TOP</span></div>
        <span className="he-kicker">{E.tag}</span>
        <div className="he-billing display">{E.billing}</div>
        <div className="he-date display">{E.date}</div>
        <div className="he-ev">{E.event} · {E.venue}</div>
        <button className="btn btn-primary he-watch" onClick={()=>setPlay(true)}>
          {C.watch}
          <svg viewBox="0 0 24 24" width="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <div className="he-tagline">{C.tagline}</div>
        <div className="he-sponsors">
          {E.sponsors.map((s,i)=>(<span key={i}>{s}</span>))}
        </div>
      </div>

      <Fighter data={E.b} side="r"/>

      <div className={"lb"+(play?" open":"")} onClick={()=>setPlay(false)}>
        {play && (
          <div className="lb-box" onClick={(e)=>e.stopPropagation()}>
            <div className="lb-head">
              <h3>{E.a.name} <span className="x">{C.vs}</span> {E.b.name}</h3>
              <span className="ev">{E.event} · {E.date}</span>
            </div>
            <div className="lb-frame">
              <button className="lb-close" onClick={()=>setPlay(false)}>CLOSE ✕</button>
              <iframe src={"https://www.youtube-nocookie.com/embed/"+E.yt+"?rel=0&autoplay=1"}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen
                title={E.a.name+" vs "+E.b.name}></iframe>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

/* ---------- YELLOW CAUTION-TAPE MARQUEE ---------- */
function TapeBanner({ angle=-2 }){
  const txt = window.COPY.tapeText;
  return (
    <div className="tape-banner" style={{ '--ang': angle+'deg' }}>
      <div className="tape-track">
        {Array.from({length:6}).map((_,i)=>(<span key={i}>{txt}</span>))}
      </div>
    </div>
  );
}

/* ---------- BATTLES ---------- */
function Battles(){
  const list = window.BATTLES;
  const C = window.COPY.battles;
  const [open, setOpen] = useStateS(null);
  useEffectS(()=>{
    const onKey = (e)=>{ if(e.key==='Escape') setOpen(null); };
    window.addEventListener('keydown', onKey); return ()=>window.removeEventListener('keydown', onKey);
  },[]);
  const b = open!=null ? list.find(x=>x.id===open) : null;

  return (
    <section className="section battles" id="battles">
      <div className="wrap">
        <div className="section-head reveal">
          <div><span className="kicker">{C.kicker}</span><h2 className="display">{C.title}</h2></div>
          <p className="lead">{C.lead}</p>
        </div>
        <div className="battle-grid reveal">
          {list.map((x,i)=>(
            <article key={x.id} className={"battle"+(i===0?" feat":"")} onClick={()=>setOpen(x.id)}>
              <div className="battle-thumb">
                {x.yt
                  ? <img className="thumb-img" src={yt(x.yt)} onError={ytFallback} alt={x.a+" vs "+x.b}/>
                  : <image-slot id={"thumb-"+x.id} shape="rect" placeholder="Drop battle still"></image-slot>}
                <div className="scrim"></div>
                <span className="battle-tag">{x.tag}</span>
                <div className="battle-vs">
                  <span className="nm">{x.a}</span><span className="x">VS</span><span className="nm">{x.b}</span>
                </div>
                <button className="play" aria-label="Play">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </button>
              </div>
              <div className="battle-meta">
                <div className="ev">{x.event} · {x.year}<span className="views">{x.views}</span></div>
                <p className="blurb">{x.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={"lb"+(b?" open":"")} onClick={()=>setOpen(null)}>
        {b && (
          <div className="lb-box" onClick={(e)=>e.stopPropagation()}>
            <div className="lb-head">
              <h3>{b.a} <span className="x">VS</span> {b.b}</h3>
              <span className="ev">{b.event} · {b.year}</span>
            </div>
            <div className="lb-frame">
              <button className="lb-close" onClick={()=>setOpen(null)}>CLOSE ✕</button>
              {b.yt ? (
                <iframe src={"https://www.youtube-nocookie.com/embed/"+b.yt+"?rel=0&autoplay=1"}
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen
                  title={b.a+" vs "+b.b}></iframe>
              ) : (
                <div className="lb-fallback">
                  <svg viewBox="0 0 24 24" width="48" fill="var(--accent)"><path d="M8 5v14l11-7z"/></svg>
                  <p>{C.embedNote}</p>
                  <a className="btn btn-primary" href={b.search} target="_blank" rel="noopener">{C.watchYt}</a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- HALL OF FAME ---------- */
function HallOfFame(){
  const list = window.HOF;
  const C = window.COPY.hof;
  return (
    <section className="section hof" id="hof">
      <div className="wrap">
        <div className="section-head reveal">
          <div><span className="kicker">{C.kicker}</span><h2 className="display">{C.title}</h2></div>
          <p className="lead">{C.lead}</p>
        </div>
        <div className="hof-grid">
          {list.map((h)=>(
            <article key={h.id} className="plaque reveal">
              <div className="rank display">{h.rank}</div>
              <div className="views"><div className="n">{h.views}</div><div className="l">{C.views}</div></div>
              <div className="avatar">
                <div className="ini">{window.initials(h.name)}</div>
                <image-slot id={"hof-"+h.id} shape="rect" src={h.img} placeholder={h.name}></image-slot>
              </div>
              <div className="nm">{h.name}</div>
              <div className="ttl">{h.title}</div>
              <p className="note">{h.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TIMELINE ---------- */
function Timeline(){
  const list = window.TIMELINE;
  const C = window.COPY.timeline;
  return (
    <section className="section timeline" id="timeline">
      <div className="wrap">
        <div className="section-head reveal">
          <div><span className="kicker">{C.kicker}</span><h2 className="display">{C.title}</h2></div>
          <p className="lead">{C.lead}</p>
        </div>
        <div className="tl">
          {[...list].reverse().map((t)=>(
            <div key={t.year} className={"tl-row reveal"+(t.kind==='NOW'?" now":"")}>
              <div className="tl-year display">{t.year}</div>
              <div className="tl-node"></div>
              <div className="tl-card">
                <div className="tl-kind">{t.kind}</div>
                <h3 className="ev">{t.event}</h3>
                <div className="tl-champ">
                  <span className="lab">{t.kind==='ORIGIN'?C.host:t.kind==='NOW'?C.status:C.champion}</span>
                  <span className="crown">{t.kind==='ISABUHAY'?'♛':''}</span> {t.champ}
                </div>
                <p className="note">{t.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer(){
  const C = window.COPY.foot;
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="big">FLIP<b>TOP</b>.</div>
          <div className="tagline" dangerouslySetInnerHTML={{__html:C.tagline}}></div>
        </div>
        <p className="disc">{C.disc}</p>
      </div>
    </footer>
  );
}

Object.assign(window, { Nav, Hero, TapeBanner, Battles, HallOfFame, Timeline, Footer });
