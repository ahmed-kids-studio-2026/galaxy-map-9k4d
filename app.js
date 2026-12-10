/* THE GALAXY - demo contacts map. All names, companies and cities below are fake. */
(function(){
'use strict';

/* ---------- fake data (40) ---------- */
var CAT = {
  linkedin:{c:'#7ff3ff', label:'LinkedIn'},
  work:{c:'#ffc38a', label:'عمل'},
  family:{c:'#ff8fc4', label:'عيلة'},
  service:{c:'#b79cff', label:'خدمة'},
  police:{c:'#7dffd0', label:'شرطة'},
  school:{c:'#8fb4ff', label:'دراسة'},
  mosque:{c:'#9dffb0', label:'مسجد'}
};
var D = [
 ['نور الدين شاكر',2013,9,'Muraqabat','مسقط','linkedin','مراقبات'],
 ['أمير حسن',2013,9,'LinkedIn','مسقط','linkedin','تأمين'],
 ['سلمى الجابري',2013,11,'Bank Muscat','مسقط','work','بنك'],
 ['خالد بن سعيد',2013,12,'Oman Oil','مسقط','work','مشتريات'],
 ['مروان أبو صخر',2014,2,'Zain','مسقط','linkedin','تسويق'],
 ['هند الهنائي',2014,3,'SQU','مسقط','school','جامعة'],
 ['يوسف عبد الرحمن',2014,6,'Police HQ','مسقط','police','ضابط'],
 ['منى فتحي',2014,8,'Vodafone','القاهرة','work','HR'],
 ['عمر الشامي',2015,1,'Careem','دبي','linkedin','منتج'],
 ['دينا مصطفى',2015,2,'Orange','القاهرة','work','شبكات'],
 ['أحمد الغيثي',2015,4,'Mazoon','مسقط','service','كهرباء'],
 ['ريم القاسمي',2015,7,'ADNOC','أبوظبي','work','هندسة'],
 ['سامي درويش',2016,1,'Talabat','دبي','linkedin','مبيعات'],
 ['لينا حداد',2016,3,'Byblos Bank','بيروت','work','قروض'],
 ['فهد المطيري',2016,5,'Zain','الكويت','linkedin','شبكات'],
 ['نهى سمير',2016,9,'AUC','القاهرة','school','بحث'],
 ['طارق بن راشد',2017,2,'QatarEnergy','الدوحة','work','مشتريات'],
 ['سارة الأنصاري',2017,2,'Qatar Airways','الدوحة','linkedin','خدمة عملاء'],
 ['محمد عوض',2017,4,'Ooredoo','الدوحة','work','شبكات'],
 ['أمل الكواري',2017,8,'Hamad Medical','الدوحة','service','تمريض'],
 ['زياد فهمي',2018,1,'Valeo','القاهرة','work','برمجة'],
 ['سلمى بن عمر',2018,3,'Riyadh Bank','الرياض','work','تحليل'],
 ['حسن الشرقاوي',2018,6,'Police HQ','القاهرة','police','ضابط'],
 ['مريم البلوشي',2018,10,'SQU','مسقط','mosque','داعية'],
 ['إسلام صابر',2019,2,'Microsoft','القاهرة','linkedin','سحابة'],
 ['عبدالله الحربي',2019,5,'STC','الرياض','work','شبكات'],
 ['نجلاء السالم',2019,7,'Sabic','الرياض','work','كيمياء'],
 ['كريم منصور',2019,11,'Amazon','دبي','linkedin','لوجستيك'],
 ['هدى الغامدي',2020,1,'King Faisal','الرياض','service','أشعة'],
 ['باسل النعيمي',2020,4,'Ashghal','الدوحة','work','مقاولات'],
 ['فاطمة الزدجالي',2020,6,'Ahli Bank','مسقط','work','بنك'],
 ['ياسر عبد الفتاح',2020,9,'Oracle','القاهرة','work','DBA'],
 ['شيماء رفعت',2021,2,'Cairo Uni','القاهرة','school','معيد'],
 ['وليد الشحي',2021,5,'RAFO','صلالة','service','إمداد'],
 ['رنا حجازي',2021,8,'Unilever','القاهرة','linkedin','تسويق'],
 ['سعود الكعبي',2022,1,'QNB','الدوحة','work','استثمار'],
 ['إيمان الحوسني',2022,6,'Oman Air','مسقط','work','طيران'],
 ['أيمن زكي',2023,3,'AWS','القاهرة','linkedin','حلول'],
 ['نورة الشمري',2024,4,'PIF','الرياض','work','تحليل'],
 ['زياد الشامسي',2025,2,'e&','دبي','work','تجارة']
];
var CONTACTS = D.map(function(r,i){
  var d=new Date(r[1],r[2]-1,1);
  var months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  return {id:i,name:r[0],year:r[1],month:r[2],monthName:months[r[2]-1],company:r[3],city:r[4],cat:r[5],tag:r[6],
          color:CAT[r[5]].c, catLabel:CAT[r[5]].label, srcLabel:r[5]==='linkedin'?'LinkedIn':CAT[r[5]].label};
});

/* ---------- galaxy layout: year clusters along two spiral arms ---------- */
var years = CONTACTS.map(function(c){return c.year;});
var Y0 = Math.min.apply(null,years), Y1 = Math.max.apply(null,years);
var CENTERS = {};
for(var y=Y0; y<=Y1; y++){
  var yi = y - Y0, arm = yi % 2;
  var ang = yi*0.58 + 0.35 + arm*Math.PI;
  var R   = 54 + yi*23;
  CENTERS[y] = {x:Math.cos(ang)*R, y:Math.sin(ang)*R*1.08, z:((yi*29)%11-5)*7, ang:ang, R:R};
}
CONTACTS.forEach(function(c,i){
  var ctr = CENTERS[c.year];
  var j = CONTACTS.filter(function(o,k){ return k<i && o.year===c.year; }).length; // index inside the year
  var a = j*2.39996 + c.month*0.22;
  var rr = 15 + (j%4)*11 + (c.month/12)*13;
  c.p = {
    x: ctr.x + Math.cos(a)*rr,
    y: ctr.y + Math.sin(a)*rr*1.08,
    z: ctr.z + ((j*71)%9-4)*6
  };
  c.ph = (i*2.399963);
  c.r  = 1.5 + ((i*13)%5)*0.34;
});
var CLUSTERS = {};
CONTACTS.forEach(function(c){
  var k = c.year + '-' + c.month;
  (CLUSTERS[k] = CLUSTERS[k] || {year:c.year, month:c.month, monthName:c.monthName, n:0, x:0,y:0,z:0}).n++;
  var cl = CLUSTERS[k]; cl.x+=c.p.x; cl.y+=c.p.y; cl.z+=c.p.z;
});
var CL = Object.keys(CLUSTERS).map(function(k){
  var c = CLUSTERS[k]; return {key:k,year:c.year,month:c.month,monthName:c.monthName,n:c.n,
    x:c.x/c.n,y:c.y/c.n,z:c.z/c.n, people:CONTACTS.filter(function(p){return p.year===c.year&&p.month===c.month;})};
});

/* ---------- canvas + camera ---------- */
var cv = document.getElementById('sky'), ctx = cv.getContext('2d');
var W=0,H=0,DPR=1;
var cam = {yaw:0.62, pitch:-0.16, zoom:1.45, tx:0,ty:-22,tz:0, vx:0,vy:0,vz:0,
           fyaw:0.62, fpitch:-0.16, fzoom:1.45, fx:0,fy:-22,fz:0, free:true};
var FOCAL = 640, BASE = 1600;
function resize(){
  DPR = Math.min(window.devicePixelRatio||1, 2.5);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  FOCAL = Math.max(W,H) * 0.82;
}
window.addEventListener('resize', resize);

var sinY=0,cosY=1,sinP=0,cosP=1;
function updateTrig(){ sinY=Math.sin(cam.yaw); cosY=Math.cos(cam.yaw); sinP=Math.sin(cam.pitch); cosP=Math.cos(cam.pitch); }
function project(x,y,z){
  x -= cam.tx; y -= cam.ty; z -= cam.tz;
  var x1 = x*cosY - z*sinY, z1 = x*sinY + z*cosY;
  var y2 = y*cosP - z1*sinP, z2 = y*sinP + z1*cosP;
  var zz = z2 + BASE/cam.zoom;
  if(zz < 12) return null;
  var s = FOCAL/zz;
  return {x: W/2 + x1*s, y: H*0.46 + y2*s, s: s, z: zz, depth: z2};
}

/* ---------- sprites ---------- */
var SPR = {};
function makeSprite(color){
  var S=96, c=document.createElement('canvas'); c.width=c.height=S;
  var g=c.getContext('2d');
  var grd=g.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);
  grd.addColorStop(0,'rgba(255,255,255,1)');
  grd.addColorStop(.08,'rgba(255,255,255,.92)');
  grd.addColorStop(.20,color);
  grd.addColorStop(.40,hexA(color,.30));
  grd.addColorStop(.72,hexA(color,.06));
  grd.addColorStop(1,hexA(color,0));
  g.fillStyle=grd; g.beginPath(); g.arc(S/2,S/2,S/2,0,6.2832); g.fill();
  return c;
}
function hexA(h,a){ var n=parseInt(h.slice(1),16); return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'; }
Object.keys(CAT).forEach(function(k){ SPR[k]=makeSprite(CAT[k].c); });

/* dust: along the spiral arms + halo */
var DUST=[];
var PAL=['#7ff3ff','#ffc38a','#ff8fc4','#b79cff','#8fb4ff','#7dffd0'];
for(var i=0;i<1600;i++){
  var yi=Math.random()*(Y1-Y0+1), arm=Math.floor(yi)%2;
  var ang=yi*0.58+0.35+arm*Math.PI+(Math.random()-0.5)*0.30;
  var R=54+yi*23+(Math.random()-0.5)*70;
  DUST.push({x:Math.cos(ang)*R, y:Math.sin(ang)*R*1.08+(Math.random()-0.5)*26, z:(Math.random()-0.5)*70,
             s:Math.random()*2.2+0.5, p:Math.random()*6.2832, c:PAL[i%PAL.length],
             a:0.30+Math.random()*0.55});
}
var PUFFS=[];
for(var i=0;i<16;i++){
  var yi2=Math.random()*(Y1-Y0+1), arm2=Math.floor(yi2)%2;
  var ang2=yi2*0.58+0.35+arm2*Math.PI+(Math.random()-0.5)*0.22;
  var R2=54+yi2*23+(Math.random()-0.5)*30;
  PUFFS.push({x:Math.cos(ang2)*R2, y:Math.sin(ang2)*R2*1.08, z:(Math.random()-0.5)*40,
    r:40+Math.random()*60, c:['#4f7dff','#8f5cff','#2f9fd8','#c76aa8'][i%4], a:0.10+Math.random()*0.10});
}
for(var i=0;i<520;i++){
  var a2=Math.random()*6.2832, r2=90+Math.pow(Math.random(),.42)*2300;
  DUST.push({x:Math.cos(a2)*r2,y:(Math.random()-.5)*1500,z:Math.sin(a2)*r2,
             s:Math.random()*1.6+.35,p:Math.random()*6.2832,
             c:(i%5===0?'#ffd9b0':(i%7===0?'#bcd4ff':'#e8f2ff')),
             a:0.06+Math.random()*0.30});
}

/* arm ribbons: soft glowing bands that make the spiral read */
var RIBBON=[];
for(var arm3=0;arm3<2;arm3++){
  for(var k=0;k<=46;k++){
    var tt2=k/46, yy2=tt2*(Y1-Y0+1);
    var ang3=yy2*0.58+0.35+arm3*Math.PI;
    var R3=54+yy2*23;
    RIBBON.push({x:Math.cos(ang3)*R3, y:Math.sin(ang3)*R3*1.08, z:0,
      r:26+tt2*34, a:0.055*(1-tt2*0.55), c:tt2<0.45?'#ff9d5c':(tt2<0.8?'#8f7dff':'#4fa8ff')});
  }
}

/* ---------- state ---------- */
var state = {filter:null, query:'', focus:null, dim:1, t:0};
var matchSet = null;

/* ---------- helpers ---------- */
function ar(n){ return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];}); }
function ease(a,b,t){ return a+(b-a)*t; }
function isMatch(c){
  if(matchSet) return matchSet.has(c.id);
  return true;
}
function computeMatches(){
  var q = state.query.trim();
  if(!q && !state.filter){ matchSet=null; return null; }
  var s = q.toLowerCase();
  matchSet = new Set();
  CONTACTS.forEach(function(c){
    var okF = true;
    if(state.filter){
      var f=state.filter;
      if(f.type==='year') okF = c.year===f.value;
      else if(f.type==='company') okF = c.company===f.value;
      else if(f.type==='city') okF = c.city===f.value;
    }
    var okQ = true;
    if(s){
      var hay = (c.name+' '+c.company+' '+c.city+' '+c.tag+' '+c.catLabel+' '+c.year).toLowerCase();
      okQ = hay.indexOf(s)>=0 || (s==='قطر' && c.city==='الدوحة') || (s==='مصر' && c.city==='القاهرة');
    }
    if(okF && okQ) matchSet.add(c.id);
  });
  return matchSet;
}
function setStatus(txt,on){
  var el=document.getElementById('status');
  el.textContent = txt||'';
  el.classList.toggle('on', !!txt);
}
function toast(txt,ms){
  var el=document.getElementById('toast');
  el.textContent=txt; el.classList.add('on');
  clearTimeout(toast._t); toast._t=setTimeout(function(){el.classList.remove('on');}, ms||2200);
}

