import {useState,useEffect,useMemo} from 'react'
import {PLAN,TOPICS,CARDS,QZ,FIXES,DECKS} from './data.js'

const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}}
function useStore(k,d){const [v,s]=useState(()=>ls.get(k,d));useEffect(()=>{ls.set(k,v)},[k,v]);return [v,s]}

const PAGES=[['home','Dashboard'],['roadmap','Plan'],['learn','Learn'],['cards','Flashcards'],['quiz','Quiz'],['fix','Troubleshooting'],['decks','Presentations']]
const ids=PAGES.map(p=>p[0])
const LINK={learn:'Learn',decks:'Presentations',fix:'Troubleshooting'}

function Stat({label,value,sub,pct,go}){
  return <a className="card stat" href={go}>
    <span className="count">{label}</span>
    <strong className="big">{value}</strong>
    {pct!=null&&<div className="bar"><i style={{width:pct+'%'}}/></div>}
    <span className="count">{sub}</span>
  </a>
}

function Home({done,known,best,read}){
  const total=PLAN.reduce((a,m)=>a+m.items.length,0)
  const n=Object.values(done).filter(Boolean).length
  const nk=Object.values(known).filter(Boolean).length
  let next=null
  PLAN.forEach((m,mi)=>m.items.forEach((it,i)=>{if(!next&&!done[mi+'-'+i])next=it[0]}))
  return <>
    <h2>Dashboard</h2>
    <p className="lead">Your progress across the whole course, saved in this browser.</p>
    <div className="grid">
      <Stat label="90-day plan" value={Math.round(n/total*100)+'%'} sub={`${n} of ${total} steps`} pct={n/total*100} go="#roadmap"/>
      <Stat label="Topics read" value={`${read.length}/${TOPICS.length}`} sub="Open a topic to count it" pct={read.length/TOPICS.length*100} go="#learn"/>
      <Stat label="Flashcards known" value={`${nk}/${CARDS.length}`} sub="Mark cards you know" pct={nk/CARDS.length*100} go="#cards"/>
      <Stat label="Best quiz score" value={best==null?'—':`${best}/${QZ.length}`} sub={best==null?'Not taken yet':'Your best attempt'} pct={best==null?0:best/QZ.length*100} go="#quiz"/>
    </div>
    <div className="card" style={{marginTop:14}}>
      <h3 style={{margin:'0 0 6px',color:'var(--navy)'}}>Month by month</h3>
      {PLAN.map((m,mi)=>{const d=m.items.filter((_,i)=>done[mi+'-'+i]).length;return <div key={mi} style={{marginTop:10}}>
        <span>{m.m}</span> <span className="count">{d}/{m.items.length}</span>
        <div className="bar"><i style={{width:d/m.items.length*100+'%'}}/></div></div>})}
    </div>
    {next&&<div className="card tip" style={{marginTop:14}}><b>Next step:</b> {next} <a href="#roadmap">Open plan →</a></div>}
  </>
}

function Roadmap({done,setDone}){
  const total=PLAN.reduce((a,m)=>a+m.items.length,0)
  const n=Object.values(done).filter(Boolean).length
  return <>
    <h2>90-Day Plan</h2>
    <p className="lead">Check off what you have finished; progress is saved.</p>
    <div className="card"><strong>{Math.round(n/total*100)}%</strong> <span className="count">{n} of {total} steps</span>
      <div className="bar"><i style={{width:n/total*100+'%'}}/></div></div>
    {PLAN.map((m,mi)=><div className="month card" key={mi}><h3>{m.m}</h3>
      {m.items.map((it,i)=>{const id=mi+'-'+i;return <label className="check" key={id}>
        <input type="checkbox" checked={!!done[id]} onChange={e=>setDone({...done,[id]:e.target.checked})}/>
        <span>{it[0]}{it[1]&&<> <a className="ref" href={'#'+it[1]}>→ {LINK[it[1]]}</a></>}</span></label>})}
    </div>)}
  </>
}

function Learn({read,setRead}){
  return <>
    <h2>Simple Explanations</h2>
    <p className="lead">Tap any topic. Opened topics count toward your dashboard.</p>
    {TOPICS.map((t,i)=><details key={i} onToggle={e=>{if(e.target.open&&!read.includes(i))setRead([...read,i])}}>
      <summary><span>{t[0]} <span className="term">{t[1]}</span>{read.includes(i)&&<span className="term"> ✓</span>}</span></summary>
      <div className="body" dangerouslySetInnerHTML={{__html:t[2]}}/></details>)}
  </>
}

function Cards({known,setKnown}){
  const [seed,setSeed]=useState(0)
  const [only,setOnly]=useState(false)
  const [pos,setPos]=useState(0)
  const [flip,setFlip]=useState(false)
  const order=useMemo(()=>{const a=CARDS.map((_,i)=>i);if(seed)for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},[seed])
  const list=order.filter(i=>!only||!known[i])
  const cur=list[Math.min(pos,list.length-1)]
  const mark=v=>{setKnown({...known,[cur]:v});setFlip(false);setPos(p=>p+1)}
  const nk=Object.values(known).filter(Boolean).length
  return <>
    <h2>Flashcards</h2>
    <p className="lead">Think first, then tap the card to reveal the answer.</p>
    <div className="toolbar">
      <button onClick={()=>{setSeed(seed+1);setPos(0);setFlip(false)}}>Shuffle</button>
      <button aria-pressed={only} onClick={()=>{setOnly(!only);setPos(0);setFlip(false)}}>Review only</button>
      <button onClick={()=>{setKnown({});setPos(0);setFlip(false)}}>Reset progress</button>
      <span className="count">{nk} of {CARDS.length} known</span>
    </div>
    {list.length===0?<div className="card">All cards are marked as known. 🎉</div>:<>
      <button className="card flash" onClick={()=>setFlip(!flip)}>
        <span className="count">Card {Math.min(pos,list.length-1)+1} of {list.length}</span>
        <span className="q">{CARDS[cur][0]}</span>
        {flip?<span className="a">{CARDS[cur][1]}</span>:<span className="hint">Tap to reveal the answer</span>}
      </button>
      <div className="toolbar" style={{marginTop:12}}>
        <button onClick={()=>{setPos(Math.max(0,pos-1));setFlip(false)}}>Previous</button>
        <button className="primary" onClick={()=>mark(true)}>Know it</button>
        <button onClick={()=>mark(false)}>Review</button>
        <button onClick={()=>{setPos(p=>Math.min(p+1,list.length-1));setFlip(false)}}>Next</button>
      </div></>}
  </>
}

