import {useState,useEffect,useRef} from 'react'
import {api,FLAVOURS,CITIES,N} from './data'
import './index.css'
function useP(){const r=useRef(),[p,s]=useState(0);useEffect(()=>{const f=()=>{if(!r.current)return;const b=r.current.getBoundingClientRect();s(Math.min(1,Math.max(0,-b.top/(b.height-innerHeight))))};f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);return[r,p]}
const Cyl=({r,h,top,n,bg,lab})=>{const sw=2*Math.PI*r/n;return <div className="cy" style={{top,height:h,width:2*r,left:50-r}}>{[...Array(n)].map((_,i)=><div key={i} className="sl" style={{width:sw+1,left:r-sw/2,background:bg,transform:`rotateY(${i*360/n}deg) translateZ(${r}px)`}}>{lab&&lab(i,sw,n)}</div>)}</div>};
const Bottle=({f,s,ry=0})=>{const lab=(i,sw,n)=>{const W=n*sw;return <div className="lbl" style={{background:f.w}}><div className="lt" style={{width:W,transform:`translateX(${-i*sw}px)`,color:f.bg}}>{[0,W].map(o=><div className="tx" key={o} style={{left:o+sw/2-36}}><b>ZOBO</b><small>&amp; CO. HIBISCUS DRINK</small><em>{f.n}</em></div>)}</div></div>};
  return <div className="bt" style={s}><div className="b3" style={{transform:`rotateY(${ry}deg)`}}><Cyl r={27} h={32} top={0} n={16} bg={f.w}/><Cyl r={22} h={46} top={32} n={16} bg="#c0123a"/><Cyl r={36} h={22} top={78} n={20} bg="#a30e30"/><Cyl r={50} h={190} top={100} n={28} bg="linear-gradient(#c8183f,#a30e30)" lab={lab}/></div><div className="hl"/></div>};
const Wave=({c})=><svg viewBox="0 0 1200 100" preserveAspectRatio="none"><path fill={c} d="M0 30Q150 0 300 30T600 30T900 30T1200 30V100H0Z" style={{transition:'fill .8s'}}/></svg>;

function Hero({i,setI,add,openCart,open}){
  const f=FLAVOURS[i],[m,setM]=useState([0,0]);const go=d=>setI((i+d+4)%4);
  return <section className="hero" style={{'--bg':f.bg,'--w':f.w,'--pt':f.pt}} onMouseMove={e=>setM([e.clientX/innerWidth-.5,e.clientY/innerHeight-.5])}>
    <div className="nav"><nav><a onClick={()=>open(i)} style={{cursor:'pointer'}}>Shop</a><a>Our story</a><a>For business</a><a>Help</a></nav><span className="lg">ZOBO &amp; CO.</span><span onClick={openCart} style={{cursor:'pointer'}}>📍 Lagos &nbsp; Cart</span></div>
    <div className="tag"><b>Zobo, reimagined.</b><br/>Hibiscus brewed in Lagos, bottled cold, at your door today or tomorrow.</div>
    <div className="big" style={{color:f.w,transform:`translate(${m[0]*-14}px,${m[1]*-8}px)`}}>ZOBO</div>
    {[...Array(9)].map((_,k)=><span key={k} className="pt" style={{left:`${8+k*10}%`,top:`${10+(k*37)%45}%`,animationDelay:`${-k*.7}s`,borderRadius:f.r,transform:`translate(${m[0]*(20+k*6)}px,${m[1]*20}px)`}}/>)}
    <div className="wave"><Wave c={f.l}/></div>
    <Bottle f={f} ry={m[0]*80} s={{marginLeft:-50,transform:`translate(${m[0]*30}px,${m[1]*14}px) rotate(${-6+m[0]*14}deg) scale(1.45)`,transformOrigin:'top center'}}/>
    <div className="info"><h1 key={i}>{f.n}</h1><p>{f.d}</p><button className="pill" onClick={()=>add(f)}>Add to cart &nbsp;{N(f.p)}</button> &nbsp;<u style={{fontSize:12,fontWeight:700,cursor:'pointer'}} onClick={()=>open(i)}>All sizes</u></div>
    <div className="pick"><ul>{FLAVOURS.map((x,k)=><li key={k} className={k==i?'on':''} onClick={()=>setI(k)}>{x.n.split(' ')[0]} {k==i?x.e:'•'}</li>)}</ul><div className="ar"><button onClick={()=>go(-1)}>←</button><button onClick={()=>go(1)}>→</button></div></div>
  </section>}

function Pour(){const [r,p]=useP();const t=p<.33?['Steeped for six hours.','Whole dried calyces, hot water and time. Boil it fast and it turns bitter, so we don’t.']:p<.66?['Strained twice.','Through steel mesh, then through muslin. Nothing gritty waits for you at the bottom.']:['Poured over ice.','It leaves the brew house at 4°C. Keep it there until the glass.'];
  const tilt=Math.min(1,p*3),fill=Math.min(1,Math.max(0,(p-.33)/.6)),pouring=tilt>.95&&p<.94,lvl=fill*105;
  /* scene coords: glass centre x=420, bottle pivot (284,250) so the tilted neck tip lands at (420,300) above the glass */
  return <div className="pin pour" ref={r}><div className="stk"><div className="scene">
    <Bottle f={FLAVOURS[0]} ry={-12} s={{left:234,top:105,margin:0,transform:`rotate(${tilt*110}deg)`}}/>
    <div className="strm" style={{top:300,height:pouring?Math.max(0,214-lvl):0}}/>
    <div className="gl"><b className="ice" style={{left:10,bottom:6}}/><b className="ice" style={{left:44,bottom:10,rotate:'12deg'}}/><b className="ice" style={{left:26,bottom:34,rotate:'-8deg'}}/><i style={{height:lvl}}/></div></div>
    <h2 key={t[0]}>{t[0]}</h2><p>{t[1]}</p></div></div>}

function Inside(){const L=[['🌺','Hibiscus','Sun-dried in Jigawa','The whole point'],['🫚','Ginger','Dug in southern Kaduna','Just a whisper'],['🍍','Pineapple','Ripened in Edo','Not in this one'],['🌿','Cloves','Whole, never ground','Two per litre']];
  return <section className="sec ins"><div style={{display:'flex',justifyContent:'space-between',gap:30}}><h2>What’s inside</h2><p style={{maxWidth:280,fontSize:13}}>All of Classic Hibiscus: water, dried hibiscus calyces, cane sugar, ginger, cloves. That is the whole list.</p></div>
  <div className="row">{L.map(x=><div key={x[1]}><div className="e">{x[0]}</div><h3>{x[1]}</h3><small>{x[2]}</small><b style={{fontSize:12}}>{x[3]}</b></div>)}</div>
  <div className="num"><span><b>84</b> calories</span><span><b>19</b> grams of sugar</span><span><b>18</b> milligrams of vitamin C</span><small style={{marginLeft:'auto'}}>Per 35cl bottle of Classic Hibiscus.</small></div></section>}

function Story(){const [r,p]=useP();const S=[['Grandma’s kitchen','Every December she cleared the big pot for zobo. Petals in first, then ginger pounded with the handle of a knife. Nobody was allowed to lift the lid early.','🍲'],['The first market stall','One umbrella, one cooler and as many rinsed-out water bottles as we could carry. The ice was gone by noon and so was the zobo. The next Saturday, people came with their own cups.','⛱️'],['The bottle','Same recipe, much bigger pot. We gave it glass, a proper seal and a label you can read from across the road.','🍾']];
  return <><div className="drip"/><div className="pin sty" ref={r}><div className="stk"><div className="trk" style={{transform:`translateX(${-p*200}vw)`}}>{S.map(s=><div className="pn" key={s[0]}><div><h2>{s[0]}</h2><p>{s[1]}</p></div><div className="ill">{s[2]}</div></div>)}</div><div className="pipe" style={{width:`${p*100}%`}}/></div></div></>}

function Pair({add}){const P=[['Suya','Yaji is dry heat. Ginger is wet heat. Together they take turns.','🍢',1,'#b33d12','#fbeed0'],['Jollof','Smoky, oily, peppery rice wants something tart next to it. This is the one.','🍛',0,'#4d0019','#f9a8c4'],['Small chops','Puff-puff in one hand, something cold and sunny in the other.','🥟',2,'#f0b822','#1f7a35']];
  return <section className="sec pair"><h2>Pair it with</h2>{P.map(x=><div className="cd" key={x[0]} style={{background:x[4],color:x[5]}}><div className="e">{x[2]}</div><h3>{x[0]}</h3><p>{x[1]}</p><button className="pill" style={{'--w':x[5],'--bg':x[4],alignSelf:'flex-start'}} onClick={()=>add(FLAVOURS[x[3]])}>Add {FLAVOURS[x[3]].n} {N(FLAVOURS[x[3]].p)}</button></div>)}</section>}

function Avail({add}){const [c,setC]=useState('Lagos'),[sz,setSz]=useState({}),[msg,setMsg]=useState(CITIES.Lagos);
  useEffect(()=>{api.getDelivery(c).then(setMsg)},[c]);
  return <section className="sec av"><div style={{display:'flex',justifyContent:'space-between',gap:30}}><h2>Available now.<br/>Choose your city.</h2><p style={{maxWidth:280,fontSize:13}}><b>{msg.split(',')[0]}</b>{msg.slice(msg.indexOf(','))}</p></div>
  <div className="tabs">{Object.keys(CITIES).map(x=><button key={x} className={x==c?'on':''} onClick={()=>setC(x)}>{x}</button>)}</div>
  <div className="g4">{FLAVOURS.map((f,k)=><div className="pc" key={f.k} style={{'--t':f.w,'--b':f.bg}}><span className="badge">{k==1&&c=='Abuja'?'Almost gone':'In stock'}</span><div className="e">{f.e}</div><h3>{f.n}</h3><p style={{fontSize:12}}>{f.d}</p><div className="sz">{['35cl','50cl','1L'].map(s=><span key={s} onClick={()=>setSz({...sz,[k]:s})} style={{background:(sz[k]||'35cl')==s?'var(--t)':'none',color:(sz[k]||'35cl')==s?'var(--b)':'inherit',cursor:'pointer'}}>{s}</span>)}</div><button className="pill" onClick={()=>add(f)}>Add {N(f.p)}</button></div>)}</div></section>}

function Crate(){const [q,setQ]=useState([2,1,1,0]);const n=q.reduce((a,b)=>a+b,0),d=n>=25?.25:n>=10?.2:n>=4?.15:n>=1?.1:0,tot=q.reduce((a,v,k)=>a+v*FLAVOURS[k].cr,0)*(1-d);
  const up=(k,v)=>setQ(q.map((x,j)=>j==k?Math.max(0,x+v):x));
  return <section className="sec cr"><div><h2>Zobo by<br/>the crate</h2><p style={{fontSize:14,margin:'14px 0 20px',maxWidth:340}}>Twelve bottles to a crate, any mix of flavours. Build your order and the price works itself out.</p>
  {FLAVOURS.map((f,k)=><div className="ctl" key={k}><div>{f.n}<br/><small>{N(f.cr)} a crate</small></div><div><button className="q" onClick={()=>up(k,-1)}>−</button>{q[k]}<button className="q" onClick={()=>up(k,1)}>+</button></div></div>)}
  <div className="tier">{[['10%',1],['15%',4],['20%',10],['25%',25]].map(t=><div key={t[0]} className={Math.round(d*100)==parseInt(t[0])?'on':''}>{t[0]}<br/><small>{t[1]}+ crates</small></div>)}</div></div>
  <div className="stage">{q.flatMap((v,k)=>[...Array(v)].map((_,j)=><i key={k+'-'+j} style={{'--cc':FLAVOURS[k].cc}}/>))}<div className="tot">{N(tot)}<div style={{font:'600 12px Figtree'}}>{n} crates, {n*12} bottles, {Math.round(d*100)}% off</div></div></div></section>}

function Foot(){const [e,setE]=useState(''),[ok,setOk]=useState(false);
  return <footer className="ft"><div style={{display:'flex',justifyContent:'space-between',gap:30,flexWrap:'wrap'}}><h2>Get the<br/>first sip</h2><div style={{maxWidth:340,fontSize:13}}>New batches, market days and the odd flavour we only make once. About two emails a month.
  <form onSubmit={async ev=>{ev.preventDefault();await api.subscribe(e);setOk(true);setE('')}}><input type="email" required placeholder={ok?'You’re in!':'Email address'} value={e} onChange={x=>setE(x.target.value)}/><button className="pill" style={{'--w':'#f9a8c4','--bg':'#4d0019'}}>Sign up</button></form></div></div>
  <div className="cols"><div><b>ZOBO &amp; CO.</b><br/>The Brew House, Yaba, Lagos<br/>Monday to Saturday, 8am to 7pm<br/>0800 000 9626</div><div><b>Shop</b><br/>Classic Hibiscus<br/>Ginger Kick<br/>Pineapple Glow<br/>Zero Sugar</div><div><b>Company</b><br/>Our story<br/>For business<br/>Privacy<br/>Terms of sale</div><div><b>Help</b><br/>Delivery<br/>Returns<br/>Storing your zobo<br/>Contact us</div></div>
  <div className="z">ZOBO</div></footer>}

function Cart({items,open,close,setItems}){const sub=items.reduce((a,x)=>a+x.pr*x.q,0),cnt=items.reduce((a,x)=>a+x.q,0);const chg=(k,v)=>setItems(items.map((y,j)=>j==k?{...y,q:Math.max(1,y.q+v)}:y));
  return <><div className={'sh'+(open?' on':'')} onClick={close}/><aside className={'dr'+(open?' on':'')}><div style={{display:'flex',justifyContent:'space-between'}}><h3 style={{fontSize:28}}>Your cart</h3><button onClick={close}>Close</button></div>
  <small>{Math.max(0,6-cnt)} more for 5% off</small><div className="bar"><i style={{width:Math.min(100,cnt/6*100)+'%'}}/></div>
  <div style={{flex:1,overflow:'auto'}}>{items.map((x,k)=><div key={k} className="ctl"><div>{x.f.n}<br/><small>{x.size} · {N(x.pr)}</small></div><div><button className="q" onClick={()=>chg(k,-1)}>−</button>{x.q}<button className="q" onClick={()=>chg(k,1)}>+</button><u style={{fontSize:11,cursor:'pointer'}} onClick={()=>setItems(items.filter((_,j)=>j!=k))}>Remove</u></div></div>)}{!items.length&&<p>Your cart is empty.</p>}</div>
  <div className="ctl"><span>Bottles ({cnt})</span><span>{N(sub)}</span></div><div className="ctl"><span>Chilled delivery, Lagos</span><span>{N(cnt?1500:0)}</span></div><div className="ctl"><b>Total</b><b>{N(sub+(cnt?1500:0))}</b></div>
  <button className="ck" onClick={()=>api.checkout(items)}>Check out</button></aside></>}

const TH=[{lt:'#fbd9e3',ink:'#4d0019'},{lt:'#fbeed0',ink:'#8a2c0e'},{lt:'#faeeb2',ink:'#14421f'},{lt:'#e6dcff',ink:'#3b0a52'}];
const SZ=[['35cl','For one',1],['50cl','A long lunch',1.35],['1L','For the table',2.4]];
const price=(f,s)=>Math.round(f.p*SZ[s][2]/100)*100;
function Product({k,setK,add,back,openCart}){
  const f=FLAVOURS[k],t=TH[k],[ry,setRy]=useState(0),[s,setS]=useState(0),[q,setQ]=useState(1),[c,setC]=useState('Lagos'),dr=useRef(null);const pr=price(f,s);
  const down=e=>{dr.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)},mv=e=>{if(dr.current!=null){setRy(r=>r+(e.clientX-dr.current)*.9);dr.current=e.clientX}},up=()=>dr.current=null;
  return <section className="prod" style={{background:t.lt,color:t.ink,'--w':t.ink,'--bg':t.lt}}>
    <div className="nav" style={{color:t.ink}}><nav><a onClick={back} style={{cursor:'pointer'}}>Shop</a><a>Our story</a><a>For business</a><a>Help</a></nav><span className="lg">ZOBO &amp; CO.</span><span onClick={openCart} style={{cursor:'pointer'}}>📍 Lagos &nbsp; Cart</span></div>
    <div className="pstage" style={{background:f.bg,color:f.w,'--pt':f.pt}} onPointerDown={down} onPointerMove={mv} onPointerUp={up}>
      <div className="ghost">{f.e}</div><Bottle f={f} ry={ry} s={{left:'50%',top:'10%',marginLeft:-50,transform:'scale(1.4)',transformOrigin:'top center'}}/><div className="wave" style={{height:'30%'}}><Wave c={f.l}/></div><small className="drag">Drag to turn the bottle</small></div>
    <div className="pinfo"><u style={{fontSize:12,fontWeight:700,cursor:'pointer'}} onClick={back}>All flavours</u><h1>{f.n}</h1><p>{f.d}</p>
      <small style={{fontWeight:700}}>Size</small><div className="szs">{SZ.map((z,j)=><button key={z[0]} onClick={()=>setS(j)} className={j==s?'on':''}><b>{z[0]}</b><br/><small>{z[1]}</small><br/><small>{N(price(f,j))}</small></button>)}</div>
      <div className="buy"><div className="stp"><button onClick={()=>setQ(Math.max(1,q-1))}>−</button>{q}<button onClick={()=>setQ(q+1)}>+</button></div><button className="addbig" onClick={()=>add(f,SZ[s][0],q,pr)}>Add to cart &nbsp;{N(pr*q)}</button></div>
      <div className="dlv">Delivering to <select value={c} onChange={e=>setC(e.target.value)}>{Object.keys(CITIES).map(x=><option key={x}>{x}</option>)}</select><br/><b>{CITIES[c].split(',')[0]}</b>{CITIES[c].slice(CITIES[c].indexOf(','))}</div>
      <div className="chips">{FLAVOURS.map((x,j)=><button key={j} className={j==k?'on':''} onClick={()=>{setK(j);setRy(0)}}>{x.e} {x.n.split(' ')[0]}</button>)}</div></div></section>}