/* ---------- camera ---------- */
function flyTo(x,y,z,zoom){
  cam.fx=x; cam.fy=y; cam.fz=z; cam.fzoom=zoom; cam.free=false;
}
function fitPeople(list){
  if(!list.length) return;
  var x=0,y=0,z=0;
  list.forEach(function(c){ x+=c.p.x; y+=c.p.y; z+=c.p.z; });
  x/=list.length; y/=list.length; z/=list.length;
  var spread=0;
  list.forEach(function(c){ spread=Math.max(spread, Math.hypot(c.p.x-x,c.p.y-y,c.p.z-z)); });
  var zz2 = (Math.min(W,H)*0.40) * BASE / (Math.max(50,spread) * FOCAL);
  flyTo(x,y,z, Math.max(0.82, Math.min(2.4, zz2)));
}
function resetView(){
  state.filter=null; state.query=''; matchSet=null;
  document.getElementById('q').value='';
  document.querySelectorAll('.chip.on').forEach(function(c){c.classList.remove('on');});
  cam.fx=0; cam.fy=-22; cam.fz=0; cam.fzoom=1.45; cam.free=false;
  setStatus('');
}

/* ---------- render ---------- */
var last=0;
function frame(ts){
  var dt = Math.min(0.05, (ts-last)/1000 || 0.016); last=ts;
  state.t += dt;
  updateTrig();

  /* camera easing */
  var k = 1 - Math.pow(0.0015, dt);
  cam.yaw   = ease(cam.yaw,   cam.fyaw,   k);
  cam.pitch = ease(cam.pitch, cam.fpitch, k);
  cam.zoom  = ease(cam.zoom,  cam.fzoom,  k);
  cam.tx    = ease(cam.tx,    cam.fx,     k);
  cam.ty    = ease(cam.ty,    cam.fy,     k);
  cam.tz    = ease(cam.tz,    cam.fz,     k);
  if(cam.free && !drag.active) cam.fyaw += dt*0.035;
  if(cam.free && Math.abs(cam.yaw-cam.fyaw)>0.001) cam.fyaw = cam.yaw;
  if(cam.free && Math.abs(cam.pitch-cam.fpitch)>0.001) cam.fpitch = cam.pitch;

  /* background */
  ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#04060f'; ctx.fillRect(0,0,W,H);
  var g1=ctx.createRadialGradient(W*0.72,H*0.20,0,W*0.72,H*0.20,Math.max(W,H)*0.78);
  g1.addColorStop(0,'rgba(30,58,120,.55)'); g1.addColorStop(.55,'rgba(18,26,62,.28)'); g1.addColorStop(1,'rgba(4,6,15,0)');
  ctx.fillStyle=g1; ctx.fillRect(0,0,W,H);
  var g2=ctx.createRadialGradient(W*0.18,H*0.72,0,W*0.18,H*0.72,Math.max(W,H)*0.6);
  g2.addColorStop(0,'rgba(96,32,96,.42)'); g2.addColorStop(1,'rgba(4,6,15,0)');
  ctx.fillStyle=g2; ctx.fillRect(0,0,W,H);

  ctx.globalCompositeOperation='lighter';

  /* core glow */
  var core=project(0,0,0);
  if(core){
    var cg=ctx.createRadialGradient(core.x,core.y,0,core.x,core.y,Math.max(70,150*core.s/2));
    cg.addColorStop(0,'rgba(190,225,255,.34)'); cg.addColorStop(.35,'rgba(120,170,255,.14)'); cg.addColorStop(1,'rgba(80,120,220,0)');
    ctx.fillStyle=cg; ctx.beginPath(); ctx.arc(core.x,core.y,Math.max(70,150*core.s/2),0,6.2832); ctx.fill();
  }

  /* arm ribbons */
  for(var i=0;i<RIBBON.length;i++){
    var rb=RIBBON[i], rp=project(rb.x,rb.y,rb.z);
    if(!rp) continue;
    var rr2=rb.r*rp.s*1.9;
    var rg2=ctx.createRadialGradient(rp.x,rp.y,0,rp.x,rp.y,rr2);
    rg2.addColorStop(0,hexA(rb.c,rb.a)); rg2.addColorStop(.6,hexA(rb.c,rb.a*0.45)); rg2.addColorStop(1,hexA(rb.c,0));
    ctx.fillStyle=rg2; ctx.beginPath(); ctx.arc(rp.x,rp.y,rr2,0,6.2832); ctx.fill();
  }

  /* nebula puffs */
  for(var i=0;i<PUFFS.length;i++){
    var pf=PUFFS[i], pp=project(pf.x,pf.y,pf.z);
    if(!pp) continue;
    var pr=pf.r*pp.s;
    var pg=ctx.createRadialGradient(pp.x,pp.y,0,pp.x,pp.y,pr);
    pg.addColorStop(0,hexA(pf.c,pf.a)); pg.addColorStop(.55,hexA(pf.c,pf.a*0.45)); pg.addColorStop(1,hexA(pf.c,0));
    ctx.fillStyle=pg; ctx.beginPath(); ctx.arc(pp.x,pp.y,pr,0,6.2832); ctx.fill();
  }

  /* dust */
  for(var i=0;i<DUST.length;i++){
    var d=DUST[i], pd=project(d.x,d.y,d.z);
    if(!pd) continue;
    var a = d.a * Math.max(0, 1 - pd.z/4200) * (0.55+0.45*Math.sin(state.t*0.7+d.p));
    if(a<=0.012) continue;
    ctx.fillStyle=hexA(d.c,a.toFixed(3));
    var ds=Math.min(2.4, Math.max(0.8, d.s*pd.s*0.62));
    ctx.fillRect(pd.x, pd.y, ds, ds);
  }

  /* cluster rings + labels */
  CL.forEach(function(cl){
    if(cam.zoom>1.15) return;
    var pts=[], R=26;
    for(var a=0;a<6.2832;a+=0.42){
      var p=project(cl.x+Math.cos(a)*R, cl.y, cl.z+Math.sin(a)*R);
      if(p) pts.push(p);
    }
    if(pts.length>4){
      ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
      for(var j=1;j<pts.length;j++) ctx.lineTo(pts[j].x,pts[j].y);
      ctx.closePath();
      var cp=project(cl.x,cl.y,cl.z);
      var al = cp? Math.max(0, Math.min(.12, .12*(1-Math.abs(cp.depth)/620))) : 0;
      ctx.strokeStyle='rgba(140,190,255,'+al.toFixed(3)+')'; ctx.lineWidth=1; ctx.stroke();
    }
  });

  /* stars sorted far->near */
  var list = CONTACTS.map(function(c){ return {c:c, p:project(c.p.x,c.p.y,c.p.z)}; })
                     .filter(function(o){ return !!o.p; })
                     .sort(function(a,b){ return b.p.z-a.p.z; });
  list.forEach(function(o){
    var c=o.c, p=o.p, m=isMatch(c);
    var tw = 0.82 + 0.18*Math.sin(state.t*1.7 + c.ph);
    var size = Math.max(6, c.r*5.4*p.s);
    var alpha = (m?1:0.10) * tw * Math.min(1, 220/p.z + .35);
    if(alpha<=0.02) return;
    ctx.globalAlpha = Math.min(1,alpha);
    ctx.drawImage(SPR[c.cat], p.x-size, p.y-size, size*2, size*2);
    ctx.globalAlpha = 1;
    /* selected halo */
    if(state.focus===c.id){
      var rg = 26 + 4*Math.sin(state.t*3);
      var gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,rg*2);
      gr.addColorStop(0,'rgba(255,255,255,.0)'); gr.addColorStop(.62,hexA(c.color,.30)); gr.addColorStop(1,hexA(c.color,0));
      ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(p.x,p.y,rg*2,0,6.2832); ctx.fill();
      ctx.strokeStyle=hexA(c.color,.75); ctx.lineWidth=1.2;
      ctx.beginPath(); ctx.arc(p.x,p.y,rg,0,6.2832); ctx.stroke();
    }
    c._sx=p.x; c._sy=p.y; c._r=Math.max(16,size*0.9); c._a=alpha;
  });

  /* cluster labels on top when zoomed out */
  if(cam.zoom<2.2){
    ctx.globalCompositeOperation='source-over';
    CL.forEach(function(cl){
      if(cl.n<2) return;
      var p=project(cl.x,cl.y,cl.z); if(!p) return;
      var a = Math.max(0, Math.min(.8, .8*(1 - p.z/2600))) * (1 - Math.min(1,Math.max(0,(cam.zoom-1.5)/1.2)));
      if(a<0.05) return;
      var txt = cl.monthName+' '+ar(cl.year)+' · '+ar(cl.n)+' أشخاص';
      ctx.globalAlpha=a;
      ctx.font='500 10px -apple-system,"Noto Sans Arabic",system-ui,sans-serif';
      ctx.textAlign='center'; ctx.direction='rtl';
      var w=ctx.measureText(txt).width;
      ctx.fillStyle='rgba(10,16,32,.62)';
      roundRect(p.x-w/2-7, p.y-9, w+14, 18, 9); ctx.fill();
      ctx.strokeStyle='rgba(140,190,255,.16)'; ctx.lineWidth=1; ctx.stroke();
      ctx.fillStyle='rgba(190,215,245,.92)'; ctx.fillText(txt,p.x,p.y+3.4);
      ctx.globalAlpha=1;
    });
  }
  /* labels: collision-aware, fade with depth and zoom */
  ctx.globalCompositeOperation='source-over';
  var cands=[];
  list.forEach(function(o){
    var c=o.c,p=o.p,m=isMatch(c), isFocus=(state.focus===c.id);
    var near=Math.min(1,Math.max(0,(p.s-0.40)/0.30));
    var zoomIn=Math.min(1,Math.max(0,(cam.zoom-0.95)/0.55));
    var a=(m?1:0)*Math.max(near*0.92, zoomIn, isFocus?1:0);
    if(a<0.30 && !isFocus) return;
    cands.push({c:c,p:p,a:isFocus?1:Math.min(1,a),focus:isFocus});
  });
  cands.sort(function(a,b){ return (b.focus?1:0)-(a.focus?1:0) || a.p.z-b.p.z; });
  var boxes=[], drawn=0;
  cands.forEach(function(o){
    if(drawn>=7 && !o.focus && !(matchSet && isMatch(o.c))) return;
    var c=o.c, p=o.p;
    var fs=Math.max(9.5,Math.min(12.5,9.5+1.9*(p.s*0.4)));
    ctx.font='600 '+fs.toFixed(1)+'px -apple-system,"Noto Sans Arabic",system-ui,sans-serif';
    var w1=ctx.measureText(c.name).width;
    ctx.font='500 '+(fs-2.8).toFixed(1)+'px -apple-system,"Noto Sans Arabic",system-ui,sans-serif';
    var w2=ctx.measureText(c.tag+' · '+c.city).width;
    var w=Math.max(w1,w2)+16;
    var ty=p.y+Math.max(16, c.r*7*p.s*0.95+12);
    var bx=p.x-w/2, by=ty-fs-3, bh=fs*2+9;
    if(bx<8) bx=8;
    if(bx+w>W-8) bx=W-8-w;
    var hit=boxes.some(function(b){ return !(bx>b.x+b.w||bx+b.w<b.x||by>b.y+b.h||by+b.h<b.y); });
    if(hit && !o.focus) return;
    boxes.push({x:bx,y:by,w:w,h:bh});
    drawn++;
    ctx.globalAlpha=o.a;
    /* connector when the label had to move sideways */
    var cx=bx+w/2;
    if(Math.abs(cx-p.x)>6){
      ctx.strokeStyle=hexA(c.color,.28); ctx.lineWidth=1;
      ctx.beginPath(); ctx.moveTo(p.x,p.y+4); ctx.lineTo(cx,by+2); ctx.stroke();
    }
    ctx.fillStyle='rgba(6,10,22,.52)';
    roundRect(bx,by,w,bh,9); ctx.fill();
    ctx.strokeStyle=o.focus?hexA(c.color,.6):'rgba(140,190,255,.13)';
    ctx.lineWidth=1; ctx.stroke();
    ctx.textAlign='center'; ctx.direction='rtl';
    ctx.font='600 '+fs.toFixed(1)+'px -apple-system,"Noto Sans Arabic",system-ui,sans-serif';
    ctx.fillStyle='#eef5ff'; ctx.fillText(c.name, cx, ty-1);
    ctx.font='500 '+(fs-2.8).toFixed(1)+'px -apple-system,"Noto Sans Arabic",system-ui,sans-serif';
    ctx.fillStyle=hexA(c.color,.95);
    ctx.fillText(c.tag+' · '+c.city, cx, ty+fs-1.5);
    ctx.globalAlpha=1;
  });

  requestAnimationFrame(frame);
}
function roundRect(x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
}

