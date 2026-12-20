{
const $=i=>document.getElementById(i),hero=$('inicio'),wide=()=>hero.clientWidth>820,side=()=>wide()||matchMedia('(min-width:560px) and (max-height:760px)').matches;
// ---------- Dados do catálogo. q = quartos separados (0 = studio/loft)
const U=[0,
{a:64,q:2,r:[['Living','30,30'],['Quarto 1','9,20'],['Quarto 2','9,20'],['Banheiros','2 de 2,88'],['Lavabo','1,45']],i:['a1a','a1b']},
{a:33,q:0,r:[['Integrado','25,60'],['Banheiro','2,88']],i:['a2a','a2b']},
{a:33,q:0,r:[['Integrado','25,60'],['Banheiro','2,88']],i:['a2a','a2b'],ref:1},
{a:33,q:0,r:[['Integrado','25,60'],['Banheiro','2,88']],i:['a2a','a2b'],ref:1},
{a:33,q:0,r:[['Integrado','25,60'],['Banheiro','2,88']],i:['a2a','a2b'],ref:1},
{a:65,q:2,r:[['Living','28,50'],['Quarto 1','13,30'],['Quarto 2','10,10'],['Banheiros','2 de 2,88'],['Lavabo','1,85']],i:['a6a','a6b','x1']},
{a:32,q:0,r:[['Integrado','27,50'],['Banheiro','2,88']],i:[]},
{a:51,q:2,r:[['Living','25,00'],['Quarto 1','9,30'],['Quarto 2','9,50'],['Banheiro','2,88']],i:['a8b','a8a','x2']},
{a:55,q:2,r:[['Living','24,75'],['Quarto 1','9,45'],['Quarto 2','8,40'],['Banheiros','2 de 2,88']],i:['a9a','a9b']},
{a:44,q:2,r:[['Living','17,50'],['Quarto 1','10,80'],['Quarto 2','7,30'],['Banheiro','2,88']],i:[]}];
const nn=n=>String(n).padStart(2,'0'),kind=n=>U[n].q?'2 quartos':'Studio';
const svg=s=>s; let floor=20,unit=0,P=null;

// ---------- Andares sobre a imagem oficial: 24 pavimentos tipo nas 23 fileiras do render
const row=f=>Math.round((32-f)*22/23);
const band=i=>{const l=268+53.9*i,c=157+60.3*i,r=284+53.6*i;return[[237,l-25],[437,c-28],[800,r-25],[800,r+25],[437,c+29],[237,l+25]].map(([x,y])=>(x+300)+','+(y+50)).join(' ')};
const rows={};for(let f=32;f>=9;f--)(rows[row(f)]=rows[row(f)]||[]).push(f);
$('fls').innerHTML=Object.entries(rows).map(([i,f])=>`<polygon points="${band(+i)}" data-f="${f[0]}" data-i="${i}"/>`).join('');
const cam=()=>{const w=hero.clientWidth,h=hero.clientHeight;let s,x,y;
 if(!floor||hero.classList.contains('h')){if(wide()){s=Math.max(h/2296,w*.6/2150);x=0;y=Math.min(0,(h-2296*s)*.3)}else{s=Math.max(w/1650,h*.6/2000);x=Math.min(0,w/2-825*s);y=44-60*s}}
 else{const cy=207+57*row(floor);if(wide()){s=Math.max(h/2296*1.9,.62);x=w*.19-815*s;y=h*.5-cy*s}else{s=.62;x=w/2-815*s;y=h*.2-cy*s}x=Math.min(0,x);y=Math.min(0,Math.max(h-2296*s,y))}
 $('cam').style.transform=`translate(${x}px,${y}px) scale(${s})`};
const mark=()=>{for(const p of $('fls').children)p.classList.toggle('on',!p.dataset.l&&!hero.classList.contains('h')&&+p.dataset.i===row(floor));$('fo').textContent=floor+'º';$('ft').textContent=floor+'º andar';$('fl').value=$('f2').value=floor};
const show=m=>{hero.classList.toggle('h',m==='h');$('lead').hidden=m!=='h';$('pF').hidden=m!=='f';$('stage').hidden=m!=='u';mark();cam()};
const pick=f=>{floor=f;show('f')};
$('fls').onclick=e=>{const p=e.target.closest('polygon');if(p)p.dataset.l?lazer():pick(+p.dataset.f)};
$('fl').oninput=e=>{$('fo').textContent=e.target.value+'º'};$('fl').onchange=e=>pick(+e.target.value);$('f2').oninput=e=>{floor=+e.target.value;mark();cam()};
$('bH').onclick=()=>show('h');$('brand').onclick=()=>show('h');$('bF').onclick=()=>show('f');
$('fls').insertAdjacentHTML('beforeend','<polygon class="lz" data-l="1" points="452,1512 737,1532 1185,1500 1185,1536 755,1566 452,1548"/>');
const ro=new ResizeObserver(cam);ro.observe(hero);show('h');

// ---------- Planta do andar e cartões
const ready=fetch('plantas.json').then(r=>r.json()).then(d=>{P=d;
 const ctr=q=>{const xs=q.map(a=>a[0]),ys=q.map(a=>a[1]);return[(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2]};
 const fix={7:[1600,560],8:[1400,330],9:[470,300]};
 $('tipo').innerHTML=`<svg viewBox="30 0 1850 1356" role="group" aria-label="Planta do andar com 10 apartamentos"><image href="img/tipo.webp" width="1900" height="1356"/>${d.map(p=>{const c=fix[p.n]||ctr(p.poly);return`<polygon points="${p.poly.map(a=>a.join()).join(' ')}" data-n="${p.n}" tabindex="0" role="button" aria-label="Apartamento ${p.n}, ${U[p.n].a} metros quadrados"/><g><circle cx="${c[0]}" cy="${c[1]}" r="44"/><text x="${c[0]}" y="${c[1]+16}">${nn(p.n)}</text></g>`}).join('')}<g transform="translate(1112 140)" aria-hidden="true"><circle r="62" style="fill:#141b29;stroke:#ffffff66;stroke-width:2"/><g transform="rotate(150)"><path d="M0,-52L13,0L0,-9L-13,0Z" fill="#ffc873"/><path d="M0,44L10,0L0,9L-10,0Z" fill="#ffffff77"/></g><text x="42" y="38" style="fill:#ffc873;font-size:30px">N</text></g></svg>`;
 const op=e=>{const p=e.target.closest('polygon');if(p&&(e.type==='click'||e.key==='Enter'||e.key===' ')){e.preventDefault();open(+p.dataset.n)}};$('tipo').onclick=op;$('tipo').onkeydown=op});
const cards=q=>$('cards').innerHTML=U.slice(1).map((u,i)=>[u,i+1]).filter(([u])=>q===''||u.q===+q).map(([u,n])=>`<button data-n="${n}"><i><img src="img/p${n}.webp" loading="lazy" alt="Planta do apartamento ${nn(n)}"></i><b><span style="all:unset">Apto ${nn(n)}</span><span style="all:unset">${u.a} m²</span></b><span>${u.q?`2 quartos, ${u.r[3][0]==='Banheiros'?2:1} ${u.r[3][0].toLowerCase()}${u.r[4]?' e lavabo':''}`:'Studio com 1 banheiro'}</span></button>`).join('');cards('');
$('flt').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of $('flt').children)x.setAttribute('aria-pressed',x===b);cards(b.dataset.q)};
$('cards').onclick=e=>{const b=e.target.closest('button');if(b){hero.scrollIntoView();open(+b.dataset.n)}};

