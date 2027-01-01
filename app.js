// shown only as its own page, never inside someone else's
if(top!==self){document.documentElement.hidden=true;try{top.location=self.location.href}catch{}}
{
const $=i=>document.getElementById(i);
const run=(a,n)=>Array.from({length:n},(_,i)=>a+(i+1));
// full sets that open in the viewer: title, width/height, files
const G={
swarnaabh:['Swarnaabh brochure',1,run('sw',8)],
koiamor:['KoiAmor retreats',.707,run('koi',6)],
aurelia:['Aurelia Residences',1.403,run('au',8)],
google:['Google’s Full-Stack AI Ecosystem',1,run('goo',7)],
posting:['Stop sh*tposting in 2027',.75,run('sh',7)],
free:['The Free Life',.8,run('free',9)],
notice:['Things You Notice',.8,run('note',10)],
happy:['You Don’t Need to Be Happy Today',.8,run('happy',8)],
five:['5 Things I Learned',.8,run('five',7)],
skills:['Five Claude Skills',.8,run('skill',7)]
};
// pages
const V={
work:['Work','Brands, brochures, carousels and motion. Only the work I would make again.','I am Ronit, a graphic and motion designer. HZEDZN is the name I work under.'],
motion:['Motion','Eased, playful motion for brands, launches and logos.','Films built in code and After Effects, timed to sound. Press play with sound to hear them.'],
brochures:['Brochures','Brochures that read like a good magazine. Big pictures, few words.','Print-ready files with bleed, plus layered Photoshop files so any page can be changed.'],
logos:['Logos','Logos drawn by hand first, then built to work at every size.','Each mark starts as a sketch and ends as a vector you can put on a pin, a sign or a phone screen.'],
social:['Social','Carousels people stop on, save and send to a friend.','Made for AI creators, a wellness brand and my own design page. Click a cover to open the whole carousel.'],
contact:['Let’s talk']
};
// projects: page, title, type, one line, note, three short answers, media rows
const P={
skydive:['motion','Skydive','Concept launch film','You ask out loud, the cursor does it, and it changes when you do.','23 seconds, with sound. Concept film, not affiliated with OpenAI.',
['Most assistants wait for you to finish talking. I wanted to show one that starts working while you are still speaking.',
'The whole film is one errand. Find a flight to Goa on Friday, change it to Saturday, then book the 6:40. The camera pushes into the words as they are spoken, then pulls back to a screen that is already filling in.',
'Three short titles carry the story, and the next shot proves each one. Nobody has to read a list of features.'],[[['skydive',16/9]],[['k1',16/9,'The request types in as it is spoken'],['k2',16/9,'The flight list fills in'],['k3',16/9,'It asks before it books']]]],
songs:['motion','Songs for every mood','Spotify fan concept','Glass cards spin to a song for each mood, and the light changes with it.','47 seconds, with sound. Fan concept, not affiliated with Spotify.',
['A playlist is usually a list. I wanted picking a song to feel like flipping through records.',
'Glass sleeves stand in a ring and turn to the next song. The mood sits in one green button, from a late drive to a secret crush to December.',
'The layout stays the same for every mood and the colour comes from the cover in front, so each song feels like its own room.'],[[['songs',16/9]],[['s1',16/9,'Songs for a late drive'],['s2',16/9,'The green button opens'],['s3',16/9,'Songs for missing you']]]],
mira:['motion','Mira','Concept launch film','One idea typed in, a whole launch served.','28 seconds, with sound. Mira is a made-up camera brand. Not affiliated with OpenAI or Anthropic.',
['Every AI demo looks the same: a chat box, a spinner, a result. I wanted mine to feel like a launch film, so the prompt gets the hero shot.',
'The search bar is big enough to run off the frame and the camera stays close to the words. One prompt builds a website for an instant camera. The next one designs its posters.',
'When a poster moves from post to story to banner, nothing stretches. The card reshapes and the word pops back in letter by letter. There is no music, only clicks, taps and swishes.'],[[['cooking',16/9]],[['c1',16/9,'The camera website'],['c2',16/9,'Five launch posters'],['c3',16/9,'The look poster as a banner']]]],
pip:['motion','One small change','Launch film for pip','A made-up to-do app, directed entirely by client comments.','31 seconds, with sound. pip is a made-up brand.',
['Every designer has heard these comments: bigger, can we try blue, make it pop. I let the client direct the film.',
'One logo sits in the middle and obeys every note. It grows, turns blue, jumps, pops and learns to smile, until the comments fill the whole screen.',
'Then the last message says the first one was perfect, and ctrl Z rewinds everything to the opening frame. The client is already typing again.'],[[['pip',16/9]],[['p1',16/9,'The note make it pop'],['p2',16/9,'Client comments fill the screen'],['p3',16/9,'The ctrl and Z keys']]]],
swarnaabh:['brochures','Swarnaabh','Fine jewellery','Eight square pages in oxblood and gold, with an illustrated cover.','210 mm square, 8 pages. Concept brand.',
['Swarnaabh means the glow of gold. The brochure had to feel like the jewellery: rich, warm and made by hand.',
'An illustrated woman opens the book instead of a product shot. The vine from the arch behind her is redrawn large and climbs through the gold pages.',
'Each page has one job and very few words, so the gold gets all the attention.'],
[[['sw1',1,'Cover with an illustrated woman looking over her shoulder'],['sw8',1,'Back page with a gold vine and the address']],['join',['sw2',1,'The glow of gold'],['sw3',1,'Illustrated woman in a gold choker']],['join',['sw4',1,'Hands polishing a gold piece'],['sw5',1,'Made by hand, one piece at a time']],['join',['sw6',1,'The Aabha collection'],['sw7',1,'Pieces to keep, pieces to pass on']]]],
aurelia:['brochures','Aurelia Residences','Real estate','A launch brochure for homes in Pune, shot in golden-hour light.','Fictional development. Concept and creative direction by Shantunu Paul, graphic design and art direction by me.',
['Property brochures usually sell square feet. Aurelia sells the hour when the sun hits the building.',
'Warm photographs, thin serif type and plenty of empty paper. The arch from the logo frames the first picture and the last one.',
'Floor plans, amenities and the location map share one simple grid, so the facts are easy to find.'],
[[['au1',1.403,'Aurelia cover with a tower at sunset']],[['au2',1.403,'A page with the tower inside an arch'],['au3',1.403,'Designed around the sun']],[['au5',1.403,'Pool, gym and garden page'],['au8',1.403,'Back cover with a balcony inside an arch']]]],
koiamor:['brochures','KoiAmor retreats','Travel and wellness','One system across Bali, Meghalaya and Assam.','Client work for KoiAmor, pages redesigned in 2027.',
['KoiAmor runs retreats in very different places. Every brochure had to feel like its own destination and still look like one company.',
'One photograph fills the cover and one title fills the width of the page. The dates, the place and the host sit in a single row underneath.',
'The layout stays and the photographs change, so the next retreat can be made without starting over.'],
[[['koi1',.707,'The Art of Love cover'],['koi2',.707,'Where the Earth Breathes 2.0 cover'],['koi3',.707,'Along the Brahmaputra cover']],[['koi4',.707,'This is not a retreat to escape your life'],['koi5',.707,'Brahmaputra in full, a day on the river'],['koi6',.707,'Some places hold you, Meghalaya is one of them']]]],
mark:['logos','Swarnaabh','Fine jewellery','Hindi calligraphy written with a broad nib. The name means the glow of gold.','Concept brand, 2026.',
['A fine-jewellery house should not look typed. The logo had to feel as handmade as the pieces.',
'I wrote the name with a pen instead of setting it in a font, so every stroke swells and thins the way ink does.',
'The first syllable works alone as a round seal, which goes where the full name would be too small.'],
[[['sl1',1.6,'The Swarnaabh name in gold calligraphy']],[['sl2',1.6,'The logo on oxblood and on white'],['sl3',1.6,'Calligraphy, Latin name, seal and rosette']]]],
hzedzn:['logos','HZEDZN','My own studio mark','Three of the six letters are the same shape.','Logo, motion and brand pack, 2026.',
['I needed a name that could stretch across a cover and a symbol you would still recognise in a tiny profile picture.',
'I drew the Z from two blocks, each with one round corner. Turn it a quarter and it becomes the N. H, E and D are cut from the same square.',
'Every letter has the same footprint, so the name can run in one line or stack in two rows without redrawing anything.'],
[[['hzlogo',16/9]],[['hz1',16/9,'The HZEDZN logo on two lines'],['hz2',16/9,'Turn the Z, get the N']],[['hz3',16/9,'Two blocks, one round corner each'],['hz4',16/9,'H, E and D cut from the same square']]]],
feyro:['logos','Feyro','After Effects tool','The star in the logo is a keyframe.','Logo and identity, 2026.',
['Feyro is a motion tool that lives inside After Effects, so the logo had to come from the thing animators look at all day.',
'On the f the star sits up top in blue, like the light around it. After the full name it lands at the end, turns warm and becomes the full stop.',
'Every move ends on a keyframe, and so does the name. The same star builds the pattern and the app icon.'],
[[['fe1',4/3,'The feyro logo on blue light']],[['fe2',1.556,'The f icon and the full name'],['fe4',4/3,'Pattern made of stars']]]],
sidequest:['logos','Sidequest','My design page','A magnifying glass for a page about looking closer at design.','Identity and motion, 2026.',
['A lowercase q already looks like a magnifying glass. The bowl becomes the lens and the tail becomes the handle.',
'The word side sits inside the lens, and a fisheye bends the letters so they swell toward you.',
'It gave me a rule for motion too. Wherever the lens moves, it points at something worth a closer look.'],
[[['side',4/3]],[['sq2',.8,'The plain logo beside the magnified one'],['sq3',.8,'How the logo is measured']]]],
k:['logos','KoiAmor','Wellness retreats','A K made of three leaves. One rises, one opens, one settles.','Logo mark, 2026.',
['The brand is about slowing down, so the mark had to come from something that grows.',
'I drew it in pencil first, then followed the same curves as a vector.',
'It needs only one colour, so it works on a brochure cover, a sign or a small icon.'],
[[['kk1',1,'Pencil sketch of the three-leaf K'],['plate:kk2.svg:#1F3A2F',1,'The finished K in white on green']]]],
google:['social','Google’s Full-Stack AI Ecosystem','Case study','Every Google AI tool on one map, sorted by what you want to do.','Instagram carousel, 2026.',
['Google has AI tools for coding, agents, research, design, video and models. The carousel had to show all of them without feeling like homework.',
'One category per slide. Frosted glass cards on a soft Google-colour gradient, three tools to a row, one line on what each tool does.',
'Every slide reads in a second and looks the same, so it feels like one clean product people want to keep.'],
[[['goo1',1,'Google’s Full-Stack AI Ecosystem cover'],['goo2',1,'Coding tools slide'],['goo5',1,'Design tools slide']]]],
posting:['social','Stop sh*tposting','Sidequest','One object, one line and one loud colour per slide. Made for my own design page.'],
free:['social','The Free Life','KoiAmor','A series about slowing down. Big serif titles laid into the photograph.'],
happy:['social','You Don’t Need to Be Happy Today','KoiAmor','Script letters over the mountains, then one thought per photograph.'],
notice:['social','Things You Notice','KoiAmor','Small moments from a retreat, one per slide.'],
five:['social','5 Things I Learned','KoiAmor','Short lessons about slowing down, each on its own forest photograph.'],
skills:['social','Five Claude Skills','Sidequest','One skill per slide, with the name big enough to read in the feed.']
};
// home page rows: project, file, ratio
const home=[[['skydive','skydive',16/9]],[['swarnaabh','sw1',1],['aurelia','au1',1.403]],[['songs','songs',16/9]],[['hzedzn','hz1',16/9],['google','goo1',1]],[['mira','cooking',16/9]],[['free','free1',.8],['feyro','fe1',4/3]],[['pip','pip',16/9]]];
const wins=[['H','mark','w-H.jpg'],['Z','feyro','w-Z.jpg'],['E','swarnaabh','w-E.jpg'],['D','skydive','w-sky'],['Z','songs','w-songs'],['N','mira','w-N.jpg']];

const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const films=new Set(['skydive','songs','cooking','pip','hzlogo','side','w-sky','w-songs']);
const from={skydive:.9,songs:5.6,cooking:4.8,side:.6};
const film=f=>`<video src="v/${f}.mp4" data-f="${from[f]||0}" poster="i/${f}.jpg" muted playsinline preload="none"></video>`;
const where=f=>{for(const k in G){const i=G[k][2].indexOf(f);if(i>=0)return[k,i]}};
const med=([f,r,a=''])=>{
 if(films.has(f))return`<div class="m" style="--r:${r}">${film(f)}</div>`;
 if(f.startsWith('plate:')){const[,s,c]=f.split(':');return`<div class="m plate" style="--r:${r};background:${c}"><img src="i/${s}" alt="${a}"></div>`}
 const w=where(f),img=`<img src="i/${f}.jpg" alt="${a}" loading="lazy">`;
 return w?`<button class="m" style="--r:${r}" data-g="${w[0]}" data-i="${w[1]}" aria-label="Open ${G[w[0]][0]}, ${a}">${img}</button>`:`<div class="m" style="--r:${r}">${img}</div>`;
};
const row=r=>{const j=r[0]==='join',x=j?r.slice(1):r;return`<div class="row${j?' join':''}${x.length>2?' three':''}">${x.map(m=>`<div style="--r:${m[1]}">${med(m)}</div>`).join('')}</div>`};
const caseText=(id,p)=>{
 const f=p[6].flat().find(m=>['skydive','songs','cooking','pip','hzlogo'].includes(m[0]));
 const more=f?`<button class="link" data-s="1">Play with sound</button>`:G[id]?`<button class="link" data-g="${id}" data-i="0">${p[0]==='social'?'Open the whole carousel':id==='koiamor'?'Open the pages':'Open the whole brochure'}</button>`:'';
 return`<div class="case"><header><h2>${p[1]}</h2><p>${p[3]}<small>${p[4]}</small>${more}</p></header>${['The idea','What I did','Why it works'].map((h,i)=>`<div><h3>${h}</h3><p>${p[5][i]}</p></div>`).join('')}</div>`};
const study=(id,p)=>`<article id="${id}">${row(p[6][0])}${caseText(id,p)}${id==='google'?'<div class="num"><p><b>40x</b><span>more impressions</span></p><p><b>100,000</b><span>views on the carousel</span></p></div>':''}${p[6].slice(1).map(row).join('')}</article>`;
const cap=p=>`<div class="cap"><h2>${p[1]}</h2><p>${p[3]}</p></div>`;
const index=ids=>`<ul class="list">${ids.map(i=>`<li><a href="#${i}"><b>${P[i][1]}</b><span>${P[i][2]}</span></a></li>`).join('')}</ul>`;
const mark=w=>w.map(([c,i,f])=>`<a href="#${i}" aria-label="${P[i][1]}" data-n="${i}" style="clip-path:url(#l${c})">${f.includes('.')?`<img src="i/${f}" alt="">`:film(f)}</a>`).join('');

$('menu').innerHTML=Object.entries(V).map(([k,v])=>`<a href="#${k}">${k==='contact'?'Contact':v[0]}</a>`).join('');
$('mark').innerHTML=mark(wins);$('mark2').innerHTML=mark(wins);
$('mark').addEventListener('pointerover',e=>{const a=e.target.closest('a');if(a)$('now').innerHTML=P[a.dataset.n][1]+`<span>${P[a.dataset.n][2]}</span>`});
$('mark').addEventListener('pointerleave',()=>$('now').textContent='');

const hush=v=>{v.muted=true;v.controls=false;const b=v.closest('article')?.querySelector('[data-s]');if(b)b.textContent='Play with sound'};
const seen=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on){if(!still)v.play().catch(()=>{})}else{v.pause();if(!v.muted)hush(v)}}),{rootMargin:'80px'});
// silent films skip their blank openings; with sound they play from the top
const start=v=>{v.currentTime=+v.dataset.f};
document.addEventListener('loadeddata',e=>{const v=e.target;if(v.muted&&v.currentTime<+v.dataset.f)start(v)},true);
document.addEventListener('ended',e=>{const v=e.target;if(!v.muted)hush(v);start(v);if(!still)v.play().catch(()=>{})},true);
let cur;
const show=v=>{
 if(v===cur)return;cur=v;
 const h=v==='work',c=v==='contact',ids=Object.keys(P).filter(i=>P[i][0]===v);
 $('hero').style.display=h?'':'none';$('top').hidden=h;$('top').textContent=V[v][0];$('say2').hidden=c;
 $('intro').hidden=c;$('intro').style.display=c?'none':'';
 if(!c)$('intro').innerHTML=`<div><h2>${V[v][1]}</h2><p>${V[v][2]}</p></div>${index(h?home.flat().map(x=>x[0]):ids)}`;
 $('list').innerHTML=h?home.map(r=>`<article><div class="row cards">${r.map(([i,f,a])=>`<a href="#${i}" style="--r:${a}"><div class="m" style="--r:${a}">${films.has(f)?film(f):`<img src="i/${f}.jpg" alt="" loading="lazy">`}</div>${cap(P[i])}</a>`).join('')}</div></article>`).join('')
 :c?`<div id="talk"><div><h2>Tell me what you are launching, when you need it and where people will see it.</h2><a class="mail" href="mailto:ronitseauta@gmail.com">ronitseauta@gmail.com</a></div>
<div><h3>Find me here</h3><ul class="list"><li><a rel="noopener" href="https://www.behance.net/hzedzn"><b>Behance</b><span>behance.net/hzedzn</span></a></li><li><a rel="noopener" href="https://www.linkedin.com/in/ronit-seauta-"><b>LinkedIn</b><span>Ronit Seauta</span></a></li><li><a rel="noopener" href="https://www.instagram.com/hzedzn"><b>Instagram</b><span>@hzedzn</span></a></li></ul></div>
<div><h3>What I can make for you</h3><ul class="list"><li><a href="#motion"><b>Motion</b><span>Launch films and logo animation</span></a></li><li><a href="#brochures"><b>Brochures</b><span>Print-ready, with layered files</span></a></li><li><a href="#logos"><b>Logos</b><span>Vectors for every size</span></a></li><li><a href="#social"><b>Social</b><span>Carousels for Instagram and LinkedIn</span></a></li></ul></div></div>`
 :ids.filter(i=>P[i][6]).map(i=>study(i,P[i])).join('')+(v==='social'?`<article class="covers">${ids.filter(i=>!P[i][6]).map(i=>`<div id="${i}"><button class="m" style="--r:.8" data-g="${i}" data-i="0" aria-label="Open ${G[i][0]}"><img src="i/${G[i][2][0]}.jpg" alt="" loading="lazy"></button>${cap(P[i])}<button class="link" data-g="${i}" data-i="0">Open the carousel</button></div>`).join('')}</article>`:'');
 document.querySelectorAll('#menu a').forEach(a=>a.classList.toggle('on',a.hash==='#'+v));
 seen.disconnect();document.querySelectorAll('video').forEach(x=>seen.observe(x));
};
const go=()=>{
 const h=location.hash.slice(1);
 if($('box').open)$('box').close();
 if(Object.hasOwn(V,h)){show(h);scrollTo({top:0,behavior:'instant'})}
 else if(Object.hasOwn(P,h)){show(P[h][0]);requestAnimationFrame(()=>$(h)?.scrollIntoView({behavior:'instant'}))}
 else if(!h||!cur){show('work');scrollTo({top:0,behavior:'instant'})}
};
addEventListener('hashchange',go);