/* ---------- gestures ---------- */
var drag = {active:false, x:0, y:0, moved:0, t:0};
var pointers = new Map();
var pinchDist = 0;
cv.addEventListener('pointerdown', function(e){
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===1){ drag.active=true; drag.x=e.clientX; drag.y=e.clientY; drag.moved=0; drag.t=performance.now(); }
  else if(pointers.size===2){
    var a=Array.from(pointers.values());
    pinchDist = Math.hypot(a[0].x-a[1].x, a[0].y-a[1].y);
  }
  cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove', function(e){
  if(!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size>=2){
    var a=Array.from(pointers.values());
    var d=Math.hypot(a[0].x-a[1].x, a[0].y-a[1].y);
    if(pinchDist){ cam.fzoom = Math.max(0.6, Math.min(3.4, cam.fzoom * (d/pinchDist))); }
    pinchDist=d; drag.moved=99; return;
  }
  if(!drag.active) return;
  var dx=e.clientX-drag.x, dy=e.clientY-drag.y;
  drag.moved += Math.abs(dx)+Math.abs(dy);
  cam.fyaw   = cam.yaw + dx*0.006;
  cam.fpitch = Math.max(-1.25, Math.min(1.25, cam.pitch + dy*0.005));
  cam.yaw = cam.fyaw; cam.pitch = cam.fpitch; cam.free=false;
  drag.x=e.clientX; drag.y=e.clientY;
});
function endPointer(e){
  pointers.delete(e.pointerId);
  if(pointers.size<2) pinchDist=0;
  if(pointers.size===0){
    drag.active=false;
    if(drag.moved<12 && performance.now()-drag.t<420) hitTest(e.clientX, e.clientY);
  }
}
cv.addEventListener('pointerup', endPointer);
cv.addEventListener('pointercancel', endPointer);
cv.addEventListener('wheel', function(e){
  e.preventDefault();
  cam.fzoom = Math.max(0.6, Math.min(3.4, cam.fzoom * (1 - e.deltaY*0.0012)));
}, {passive:false});