// ---------- Apartamento
const size=()=>{const b=$('pL').hidden?$('pU'):$('pL');$('shot').style.height=side()?'':hero.clientHeight-b.offsetHeight+4+'px'};
const cap={a1a:'Cozinha',a1b:'Living',a2a:'Ambiente integrado',a2b:'Cama e cozinha',a6a:'Living',a6b:'Cozinha',x1:'Suíte',a8a:'Living e cozinha',a8b:'Living',x2:'Quarto',a9a:'Jantar',a9b:'Living'};
// ---------- Sol: orientação pelas ruas do mapa e pelas imagens do catálogo. Na planta: baixo 30°, esquerda 120°, cima 210°, direita 300°
const SOL={lat:-27.1626,lon:-48.564,est:{ver:-23.44,equ:0,inv:23.44}},FC={N:['Norte',30],L:['Leste',120],S:['Sul',210],O:['Oeste',300]};
const I1={N:'ambiente integrado'},JN=[0,{N:'living',L:'living e quartos'},I1,I1,I1,I1,{N:'living e quarto 2',O:'quarto 1'},{O:'ambiente integrado'},{S:'living e quarto 1',O:'quarto 2'},{S:'living e quartos'},{L:'living e quarto 2',S:'quarto 1'}];
let sunOn=false,est='inv';
const astro=(e,h)=>{const R=Math.PI/180,f=SOL.lat*R,d=SOL.est[e]*R,H=(h+(SOL.lon+45)/15-12)*15*R;return{alt:Math.asin(Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(H)),az:Math.atan2(-Math.cos(d)*Math.sin(H),Math.sin(d)*Math.cos(f)-Math.cos(d)*Math.cos(H)*Math.sin(f))}};
const bate=(s,g)=>s.alt>.035&&Math.cos(s.alt)*Math.cos(s.az-g*Math.PI/180)>.12;
const hm=t=>{const m=Math.round(t*60);return Math.floor(m/60)+'h'+(m%60?nn(m%60):'')};
const faixa=(e,g)=>{let a=0,b=0;for(let t=4.5;t<=20;t+=1/12)if(bate(astro(e,t),g)){a=a||t;b=t}const r=t=>hm(Math.round(t*2)/2);return b-a<.5?'quase sem sol direto':r(a)+' às '+r(b)};
const vet=s=>{const R=Math.PI/180,c=Math.cos(s.alt);return[c*Math.cos(s.az-300*R),Math.sin(s.alt),c*Math.cos(s.az-30*R)]};
const sunUI=()=>{const t=+$('sh').value,s=astro(est,t),f=JN[unit];if(!f)return s;$('so').textContent=hm(t);for(const b of $('se').children)b.setAttribute('aria-pressed',b.dataset.e===est);
 const q=Object.keys(f).filter(k=>bate(s,FC[k][1]));$('st').textContent=s.alt<=0?'O sol está abaixo do horizonte.':q.length?'Sol agora: '+[...new Set(q.flatMap(k=>f[k].split(' e ')))].join(', ').replace(/, ([^,]*)$/,' e $1')+'.':'Sem sol direto nas janelas agora.';
 $('sf').innerHTML=Object.keys(f).map(k=>`<div><dt>${FC[k][0]}: ${f[k]}</dt><dd>${faixa(est,FC[k][1])}</dd></div>`).join('');return s};