function Phones(){const [t,setT]=useState(0),[qt,setQt]=useState(1);useEffect(()=>{const id=setInterval(()=>setT(x=>x+1),2600);return()=>clearInterval(id)},[]);
  const f=FLAVOURS[t%4],pf=FLAVOURS[2],st=Math.min(3,t%7),T=['Got it, Ada','Packed in ice','On its way to Surulere','Delivered. Drink it cold.'],D=['Your bottles are set aside in the cold room.','Boxed, iced and waiting for the rider.','Keep your phone close. The rider calls when they are near.','Put whatever you don’t open today straight in the fridge.'],R=['Confirmed 9:05pm','Packed 9:05pm','Out for delivery 9:06pm','Delivered 9:06pm'],sm={marginLeft:-50,transform:'scale(.5)',transformOrigin:'top center'};
  return <section className="sec phs"><h2>Zobo in your pocket</h2><div className="phrow">
   <div className="ph" style={{background:'#faeeb2',color:'#14421f'}}><div className="pcv" style={{background:pf.bg}}><Bottle f={pf} ry={t*40%360-0} s={{...sm,left:'50%',top:30}}/></div><div className="pb"><h3>{pf.n}</h3><p>Ripe pineapple juice does most of the sweetening here. Softer than the Classic, with a golden, juicy middle.</p><div className="chips"><span>92 kcal</span><span>20g sugar</span><span>34mg vitamin C</span></div></div><div className="pbar"><div className="stp"><button onClick={()=>setQt(Math.max(1,qt-1))}>−</button>{qt}<button onClick={()=>setQt(qt+1)}>+</button></div><button className="addbig" onClick={()=>api.addToCart({f:pf,qty:qt})}>Add to cart {N(pf.p*qt)}</button></div></div>
   <div className="ph" style={{background:t==0?'#4d0019':f.bg,color:f.w,transition:'background .8s'}}>{t==0?<div className="spl"><div className="mini"><i/></div><h3>ZOBO</h3><small>Zobo, reimagined.</small></div>:<><div className="ptop"><span>📍 Lagos ⌄</span><span>Same day delivery</span></div><div className="pbig">ZOBO</div><Bottle f={f} ry={Math.sin(t)*40} s={{...sm,left:'50%',top:50}}/><div className="pb" style={{position:'absolute',bottom:60,left:0,right:0}}><h3>{f.n}</h3><p>{f.d}</p><button className="pill" style={{'--w':f.w,'--bg':f.bg}}>Add 35cl {N(f.p)}</button></div><div className="pnav">Flavours · Cart · Rewards · You</div></>}</div>
   <div className="ph" style={{background:'#3b0a52',color:'#c9b3ff'}}><div className="tb"><div className="tbi" style={{height:`${25+st*22}%`}}/></div><div className="pb"><h3 key={st}>{T[st]}</h3><p>{D[st]}</p>{R.map((r,j)=><div key={j} className="tl" style={{opacity:j<=st?1:.4,fontWeight:j==st?700:400}}>{r}</div>)}<small>This preview runs a whole delivery in a minute so you can see each step.</small></div></div></div></section>}