function hitTest(x,y){
  var best=null, bd=1e9;
  CONTACTS.forEach(function(c){
    if(!c._sx || !isMatch(c)) return;
    var d=Math.hypot(c._sx-x, c._sy-y);
    if(d < Math.max(26, c._r) && d<bd){ bd=d; best=c; }
  });
  if(best) selectContact(best);
}
function selectContact(c){
  state.focus = c.id;
  flyTo(c.p.x, c.p.y, c.p.z, Math.max(1.5, cam.fzoom));
  cam.fpitch = -0.34;
  document.getElementById('sub').textContent = c.company+' · '+c.city;
  var card=document.getElementById('card');
  document.getElementById('cdot').style.color=c.color;
  document.getElementById('cname').textContent=c.name;
  document.getElementById('cline1').textContent=c.company+' · '+c.city;
  document.getElementById('cline2').textContent=c.srcLabel+' · اتضاف '+c.monthName+' '+ar(c.year);
  card.classList.add('on');
  if(navigator.vibrate) navigator.vibrate(8);
}
function closeCard(){ document.getElementById('card').classList.remove('on'); state.focus=null; }
document.getElementById('cclose').addEventListener('click', closeCard);

/* ---------- filters ---------- */
function buildChips(){
  var box=document.getElementById('chips');
  box.innerHTML='';
  function add(label, type, value, count){
    var b=document.createElement('button');
    b.className='chip'; b.innerHTML=label+(count!=null?' <b>'+ar(count)+'</b>':'');
    b.dataset.type=type; b.dataset.value=value;
    b.addEventListener('click', function(){
      var on = b.classList.contains('on');
      document.querySelectorAll('.chip.on').forEach(function(c){c.classList.remove('on');});
      if(on){ state.filter=null; setStatus(''); flyTo(0,0,0,1.45); }
      else {
        b.classList.add('on');
        state.filter = {type:type, value:(type==='year'? Number(value): value)};
        applyFilter();
      }
    });
    box.appendChild(b);
  }
  add('الكل','all','',null);
  var ys=[]; CONTACTS.forEach(function(c){ if(ys.indexOf(c.year)<0) ys.push(c.year); });
  ys.sort(function(a,b){return b-a;}).forEach(function(y){
    add(ar(y),'year',String(y),CONTACTS.filter(function(c){return c.year===y;}).length);
  });
  var cs={}; CONTACTS.forEach(function(c){ cs[c.city]=(cs[c.city]||0)+1; });
  Object.keys(cs).sort(function(a,b){return cs[b]-cs[a];}).forEach(function(city){ add(city,'city',city,cs[city]); });
  var co={}; CONTACTS.forEach(function(c){ co[c.company]=(co[c.company]||0)+1; });
  Object.keys(co).sort(function(a,b){return co[b]-co[a];}).slice(0,8).forEach(function(k){ add(k,'company',k,co[k]); });
}
function applyFilter(){
  var m = computeMatches();
  if(!m) return;
  var list = CONTACTS.filter(function(c){ return m.has(c.id); });
  state.focus=null;
  if(list.length){ fitPeople(list); }
  var f=state.filter;
  var label = f? (f.type==='year'? 'سنة '+ar(f.value) : f.value) : '';
  setStatus(ar(list.length)+' شخص · '+label, list.length>0);
  document.getElementById('sub').textContent = ar(list.length)+' معرفة · '+(label||'بيانات تجريبية');
  return list;
}