const sunGo=()=>{if(!S||!S.p||S.L)return;const l=S.l,g=S.g;g.userData.cast.visible=sunOn;if(sunOn){const s=sunUI(),v=vet(s),c=l.shadow.camera,k=Math.max(0,Math.min(1,s.alt/.17));l.position.set(v[0]*18,Math.max(.2,v[1]*18),v[2]*18);Object.assign(c,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});c.updateProjectionMatrix();l.intensity=1.5*k;l.color.set('#ff9d4d').lerp(new THREE.Color('#fff1d6'),Math.min(1,s.alt/.6));S.hm.intensity=s.alt<=0?.3:.46}else{light(8,1);l.intensity=.62;l.color.set('#fff0dc');S.hm.intensity=.72}S.R.shadowMap.needsUpdate=true;draw()};
const dial=()=>{const c=Math.cos(S.th),n=Math.sin(S.th),P2=(x,z)=>[x*c-z*n,x*n+z*c],R=Math.PI/180,A=(az,r)=>P2(Math.cos(az-300*R)*r,Math.cos(az-30*R)*r),f=a=>a.map(x=>x.toFixed(1)).join(),sk=s=>A(s.az,40*(1-s.alt/(Math.PI/2)));
 let p='';for(let t=4.5;t<=20;t+=.25){const s=astro(est,t);if(s.alt>=0)p+=(p?'L':'M')+f(sk(s))}const s=astro(est,+$('sh').value),o=s.alt>0?sk(s):0;
 $('dial').innerHTML=`<circle r="58" fill="#0a0f1acc"/><circle r="40" fill="none" stroke="#ffffff55"/><path d="${p}" fill="none" stroke="#ffc873" stroke-width="1.6" stroke-dasharray="3 3"/>`+[['N',0],['L',90],['S',180],['O',270]].map(([a,z])=>{const q=A(z*R,50);return`<text x="${q[0].toFixed(1)}" y="${q[1].toFixed(1)}"${a==='N'?' style="fill:#ffc873"':''}>${a}</text>`}).join('')+(o?`<path d="M0,0L${f(o)}" stroke="#ffc873" stroke-width="1"/><circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="6.5" fill="#ffc873"/>`:'')+'<circle r="2.5" fill="#fff"/>'};
