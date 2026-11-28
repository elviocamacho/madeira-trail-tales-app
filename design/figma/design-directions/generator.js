const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const T=(x,y,s,z,f,fam='Inter',w=400,a='start',op=1,ls=0)=>`<text x="${x}" y="${y}" font-family="${fam}" font-weight="${w}" font-size="${z}" fill="${f}" fill-opacity="${op}" letter-spacing="${ls}" text-anchor="${a}">${E(s)}</text>`;
const R=(x,y,w,h,r,f,op=1,st=null,sw=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" fill-opacity="${op}"${st?` stroke="${st}" stroke-width="${sw}"`:''}/>`;
const C=(x,y,r,f,op=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" fill-opacity="${op}"/>`;
const TH=[
 {id:'A',name:'A · Atlantic Bold',bg:'#0b1f3a',fg:'#ffffff',acc:'#c6f432',pri:'#c6f432',onPri:'#0b1f3a',card:'#16345f',cst:null,disp:'Inter',dw:900,sc:['#3fb6ff','#1d6fd1','#0e3f86'],sea:'#0e2c55',land:'#1d6fd1',r:28,nav:'#081830'},
 {id:'B',name:'B · Laurel Fresh',bg:'#f6f4ef',fg:'#13261f',acc:'#ff6b4a',pri:'#1f6f50',onPri:'#ffffff',card:'#ffffff',cst:'#e2ded5',disp:'Inter',dw:700,sc:['#bfe3cf','#5fae86','#1f6f50'],sea:'#d4e9ec',land:'#8cc4a3',r:24,nav:'#ffffff'},
 {id:'C',name:'C · Volcanic Editorial',bg:'#121212',fg:'#f1e6d6',acc:'#ff5a1f',pri:'#ff5a1f',onPri:'#121212',card:'#1f1d1b',cst:'#2e2a27',disp:'Fraunces',dw:700,sc:['#ff9a5a','#ff5a1f','#7a1f0a'],sea:'#1c1a19',land:'#3a2a22',r:6,nav:'#0b0b0b'}];
const scene=(x,y,w,h,c,r)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c[0]}"/>${C(x+w*.78,y+h*.3,Math.min(h*.12,40),'#ffffff',.85)}<path d="M${x} ${y+h-r} L${x} ${y+h*.62} L${x+w*.28} ${y+h*.34} L${x+w*.5} ${y+h*.55} L${x+w*.72} ${y+h*.28} L${x+w} ${y+h*.6} L${x+w} ${y+h-r}Z" fill="${c[1]}"/><path d="M${x} ${y+h*.8} Q${x+w*.5} ${y+h*.62} ${x+w} ${y+h*.82} L${x+w} ${y+h-r} Q${x+w} ${y+h} ${x+w-r} ${y+h} L${x+r} ${y+h} Q${x} ${y+h} ${x} ${y+h-r}Z" fill="${c[2]}"/></g>`;
function phone(t,x,y,title,body){const B=t.id==='B';
 let s=`<g id="${E(t.id+' · '+title)}">`+T(x,y-18,title,18,'#111111','Inter',800)+R(x-8,y-8,406,860,50,'#000000')+R(x,y,390,844,44,t.bg);
 s+=body(x,y)+T(x+28,y+40,'9:41',15,t.fg,'Inter',700)+R(x+300,y+30,60,12,6,t.fg,.5);
 return s+'</g>';}
function nav(t,x,y,act){let s=R(x,y+760,390,84,0,t.nav,1)+R(x,y+760,390,1,0,t.fg,.12);
 ['Map','Trails','Album','How'].forEach((n,i)=>{const cx=x+49+i*97,on=i===act;
  s+=(on?R(cx-26,y+772,52,30,15,t.pri,t.id==='B'?.14:1):'')+R(cx-9,y+779,18,16,4,on?(t.id==='B'?t.pri:t.onPri):t.fg,on?1:.45)+T(cx,y+822,n,12,t.fg,'Inter',on?800:600,'middle',on?1:.6);});
 return s;}
const tc=t=>t.fg;
const chip=(t,x,y,txt,on,w)=>R(x,y,w,34,17,on?t.pri:t.fg,on?1:.1)+T(x+w/2,y+22,txt,13,on?t.onPri:t.fg,'Inter',700,'middle');
const card=(t,x,y,w,h,r)=>R(x,y,w,h,r,t.card,1,t.cst,t.cst?1:0);
const H=(t,x,y,s,z)=>T(x,y,s,z,t.fg,t.disp,t.dw,'start',1,t.disp==='Inter'?-0.8:-0.3);
function screens(t){const B=t.id==='B';return [
 ['1 · Map',(x,y)=>{let s=R(x,y,390,844,44,t.sea);
  s+=`<path d="M${x+40} ${y+330} Q${x+80} ${y+250} ${x+190} ${y+260} T${x+350} ${y+300} Q${x+370} ${y+360} ${x+290} ${y+390} T${x+120} ${y+400} Q${x+30} ${y+390} ${x+40} ${y+330}Z" fill="${t.land}"/>`;
  s+=`<path d="M${x+300} ${y+150} q20 -18 44 -6 q10 20 -14 28 q-24 4 -30 -22z" fill="${t.land}"/>`;
  s+=`<path d="M${x+90} ${y+340} Q${x+150} ${y+290} ${x+210} ${y+320} T${x+320} ${y+330}" stroke="${t.pri}" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/>`;
  [[x+90,y+340,1],[x+165,y+305,0],[x+230,y+328,0],[x+320,y+330,1],[x+322,y+160,0]].forEach(([a,b,o])=>{s+=C(a,b,9,o?t.pri:t.bg)+`<circle cx="${a}" cy="${b}" r="9" fill="none" stroke="${o?t.bg:t.pri}" stroke-width="3"/>`;});
  s+=R(x+20,y+64,150,40,20,t.bg,.92)+T(x+38,y+90,'TRAIL TALES',13,t.fg,'Inter',800,'start',1,1.5)+R(x+290,y+64,80,40,20,t.pri)+T(x+330,y+90,'★ 13',15,t.onPri,'Inter',800,'middle');
  s+=card(t,x+16,y+470,358,270,t.r)+T(x+36,y+505,'TRAIL ALBUM · MADEIRA',12,t.fg,'Inter',800,'start',.6,1.5)+H(t,x+36,y+545,'Walk the island.',30)+T(x+36,y+580,'Fill your album.',30,t.acc,t.disp,t.dw,'start',1,-0.8);
  s+=T(x+36,y+612,'The quieter the place, the more it’s worth.',14,t.fg,'Inter',500,'start',.75);
  [['41','trails'],['123','stickers'],['3','Porto Santo']].forEach(([n,l],i)=>{s+=T(x+36+i*100,y+650,n,22,t.fg,'Inter',800)+T(x+36+i*100,y+668,l,12,t.fg,'Inter',600,'start',.6);});
  s+=R(x+36,y+684,318,40,20,t.pri)+T(x+195,y+710,'See all trails',15,t.onPri,'Inter',800,'middle');
  return s+nav(t,x,y,0);}],
 ['2 · Trails',(x,y)=>{let s=T(x+24,y+92,'ALBUMS · MADEIRA & PORTO SANTO',11,t.fg,'Inter',800,'start',.6,1.5)+H(t,x+24,y+130,'Choose your trail',30);
  s+=R(x+24,y+148,342,42,21,t.fg,.08)+T(x+48,y+175,'⌕  Search trail or place',14,t.fg,'Inter',500,'start',.55);
  [['All',52],['Quiet',66],['Porto Santo',104],['Secret',70]].reduce((xx,[l,w],i)=>{s+=chip(t,xx,y+202,l,i===0,w);return xx+w+8;},x+24);
  [['Vereda do Chão dos Louros','PR 22 · 1.9 km · 6 stickers','Hidden','2/6'],['Vereda da Ribeira da Janela','PR 15 · 2.7 km · 5 stickers','Hidden','0/5'],['Pico do Castelo','PS PR 2 · 3.2 km · 4 stickers','Secret','0/4']].forEach(([n,m,tier,p],i)=>{const cy=y+252+i*168;
   s+=card(t,x+24,cy,342,156,t.r*.7)+scene(x+32,cy+8,110,140,t.sc,t.r*.5)+T(x+156,cy+34,n.length>22?n.slice(0,21)+'…':n,15,t.fg,'Inter',800)+T(x+156,cy+56,m,12,t.fg,'Inter',600,'start',.65);
   s+=R(x+156,cy+70,tier==='Secret'?70:66,24,12,tier==='Secret'?t.acc:t.fg,tier==='Secret'?1:.1)+T(x+156+(tier==='Secret'?35:33),cy+87,tier,12,tier==='Secret'?t.onPri:t.fg,'Inter',800,'middle');
   s+=R(x+156,cy+122,160,6,3,t.fg,.12)+R(x+156,cy+122,i===0?54:4,6,3,t.pri)+T(x+352,cy+130,p,12,t.fg,'Inter',800,'end');});
  return s+nav(t,x,y,1);}],
 ['3 · Trail album',(x,y)=>{let s=T(x+24,y+82,'‹ Trails',14,t.fg,'Inter',700,'start',.7)+H(t,x+24,y+122,'Laurel & Lava',32)+T(x+24,y+148,'PR 22 · Chão dos Louros · 1.9 km',14,t.fg,'Inter',600,'start',.65);
  s+=scene(x+24,y+164,342,160,t.sc,t.r)+R(x+24,y+338,342,10,5,t.fg,.12)+R(x+24,y+338,137,10,5,t.pri)+T(x+24,y+370,'2 of 5 chapters · 8 pts',14,t.fg,'Inter',700,'start',.8);
  ['The Plateau of Laurels','Madeira Mahogany','Where the Pilgrims Rest','890,000 Years of Lava'].forEach((nm,i)=>{const cx=x+24+(i%2)*176,cy=y+386+Math.floor(i/2)*186,own=i<2;
   s+=card(t,cx,cy,166,176,t.r*.6)+(own?scene(cx+8,cy+8,150,96,t.sc,t.r*.45):R(cx+8,cy+8,150,96,t.r*.45,t.fg,.07,t.fg,1));
   s+=T(cx+12,cy+124,'H'+(i+1),11,t.fg,'Inter',800,'start',.55)+T(cx+12,cy+144,nm.length<20?nm:nm.slice(0,18)+'…',14,t.fg,'Inter',700)+T(cx+12,cy+164,own?'Collected ✓':'+5 pts',12,own?(B?t.pri:t.acc):t.fg,'Inter',800,'start',own?1:.6);});
  return s+nav(t,x,y,1);}],
 ['4 · Chapter',(x,y)=>{let s=`<clipPath id="cp${t.id}4"><rect x="${x}" y="${y}" width="390" height="844" rx="44"/></clipPath><g clip-path="url(#cp${t.id}4)">`+scene(x,y,390,360,t.sc,0)+'</g>';
  s+=C(x+42,y+80,20,t.bg,.9)+T(x+42,y+87,'‹',20,t.fg,'Inter',800,'middle');
  s+=card(t,x,y+330,390,514,t.r)+R(x+24,y+356,186,28,14,t.acc)+T(x+117,y+375,'CHAPTER 1 · HIDDEN · 5 PTS',11,t.onPri,'Inter',800,'middle',1,.5);
  s+=H(t,x+24,y+422,'The Plateau of Laurels',28)+T(x+24,y+446,'Chão dos Louros forest park · start of PR 22',13,t.fg,'Inter',600,'start',.6);
  ['Laurel berries were once boiled and pressed','in cloth bags; the oil lit rural homes. In 1651','the Count of Vimioso got the sole right to','sell and export them.'].forEach((l,i)=>{s+=T(x+24,y+482+i*22,l,15,t.fg,'Inter',400,'start',.88);});
  s+=R(x+24,y+580,342,62,t.r*.5,t.fg,.06)+C(x+52,y+611,14,t.pri)+T(x+76,y+606,'Unlocks within 150 m',14,t.fg,'Inter',800)+T(x+76,y+626,'GPS · Park entrance (estimate)',12,t.fg,'Inter',600,'start',.6);
  s+=R(x+24,y+652,342,62,t.r*.5,t.fg,.06)+C(x+52,y+683,14,t.acc)+T(x+76,y+678,'Filter: Laurel lamp',14,t.fg,'Inter',800)+T(x+76,y+698,'A laurel crown and a glowing oil lamp',12,t.fg,'Inter',600,'start',.6);
  s+=R(x+24,y+736,342,56,28,t.pri)+T(x+195,y+770,'Open the camera',17,t.onPri,'Inter',800,'middle');
  return s;}],
 ['5 · Camera',(x,y)=>{let s=R(x,y,390,844,44,'#0a0a0a')+`<defs><radialGradient id="gl${t.id}" cx=".62" cy=".62" r=".5"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".7"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient></defs>`;
  s+=R(x+12,y+90,366,520,t.r,'#2b3a33')+R(x+12,y+90,366,520,t.r,`url(#gl${t.id})`);
  s+=`<path d="M${x+110} ${y+610} Q${x+110} ${y+470} ${x+195} ${y+460} Q${x+280} ${y+470} ${x+280} ${y+610}Z" fill="#141c18"/>`+C(x+195,y+390,58,'#1b2520');
  for(let i=0;i<9;i++){const a=Math.PI*(1.05+i*0.11),lx=x+195+Math.cos(a)*62,ly=y+380+Math.sin(a)*48;s+=`<ellipse cx="${lx.toFixed(0)}" cy="${ly.toFixed(0)}" rx="8" ry="16" transform="rotate(${(a*180/Math.PI+90).toFixed(0)} ${lx.toFixed(0)} ${ly.toFixed(0)})" fill="#4f9a5a"/>`;}
  s+=`<path d="M${x+290} ${y+545} q0 22 34 22 t34 -22z" fill="#b5673a"/>`+`<path d="M${x+324} ${y+540} c-8 -12 0 -26 0 -32 6 8 9 18 0 32z" fill="#ffd27a"/>`;
  s+=R(x+24,y+104,150,34,17,'#000000',.55)+T(x+40,y+126,'PR 22 · Chapter 1',13,'#ffffff','Inter',700)+R(x+234,y+104,132,34,17,t.pri)+T(x+300,y+126,'✓ You’re here',13,t.onPri,'Inter',800,'middle');
  ['Lamp','Crown','Mist','Lava','Skewer'].forEach((n,i)=>{const cx=x+67+i*64,on=i===0;s+=C(cx,y+668,24,on?t.pri:'#ffffff',on?1:.15)+T(cx,y+712,n,11,'#ffffff','Inter',on?800:600,'middle',on?1:.6);});
  s+=C(x+195,y+780,36,'#ffffff')+`<circle cx="${x+195}" cy="${y+780}" r="44" fill="none" stroke="${t.pri}" stroke-width="4"/>`+T(x+40,y+785,'Photo',13,'#ffffff','Inter',600,'start',.7)+T(x+350,y+785,'Flip',13,'#ffffff','Inter',600,'end',.7);
  return s;}],
 ['6 · Sticker + share',(x,y)=>{let s=R(x+120,y+70,150,34,17,t.acc)+T(x+195,y+92,'+5 PTS',14,t.onPri,'Inter',800,'middle',1,1);
  s+=H(t,x+24,y+150,'Sticker collected!',30)+T(x+24,y+176,'The Plateau of Laurels joins your album.',14,t.fg,'Inter',500,'start',.75);
  s+=`<g transform="rotate(-4 ${x+195} ${y+400})">`+R(x+70,y+200,250,330,t.r*.6,B?'#ffffff':t.card,1,t.cst||'#000',1)+scene(x+82,y+212,226,230,t.sc,t.r*.45)+`<path d="M${x+150} ${y+442} Q${x+150} ${y+380} ${x+195} ${y+376} Q${x+240} ${y+380} ${x+240} ${y+442}Z" fill="#00000055"/>`+C(x+195,y+350,26,'#00000055')+T(x+86,y+470,'PR 22 · No. H1',11,t.fg,'Inter',800,'start',.6)+T(x+86,y+496,'The Plateau of Laurels',17,t.fg,t.disp,t.dw)+T(x+86,y+516,'28 Nov 2026 · Hidden',11,t.fg,'Inter',700,'start',.6)+R(x+130,y+192,130,22,3,t.acc,.85)+`</g>`;
  s+=R(x+24,y+580,342,54,27,t.pri)+T(x+195,y+613,'Share to Instagram story',16,t.onPri,'Inter',800,'middle');
  s+=R(x+24,y+644,166,50,25,t.fg,.08)+T(x+107,y+675,'WhatsApp',14,t.fg,'Inter',800,'middle')+R(x+200,y+644,166,50,25,t.fg,.08)+T(x+283,y+675,'Download',14,t.fg,'Inter',800,'middle');
  s+=T(x+195,y+730,'Back to the album',14,t.fg,'Inter',700,'middle',.7);
  return s;}],
 ['7 · My album',(x,y)=>{let s=T(x+24,y+92,'YOUR COLLECTION',11,t.fg,'Inter',800,'start',.6,1.5)+H(t,x+24,y+130,'My album',32);
  [['2','/ 130 stickers'],['13','points'],['0','albums done'],['0','secret']].forEach(([n,l],i)=>{const cx=x+24+(i%2)*176,cy=y+152+Math.floor(i/2)*96;s+=card(t,cx,cy,166,86,t.r*.6)+T(cx+16,cy+44,n,30,i===1?(B?t.pri:t.acc):t.fg,t.disp,t.dw)+T(cx+16,cy+68,l,13,t.fg,'Inter',700,'start',.65);});
  s+=card(t,x+24,y+352,342,150,t.r*.6)+T(x+40,y+382,'SHARED GOAL',11,t.fg,'Inter',800,'start',.6,1.5)+T(x+40,y+410,'New signposts for a quiet trail',17,t.fg,'Inter',800)+T(x+40,y+434,'Points you spend locally fund it.',13,t.fg,'Inter',500,'start',.7)+R(x+40,y+456,310,10,5,t.fg,.12)+R(x+40,y+456,62,10,5,t.acc)+T(x+40,y+488,'98 / 500 points',12,t.fg,'Inter',800,'start',.75);
  s+=T(x+24,y+540,'Recent stickers',16,t.fg,'Inter',800);
  [0,1,2].forEach(i=>{const cx=x+24+i*116;s+=`<g transform="rotate(${[-3,2,-1][i]} ${cx+52} ${y+630})">`+R(cx,y+556,106,140,t.r*.4,B?'#ffffff':t.card,1,t.cst||'#000',1)+(i<2?scene(cx+6,y+562,94,96,t.sc,t.r*.3):R(cx+6,y+562,94,96,t.r*.3,t.fg,.07,t.fg,1))+T(cx+8,y+682,['Plateau','Mahogany','Next…'][i],12,t.fg,'Inter',800)+`</g>`;});
  return s+nav(t,x,y,2);}]];}
function build(){let out='',Y=0;
 for(const t of TH){out+=T(0,Y+44,t.name,44,'#111111','Inter',800)+T(0,Y+80,'Full app flow · 7 screens',18,'#555555','Inter',600);
  screens(t).forEach(([title,body],i)=>{out+=phone(t,i*450+8,Y+140,title,body);});Y+=1080;}
 const W=7*450;return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Y}" viewBox="0 0 ${W} ${Y}"><rect width="${W}" height="${Y}" fill="#ffffff"/>${out}</svg>`;}