/* ---------- search ---------- */
var qi = document.getElementById('q');
qi.addEventListener('input', function(){
  state.query = qi.value;
  state.focus = null;
  var m = computeMatches();
  if(!state.query.trim() && !state.filter){ setStatus(''); flyTo(0,0,0,1.45); return; }
  if(m && m.size){
    var list = CONTACTS.filter(function(c){ return m.has(c.id); });
    fitPeople(list);
    var cities={}; list.forEach(function(c){ cities[c.city]=(cities[c.city]||0)+1; });
    var top = Object.keys(cities).sort(function(a,b){return cities[b]-cities[a];})[0];
    setStatus(ar(list.length)+' نتيجة · '+top, true);
  } else {
    setStatus('مفيش حد بالاسم ده', true);
  }
});
document.getElementById('btnSearch').addEventListener('click', function(){
  var w=document.getElementById('searchwrap');
  w.classList.toggle('on');
  document.getElementById('hint').classList.toggle('on', w.classList.contains('on'));
  if(w.classList.contains('on')) qi.focus();
});
document.getElementById('qclear').addEventListener('click', function(){
  qi.value=''; state.query=''; state.filter=null; matchSet=null;
  document.querySelectorAll('.chip.on').forEach(function(c){c.classList.remove('on');});
  setStatus(''); flyTo(0,0,0,1.45);
});
document.getElementById('btnReset').addEventListener('click', resetView);