$('se').onclick=e=>{const b=e.target.closest('button');if(b){est=b.dataset.e;sunGo()}};$('sh').oninput=sunGo;
const view=v=>{const k=v==='sol'?'':v;sunOn=v==='sol';$('pU').classList.toggle('s',sunOn);$('ur').hidden=sunOn;$('sol').hidden=$('sn').hidden=!sunOn;$('un').hidden=sunOn;$('dial').toggleAttribute('hidden',!sunOn);if(sunOn)sunUI();$('shot').hidden=!k;if(k){$('shot').src=`img/${k}.webp`;$('shot').alt=(cap[k]||'Imagem')+' ilustrativa'}size();for(const b of $('th').children)b.setAttribute('aria-pressed',b.dataset.k===v);if(S)fit();sunGo()};
const panel=l=>{$('pU').hidden=l;$('pL').hidden=$('pins').hidden=!l};
const open=n=>{const ks=sunOn;unit=n;panel(false);const u=U[n];hero.classList.remove('h');show('u');$('ut').textContent='Apartamento '+nn(n);$('um').textContent=`${u.a} m², ${kind(n).toLowerCase()}`;
 $('ur').innerHTML=u.r.map(([a,b])=>`<li><span>${a}</span><b>${b} m²</b></li>`).join('');
 $('th').innerHTML=`<button data-k="" aria-pressed="true">Planta 3D</button><button data-k="sol" class="sb" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg>Ver o sol</button>`+u.i.map(k=>`<button data-k="${k}" aria-pressed="false"><img src="img/${k}.webp" alt="${cap[k]}"></button>`).join('');
 $('un').textContent=u.ref?'Imagens do apto 02, que tem a mesma metragem.':u.i.length?'Imagens ilustrativas do catálogo.':'O catálogo não traz imagens internas deste apartamento.';
 view('');$('wait').hidden=false;ready.then(()=>{D3(n);$('wait').hidden=true;view(ks?'sol':'')}).catch(e=>{console.error(e);$('wait').textContent='A planta 3D não abriu neste aparelho.';view('');$('shot').src=`img/p${n}.webp`;$('shot').style.objectFit='contain';$('shot').hidden=false})};
$('th').onclick=e=>{const b=e.target.closest('button');if(b)view(b.dataset.k)};$('bN').onclick=()=>open(unit%10+1);

// ---------- 3D: planta oficial no piso e paredes levantadas a partir dela (1 unidade = 1 m)
let S=null;const D3=n=>{const T=THREE;if(!S){const R=new T.WebGLRenderer({canvas:$('cv'),antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.3,900);const hl=new T.HemisphereLight('#ffffff','#b9b4ac',.72);sc.add(hl);const l=new T.DirectionalLight('#fff0dc',.62);l.position.set(-7,12,5);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:30});l.shadow.bias=-.0008;l.shadow.normalBias=.02;l.shadow.radius=3;sc.add(l);
  S={R,sc,cam,l,hm:hl,g:null,ty:.3,tg:new T.Vector3(),th:-.5,ph:.72,r:20,c:{},pend:0,tex:new T.TextureLoader()};
  const ro2=new ResizeObserver(()=>{fit();draw()});ro2.observe($('cv'));
  let d=null;$('cv').onpointerdown=e=>{d=[e.clientX,e.clientY];$('cv').setPointerCapture(e.pointerId)};$('cv').onpointermove=e=>{if(!d)return;S.an=0;S.tw=null;S.th-=(e.clientX-d[0])*.008;S.ph=Math.min(1.25,Math.max(.05,S.ph-(e.clientY-d[1])*.006));d=[e.clientX,e.clientY];draw()};$('cv').onpointerup=$('cv').onpointercancel=()=>d=null;
  $('cv').addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();S.z=Math.min(1.4,Math.max(.45,S.z*(1+e.deltaY*.004)));draw()},{passive:false})}
 if(S.g)S.sc.remove(S.g);const p=P[n-1];if(!S.c[n]){const g=new T.Group(),H=1.15,top=new T.MeshStandardMaterial({color:'#3d3d3f',roughness:.8}),side=new T.MeshStandardMaterial({color:'#f3efe8',roughness:.9});
  const tx=S.tex.load(`img/p${n}.webp`,()=>draw());tx.encoding=T.sRGBEncoding;tx.anisotropy=8;const f=new T.Mesh(new T.PlaneGeometry(p.w,p.h),new T.MeshStandardMaterial({map:tx,transparent:true,alphaTest:.5,roughness:.9}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;g.add(f);
  const pt=a=>new T.Vector2(a[0]-p.w/2,p.h/2-a[1]);p.walls.forEach(w=>{const s=new T.Shape(w[0].map(pt));w.slice(1).forEach(h=>s.holes.push(new T.Path(h.map(pt))));const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:H,bevelEnabled:false}),[top,side]);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=true;g.add(m)});
  // só para a sombra: paredes até o teto, laje e vizinhos, para o sol entrar apenas pelas janelas
  const cs=new T.Group(),inv=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide}),CH=2.6,put=G=>{const m=new T.Mesh(G,inv);m.castShadow=true;cs.add(m);return m};
  p.walls.forEach(w=>{const s=new T.Shape(w[0].map(pt));w.slice(1).forEach(h=>s.holes.push(new T.Path(h.map(pt))));put(new T.ExtrudeGeometry(s,{depth:CH,bevelEnabled:false})).rotation.x=-Math.PI/2});
  const xs=p.poly.map(a=>a[0]),ys=p.poly.map(a=>a[1]),x0=Math.min(...xs),y0=Math.min(...ys),sx=p.w/(Math.max(...xs)-x0),sy=p.h/(Math.max(...ys)-y0),q=p.poly.map(a=>[(a[0]-x0)*sx,(a[1]-y0)*sy]);
  const tc=put(new T.ExtrudeGeometry(new T.Shape(q.map(pt)),{depth:.15,bevelEnabled:false}));tc.rotation.x=-Math.PI/2;tc.position.y=CH;
  p.poly.forEach((a,i)=>{const j=(i+1)%q.length,b=p.poly[j],vt=Math.abs(a[0]-b[0])<Math.abs(a[1]-b[1]),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(vt?(mx<=65||mx>=1815):(my<=100||my>=1330))return;const A=q[i],B=q[j],m=put(new T.BoxGeometry(Math.abs(A[0]-B[0])+.12,CH,Math.abs(A[1]-B[1])+.12));m.position.set((A[0]+B[0])/2-p.w/2,CH/2,(A[1]+B[1])/2-p.h/2)});
  cs.visible=false;g.add(cs);g.userData.cast=cs;S.c[n]=g}
 S.g=S.c[n];S.sc.add(S.g);S.p=p;S.L=null;S.tw=null;S.tg.set(0,.3,0);light(8,1);S.z=1;S.R.shadowMap.needsUpdate=true;S.ph=.72;S.th=-.5;fit();
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){S.an=performance.now();S.ph=.06;S.th=0}draw()};
const light=(b,k)=>{const l=S.l,c=l.shadow.camera;l.position.set(-7*k,12*k,5*k);Object.assign(c,{left:-b,right:b,top:b,bottom:-b,near:1,far:30*k});c.updateProjectionMatrix()};
const fit=()=>{const c=$('cv'),w=c.clientWidth,h=c.clientHeight;if(!w||!S||!S.p)return;S.R.setSize(w,h,false);S.w=w;S.h=h;S.cam.aspect=w/h;
 const b=S.L?$('pL'):$('pU'),fw=side()?w-b.offsetWidth-60:w,fh=side()?h-80:h-b.offsetHeight-70,d=Math.hypot(S.p.w,S.p.h),t=Math.tan(17*Math.PI/180);S.r=Math.max((S.p.h*.92+1.6)/(2*t)*h/fh,(S.p.w*.88+S.p.h*.48+.6)/(2*t)*h/fw)*(side()?1.1:1.02);
 S.cam.setViewOffset(w,h,side()?(w-fw)/2:0,side()?(S.L?0:34):(h-fh)/2-60,w,h);S.cam.updateProjectionMatrix();if(S.L){S.rd=S.r*.98;S.rb=94/(2*t)*h/fh;size()}};
