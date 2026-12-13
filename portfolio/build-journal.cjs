/* Regenerate the included HTML pages after editing the journal in site/content.js. */
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'site');
const {journal,projects}=require('./site/content.js');
const poster=require('./site/posters.js');
const src=fs.readFileSync(path.join(root,'index.html'),'utf8');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const logo=src.match(/<a class="logo".*?<\/a>/)[0].replace('href="#home"','href="index.html#home"');
const theme=src.match(/<button class="theme iconbt".*?<\/button>/)[0];
const icons=src.slice(src.indexOf('<body'),src.indexOf('<header class="topbar">'));
const footer=src.slice(src.indexOf('<footer'),src.indexOf('<dialog'));
const go='<svg class="ico" aria-hidden="true"><use href="#upRight"/></svg>';
const copy='<svg class="ico" aria-hidden="true"><use href="#copy"/></svg>';
const origin=process.env.SITE_ORIGIN?.replace(/\/$/,'')||'https://robinson-kipkemboi-portfolio.vercel.app';
for(const [i,p] of journal.entries()){
 if(!/^[a-z0-9-]+$/.test(p.id))throw Error('Invalid article id');
 const title=esc(p.title),next=journal[(i+1)%journal.length];
 const project=projects.find(x=>x.id===p.project);
 const description=esc(p.paragraphs[0]);
 const image=fs.existsSync(path.join(root,'assets/share-'+p.id+'.jpg'))?p.id:'portfolio';
 const articleUrl=origin+'/journal-'+p.id;
 const ld={'@context':'https://schema.org','@type':'BlogPosting',headline:p.title,url:articleUrl,image:origin+'/assets/share-'+image+'.jpg',description:p.paragraphs[0],author:{'@type':'Person',name:'Robinson Kipkemboi'},articleSection:p.category,inLanguage:'en-GB'};
 const page=`<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#f9f8f3">
<title>${title} — Robinson Kipkemboi</title>
<meta name="description" content="${description}"><meta name="author" content="Robinson Kipkemboi">
<meta property="og:type" content="article"><meta property="og:title" content="${title}">
<meta property="og:description" content="${description}"><meta property="og:image" content="${origin}/assets/share-${image}.jpg">
<meta property="og:url" content="${articleUrl}"><meta property="og:site_name" content="Robinson Kipkemboi">
<link rel="canonical" href="${articleUrl}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${title} by Robinson Kipkemboi"><meta name="twitter:image" content="${origin}/assets/share-${image}.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icon.svg"><link rel="stylesheet" href="site.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>
<script>try{if(localStorage.getItem('rk-theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}</script>
<script defer src="reader.js"></script>
</head>
${icons}
<header class="reader-header topbar"><div class="wrap bar">${logo}<div class="bar-actions">${theme}<a class="pill talk" href="index.html#journal">← Journal</a></div></div></header>
<main class="reader viewbody" id="main">
<article>
<span class="kicker">${esc(p.category)} · ${p.minutes} min read</span>
<h1>${title}</h1>
<div class="credit">By <a href="index.html#about">Robinson Kipkemboi</a> · Doha, Qatar</div>
${p.art?'<div class="cover">'+poster(p.art)+'</div>':''}
${p.paragraphs.map((t,k)=>'<p>'+esc(t)+'</p>'+(p.id==='doha'&&k===1?'<figure><img alt="A museum exhibit in Doha" loading="lazy" src="assets/exhibit.webp"><figcaption>Inside the National Museum of Qatar, Doha</figcaption></figure>':'')).join('\n')}
</article>
<div class="modal-links">
${project?'<a class="pill primary" href="index.html#project/'+project.id+'">Explore '+esc(project.name)+go+'</a>':'<a class="pill primary" href="https://www.instagram.com/_robinson_kip/" target="_blank" rel="noopener noreferrer">My Instagram'+go+'</a>'}
<button class="pill secondary share">Copy article link ${copy}</button></div>
<a class="next" href="journal-${next.id}.html"><span class="kicker">Read next →</span><strong>${esc(next.title)}</strong></a>
</main>
${footer}
<div id="toast" role="status"></div>
</body></html>`;
 fs.writeFileSync(path.join(root,'journal-'+p.id+'.html'),page);
}

const urls=['/',...journal.map(p=>'/journal-'+p.id)];
fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+origin+u+'</loc></url>').join('\n')+'\n</urlset>\n');
fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