/* ---------- prayer strip (Aladhan, free, no key) ---------- */
var PRAYERS=[['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']];
var FALLBACK={Fajr:'05:15',Dhuhr:'11:59',Asr:'15:01',Maghrib:'17:21',Isha:'18:51'};
var timings=null, timingsSource='';

function pad(n){ return (n<10?'0':'')+n; }
function fmt12(hhmm){
  var p=hhmm.split(':'), h=+p[0], m=p[1];
  var suf = h<12 ? 'ص' : 'م';
  var h12 = h%12; if(h12===0) h12=12;
  return '\u2066'+ar(h12)+':'+ar(m)+'\u2069 '+suf;
}
function renderPrayer(){
  if(!timings) return;
  var now=new Date(), mins=now.getHours()*60+now.getMinutes()+now.getSeconds()/60;
  var next=null;
  for(var i=0;i<PRAYERS.length;i++){
    var t=timings[PRAYERS[i][0]].split(':'), v=(+t[0])*60+(+t[1]);
    if(v>mins){ next={name:PRAYERS[i][1], key:PRAYERS[i][0], v:v}; break; }
  }
  if(!next){ var t0=timings.Fajr.split(':'), v0=(+t0[0])*60+(+t0[1]); next={name:'الفجر', key:'Fajr', v:v0+1440}; }
  var left=Math.max(0, Math.round(next.v-mins));
  document.getElementById('pname').textContent=next.name;
  document.getElementById('ptime').textContent=fmt12(timings[next.key]);
  document.getElementById('pcd').textContent = 'بعد '+ar(Math.floor(left/60))+' س '+ar(left%60)+' د'+(timingsSource?'':' · تقديري');
  var row=document.getElementById('prow'); row.innerHTML='';
  PRAYERS.forEach(function(p){
    var s=document.createElement('span');
    s.innerHTML=p[1]+' <i>'+fmt12(timings[p[0]])+'</i>';
    if(p[0]===next.key) s.style.color='#7dffd0';
    row.appendChild(s);
  });
}
function loadPrayer(){
  var today=new Date();
  var key='galaxy.prayer.'+today.getFullYear()+'-'+pad(today.getMonth()+1)+'-'+pad(today.getDate());
  try{ var cached=localStorage.getItem(key); if(cached){ timings=JSON.parse(cached); renderPrayer(); return; } }catch(e){}
  var d=pad(today.getDate())+'-'+pad(today.getMonth()+1)+'-'+today.getFullYear();
  var url='https://api.aladhan.com/v1/timings/'+d+'?latitude=23.5880&longitude=58.3829&method=8';
  fetch(url).then(function(r){ return r.json(); }).then(function(j){
    if(!j || !j.data || !j.data.timings) throw new Error('bad');
    var t={}; PRAYERS.forEach(function(p){ t[p[0]]=String(j.data.timings[p[0]]).split(' ')[0]; });
    timings=t; timingsSource='api';
    try{ localStorage.setItem(key, JSON.stringify(t)); }catch(e){}
    renderPrayer();
  }).catch(function(){
    timings=FALLBACK; timingsSource='';
    renderPrayer();
  });
}

