'use strict';
const themeButton=document.querySelector('.theme');
function syncTheme(){
 const dark=document.documentElement.dataset.theme==='dark';
 themeButton.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');
 themeButton.querySelector('use').setAttribute('href',dark?'#sun':'#moon');
 document.querySelector('meta[name="theme-color"]').content=dark?'#181917':'#f9f8f3'
}
syncTheme();
themeButton.onclick=()=>{
 const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';
 document.documentElement.dataset.theme=theme;
 syncTheme();
 try{localStorage.setItem('rk-theme',theme)}catch{}
};
const toast=document.querySelector('#toast');
let timer;
async function copy(value,label){
 try{
  await navigator.clipboard.writeText(value);
  toast.textContent=label+' copied';
  clearTimeout(timer);
  timer=setTimeout(()=>toast.textContent='',2400)
 }catch{window.prompt('Copy '+label.toLowerCase(),value)}
}
document.querySelector('.copy-mail').onclick=()=>copy('robinsonkip4@gmail.com','Email');
const share=document.querySelector('.share');
if(location.protocol==='file:')share.hidden=true;
else{
 const nativeShare=typeof navigator.share==='function';
 if(nativeShare)share.textContent='Share article';
 share.onclick=async()=>{
  const url=location.href.split('#')[0];
  if(nativeShare){
   try{await navigator.share({title:document.title,url});return}
   catch(e){if(e.name==='AbortError')return}
  }
  await copy(url,'Article link')
 }
}