function Quiz({best,setBest}){
  const [qi,setQi]=useState(0)
  const [qs,setQs]=useState(0)
  const [pick,setPick]=useState(null)
  const finished=qi>=QZ.length
  useEffect(()=>{if(finished&&(best==null||qs>best))setBest(qs)},[finished])
  if(finished)return <>
    <h2>Test Yourself</h2>
    <div className="card"><h3>Result: {qs} of {QZ.length}</h3>
      <p>{qs>=QZ.length*0.8?'Excellent. You have the core ideas.':'Review the Learn and Flashcards pages, then try again.'}</p>
      <button className="primary" onClick={()=>{setQi(0);setQs(0);setPick(null)}}>Start over</button></div></>
  const q=QZ[qi]
  return <>
    <h2>Test Yourself</h2>
    <p className="lead">Multiple choice, with the explanation shown right away.</p>
    <div className="card">
      <p className="count">Question {qi+1} of {QZ.length} · Score {qs}</p>
      <h3 style={{margin:'.2em 0 .4em',fontSize:21}}>{q[0]}</h3>
      {q[1].map((o,i)=><button key={i} className={'opt'+(pick!=null?(i===q[2]?' right':i===pick?' wrong':''):'')}
        onClick={()=>{if(pick!=null)return;setPick(i);if(i===q[2])setQs(qs+1)}}>{o}</button>)}
      {pick!=null&&<div className="why"><p><b>{pick===q[2]?'Correct.':'Not quite.'}</b> {q[3]}</p>
        <button className="primary" onClick={()=>{setQi(qi+1);setPick(null)}}>{qi===QZ.length-1?'See the result':'Next question'}</button></div>}
    </div>
  </>
}

function Fix(){
  return <>
    <h2>Clash Detective Troubleshooting</h2>
    <p className="lead">Before blaming the model, check the test type, the Tolerance, and the Select tab options.</p>
    <div className="grid">{FIXES.map((f,i)=><div className="card" key={i}>
      <h3 style={{margin:'0 0 6px',fontSize:19,color:'var(--navy)'}}>{f[0]}</h3>
      <p><b>Symptom:</b> {f[1]}</p><p><b>Cause:</b> {f[2]}</p>
      <div className="tip"><b>Fix:</b> {f[3]}</div></div>)}</div>
  </>
}

function Decks(){
  return <>
    <h2>Presentations</h2>
    <p className="lead">Each deck has an Arabic and an English version.</p>
    <div className="grid">{DECKS.map((d,i)=><div className="card deck" key={i}>
      <h3 dir="auto">{d[0]}</h3><span className="count">{d[1]}</span>
      <div className="links">{d[2]&&<a className="btn" href={d[2]} target="_blank" rel="noopener">Arabic</a>}
        <a className="btn" href={d[3]} target="_blank" rel="noopener">English</a></div></div>)}</div>
    <p className="note" style={{marginTop:14}}>Deck links point to claude.ai artifacts and open only for the account that owns them.</p>
  </>
}

export default function App(){
  const get=()=>{const h=location.hash.slice(1);return ids.includes(h)?h:'home'}
  const [page,setPage]=useState(get)
  useEffect(()=>{const f=()=>{setPage(get());window.scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
  const [done,setDone]=useStore('bim-plan-en',{})
  const [known,setKnown]=useStore('bim-known-en',{})
  const [best,setBest]=useStore('bim-best-en',null)
  const [read,setRead]=useStore('bim-read-en',[])
  const [theme,setTheme]=useStore('bim-theme','auto')
  useEffect(()=>{theme==='auto'?document.documentElement.removeAttribute('data-theme'):document.documentElement.setAttribute('data-theme',theme)},[theme])
  return <div className="app">
    <aside className="side">
      <div className="brand"><span className="eyebrow">BIM · REVIT · NAVISWORKS</span><b>Study Hub</b></div>
      <div className="menu" role="navigation" aria-label="Pages">
        {PAGES.map(([id,l])=><a key={id} href={'#'+id} aria-current={page===id}>{l}</a>)}
      </div>
      <button className="theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'☀ Light':'☾ Dark'}</button>
    </aside>
    <main className="main">
      {page==='home'&&<Home done={done} known={known} best={best} read={read}/>}
      {page==='roadmap'&&<Roadmap done={done} setDone={setDone}/>}
      {page==='learn'&&<Learn read={read} setRead={setRead}/>}
      {page==='cards'&&<Cards known={known} setKnown={setKnown}/>}
      {page==='quiz'&&<Quiz best={best} setBest={setBest}/>}
      {page==='fix'&&<Fix/>}
      {page==='decks'&&<Decks/>}
    </main>
  </div>
}