// viewer
const box=$('box'),tr=$('track');
const at=()=>{const m=tr.scrollLeft+tr.clientWidth/2;let b=0,d=1e9;[...tr.children].forEach((c,i)=>{const x=Math.abs(c.offsetLeft-tr.offsetLeft+c.offsetWidth/2-m);if(x<d){d=x;b=i}});return b};
const to=(i,b='smooth')=>{const c=tr.children[Math.max(0,Math.min(tr.children.length-1,i))];tr.scrollTo({left:c.offsetLeft-tr.offsetLeft+c.offsetWidth/2-tr.clientWidth/2,behavior:still?'auto':b})};
const ends=()=>{$('pv').disabled=at()===0;$('nx').disabled=at()===tr.children.length-1};
const open=(g,i)=>{const[t,r,f]=G[g];$('bt').textContent=t;tr.style.setProperty('--r',r);tr.innerHTML=f.map((x,n)=>`<div><img src="i/${x}.jpg" alt="${t}, page ${n+1}"></div>`).join('');box.showModal();to(i,'instant');ends();tr.focus({preventScroll:true})};
tr.addEventListener('scroll',ends,{passive:true});
$('pv').onclick=()=>to(at()-1);$('nx').onclick=()=>to(at()+1);$('bx').onclick=()=>box.close();
box.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();to(at()+(e.key==='ArrowRight'?1:-1))}});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash){e.preventDefault();go();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.g)open(b.dataset.g,+b.dataset.i);
 else if(b.dataset.s){const v=b.closest('article').querySelector('video');if(v.muted){document.querySelectorAll('video').forEach(x=>{if(!x.muted)hush(x)});v.muted=false;v.controls=true;v.currentTime=0;v.play().catch(()=>{});b.textContent='Turn the sound off';v.closest('.m').scrollIntoView({block:'center'})}else hush(v)}
});
go();
}
