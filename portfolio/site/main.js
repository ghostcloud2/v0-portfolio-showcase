'use strict';
const $ = (q, parent=document) => parent.querySelector(q);
const $$ = (q, parent=document) => Array.from(parent.querySelectorAll(q));
const icon = id => '<svg aria-hidden="true" class="ico"><use href="#'+id+'"/></svg>';
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const root=document.documentElement;
const clock=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Qatar',hour:'2-digit',minute:'2-digit',hour12:true});
function doha(){ $('#clock').textContent=clock.format(new Date()) }
doha();setInterval(doha,15000);
function themeLabel(){const dark=root.dataset.theme==='dark';$('.theme').setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');$('.theme use').setAttribute('href',dark?'#sun':'#moon');$('meta[name="theme-color"]').content=dark?'#181917':'#f9f8f3'}
themeLabel();
$('.theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';themeLabel();try{localStorage.setItem('rk-theme',root.dataset.theme)}catch{}};
const menu=$('.hamburger');
function setMenu(open){$('#nav').classList.toggle('shown',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Show navigation')}
menu.onclick=()=>setMenu(!$('#nav').classList.contains('shown'));
document.addEventListener('click',e=>{if(!e.target.closest('.hamburger'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('shown')){setMenu(false);menu.focus()}});
const nav=$$('#nav a');
function markActive(){
  let curr='home';
  for(const s of ['work','about','journal','contact'])if($('#'+s).getBoundingClientRect().top<=innerHeight*.32)curr=s;
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)curr='contact';
  nav.forEach(a=>{if(a.hash==='#'+curr)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
let ticking=false;
addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{markActive();ticking=false})},{passive:true});
addEventListener('resize',()=>{markActive();if(innerWidth>760)setMenu(false)});
$('#total').textContent='('+projects.length+')';
$('#featured').innerHTML=projects.filter(p=>p.featured).map(p=>'<a class="project" href="#project/'+p.id+'"><div class="cover">'+poster(p.art)+'</div><span class="cardline"><strong>'+esc(p.name)+'</strong>'+icon('upRight')+'</span><span class="card-desc">'+esc(p.subtitle)+'</span></a>').join('');
$('#stories').innerHTML=journal.map(p=>'<a class="story" href="journal-'+p.id+'.html"><div class="storyart">'+poster(p.art)+'</div><span class="metadata">'+esc(p.category)+'<i></i>'+p.minutes+' min read</span><strong>'+esc(p.title)+'</strong></a>').join('');
const panes=$$('[data-pane]');
panes.forEach(b=>b.onclick=()=>{panes.forEach(k=>{k.setAttribute('aria-pressed',String(b===k));$('#'+k.dataset.pane).hidden=b!==k})});
const dlg=$('#viewer'), view=$('.viewbody'),back=$('.return'), close=$('.close');
const baseTitle=document.title;
let search='',filter='All',origin,previous='',active='',toastTimer;
function flash(t){const el=dlg.open?$('.modal-status'):$('#toast');el.textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.textContent='',2500)}
async function copy(str,label){
 try{await navigator.clipboard.writeText(str);flash(label+' copied')}
 catch{const a=document.createElement('textarea');a.value=str;(dlg.open?view:document.body).append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();if(ok)flash(label+' copied');else window.prompt('Copy '+label.toLowerCase(),str)}
}
$('.copy-mail').onclick=()=>copy('robinsonkip4@gmail.com','Email');
const pageHead=(tag,title)=>'<span class="kicker">'+esc(tag)+'</span><h2 id="modal-title">'+esc(title)+'</h2>';
const cover=id=>id?'<div class="cover">'+poster(id)+'</div>':'';
function action([label,u],i){const external=u.startsWith('https://')||u.startsWith('assets/');return '<a class="pill '+(i?'secondary':'primary')+'" href="'+esc(u)+'" '+(external?'target="_blank" rel="noopener noreferrer"':'')+'>'+esc(label)+icon('upRight')+'</a>'}
function results(){
 let query=search.toLowerCase().trim();
 const found=projects.filter(p=>(filter==='All'||p.kind===filter)&&[p.name,p.kind,p.subtitle,...p.tools,...p.story].join(' ').toLowerCase().includes(query));
 $('#list').innerHTML=found.map(p=>'<a class="proj-archive" href="#project/'+p.id+'"><span><b>'+esc(p.name)+'</b><small>'+esc(p.subtitle)+'</small></span>'+icon('upRight')+'</a>').join('')||'<p>No matches. Try another name or skill.</p>';
}
function archive(){
 view.innerHTML=pageHead('Project archive','All projects')+'<input class="search" type="search" aria-label="Search projects" placeholder="Search by project or technology"><div class="tag-filters" role="group" aria-label="Filter projects">'+['All','Apps','Websites','Games'].map(x=>'<button data-kind="'+x+'" aria-pressed="'+(x===filter)+'">'+x+'</button>').join('')+'</div><div id="list" aria-live="polite"></div>';
 const input=$('.search');input.value=search;input.oninput=()=>{search=input.value;results()};
 $$('[data-kind]').forEach(b=>b.onclick=()=>{filter=b.dataset.kind;$$('[data-kind]').forEach(k=>k.setAttribute('aria-pressed',String(k===b)));results()});results()
}
const proofs={builder:['2026 Builder Passport','Google AI Studio','20 apps built in 2026, including 12 web apps and 4 for Android.'],audit:['Wasel AI homepage','Lighthouse report','95 for Performance, 97 for Accessibility and 100 for both Best Practices and SEO.']};
function showRoute(){
 const route=location.hash.slice(1);const [kind,id]=route.split('/');let title='';
 const p=projects.find(it=>it.id===id),post=journal.find(it=>it.id===id);
 if(!dlg.open){origin=document.activeElement;previous=''}
 back.hidden=true;
 if(route==='projects'){archive();title='All projects'}
 else if(kind==='project'&&p){
  title=p.name;
  view.innerHTML=pageHead(p.kind+' / '+p.subtitle,p.name)+'<div class="tags">'+p.tools.map(t=>'<span class="tag">'+esc(t)+'</span>').join('')+'</div>'+cover(p.art)+p.story.map(t=>'<p>'+esc(t)+'</p>').join('')+'<div class="modal-links">'+p.links.map(action).join('')+'</div>';
  if(active==='projects'){previous=active;back.hidden=false;back.textContent='← All projects'}
 }else if(kind==='journal'&&post){
  title=post.title;
  const jump=projects.find(o=>o.id===post.project);
  view.innerHTML='<article>'+pageHead(post.category+' / '+post.minutes+' min read',title)+cover(post.art)+post.paragraphs.map((t,i)=>'<p>'+esc(t)+'</p>'+(id==='doha'&&i===1?'<figure><img alt="A museum exhibit in Doha" loading="lazy" src="assets/exhibit.webp"><figcaption>Inside the National Museum of Qatar, Doha</figcaption></figure>':'')).join('')+'</article><div class="modal-links">'+(jump?action(['Explore '+jump.name,'#project/'+jump.id],0):action(['My Instagram','https://www.instagram.com/_robinson_kip/'],0))+'<button class="pill secondary share">Copy article link '+icon('copy')+'</button></div>';
  $('.share').onclick=()=>copy(location.href,'Article link');
 }else if(kind==='proof'&&Object.hasOwn(proofs,id)){
  const [context,t,desc]=proofs[id];title=t;
  view.innerHTML=pageHead(context,t)+'<p>'+esc(desc)+'</p><img class="proof" src="assets/'+id+'.webp" alt="'+esc(t+' — '+desc)+'">';
  if(active==='project/wasel'){previous=active;back.hidden=false;back.textContent='← Wasel AI'}
 }else{
  if(dlg.open)dlg.close();document.title=baseTitle;active='';return
 }
 active=route;document.title=title+' — Robinson Kipkemboi';
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;close.focus({preventScroll:true});$('.modal-status').textContent='';
}
function dismiss(){
 if(!dlg.open)return;
 const ret=origin?.closest?.('#work,#journal,#about')?.id || (active.startsWith('journal/')?'journal':active==='proof/builder'?'about':'work');
 history.replaceState(null,'','#'+ret);dlg.close();active='';document.title=baseTitle;
 if(origin&&origin!==document.body&&origin.isConnected)origin.focus({preventScroll:true});else $('#'+ret)?.scrollIntoView();
}
$('.archive-trigger').onclick=()=>{filter='All';search='';location.hash='projects'};
$('[data-proof]').onclick=()=>location.hash='proof/builder';
back.onclick=()=>location.hash=previous;close.onclick=dismiss;
dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}});
addEventListener('hashchange',showRoute);showRoute();markActive();