const draw=()=>{if(S&&!S.pend)S.pend=requestAnimationFrame(t=>{S.pend=0;if(!S.w)return;if(S.tw){const w=S.tw,k=Math.min(1,Math.max(0,(t-w.t0)/w.ms)),e=k<.5?4*k*k*k:1-(-2*k+2)**3/2;for(const q of ['lift','th','ph','rr'])S[q]=w.a[q]+(w.z[q]-w.a[q])*e;S.tg.lerpVectors(w.a.tg,w.z.tg,e);if(k<1)draw();else S.tw=null}
 if(S.an){const k=Math.min(1,Math.max(0,(t-S.an)/1600)),e=1-(1-k)**3;S.ph=.06+.66*e;S.th=-.5*e;if(k<1)draw();else S.an=0}
 const r=(S.L?S.rr:S.r)*S.z,g=S.tg;S.cam.position.set(g.x+r*Math.sin(S.ph)*Math.sin(S.th),g.y+r*Math.cos(S.ph),g.z+r*Math.sin(S.ph)*Math.cos(S.th));S.cam.lookAt(g);if(S.L)S.L.up();if(sunOn)dial();S.R.render(S.sc,S.cam);if(S.L)pins()})};

// ---------- Lazer em 3D: planta oficial, móveis elevados e torre com a fachada do catálogo
const LZ=['Piscina adulto','Deck externo','Piscina infantil','Pet place','Quadra poliesportiva','Coworking','Área gourmet','Salão de festas I','Praça de fogo','Salão de festas II','Brinquedoteca','Sala de jogos','Salão de festas III','Lavanderia','Smart market','Academia'];
const LF={1:'piscina',2:'piscina',4:'l2',5:'l3',8:'salao',10:'salao',13:'salao',11:'brinq',12:'jogos',16:'l1'};let sel=0,LD=null;
$('lc').innerHTML=LZ.map((n,i)=>`<button data-i="${i+1}" aria-pressed="false">${i+1}. ${n}</button>`).join('');$('pins').innerHTML=LZ.map((n,i)=>`<button data-i="${i+1}" aria-label="${n}">${i+1}</button>`).join('');
const build=d=>{const T=THREE,g=new T.Group(),tw=new T.Group(),X=x=>x-d.w/2,Z=z=>z-d.h/2,M=(c,o={})=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.85,...o});
 const ld=n=>{const t=S.tex.load(`img/${n}.webp`,()=>draw());t.encoding=T.sRGBEncoding;t.anisotropy=8;return t},plan=M('#fff',{map:ld('lazer')});
 const add=(G,m,x,y,z,o=g,c=true)=>{const q=new T.Mesh(G,m);q.position.set(x,y,z);q.castShadow=c;q.receiveShadow=true;o.add(q);return q};
 const uv=(G,dx=0,dz=0)=>{const p=G.attributes.position,u=G.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+dx)/d.w,1-(p.getZ(i)+dz)/d.h);return G};
 const flat=(pts,holes=[])=>{const s=new T.Shape(pts.map(a=>new T.Vector2(a[0],-a[1])));holes.forEach(h=>s.holes.push(new T.Path(h.map(a=>new T.Vector2(a[0],-a[1])))));const G=new T.ShapeGeometry(s);G.rotateX(-Math.PI/2);return uv(G)};
 const ox=X(0),oz=Z(0);add(flat([[0,0],[d.w,0],[d.w,d.h],[0,d.h]],d.pool),plan,ox,0,oz,g,false);
 const wat=M('#39c3dc',{transparent:true,opacity:.42,roughness:.08,metalness:.1}),tile=M('#2f9fc0');
 d.pool.forEach(q=>{add(flat(q),plan,ox,-.75,oz,g,false);add(flat(q),wat,ox,-.1,oz,g,false);q.forEach((a,i)=>{const b=q[(i+1)%q.length];add(new T.BoxGeometry(Math.abs(b[0]-a[0])+.08,.75,Math.abs(b[1]-a[1])+.08),tile,X((a[0]+b[0])/2),-.385,Z((a[1]+b[1])/2),g,false)})});
 const top=M('#3d3d3f'),side=M('#f3efe8'),wm=[side,side,top,side,side,side],box=(a,h,m,y=0,c=true)=>add(new T.BoxGeometry(a[2]-a[0],h,a[3]-a[1]),m,X((a[0]+a[2])/2),y+h/2,Z((a[1]+a[3])/2),g,c);
 d.wall.forEach(a=>box(a,1.5,wm));const gl=M('#a9d8de',{transparent:true,opacity:.3,roughness:.1,depthWrite:false}),fr=M('#33383c');d.glass.forEach(a=>{box(a,1.5,gl,0,false);box(a,.06,fr,1.5,false);box(a,.08,fr,0,false)});d.rail.forEach(a=>box(a,.85,side));d.hedge.forEach(a=>box(a,a[4],M('#4f7a3a')));
 // móveis: o topo recebe o próprio desenho da planta
 const body=M('#dcd5ca'),leg=M('#6b5a48'),lid=(a,h)=>{if(h===.76){box(a,.06,body,h-.06);for(const x of [a[0]+.1,a[2]-.16])for(const z of [a[1]+.1,a[3]-.16])box([x,z,x+.06,z+.06],h-.06,leg)}else box(a,h,body);const G=new T.PlaneGeometry(a[2]-a[0],a[3]-a[1]);G.rotateX(-Math.PI/2);const cx=(a[0]+a[2])/2,cz=(a[1]+a[3])/2;uv(G,cx,cz);add(G,plan,X(cx),h+.012,Z(cz),g,false)};d.box.forEach(a=>lid(a,a[4]));
 d.quad.forEach(q=>{const s=new T.Shape(q.map(a=>new T.Vector2(a[0],-a[1])));const e=add(new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:false}),body,ox,0,oz);e.rotation.x=-Math.PI/2;add(flat(q),plan,ox,.512,oz,g,false)});
 d.cyl.forEach(([x,z,r,h])=>{add(new T.CylinderGeometry(.06,.2,h,12),fr,X(x),h/2,Z(z));add(new T.CylinderGeometry(r,r,.07,36),body,X(x),h-.035,Z(z));const G=new T.CircleGeometry(r,36);G.rotateX(-Math.PI/2);uv(G,x,z);add(G,plan,X(x),h+.012,Z(z),g,false)});
 const sail=M('#f4eee2',{side:T.DoubleSide,flatShading:true});d.sun.forEach(([x,z,r])=>{add(new T.ConeGeometry(r*1.05,.55,6,1,true),sail,X(x),2.45,Z(z));add(new T.CylinderGeometry(.035,.035,2.6,8),fr,X(x),1.3,Z(z));add(new T.CylinderGeometry(.55,.55,.05,24),M('#b98d52'),X(x),.74,Z(z))});
 const gr=[M('#4e7d3c',{flatShading:true}),M('#6a9a4a',{flatShading:true})];d.bush.forEach(([x,z,r],i)=>{for(let k=0;k<5;k++)add(new T.IcosahedronGeometry(r*(.62-.06*k),1),gr[(i+k)%2],X(x)+Math.cos(k*2.4)*r*.4,.35+k*.2,Z(z)+Math.sin(k*2.4)*r*.4)});
 const tr=M('#9c7f58');d.palm.forEach(([x,z],i)=>{const h=2.5+(i%3)*.45;add(new T.CylinderGeometry(.07,.12,h,8),tr,X(x),h/2,Z(z));for(let k=0;k<9;k++){const L=new T.SphereGeometry(1,7,5);L.scale(.75,.05,.15);L.translate(.68,0,0);L.rotateZ(-.45+(k%3)*.28);L.rotateY(k*.7+i);add(L,gr[k%2],X(x),h,Z(z))}});
 d.tread.forEach(a=>box(a,1.25,fr));const n=d.net;[n[1],n[3]].forEach(z=>add(new T.CylinderGeometry(.05,.05,2.3,8),fr,X(n[0]),1.15,Z(z)));box(n,.9,M('#fff',{transparent:true,opacity:.5}),1.4,false);
 // base do prédio
 const H=18.9,cream=M('#e6e0d6'),dk=M('#38383a'),mur=M('#fff',{map:ld('mural')});add(new T.BoxGeometry(d.w,H,d.h),[cream,dk,dk,dk,mur,cream],0,-H/2-.8,0);box([0,0,.12,d.h],.8,dk,-.8);box([0,d.h-.06,d.w,d.h+.02],.8,cream,-.8);box([d.w-.06,0,d.w+.02,d.h],.8,cream,-.8);box([0,-.02,d.w,.06],.8,cream,-.8);
 const c=document.createElement('canvas');c.width=c.height=512;const k=c.getContext('2d'),q=k.createRadialGradient(256,256,60,256,256,256);q.addColorStop(0,'#3d4658');q.addColorStop(.55,'#2a3140');q.addColorStop(1,'#2a314000');k.fillStyle=q;k.fillRect(0,0,512,512);const gm=new T.Mesh(new T.PlaneGeometry(150,150),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));gm.rotation.x=-Math.PI/2;gm.position.y=-H-.82;g.add(gm);
 // torre
 const [x0,z0,x1,z1]=d.tower,HT=62,sc=document.createElement('canvas');sc.width=256;sc.height=1488;const y=sc.getContext('2d');y.fillStyle='#eae6df';y.fillRect(0,0,256,1488);for(let f=0;f<24;f++)for(const a of [26,96,178]){y.fillStyle='#39424b';y.fillRect(a,f*62+20,a===96?54:40,24);y.fillStyle='#8c9aa6';y.fillRect(a+3,f*62+23,(a===96?54:40)/2-4,18)}const st=new T.CanvasTexture(sc);st.encoding=T.sRGBEncoding;
 const ms=[M('#fff',{map:st}),M('#fff',{map:st}),M('#4b4c50'),M('#4b4c50'),M('#fff',{map:ld('torre')}),cream.clone()];ms.forEach(m=>m.transparent=true);const t=add(new T.BoxGeometry(x1-x0-.5,HT,z1-z0-.5),ms,X((x0+x1)/2),HT/2+.05,Z((z0+z1)/2),tw);g.add(tw);
 const pv=d.pin.map(a=>new T.Vector3(X(a[0]),.9,Z(a[1])));return{g,pv,up:()=>{const e=S.lift;tw.position.y=e*16;const o=Math.max(0,1-e*1.25);ms.forEach(m=>{m.opacity=o;m.depthWrite=o>.5});tw.visible=o>.01;const cs=e<.5;if(t.castShadow!==cs){t.castShadow=cs;S.R.shadowMap.needsUpdate=true}}}};
