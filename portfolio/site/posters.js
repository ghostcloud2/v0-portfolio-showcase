'use strict';
// The portfolio uses illustrated title covers. MetroAI and Wasel Careers use actual interface captures.
function poster(id){
 let art='';
 if(id==='wasel'){
   const waves=Array.from({length:48},(_,i)=>'<path d="M-20 '+(200+i*5)+' C 190 '+(65+i*8)+' 290 '+(610-i*4)+' 635 '+(155-i*3)+'"/>').join('');
   art='<svg aria-hidden="true" class="ripple" fill="none" stroke="#55efd4" opacity=".6" stroke-opacity=".32" stroke-width=".7" viewBox="0 0 600 385" preserveAspectRatio="none">'+waves+'</svg><span class="wbrand"><svg class="symbol" aria-hidden="true" viewBox="0 0 100 100"><path d="M10 28 30 77 50 44 70 77 90 25" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="15" stroke="#60ecc6"/><circle cx="10" cy="28" r="8" fill="white"/><circle cx="90" cy="25" r="9" fill="white"/></svg><span>wasel<b>AI</b></span></span>';
 }else if(id==='metro')art='<img alt="MetroAI journey planner on a kiosk" loading="lazy" src="assets/metro.webp">';
 else if(id==='careers')art='<img alt="Wasel Careers job search" src="assets/careers.webp"><img alt="Mobile vacancy cards" src="assets/jobs.webp">';
 else if(id==='gulf')art='<strong>GulfFlow<em>AI</em></strong><svg viewBox="0 0 260 250" aria-hidden="true">'+Array.from({length:9},(_,i)=>'<path transform="translate(0 '+i*12+')" d="M24 54 Q10 61 26 72L119 126Q130 133 147 124L236 73Q254 63 235 52L146 6Q131 -2 118 4Z" fill="hsl(226 80% '+(47+i*3)+'%)" fill-opacity=".45" stroke="#edfaff" stroke-width="1.1"/>').join('')+'</svg>';
 else if(id==='echo'){
 const cube=(x,y,k,opacity)=>'<g transform="translate('+x+' '+y+')" fill="'+k+'" fill-opacity="'+opacity+'" stroke="'+k+'" stroke-width="2.2" stroke-linejoin="round"><path d="M0 0 35 -19 70 0 35 19Z"/><path fill-opacity=".25" d="M0 0V42L35 62V19Z"/><path fill-opacity=".48" d="M70 0V42L35 62V19Z"/></g>';
 art='<span class="echo-title">ECHO <em>SHIFT</em></span><svg class="cubeart" aria-hidden="true" viewBox="0 0 420 160"><path d="M50 118 142 72 227 113 337 58" fill="none" stroke="#c6bcff" stroke-width="3" stroke-dasharray="6 8"/>'+cube(69,50,'#00f2ff','.92')+cube(285,30,'#ff64ea','.45')+'</svg>';
 }else if(id==='nemesis')art='<b>NEMESIS</b>';
 else if(id==='zenith')art='<strong>Zenith<small>CHESS</small></strong><svg aria-hidden="true" viewBox="0 0 310 327"><circle cx="156" cy="151" r="126" fill="none" stroke="#eecb83" stroke-width="1.1"/><circle cx="156" cy="151" r="110" fill="#e8ba6d"/><circle cx="156" cy="151" r="101" fill="none" stroke="#f6dba3" stroke-width=".8"/><g fill="#102e29"><path d="M94 237Q97 209 128 185Q163 157 160 132L145 148Q136 156 123 153L103 174Q91 182 82 174L60 156Q57 150 66 140L100 98L111 71L130 65L126 37L149 55L167 31L173 60C227 76 253 125 247 182Q243 209 235 236Z"/><rect x="86" y="239" width="160" height="15" rx="6"/><path d="M95 257H236Q240 271 255 275L259 290H72L76 275Q91 271 95 257Z"/></g><path fill="#fff2cf" d="M99 234Q102 211 132 187Q170 157 164 116L143 143Q134 152 120 148L100 169Q92 176 84 169L65 154L104 101L115 76L136 69L132 48L152 66Q203 78 211 126Q221 192 192 234Z"/><path fill="#b4c8aa" d="M117 234Q133 211 160 187Q183 166 185 148Q184 195 155 234ZM191 234Q231 126 179 82Q249 120 214 234Z"/><path fill="#13352e" d="M111 106L133 99L121 111L111 111ZM78 149L88 143L83 152Z"/><path d="M93 244H202M87 278H182M173 73Q237 108 227 187" fill="none" stroke="#e8ba6d" stroke-width="3" stroke-linecap="round"/><path fill="#fff2cf" d="M93 259H198L185 271H82ZM82 282H197V286H79ZM263 44L267 61L284 65L267 69L263 86L259 69L242 65L259 61ZM52 200L55 211L66 214L55 217L52 228L49 217L38 214L49 211Z"/></svg>';
 else if(id==='museum')art='<img src="assets/museum.webp" alt="The interlocking façades of the National Museum of Qatar" loading="lazy">';
 else if(id==='audit')art='<b>95</b><b>97</b><b>100</b><b>100</b>';
 return '<span class="poster '+(id==='audit'?'audit-cover':id==='museum'?'photo':id)+'">'+art+'</span>';
}

if(typeof module !== 'undefined') module.exports=poster;
