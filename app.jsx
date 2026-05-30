// app.jsx — assembles the page, wires Tweaks, runs scroll reveal.
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#e4322b",
  "grain": 0.55,
  "displayFont": "Anton"
}/*EDITMODE-END*/;

const ACCENTS = ["#e4322b", "#f2c53d", "#5fd38a", "#3da9fc", "#ff7847", "#ece7de"];
const DISPLAY_FONTS = ["Anton", "Archivo Black", "Oswald"];

function App(){
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(()=>{
    const r = document.documentElement;
    r.style.setProperty('--accent', t.accent);
    r.style.setProperty('--grain', String(t.grain));
    r.style.setProperty('--font-display', "'"+t.displayFont+"', sans-serif");
    // keep accent text legible on light accents
    const light = ['#f2c53d','#5fd38a','#ece7de'].includes(t.accent);
    r.style.setProperty('--accent-ink', light ? '#0a0a0a' : '#0a0a0a');
  },[t.accent, t.grain, t.displayFont]);

  // scroll reveal
  React.useEffect(()=>{
    const io = new IntersectionObserver((ents)=>{
      ents.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold:0.12 });
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
    return ()=>io.disconnect();
  },[]);

  return (
    <React.Fragment>
      <Nav/>
      <Hero/>
      <TapeBanner angle={-2.5}/>
      <Roster/>
      <TapeBanner angle={2.5}/>
      <Battles/>
      <HallOfFame/>
      <Timeline/>
      <Footer/>

      <TweaksPanel>
        <TweakSection label="Color" />
        <TweakColor label="Accent" value={t.accent} options={ACCENTS}
          onChange={(v)=>setTweak('accent', v)} />
        <TweakSection label="Texture" />
        <TweakSlider label="Concrete grain" value={t.grain} min={0} max={1} step={0.05}
          onChange={(v)=>setTweak('grain', v)} />
        <TweakSection label="Type" />
        <TweakSelect label="Display font" value={t.displayFont} options={DISPLAY_FONTS}
          onChange={(v)=>setTweak('displayFont', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
