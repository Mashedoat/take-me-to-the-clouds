import vm from 'node:vm'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const html=fs.readFileSync(new URL('../terre-des-hommes-et-sol/index.html', import.meta.url),'utf8')
const code=Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g),x=>x[1]).find(x=>x.includes("flightDeck"))
const $buttons=['ground','free','tour'].map(route=>({dataset:{route},focus(){}}))
const els={deckClose:{},deckFrame:{replaceChildren(f){this.frame=f}},flightDeck:{addEventListener(k,v){this[k+'Callback']=v},close(){this.closeCallback()},showModal(){}},simTips:{},softMode:{},simBundle:{textContent:html.match(/id="simBundle"[^>]*>([^<]+)</)[1]}}
vm.runInNewContext(code,{TextDecoder,atob,document:{createElement:()=>({focus(){}}),getElementById:k=>els[k],querySelectorAll:()=>$buttons}})
for(const soft of [false,true]) for(const [n,b] of $buttons.entries()){
  els.softMode.checked=soft
  b.onclick()
  const frame=els.deckFrame.frame
  assert(frame.name.endsWith(soft?'-cpu':'-eco'))
  const js=frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/)[1]
  let tick,image,glCount=0
  const nodes={},events={}
  const empty=()=>{}
  const ctx=new Proxy({measureText:()=>({width:60}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:x=>image=x.data},{get:(obj,key)=>obj[key]||(()=>({addColorStop:empty}))})
  const elem=id=>nodes[id]??={style:{setProperty:empty},children:[],classList:{add:empty,remove:empty,toggle:empty},querySelector:elem,clientWidth:1024,clientHeight:576,dataset:{},getContext(t){if(t==='webgl'){glCount++;return null}return ctx},addEventListener:empty,close:empty,showModal:empty}
  const document={createElement:()=>elem(Math.random()),getElementById:elem,addEventListener:empty,hasFocus:()=>true}
  const context={atob,window:{name:frame.name},location:{hash:''},document,devicePixelRatio:2,addEventListener:(k,f)=>events[k]=f,requestAnimationFrame:f=>tick=f,matchMedia:()=>({matches:false}),navigator:{},performance:{now:()=>1},console}
  vm.runInNewContext(js,context,{timeout:5000,filename:'Bytewing.js'})
  tick(40)
  assert.equal(nodes.courseName.textContent,['North Field','Free flight','Sunbreak Bay'][n])
  assert.equal(glCount,soft?0:1)
  assert.equal(nodes.view.width,740)
  assert(image.some(x=>x>0))
  const press=code=>events.keydown({target:{tagName:'BODY'},code,preventDefault:empty})
  press(n===2?'KeyG':'Enter');tick(80);assert.equal(nodes.root.dataset.phase,'fly')
  press('KeyC');tick(120);press('KeyL');tick(160)
  press('KeyP');assert.equal(nodes.root.dataset.phase,'pause')
  els.deckClose.onclick();assert(!els.deckFrame.frame)
  console.log('PASS',frame.name,nodes.courseName.textContent,'software pixels',image.filter((x,i)=>i%4===3&&x).length)
}