const pins=()=>{const v=S.L.v||(S.L.v=new THREE.Vector3()),on=S.lift>.95&&$('shot').hidden;$('pins').hidden=!on;if(on)S.L.pv.forEach((p,i)=>{v.copy(p).project(S.cam);$('pins').children[i].style.transform=`translate(${(v.x+1)/2*S.w}px,${(1-v.y)/2*S.h}px)`})};
const fly=(z,ms=1700)=>{const a={lift:S.lift,th:S.th,ph:S.ph,rr:S.rr,tg:S.tg.clone()};if(matchMedia('(prefers-reduced-motion:reduce)').matches)ms=1;S.tw={a,z,ms,t0:performance.now()};S.z=1;draw()};
const V3=(x,y,z)=>new THREE.Vector3(x,y,z),vB=()=>({lift:0,th:.5,ph:1.27,rr:S.rb,tg:V3(0,21,0)}),vD=()=>({lift:1,th:.42,ph:.74,rr:S.rd,tg:V3(0,0,0)});
const spot=i=>{sel=i;for(const b of [...$('lc').children,...$('pins').children])b.setAttribute('aria-pressed',+b.dataset.i===i);$('lm').textContent=i?LZ[i-1]:'16 ambientes sobre a garagem';$('lF').hidden=!LF[i];$('lF').textContent='Ver a imagem';$('lP').textContent='Ver no prédio';
 $('ln').textContent=!i?'Toque em um número para se aproximar.':LF[i]==='salao'?'O catálogo mostra um salão, sem dizer qual dos três.':LF[i]?'Móveis e imagens ilustrativos.':'Sem imagem deste ambiente no catálogo.';view('');if(i){const b=$('lc').children[i-1];$('lc').scrollTo({left:b.offsetLeft-$('lc').clientWidth/2+b.offsetWidth/2})}fit();
 if(i){const p=S.L.pv[i-1];fly({lift:1,th:i<6||i===9?.2:.42,ph:.82,rr:S.rd*.4,tg:V3(p.x,.2,p.z)})}else fly(vD())};
