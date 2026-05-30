// roster.jsx — Tekken-style character-select for the current emcees.
const { useState } = React;

function initials(name){
  const clean = name.replace(/[^A-Za-z0-9 ]/g,'');
  const parts = clean.split(' ').filter(Boolean);
  if(parts.length>1) return (parts[0][0]+parts[1][0]).toUpperCase();
  return clean.slice(0,2).toUpperCase();
}

function Roster(){
  const list = window.ROSTER;
  const C = window.COPY.roster;
  const [sel, setSel] = useState(0);
  const f = list[sel];

  return (
    <section className="section roster" id="roster">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <span className="kicker">{C.kicker}</span>
            <h2 className="display">{C.title}</h2>
          </div>
          <p className="lead">{C.lead}</p>
        </div>

        <div className="select-stage reveal">
          {/* FEATURE PANEL */}
          <div className="feature brackets">
            <div className="feature-portrait">
              <div className="feature-ghost"><span>{initials(f.name)}</span></div>
              <image-slot
                key={f.id}
                id={"port-"+f.id}
                shape="rect"
                src={f.img}
                placeholder={"Drop "+f.name+" photo"}
              ></image-slot>
              <div className="scan"></div>
              <div className="feature-tier">{f.tier}</div>
              <div className="feature-name">
                <div className="big">{f.name}</div>
                <div className="sig">{f.sig}</div>
              </div>
            </div>
            <div className="feature-stats">
              <div className="st"><div className="lab">{C.record}</div><div className="val">{f.record}</div></div>
              <div className="st"><div className="lab">{C.style}</div><div className="val">{f.style}</div></div>
              <div className="st"><div className="lab">{C.home}</div><div className="val">{f.home}</div></div>
            </div>
          </div>

          {/* FIGHTER GRID */}
          <div className="fighters">
            <div className="fighters-head">
              <span className="t">{C.select} // {String(sel+1).padStart(2,'0')} / {String(list.length).padStart(2,'0')}</span>
              <span className="hint">{C.hover}</span>
            </div>
            <div className="cells">
              {list.map((e,i)=>(
                <div
                  key={e.id}
                  className={"cell"+(i===sel?" active":"")}
                  onMouseEnter={()=>setSel(i)}
                  onClick={()=>setSel(i)}
                >
                  <span className={"tier-dot tier-"+e.tier}></span>
                  <div className="ini">{initials(e.name)}</div>
                  <image-slot id={"cell-"+e.id} shape="rect" src={e.img} placeholder={e.name}></image-slot>
                  <div className="nm">{e.name}</div>
                </div>
              ))}
            </div>
            <div className="legend">
              <span><i className="tier-GOD"></i> {C.tiers.GOD}</span>
              <span><i className="tier-CHAMP"></i> {C.tiers.CHAMP}</span>
              <span><i className="tier-VET"></i> {C.tiers.VET}</span>
              <span><i className="tier-RISING"></i> {C.tiers.RISING}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Roster, initials });