function Loader(){const [ry,setRy]=useState(0);useEffect(()=>{let r=0,id;const t=()=>{r+=1.4;setRy(r);id=requestAnimationFrame(t)};id=requestAnimationFrame(t);return()=>cancelAnimationFrame(id)},[]);
  const f=FLAVOURS[0];return <div className="ld"><div className="ldb"><div className="ghost2"><Bottle f={f} ry={ry} s={{left:0,top:0,margin:0}}/></div><div className="fillw"><Bottle f={f} ry={ry} s={{left:0,top:0,margin:0}}/></div></div></div>}

function App(){const [i,setI]=useState(0),[view,setView]=useState(null),[items,setItems]=useState([]),[open,setOpen]=useState(false),[ld,setLd]=useState(true);
  useEffect(()=>{const t=setTimeout(()=>setLd(false),3200);return()=>clearTimeout(t)},[]);
  const go=v=>{setView(v);scrollTo(0,0)};
  const add=async(f,size='35cl',qty=1,pr=f.p)=>{await api.addToCart({f,size,qty});setItems(c=>c.find(x=>x.f.k==f.k&&x.size==size)?c.map(x=>x.f.k==f.k&&x.size==size?{...x,q:x.q+qty}:x):[...c,{f,size,q:qty,pr}]);setOpen(true)};
  return <>{ld&&<Loader/>}
  {view===null?<><Hero i={i} setI={setI} add={add} openCart={()=>setOpen(true)} open={go}/><Pour/><Inside/><Story/><Pair add={add}/><Avail add={add}/><Crate/><Phones/><Foot/></>:<Product k={view} setK={setView} add={add} back={()=>go(null)} openCart={()=>setOpen(true)}/>}
  <Cart items={items} open={open} close={()=>setOpen(false)} setItems={setItems}/></>}

export default App