const lazer=()=>{unit=0;sel=0;hero.classList.remove('h');show('u');panel(true);view('');$('wait').hidden=false;
 (LD||(LD=Promise.all([ready,fetch('lazer.json').then(r=>r.json())]))).then(([,d])=>{if(!S)D3(1);if(S.g)S.sc.remove(S.g);if(!S.lz)S.lz=build(d);S.L=S.lz;S.g=S.lz.g;S.sc.add(S.g);S.p={w:d.w,h:d.h};S.an=0;light(38,4.2);S.R.shadowMap.needsUpdate=true;$('wait').hidden=true;S.lift=0;fit();const b=vB();Object.assign(S,{th:b.th-.9,ph:b.ph,rr:b.rr,z:1});S.tg.copy(b.tg);spot(0);fly(vB(),1500);S.go=setTimeout(()=>{if(S.L&&!sel)fly(vD(),2400)},1700)}).catch(e=>{console.error(e);$('wait').textContent='O lazer em 3D não abriu neste aparelho.'})};
$('lc').onclick=$('pins').onclick=e=>{const b=e.target.closest('button');if(b){clearTimeout(S.go);spot(+b.dataset.i)}};
$('lP').onclick=()=>{clearTimeout(S.go);if(S.lift>.5){spot(0);fly(vB(),2000);$('lP').textContent='Abrir o lazer'}else spot(0)};
$('lF').onclick=()=>{const o=$('shot').hidden;view(o?LF[sel]:'');$('lF').textContent=o?'Voltar ao 3D':'Ver a imagem';draw()};
$('lH').onclick=()=>{clearTimeout(S&&S.go);show('h')};$('bL').onclick=lazer;$('bL2').onclick=()=>{hero.scrollIntoView();lazer()};

// ---------- Galerias e pendências
const G={gf:[['dia','Esquina, de dia'],['frente','Frente para a Rua Luíz Scaburi'],['anoitecer','Vista aérea ao anoitecer'],['fundos','Fundos, com o mar ao horizonte']],gl:[['piscina','Piscina e deck'],['salao','Salão de festas'],['l1','Academia'],['l2','Pet place'],['l3','Quadra de areia'],['jogos','Sala de jogos'],['brinq','Brinquedoteca']]};
for(const k in G){$(k).innerHTML=G[k].map(([s,c])=>`<figure><img src="img/${s}.webp" loading="lazy" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('');$(k).onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();step(k,d)}}}
const step=(k,d)=>{const g=$(k);g.scrollBy({left:d*(g.children[0].offsetWidth+12),behavior:'smooth'})};
document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>step(b.dataset.g,+b.dataset.d));
// Link direto: #apto06 abre o apartamento, #apto06-sol ja abre com o sol ligado
const ir=()=>{const m=/^#apto(\d{1,2})(-sol)?$/.exec(location.hash);if(m&&U[+m[1]]){sunOn=!!m[2];hero.scrollIntoView();open(+m[1])}};addEventListener('hashchange',ir);ir();
}