/* ---------- boot ---------- */
resize();
buildChips();
updateTrig();
requestAnimationFrame(frame);
loadPrayer();
setInterval(renderPrayer, 30000);
setTimeout(function(){ document.getElementById('hint').classList.add('on'); }, 1800);
setTimeout(function(){ document.getElementById('hint').classList.remove('on'); }, 6500);

/* URL presets for screenshots: ?s=galaxy | ?s=filter&v=الدوحة | ?s=person&i=17 */
var P=new URLSearchParams(location.search);
function snap(){ cam.yaw=cam.fyaw; cam.pitch=cam.fpitch; cam.zoom=cam.fzoom; cam.tx=cam.fx; cam.ty=cam.fy; cam.tz=cam.fz; updateTrig(); }
if(P.get('s')==='filter' && P.get('v')){
  var v=P.get('v');
  state.filter={type:(P.get('t')||'city'), value:(P.get('t')==='year'? Number(v): v)};
  setTimeout(function(){ var l=applyFilter(); snap(); }, 120);
}
if(P.get('s')==='person'){
  var idx=Number(P.get('i')||0);
  setTimeout(function(){ selectContact(CONTACTS[idx]); snap(); }, 120);
}
if(P.get('q')){ qi.value=P.get('q'); qi.dispatchEvent(new Event('input')); setTimeout(snap,120); }

/* demo hooks (used for screenshots and the screen recording) */
window.__g = {
  state:state, cam:cam, CONTACTS:CONTACTS,
  snap:snap,
  reset:function(){ resetView(); snap(); },
  filter:function(type,value){
    state.filter = value? {type:type,value:type==='year'?Number(value):value} : null;
    document.querySelectorAll('.chip.on').forEach(function(c){c.classList.remove('on');});
    if(state.filter){
      document.querySelectorAll('.chip').forEach(function(c){
        if(c.dataset.type===type && String(c.dataset.value)===String(value)) c.classList.add('on');
      });
    }
    applyFilter(); return matchSet? matchSet.size : CONTACTS.length;
  },
  search:function(q){ qi.value=q; qi.dispatchEvent(new Event('input')); return matchSet? matchSet.size : 0; },
  select:function(i){ selectContact(CONTACTS[i]); },
  fly:function(x,y,z,zoom){ flyTo(x,y,z,zoom); }
};

/* PWA */
if('serviceWorker' in navigator){
  window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
}
})();
