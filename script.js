const $=s=>document.querySelector(s);
const P={"Botol plastik PET":3900,"Kardus":1300,"Kaleng":1500};
const MIN=5,JMIN=5,JL=6000,HIP=14312,FREE=10,ONG=5000;
const ogf=(kg,L)=>(kg>=MIN||L>=JMIN)&&!(kg>=FREE||L>=FREE)?ONG:0;
const K=Object.keys(P),KEY="ugc-requests";
const BSB="Bank Sampah Bersinar",JAM="09.00–11.00";
let S=null,role="user",A=[],GV=0;
const isU=()=>!!S&&S.role==="user",isG=()=>!!S&&S.role==="guest",view=()=>isU()||isG();
const VID=()=>isU()?S.id:isG()&&A[GV]?A[GV].id:"";
const K2=k=>k+":"+(VID()||"-");
const MY=()=>{const v=VID();return v?R.filter(r=>r.u===v):[]};
const rabu=()=>{const d=new Date();d.setDate(d.getDate()+((3-d.getDay()+7)%7||7));d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const arL=a=>String(a||"").replace(/^Kampus /,"Sekitar ");
const akun=()=>A.find(a=>a.id===VID()),isRT=()=>/\bRT\b/.test((akun()||{}).tipe||"");
const manfaat=()=>isRT()?["Kas sosial RT","Pengurangan iuran kebersihan"]:["Subsidi galon air minum","Token listrik area umum"];
const akunL=(a,i)=>a.tmp?a.tipe+": "+a.tmp:"Akun RT/Kos "+(i+1);
let PM={};try{PM=JSON.parse(localStorage.getItem("ugc-pm"))||{}}catch(e){}
Object.values(PM).forEach(o=>{const l="Botol plastik PET bening";if(o&&o[l]!=null){o["Botol plastik PET"]=o[l];delete o[l]}});
const dec=s=>String(s||"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"');
const ref=k=>{const o=PM[BSB];return o&&o[k]!=null?o[k]:P[k]};
const pof=(n,k)=>{const o=PM[dec(n)];return o&&o[k]!=null?o[k]:ref(k)};
const seed=[
{id:"GC-1005",tgl:"2026-12-02",jam:"09.00–11.00",area:"Kampus Tamansari",alamat:"Pos RT (contoh)",kg:6,nilai:19000,status:"Dijadwalkan"},
{id:"GC-1004",tgl:"2026-11-04",jam:"09.00–11.00",area:"Kampus Tamansari",alamat:"Pos RT (contoh)",kg:14.5,nilai:48250,status:"Selesai"},
{id:"GC-1003",tgl:"2026-10-21",jam:"09.00–11.00",area:"Kampus Purnawarman",alamat:"Teras kos (contoh)",kg:8,nilai:21000,status:"Selesai"},
{id:"GC-1002",tgl:"2026-10-07",jam:"09.00–11.00",area:"Kampus Ranggamalela",alamat:"Pos RT (contoh)",kg:22,nilai:61500,status:"Selesai"}];
let R=null;try{R=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
if(!Array.isArray(R))R=seed;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(R))}catch(e){}};
const rp=n=>"Rp"+Math.round(n).toLocaleString("id-ID");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fd=t=>new Date(t+"T00:00").toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"});
const BC={Menunggu:"w",Dijadwalkan:"i",Dijemput:"i",Selesai:"s",Dibatalkan:"x"};
const rows=(l,a)=>l.map(r=>`<tr><td><b>${r.id}</b></td><td>${fd(r.tgl)}<br><span class="mu">${r.jam}</span></td><td>${esc(arL(r.area))}${r.mitra?`<br><span class="mu">Mitra: ${esc(r.mitra)}</span>`:""}${r.alamat&&!isG()?`<br><span class="mu">${esc(r.alamat)}</span>`:""}</td><td>${r.kg} kg${r.l?` + ${r.l} L jelantah`:""}</td><td>${rp(r.nilai)}${r.ong?`<br><span class="mu">setelah ongkir ${rp(r.ong)}</span>`:""}</td><td><span class="b ${BC[r.status]}">${r.status}</span></td>${a?`<td><button class="lk ok" data-t="${r.id}">Lacak</button>${r.mitra&&isU()?`<button class="lk ok" data-chat="${r.id}">Chat</button>`:""}${r.status==="Menunggu"&&isU()?`<button class="lk" data-c="${r.id}">Batalkan</button>`:""}</td>`:""}</tr>`).join("");
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display="none",3800)}
const act=r=>r.status==="Menunggu"?`<button class="lk ok" data-a="jd" data-id="${r.id}">Jadwalkan</button><button class="lk" data-a="tl" data-id="${r.id}">Tolak</button>`:r.status==="Dijadwalkan"?`<button class="lk ok" data-a="jm" data-id="${r.id}">Tandai dijemput</button>`:r.status==="Dijemput"?`<button class="lk ok" data-a="sl" data-id="${r.id}">Tandai selesai</button>`:"";
const arows=l=>l.map(r=>`<tr><td><b>${r.id}</b></td><td>${esc(r.nama||"Mahasiswa")}</td><td>${fd(r.tgl)}<br><span class="mu">${r.jam}</span></td><td>${esc(arL(r.area))}<br><span class="mu">${esc(r.alamat||"")}</span>${r.mitra?`<br><span class="mu">Mitra: ${esc(r.mitra)}</span>`:""}</td><td>${r.kg} kg${r.l?`<br>${r.l} L jelantah`:""}<br><span class="mu">${rp(r.nilai)}</span></td><td><span class="b ${BC[r.status]}">${r.status}</span></td><td>${act(r)}<button class="lk ok" data-chat="${r.id}">Chat</button></td></tr>`).join("");
function renderA(){
  const Q=RA();const c=s=>Q.filter(r=>r.status===s).length,kg=Q.filter(r=>r.status==="Selesai").reduce((a,r)=>a+r.kg,0),w=Q.filter(r=>r.status==="Menunggu");
  $("#as").innerHTML=[["📥",Q.length,"Total permintaan"],["⏳",c("Menunggu"),"Menunggu tindakan"],["🚛",c("Dijadwalkan"),"Dijadwalkan"],["♻️",kg.toFixed(1)+" kg","Sampah selesai dikumpulkan"]].map(s=>`<div class="card st"><i>${s[0]}</i><div><b>${s[1]}</b><span>${s[2]}</span></div></div>`).join("");
  $("#aq").innerHTML=w.length?arows(w):`<tr><td colspan="7">Tidak ada permintaan yang menunggu tindakan.</td></tr>`;
  $("#ak").innerHTML=Q.length?arows(Q):`<tr><td colspan="7">Belum ada permintaan untuk usahamu.</td></tr>`;
}
const ls=k=>{try{return+localStorage.getItem(k)||0}catch(e){return 0}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const PT=()=>Math.round(MY().filter(r=>r.status==="Selesai").reduce((a,r)=>a+r.kg+(r.l||0),0)*10)+ls(K2("ugc-bn"))-ls(K2("ugc-sp"));
const eco=kg=>[kg*1.5,kg*1.5/21];
const RW=[["Bibit tanaman untuk lingkungan",300],["Karung pilah tambahan",400],["Jeriken jelantah 5 liter",600],["Paket alat kebersihan bersama",1000]];
let tid=null;
function drawRW(){const p=PT();$("#pt").textContent=p;$("#rw2").innerHTML=RW.map((r,i)=>`<div class="rw"><div><b>${r[0]}</b><br><span class="mu">${r[1]} poin</span></div><button class="btn" data-rw="${i}" ${p<r[1]?"disabled":""}>Tukar</button></div>`).join("")}
function track(){
  const L=MY(),r=L.find(x=>x.id===tid)||L[0],el=$("#tl");
  if(!r){el.innerHTML=`<h3>Lacak penjemputan</h3><p class="mu">Belum ada permintaan.</p>`;return}
  const st=["Diajukan","Dijadwalkan","Dijemput","Selesai"],i={Menunggu:0,Dijadwalkan:1,Dijemput:2,Selesai:3}[r.status];
  el.innerHTML=`<h3>Lacak ${r.id}</h3>`+(i===undefined?`<p class="mu">Permintaan ini dibatalkan.</p>`:`<div class="tr">${st.map((s,n)=>`<div class="${n<=i?"on":""}"><i>${n<i?"✓":n+1}</i><span>${s}</span></div>`).join("")}</div>`)+rateUI(r)+chatUI(r);
}
function bars(s,D){const mx=Math.max(1,...D.map(d=>d[1])),w=330/Math.max(D.length,1),bw=Math.min(40,w-12);$(s).innerHTML=D.map((d,i)=>{const h=d[1]/mx*105,x=15+i*w+(w-bw)/2,y=135-h;return `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="5" style="fill:var(--g)"/><text x="${x+bw/2}" y="${y-6}" text-anchor="middle" font-size="11" style="fill:var(--tx)">${d[1]||""}</text><text x="${x+bw/2}" y="154" text-anchor="middle" font-size="11" style="fill:var(--mu)">${d[0]}</text>`}).join("")}
function renderR(){
  const mo={},mi={};
  RA().forEach(r=>{if(r.status==="Selesai"){const k=r.tgl.slice(0,7);mo[k]=(mo[k]||0)+r.kg}if(r.status!=="Dibatalkan"){const k=r.mitra||"Tanpa mitra",o=mi[k]||(mi[k]=[0,0]);o[0]++;o[1]+=r.kg}});
  bars("#rbc",Object.keys(mo).sort().map(k=>[new Date(k+"-01T00:00").toLocaleDateString("id-ID",{month:"short"}),+mo[k].toFixed(1)]));
  $("#rm").innerHTML=Object.keys(mi).map(k=>`<tr><td>${esc(k)}</td><td>${mi[k][0]}</td><td>${mi[k][1].toFixed(1)} kg</td></tr>`).join("");
  const q=s=>'"'+String(s==null?"":s).replace(/"/g,'""')+'"';
  $("#ct").value=["kode,pemohon,tanggal,jam,area,mitra,berat_kg,nilai_rp,status",...RA().map(r=>[r.id,r.nama||"",r.tgl,r.jam,r.area,r.mitra||"",r.kg,r.nilai,r.status].map(q).join(","))].join("\n");
}
function impact(){
  const d=R.filter(r=>r.status==="Selesai"),kg=d.reduce((a,r)=>a+r.kg,0),lt=d.reduce((a,r)=>a+(r.l||0),0);
  $("#hi").innerHTML=[["🧴",kg.toFixed(1)+" kg","Anorganik terkumpul"],["🛢️",lt.toFixed(1)+" L","Jelantah terkumpul"],["🚛",d.length,"Penjemputan selesai"]].map(s=>`<div class="card st"><i>${s[0]}</i><div><b>${s[1]}</b><span>${s[2]}</span></div></div>`).join("");
}
function render(){renderA();
  const d=MY().filter(r=>r.status==="Selesai"),kg=d.reduce((a,r)=>a+r.kg,0),lt=d.reduce((a,r)=>a+(r.l||0),0);
  const S=[["🧴",kg.toFixed(1)+" kg","Anorganik terjual"],["🛢️",lt.toFixed(1)+" L","Jelantah terjual"],["📦",MY().length,"Total permintaan"],["✅",d.length,"Penjemputan selesai"]];
  $("#stats").innerHTML=S.map(s=>`<div class="card st"><i>${s[0]}</i><div><b>${s[1]}</b><span>${s[2]}</span></div></div>`).join("");
  $("#rc").innerHTML=MY().length?rows(MY().slice(0,4),false):`<tr><td colspan="6">Belum ada permintaan.</td></tr>`;
  const E=eco(kg);$("#co").innerHTML=`<h3>Dampak lingkungan</h3><b>${E[0].toFixed(0)} kg CO₂</b> perkiraan emisi yang dihemat, setara penyerapan karbon sekitar <b>${E[1].toFixed(1)} pohon</b> selama setahun.<p class="mu" style="margin:8px 0 0">Estimasi sederhana: 1,5 kg CO₂ per kg sampah dan 21 kg CO₂ per pohon per tahun.</p>`;
  track();renderR();drawRW();chart();
  $("#hs").innerHTML=MY().length?rows(MY(),true):`<tr><td colspan="7">Belum ada pendaftaran jemput.</td></tr>`;
}
function chart(){
  const mo={};MY().filter(r=>r.status==="Selesai").forEach(r=>{const k=r.tgl.slice(0,7);mo[k]=(mo[k]||0)+r.kg+(r.l||0)});
  const D=Object.keys(mo).sort().slice(-6).map(k=>[new Date(k+"-01T00:00").toLocaleDateString("id-ID",{month:"short"}),+mo[k].toFixed(1)]);
  if(D.length)bars("#ch",D);else $("#ch").innerHTML=`<text x="180" y="85" text-anchor="middle" font-size="12" style="fill:var(--mu)">Belum ada penjemputan selesai.</text>`;
}
function qty(){let kg=0;K.forEach((k,i)=>{const e=$("#k"+i);kg+=e&&parseFloat(e.value)||0});const e=$("#kj");return[kg,e&&parseFloat(e.value)||0]}
function est(){let kg=0,n=0;K.forEach((k,i)=>{const v=parseFloat($("#k"+i).value)||0;kg+=v;const h=hrg(k);n+=v*h;$("#h"+i).textContent=k+" ("+rp(h)+"/kg)"});const L=parseFloat($("#kj").value)||0;n+=L*JL;$("#ek").textContent=kg.toFixed(1)+" kg"+(L?" + "+L+" L jelantah":"");const og=ogf(kg,L);$("#en").textContent=rp(n)+(og?" dikurangi ongkir "+rp(og)+", diterima "+rp(Math.max(0,n-og)):(kg>=MIN||L>=JMIN?" (gratis ongkir)":""));return[kg,n,L]}
function drawP(){$("#items").innerHTML=K.map((k,i)=>`<label><span id="h${i}">${k} (${rp(hrg(k))}/kg)</span><input id="k${i}" type="number" min="0" step="0.5" placeholder="0"></label>`).join("")+`<label>Minyak jelantah (${rp(JL)}/liter)<input id="kj" type="number" min="0" step="0.5" placeholder="0"></label>`;
$("#pr").innerHTML=K.map(k=>`<tr><td>${k}</td><td>${rp(ref(k))} per kg</td><td>10 per kg</td></tr>`).join("")+`<tr><td>Minyak jelantah</td><td>${rp(JL)} per liter</td><td>10 per liter</td></tr>`;
  $("#ap").innerHTML=K.map((k,i)=>`<label>${k} (Rp per kg)<input id="p${i}" type="number" min="0" step="100" value="${hrgM(k)}"></label>`).join("");
}
drawP();
$("#items").addEventListener("input",est);
const f=$("#f");
f.addEventListener("submit",e=>{
  e.preventDefault();if(!S||S.role!=="user")return;const [kg,n,L]=est();
  if(kg<=0&&L<=0){toast("Isi berat sampah atau volume jelantah.");return}
  if(kg<MIN&&L<JMIN){toast("Penjemputan minimal "+MIN+" kg anorganik atau "+JMIN+" liter jelantah. Lanjutkan pengumpulan, atau antar sendiri ke pengepul terdekat.");return}
  {const mv=new FormData(f).get("mitra");if(!/^Otomatis/.test(mv)){const m=M.find(x=>norm(x.n)===norm(mv));if(m){if(CL[m.n]){toast(m.n.replace(/&amp;/g,"&")+" sedang tutup. Pilih mitra lain atau mitra Otomatis.");return}if(kg>0&&!anM(m.j)){toast("Mitra ini tidak menerima sampah anorganik.");return}if(L>0&&!/jelantah/i.test(m.j)){toast("Mitra ini tidak menerima minyak jelantah.");return}}}}
  const tgl=rabu();if(R.some(r=>r.u===S.id&&r.tgl===tgl&&r.status!=="Dibatalkan")){toast("Akunmu sudah terdaftar untuk Rabu, "+fd(tgl)+".");return}
  const d=new FormData(f),id="GC-"+(Math.max(1000,...R.map(r=>+r.id.slice(3)))+1),mt=/^Otomatis/.test(d.get("mitra"))?near(d.get("area"),kg,L):d.get("mitra");
  if(!mt){toast("Belum ada mitra buka yang menerima semua jenis setoranmu. Coba lagi nanti.");return}
  R.unshift({id,u:S.id,nama:d.get("nama"),mitra:mt,l:L||0,tgl,jam:JAM,area:d.get("area"),alamat:d.get("alamat"),kg:+kg.toFixed(1),nilai:Math.max(0,Math.round(n-ogf(kg,L))),ong:ogf(kg,L),status:"Menunggu",snap:{st:kg>0?{...ST}:{},jr:L>0?JR:0}});
  save();render();notify("Permintaan "+id+" terkirim dan diteruskan ke "+R[0].mitra+".","user");notify("Permintaan baru "+id+" dari "+d.get("nama")+" ("+R[0].kg+" kg"+(L?" + "+L+" L jelantah":"")+").","admin",R[0].mitra);toast("Permintaan "+id+" terkirim. Alamat dan titik jemputmu diteruskan ke "+R[0].mitra+".");if(kg>0)clearStash(1,id);if(L>0)clearJL(1,id);f.reset();f.npm.value=S.id;f.nama.value=S.nama;est();location.hash="riwayat";
});
$("#hs").addEventListener("click",e=>{const c=e.target.dataset.c;if(!c||!isU())return;const r=R.find(x=>x.id===c);if(r&&r.u===S.id){r.status="Dibatalkan";restore(r);save();render();notify("Permintaan "+c+" dibatalkan oleh pemohon.","admin",r.mitra);toast("Permintaan "+c+" dibatalkan. Stok dikembalikan.")}});
const NAV={user:["dashboard","anorganik","jelantah","ajukan","poster","peta","tukar","edukasi","riwayat","harga","tentang"],admin:["admin","kelola","laporan","atur","peta","tentang"],guest:["dashboard","anorganik","jelantah","ajukan","poster","peta","tukar","edukasi","riwayat","harga","tentang"],su:["pantau","akun","laporan","peta","harga","tentang"]},T={dashboard:"Dashboard",ajukan:"Jemput hari Rabu",poster:"Poster & sosialisasi",pantau:"Dashboard admin",akun:"Daftar akun",riwayat:"Riwayat penjemputan",harga:"Harga sampah",admin:"Dashboard mitra",kelola:"Kelola permintaan",atur:"Atur harga",peta:"Peta mitra pengepul",tukar:"Manfaat bersama",edukasi:"Edukasi pilah sampah",laporan:"Laporan",tentang:"Tentang EcoTrade",anorganik:"Stok anorganik",jelantah:"Stok jelantah"};
function route(){
  if(!S)return;const V=NAV[S.role],h=location.hash.slice(1),v=V.includes(h)?h:V[0];
  document.body.dataset.v=v;
  document.querySelectorAll("section").forEach(s=>s.hidden=s.id!=="v-"+v);
  document.querySelectorAll(".sb nav a").forEach(a=>a.classList.toggle("on",a.dataset.v===v));
  document.querySelectorAll("#fb a,#mxb a").forEach(a=>a.classList.toggle("on",a.dataset.v===v));
  if($("#mxo")){$("#mxo").classList.toggle("on",!BARS[S.role].some(x=>x[0]===v));$("#mx").hidden=true}
  $("#t").textContent=T[v];$("#bc").textContent=T[v];$("#sb").classList.remove("open");scrollTo(0,0);
}

addEventListener("hashchange",route);
render();
try{A=JSON.parse(localStorage.getItem("ugc-accounts")||"[]")}catch(e){}
if(!Array.isArray(A))A=[];
const hx=async s=>{try{return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,"0")).join("")}catch(e){let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return"d"+h}};
function start(s){S=s;try{localStorage.setItem("ugc-session",JSON.stringify(S))}catch(e){}enter()}
function showReg(x){const m=role==="admin";$("#rf").hidden=!(x&&!m);$("#mf").hidden=!(x&&m);$("#lf").hidden=x;document.querySelector(".tb").hidden=x;$("#er").textContent="";$("#re").textContent="";$("#mrE").textContent=""}
$("#rg").onclick=()=>showReg(true);$("#rb").onclick=()=>showReg(false);
$("#gb").onclick=()=>start({role:"guest",id:"tamu",nama:"Tamu"});
$("#rf").addEventListener("submit",async e=>{
  e.preventDefault();const n=$("#rn").value.trim(),i=$("#ri").value.trim();
  if(["admin","mitra"].includes(i.toLowerCase())||A.some(a=>a.id.toLowerCase()===i.toLowerCase())){$("#re").textContent="No. HP ini sudah terdaftar. Silakan masuk.";return}
  A.push({id:i,nama:n,tipe:$("#rt").value,tmp:$("#rk").value.trim(),pw:await hx($("#rw").value)});
  try{localStorage.setItem("ugc-accounts",JSON.stringify(A))}catch(e){}
  $("#rf").reset();showReg(false);start({role:"user",id:i,nama:n});notify("Akunmu aktif. Pasang poster di titik kumpul, lalu catat setoran di tab Anorganik.","user");toast("Akun terdaftar. Selamat datang, "+n+".");
});
document.addEventListener("click",e=>{if(e.target.closest("[data-reg]")){e.preventDefault();$("#lo").click();showReg(true)}});
try{S=JSON.parse(localStorage.getItem("ugc-session")||"null")}catch(e){}
if(S&&!NAV[S.role])S=null;
if(S&&S.role==="admin"&&S.id==="mitra")S.nama=BSB;
const AU=$("#au"),HM=$("#hm");
const TP=["Halo, aku Si Tong! Yang diterima: botol plastik PET, kardus, kaleng, dan minyak jelantah.","Bilas botol PET dan kaleng dulu supaya tidak berbau.","Ratakan kardus supaya muat lebih banyak dan mudah ditimbang.","Penghuni kos bisa setor setiap hari ke karung pilah dan jeriken, tanpa buka aplikasi.","Warga RT, kumpulkan sepekan lalu setor ke Pos RT hari Selasa. Rabu dijemput!","Hasil penjualan kembali untuk kepentingan bersama, lho."];
let ti=Math.floor(Math.random()*TP.length);
const ctx=()=>{try{const a=[];if(stot()>=MIN)a.push("Stok anorganik sudah "+stot().toFixed(1)+" kg. Daftarkan untuk jemput hari Rabu!");if(JR>=JMIN)a.push("Stok jelantah sudah mencapai kuota! Daftarkan untuk jemput hari Rabu.");return a}catch(e){return[]}};
let tt=null;
const tip=()=>{const b=$("#bub"),A=TP.concat(ctx());b.textContent=A[ti++%A.length];b.classList.remove("sw");void b.offsetWidth;b.classList.add("sw")};
const tick=()=>{clearInterval(tt);tt=setInterval(tip,7000)};
$("#bub").onclick=()=>{tip();tick()};tip();tick();
$("#hl").onclick=()=>{HM.hidden=true;AU.hidden=false};
$("#hr").onclick=()=>{HM.hidden=true;AU.hidden=false;setRole("user");showReg(true)};
$("#hg").onclick=()=>{HM.hidden=true;start({role:"guest",id:"tamu",nama:"Tamu"})};
const GD={"Botol plastik PET":"Kosongkan dan bilas, lepas tutup dan label bila bisa, lalu remukkan agar hemat tempat.","Kardus":"Jaga tetap kering dan bersih. Lepaskan lakban dan ratakan. Kardus basah atau berminyak dipisahkan.","Kaleng":"Kaleng makanan atau minuman dikosongkan, dibilas, dan dikeringkan. Hati-hati tepi tajam. Kaleng aerosol dan tabung gas tidak diterima.","Minyak jelantah":"Tunggu dingin, saring sisa makanan, simpan di jeriken tertutup, dan jangan dicampur air.","Belum diterima":"Sisa makanan dan sampah organik, gelas plastik, plastik kemasan, dan kaca."};
$("#gd").innerHTML=Object.keys(GD).map(k=>`<details><summary>${k}</summary><p class="mu">${GD[k]}</p></details>`).join("");
const QZ=[{q:"Apa yang sebaiknya dilakukan sebelum menyerahkan botol plastik?",o:["Dibilas dan dikosongkan","Dibakar","Dicampur minyak jelantah"],a:0},{q:"Bagaimana dengan kardus yang basah dan berminyak?",o:["Tetap dicampur dengan kardus kering","Dibakar di halaman","Dipisahkan dari kardus yang bersih"],a:2},{q:"Di mana minyak jelantah sebaiknya disimpan?",o:["Dibuang ke saluran air","Botol tertutup","Dicampur dengan plastik"],a:1}];
$("#qz").innerHTML=QZ.map((z,i)=>`<fieldset class="qf"><legend>${i+1}. ${z.q}</legend>${z.o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}">${o}</label>`).join("")}</fieldset>`).join("")+`<button class="btn" id="qb" type="button">Periksa jawaban</button><p id="qr" role="status"></p>`;
$("#qb").onclick=()=>{
  let ok=0,all=true;
  QZ.forEach((z,i)=>{const c=document.querySelector(`input[name="q${i}"]:checked`);if(!c)all=false;else if(+c.value===z.a)ok++});
  if(!all){$("#qr").textContent="Jawab ketiga pertanyaan dulu.";return}
  let m="Skor "+ok+" dari "+QZ.length+".";
  if(S&&S.role==="user"){if(ls(K2("ugc-qz")))m+=" Hadiah poin kuis sudah pernah kamu ambil.";else{lsSet(K2("ugc-qz"),1);lsSet(K2("ugc-bn"),ls(K2("ugc-bn"))+ok*5);m+=" Kamu dapat "+ok*5+" poin hijau.";render()}}
  else m+=" Poin kuis hanya untuk akun RT/Kos.";
  $("#qr").textContent=m;
};
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-t]");if(t){tid=t.dataset.t;track();scrollTo(0,0)}
  const w=e.target.closest("[data-rw]");
  if(w&&S&&S.role==="user"){const r=RW[w.dataset.rw];if(PT()>=r[1]){lsSet(K2("ugc-sp"),ls(K2("ugc-sp"))+r[1]);render();toast(r[0]+" berhasil ditukar. Tunjukkan layar ini ke petugas.")}}
});
$("#cs").onclick=async()=>{const t=$("#ct");t.select();try{await navigator.clipboard.writeText(t.value);toast("CSV disalin.")}catch(e){try{document.execCommand("copy");toast("CSV disalin.")}catch(x){toast("Salin teks CSV secara manual.")}}};
try{const t=localStorage.getItem("ugc-theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t;if(localStorage.getItem("ugc-sbc")==="1")document.body.classList.add("sbc")}catch(e){}
const TH=matchMedia("(prefers-color-scheme:dark)");
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==="dark":TH.matches};
function paintTh(){const d=isDark();document.querySelectorAll(".th").forEach(b=>{b.textContent=d?"☀️":"🌙";b.title=d?"Ganti ke tema terang":"Ganti ke tema gelap"})}
document.querySelectorAll(".th").forEach(b=>b.onclick=()=>{const t=isDark()?"light":"dark";document.documentElement.dataset.theme=t;try{localStorage.setItem("ugc-theme",t)}catch(e){}paintTh()});
TH.addEventListener("change",paintTh);paintTh();
const KP={"Kampus Tamansari":[205,100],"Kampus Purnawarman":[100,170],"Kampus Ranggamalela":[250,210]};
const M=[
{n:BSB,u:1,k:"",p:[372,278],a:"Jl. Terusan Bojongsoang No.174A, Baleendah, Kab. Bandung",h:"konfirmasi ke pengelola",j:"Botol plastik PET, kardus, kaleng"},
{n:"Mitra Anorganik Tamansari",k:"Kampus Tamansari",p:[305,55],a:"Sekitar Tamansari (alamat menyusul)",h:"Senin sampai Sabtu, 08.00–16.00",j:"Botol plastik PET, kardus, kaleng"},
{n:"Mitra Serbaguna Tamansari",k:"Kampus Tamansari",p:[110,62],a:"Sekitar Tamansari (alamat menyusul)",h:"Setiap hari, 07.00–17.00",j:"Sampah anorganik dan minyak jelantah"},
{n:"Mitra Anorganik Ranggamalela",k:"Kampus Ranggamalela",p:[345,185],a:"Sekitar Ranggamalela (alamat menyusul)",h:"Senin sampai Sabtu, 08.00–16.00",j:"Botol plastik PET, kardus, kaleng"},
{n:"Mitra Minyak Jelantah",k:"Kampus Ranggamalela",p:[190,265],a:"Sekitar Ranggamalela (alamat menyusul)",h:"Rabu dan Sabtu, 09.00–13.00",j:"Minyak jelantah"}];
let sel=-1;
const area=m=>m.u?"Mitra utama dan acuan harga, di Baleendah":"Melayani area "+m.k;
function drawM(){
  const s=M[sel],c=s&&KP[s.k];
  $("#mp").innerHTML=`<rect width="400" height="300" rx="10" style="fill:var(--gl)"/><path d="M0 40C80 70 140 20 230 50S350 90 400 70" style="fill:none;stroke:#8cc4ee;stroke-width:10;opacity:.6"/><path d="M0 150H400M0 235H400M75 0V300M205 0V300M325 0V300" style="fill:none;stroke:var(--card);stroke-width:6"/>`
  +(s&&c?`<line x1="${c[0]}" y1="${c[1]}" x2="${s.p[0]}" y2="${s.p[1]}" style="stroke:var(--g);stroke-width:2.5;stroke-dasharray:6 5"/>`:"")
  +Object.keys(KP).map(k=>`<rect x="${KP[k][0]-12}" y="${KP[k][1]-12}" width="24" height="24" rx="7" fill="#14602f"/><text x="${KP[k][0]}" y="${KP[k][1]+5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">U</text><text x="${KP[k][0]}" y="${KP[k][1]+27}" text-anchor="middle" font-size="10" font-weight="600" style="fill:var(--tx)">${k}</text>`).join("")
  +M.map((m,i)=>`<g data-i="${i}" tabindex="0" role="button" aria-label="${m.n}"><circle cx="${m.p[0]}" cy="${m.p[1]}" r="${i===sel?13:10}" style="fill:${i===sel?"#e8a317":"var(--g)"};stroke:#fff;stroke-width:3"/><text x="${m.p[0]}" y="${m.p[1]+4}" text-anchor="middle" font-size="11" fill="#fff">♻</text></g>`+(m.u?`<text x="${m.p[0]-16}" y="${m.p[1]+4}" text-anchor="end" font-size="10" font-weight="600" style="fill:var(--tx)">Arah Baleendah</text>`:"")).join("");
}
function selM(i){
  sel=i;drawM();
  document.querySelectorAll(".mi").forEach((b,x)=>b.classList.toggle("on",x===i));
  const m=M[i];
  $("#md").innerHTML=`<div class="est"><b>${m.n}</b><br>${area(m)}<br>${m.u?"<span class=\"mu\">Simulasi prototipe, belum ada kerja sama resmi.</span><br>":""}Alamat: ${m.a}<br>Jam antar sendiri: ${m.h}<br>Menerima: ${m.j}${isU()?`<br><a class="btn" href="#ajukan" data-m="${i}">Daftar lewat mitra ini</a>`:""}</div>`;
}
$("#ml").innerHTML=M.map((m,i)=>`<li><button class="mi" data-i="${i}"><b>${m.n}</b><span class="mu">${area(m)}</span></button></li>`).join("");
$("#mt").innerHTML=`<option>Otomatis (mitra terdekat)</option>`+M.map(m=>`<option>${m.n}</option>`).join("");
document.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)selM(+b.dataset.i);const q=e.target.closest("[data-m]");if(q){$("#mt").value=M[q.dataset.m].n.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"');drawMti();est()}});
$("#mp").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.dataset.i){e.preventDefault();selM(+e.target.dataset.i)}});
drawM();
function enter(){
  const a=S.role==="admin",g=isG(),su=S.role==="su";
  if(g&&!A[GV])GV=0;
  document.body.classList.toggle("ro",g);
  $("#gv").hidden=!g;$("#gvs").innerHTML=A.length?A.map((x,i)=>`<option value="${i}"${i===GV?" selected":""}>${esc(akunL(x,i))}</option>`).join(""):`<option>Belum ada akun terdaftar di browser ini</option>`;
  document.querySelectorAll(".nsun").forEach(x=>x.textContent="Rabu, "+fd(rabu())+", "+JAM);
  AU.hidden=true;HM.hidden=true;$("#nu").hidden=a||g;$("#na").hidden=!a;$("#ng").hidden=!g;f.parentElement.hidden=g;$("#gt").hidden=!g;
  $("#bh").textContent="Selamat datang "+(g?"Tamu":S.nama)+" di EcoTrade";
  $("#bp").textContent=g?"Kamu melihat sebagai tamu. Pilih akun RT atau kos untuk melihat stok, jadwal jemput, dan alokasi hasilnya.":"Catat setoran titik kumpul, daftar jemput hari Rabu, dan salurkan hasilnya untuk kepentingan bersama.";
  const b=$("#bb");b.textContent=g?"Daftar sebagai RT/Kos":"Catat setoran";b.toggleAttribute("data-reg",g);b.href=g?"#dashboard":"#anorganik";
  $("#un").textContent=g?"Tamu":S.nama;if(a)$("#abh").textContent="Selamat datang "+S.nama+" di EcoTrade";$("#cn").textContent=g?"Tamu":S.nama;
  $("#ur").textContent=a?"Mitra pengepul EcoTrade":su?"Admin":g?"Hanya lihat":(A.find(x=>x.id===S.id)||{}).tipe||"Pengelola RT / Kos";$("#lo").textContent=g?"Masuk atau daftar":"Keluar";
  $("#av").textContent=a?"MP":su?"AD":g?"TM":S.nama.slice(0,2).toUpperCase();
  if(isU()){f.npm.value=S.id;f.nama.value=S.nama}
  loadU();tid=null;drawP();render();drawA();drawJ();calcA();buildBar();drawNF();if(isU()&&!ls("ugc-tur"))setTimeout(()=>tur(0),700);
  route();
}
$("#gvs").onchange=e=>{GV=+e.target.value||0;loadU();tid=null;render();drawA();drawJ()};
function setRole(r){
  role=r;document.querySelectorAll(".tb button").forEach(b=>b.classList.toggle("on",b.dataset.r===r));
  $("#ul").textContent={user:"No. HP",admin:"No. HP atau username mitra",su:"Username admin"}[r];
  $("#uh").textContent={user:"Khusus pengurus RT serta pemilik atau penjaga kos. Warga dan penghuni kos masuk sebagai tamu.",admin:"Akun simulasi Bank Sampah Bersinar: username mitra, kata sandi mitra123. Atau masuk dengan akun mitra yang sudah kamu daftarkan.",su:"Akun admin prototipe: username admin, kata sandi admin123."}[r];
  $("#rgp").hidden=r==="su";$("#er").textContent="";
}
$(".tb").addEventListener("click",e=>{const r=e.target.dataset.r;if(r)setRole(r)});
$("#lf").addEventListener("submit",async e=>{
  e.preventDefault();const u=$("#lu").value.trim(),p=$("#lp").value;
  let pm=null;
  if(role==="admin"){pm=MB.find(x=>x.id.toLowerCase()===u.toLowerCase());if(!(u.toLowerCase()==="mitra"&&p==="mitra123")&&(!pm||pm.pw!==await hx(p))){$("#er").textContent="Akun mitra tidak ditemukan atau kata sandi salah. Coba mitra dan mitra123, atau daftar sebagai mitra.";return}}
  if(role==="su"&&!(u.toLowerCase()==="admin"&&p==="admin123")){$("#er").textContent="Username atau kata sandi admin salah.";return}
  let a=null;
  if(role==="user"){a=A.find(x=>x.id.toLowerCase()===u.toLowerCase());if(!a||a.pw!==await hx(p)){$("#er").textContent="No. HP atau kata sandi salah. Belum punya akun? Pilih Daftar.";return}}
  S=role==="su"?{role,id:"admin",nama:"Admin"}:{role,id:a?a.id:pm?pm.id:"mitra",nama:a?a.nama:pm?pm.nama:BSB};
  try{localStorage.setItem("ugc-session",JSON.stringify(S))}catch(e){}
  $("#lp").value="";enter();
});
$("#lo").onclick=()=>{S=null;GV=0;document.body.classList.remove("ro");try{localStorage.removeItem("ugc-session")}catch(e){}location.hash="";AU.hidden=false;setRole("user");$("#lu").value=""};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;
  const r=R.find(x=>x.id===b.dataset.id),m={jd:["Dijadwalkan","dijadwalkan"],jm:["Dijemput","ditandai dijemput"],sl:["Selesai","ditandai selesai"],tl:["Dibatalkan","ditolak"]}[b.dataset.a];
  if(r&&m){r.status=m[0];if(m[0]==="Dibatalkan")restore(r);save();render();notify("Permintaanmu "+r.id+" "+m[1]+".","user",r.u||"-");toast("Permintaan "+r.id+" "+m[1]+".")}
});
$("#sh").onclick=()=>{
  const o=PM[S.nama]||{};
  K.forEach((k,i)=>{const v=parseFloat($("#p"+i).value);if(!(v>=0))return;if(S.nama!==BSB&&v===ref(k))delete o[k];else o[k]=v});
  PM[S.nama]=o;jsv("ugc-pm",PM);
  drawP();est();calcA();drawA();notify("Harga baru tersimpan. Warga bisa membandingkannya di tab Anorganik.","admin",S.nama);toast("Harga usahamu disimpan.");
};
["Memuat data penjemputan","Menyiapkan dashboard"].forEach((t,i)=>setTimeout(()=>$("#lt").textContent=t+"…",700*(i+1)));
requestAnimationFrame(()=>requestAnimationFrame(()=>$("#bf").style.width="100%"));
setTimeout(()=>{$("#ld").classList.add("off");if(S)enter();else{$("#hm").hidden=false;impact()}},2000);

const needU=()=>{if(S&&S.role==="user")return false;toast("Mode tamu hanya bisa melihat.");return true};
const jg=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const jsv=(k,v)=>lsSet(k,JSON.stringify(v));
const td=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
let ST={},JR=0,WD=[],LG=[];
function loadU(){ST=jg(K2("ugc-stash"),{});const o="Botol plastik PET bening";if(ST[o]){ST["Botol plastik PET"]=(ST["Botol plastik PET"]||0)+ST[o];delete ST[o]}JR=ls(K2("ugc-jar"));WD=jg(K2("ugc-wd"),[]);LG=jg(K2("ugc-log"),[])}
const OIL="Minyak jelantah",saveLG=()=>jsv(K2("ugc-log"),LG);
function addLog(k,q){LG.unshift({t:Date.now(),k,q});LG.length=Math.min(LG.length,60);saveLG()}
function closeLog(oil,st,id){LG.forEach(x=>{if(!x.s&&(x.k===OIL)===oil){x.s=st;if(id)x.r=id}});saveLG()}
// kembalikan stok bila pendaftaran jemput dibatalkan atau ditolak
function restore(r){
  const s=r.snap;if(!s||!r.u)return;delete r.snap;
  const k="ugc-stash:"+r.u,o=jg(k,{});Object.keys(s.st).forEach(x=>o[x]=(o[x]||0)+s.st[x]);jsv(k,o);
  if(s.jr){const j="ugc-jar:"+r.u;lsSet(j,+(ls(j)+s.jr).toFixed(2))}
  const lk="ugc-log:"+r.u,L=jg(lk,[]);L.forEach(x=>{if(x.r===r.id){x.s=0;delete x.r}});jsv(lk,L);
  if(isU()){loadU();drawA();drawJ()}
}
function drawLog(){
  [["#lg1",false],["#lg2",true]].forEach(([id,oil])=>{
    const L=LG.map((x,i)=>[x,i]).filter(p=>(p[0].k===OIL)===oil).slice(0,5);
    $(id).innerHTML=L.map(([x,i])=>`<li><b>${esc(x.k)}: ${+x.q} ${oil?"liter":"kg"}</b><span class="mu">${tm(x.t)}, ${x.s===1?"sudah didaftarkan jemput":x.s===2?"dikosongkan":"masih di stok"}</span>${!x.s&&isU()?`<button class="lk" data-lg="${i}" type="button">Hapus catatan</button>`:""}</li>`).join("")||`<li class="mu">Belum ada catatan setoran.</li>`;
  });
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-lg]");if(!b||!isU())return;const i=+b.dataset.lg,x=LG[i];if(!x||x.s)return;
  if(x.k===OIL){JR=Math.max(0,+(JR-x.q).toFixed(2));lsSet(K2("ugc-jar"),JR)}else{ST[x.k]=Math.max(0,+((ST[x.k]||0)-x.q).toFixed(2));jsv(K2("ugc-stash"),ST)}
  LG.splice(i,1);saveLG();drawA();drawJ();drawS();toast("Catatan setoran dihapus.");
});
const AR=Object.keys(KP),BD=Math.round(HIP*0.9);
const stot=()=>Object.keys(ST).filter(k=>P[k]).reduce((a,k)=>a+ST[k],0);
function clearStash(st,id){ST={};jsv(K2("ugc-stash"),ST);closeLog(false,st||2,id);drawA();drawS()}
function clearJL(st,id){JR=0;lsSet(K2("ugc-jar"),0);closeLog(true,st||2,id);drawJ();drawS()}
// Anorganik
$("#at").innerHTML=K.map(k=>`<option>${k}</option>`).join("");
const calcA=()=>{const k=$("#at").value;$("#av2").textContent=rp((parseFloat($("#aw").value)||0)*ref(k));$("#ah").textContent="("+rp(ref(k))+" per kg)";drawCmp()};
$("#aw").oninput=calcA;$("#at").onchange=calcA;
$("#ab").onclick=()=>{if(needU())return;const w=parseFloat($("#aw").value),k=$("#at").value;if(!(w>0)){toast("Isi berat dulu.");return}const pv0=stot();ST[k]=(ST[k]||0)+w;jsv(K2("ugc-stash"),ST);addLog(k,w);if(pv0<MIN&&stot()>=MIN)notify("Stok anorganik sudah "+stot().toFixed(1)+" kg. Daftarkan untuk jemput hari Rabu.","user");$("#aw").value="";calcA();drawA();drawS();toast(w+" kg "+k+" dicatat ke stok.")};
$("#ac").onclick=()=>{if(!needU())clearStash()};
function drawA(){
  const ks=Object.keys(ST).filter(k=>P[k]&&ST[k]>0),tot=stot(),val=ks.reduce((a,k)=>a+ST[k]*ref(k),0);
  $("#ap2").style.width=Math.min(100,tot/MIN*100)+"%";
  $("#am").innerHTML=`<b>${tot.toFixed(1)} kg</b> dari minimal ${MIN} kg untuk penjemputan. Estimasi nilai <b>${rp(val)}</b>.`;
  $("#al").innerHTML=ks.map(k=>`<li>${k}: ${ST[k].toFixed(1)} kg <span class="mu">${rp(ST[k]*ref(k))}</span></li>`).join("")||`<li class="mu">Belum ada stok.</li>`;
  $("#aa").innerHTML=tot>=MIN?`<a class="btn" href="#ajukan" data-pk>Daftar jemput Rabu</a><p class="mu">Titik kumpul diteruskan ke mitra terdekat. ${ogf(tot,0)?"Ongkir "+rp(ogf(tot,0))+" dipotong dari nilai sampah, jadi yang diterima sekitar "+rp(Math.max(0,val-ogf(tot,0)))+". Capai "+FREE+" kg untuk gratis ongkir.":"Gratis ongkir karena sudah mencapai "+FREE+" kg."}</p>`:`<button class="btn" type="button" disabled>Daftar jemput Rabu</button><p class="mu">Kurang ${(MIN-tot).toFixed(1)} kg lagi untuk kuota jemput. Lanjutkan pengumpulan, atau antar sendiri (drop-off) ke pengepul terdekat di bawah.</p>`;
}
$("#ar").innerHTML=AR.map(a=>`<option>Dekat ${a}</option>`).join("");
function drawN(){
  const a=AR[$("#ar").selectedIndex],c=KP[a];
  $("#an").innerHTML=M.map((m,i)=>[i,m,Math.hypot(c[0]-m.p[0],c[1]-m.p[1])]).filter(x=>!x[1].u&&anM(x[1].j)).sort((x,y)=>x[2]-y[2]).slice(0,3).map(x=>`<li><b>${x[1].n}</b><span class="mu">Sekitar ${(x[2]/60).toFixed(1)} km dari ${a} (perkiraan). Menerima: ${x[1].j}. ${x[1].h}.</span> <a href="#peta" data-i="${x[0]}">Lihat di peta</a></li>`).join("");
}
$("#ar").onchange=()=>{drawN();drawCmp()};
document.addEventListener("click",e=>{
  if(e.target.closest("[data-pk]"))setTimeout(()=>{K.forEach((k,i)=>{$("#k"+i).value=ST[k]||""});est()},0);
  if(e.target.closest("[data-pj]"))setTimeout(()=>{$("#kj").value=JR||"";est()},0);
});
// Jelantah
function drawJ(){
  const a0=akun(),rt0=isRT(),T1="<b>Warga RT:</b> tampung jelantah di rumah pakai botol plastik bekas tertutup (600 ml atau 1,5 liter). Setelah botol penuh, setor ke Pos RT untuk dituang ke jeriken kolektif. Higienis, anti-tumpah, dan volume mudah dicatat dari jumlah botol.",T2="<b>Kos:</b> jelantah bersifat opsional. Cukup sediakan satu botol bekas kolektif di dekat kompor dapur bersama untuk sisa minyak penghuni yang sesekali memasak. Penjaga kos mencatat volumenya saat botol penuh.";
  $("#jt").innerHTML=!a0?T1+"<br>"+T2:rt0?T1:T2;
  $("#jf").style.height=Math.min(100,JR/JMIN*100)+"%";
  $("#jm").innerHTML=`<b>${JR.toFixed(1)} liter</b> dari target ${JMIN} liter`;
  $("#jv").textContent=JR>=JMIN?"Kuota jemput tercapai!":"Kurang "+(JMIN-JR).toFixed(1)+" liter lagi.";
  $("#ja").innerHTML=JR>=JMIN?`<p><b>Waktunya setor!</b> Daftar jemput hari Rabu (${ogf(0,JR)?"ongkir "+rp(ogf(0,JR))+" dipotong dari nilai jelantah":"gratis ongkir"}) atau antar jeriken ke pengepul jelantah.</p><a class="btn" href="#ajukan" data-pj>Daftar jemput Rabu</a>`:"";
  $("#jn").innerHTML=`<li><b>Harga beli pengepul (simulasi)</b><span class="mu">${rp(JL)} per liter, jadi stok saat ini bernilai ${rp(JR*JL)}.</span></li><li><b>Nilai jika diolah jadi biodiesel</b><span class="mu">Sekitar ${rp(BD)} per liter, potensi ${rp(JR*BD)} di hilir. Ini bukan yang diterima penyetor.</span></li>`;
}
document.querySelectorAll("[data-bt]").forEach(b=>b.onclick=()=>{const e=$("#jl");e.value=+((parseFloat(e.value)||0)+parseFloat(b.dataset.bt)).toFixed(2)});
$("#jb").onclick=()=>{if(needU())return;const v=parseFloat($("#jl").value);if(!(v>0)){toast("Isi volume jelantah dulu.");return}const pj0=JR;JR=+(JR+v).toFixed(2);lsSet(K2("ugc-jar"),JR);addLog(OIL,v);if(pj0<JMIN&&JR>=JMIN)notify("Stok jelantah sudah "+JR+" liter. Daftarkan untuk jemput hari Rabu.","user");$("#jl").value="";drawJ();drawS();toast(v+" liter jelantah dicatat ke stok.")};
// Ringkasan dashboard
function drawS(){
  const u=view(),t=stot();
  drawW();drawMW();drawBG();drawPA();drawNM();drawFD();drawMC();drawTD();drawTW();drawRK();drawSD();drawSU();drawLog();drawPoster();document.querySelectorAll("#qm [data-u]").forEach(x=>{x.hidden=!u});$("#sm").hidden=!u;
  $("#sm").innerHTML=`<h3>Kuota jemput</h3><ul class="ls"><li><b>Anorganik</b><span class="mu">${t.toFixed(1)} dari ${MIN} kg ${t>=MIN?"(siap dijemput)":""}</span></li><li><b>Jelantah</b><span class="mu">${JR.toFixed(1)} dari ${JMIN} liter ${JR>=JMIN?"(siap dijemput)":""}</span></li></ul>`;
}
const lbl=()=>{["#rc","#hs","#aq","#ak","#sr"].forEach(s=>{const tb=$(s);if(!tb)return;const t=tb.closest("table"),hs=[...t.querySelectorAll("th")].map(x=>x.textContent.trim());t.classList.add("rt");[...tb.rows].forEach(r=>[...r.cells].forEach((c,i)=>{c.dataset.l=hs[i]||""}))})};
const _rd=render;render=function(){_rd();drawS();lbl()};
const near=(a,kg,L)=>{const c=KP[a]||KP["Kampus Tamansari"],x=M.filter(m=>!m.u&&(!(kg>0)||anM(m.j))&&(!(L>0)||/jelantah/i.test(m.j))&&!CL[m.n]).sort((x,y)=>Math.hypot(c[0]-x.p[0],c[1]-x.p[1])-Math.hypot(c[0]-y.p[0],c[1]-y.p[1]))[0];return x?x.n:""};
let NF=jg("ugc-nf",[]);
if(!NF.length){NF=[{t:Date.now(),m:"Selamat datang di EcoTrade! Mulai dari tab Anorganik untuk mencatat stok titik kumpul.",f:"user",r:false},{t:Date.now(),m:"Selamat datang, mitra! Permintaan penjemputan dari titik kumpul akan muncul di sini.",f:"admin",r:false}];jsv("ugc-nf",NF)}
const vis=n=>!!S&&((S.role==="admin"&&n.f==="admin"&&(!n.to||norm(n.to)===norm(S.nama)))||(S.role==="user"&&n.f==="user"&&(!n.to||n.to===S.id)));
const tm=t=>new Date(t).toLocaleString("id-ID",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
function notify(m,f,to){if(f==="user"&&to===undefined&&isU())to=S.id;NF.unshift({t:Date.now(),m,f,to,r:false});NF.length=Math.min(NF.length,40);jsv("ugc-nf",NF);drawNF()}
function drawNF(){const u=NF.filter(n=>vis(n)&&!n.r).length,b=$("#bn");b.textContent=u>9?"9+":u;b.hidden=!u}
function openNF(){
  const L=NF.filter(vis);
  $("#npb").innerHTML=`<div class="nph"><b>Notifikasi</b><button class="lk ok" id="nx" type="button">Tutup</button></div>`+(L.length?`<ul class="ls">${L.slice(0,12).map(n=>`<li class="${n.r?"":"nu"}"><b>${esc(n.m)}</b><span class="mu">${tm(n.t)}</span></li>`).join("")}</ul>`:`<p class="mu">${isG()?"Notifikasi hanya untuk pemilik akun.":"Belum ada notifikasi."}</p>`);
  $("#nx").onclick=()=>{$("#np").hidden=true};
  $("#np").hidden=false;NF.forEach(n=>{if(vis(n))n.r=true});jsv("ugc-nf",NF);drawNF();
}
$("#bl").onclick=()=>{$("#np").hidden?openNF():$("#np").hidden=true};
document.addEventListener("click",e=>{if(!$("#np").hidden&&!e.target.closest("#np,#bl"))$("#np").hidden=true});
function norm(s){return String(s||"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').trim().toLowerCase()}
function mine(r){return norm(r.mitra)===norm(S.nama)}
function RA(){try{return S&&S.role==="admin"?R.filter(mine):R}catch(e){return R}}
let WH=ls("ugc-wh")===1;
function drawW(){
  const u=view();$("#wl").hidden=!u;if(!u)return;
  const sd=saldo();
  $("#wb").textContent=WH?"Rp ••••••":rp(sd);$("#we").textContent=WH?"🙈":"👁️";
  $("#wp").textContent=WH?"•••":PT();$("#ws").textContent=stot().toFixed(1)+" kg";$("#wj").textContent=JR.toFixed(1)+" L";
  $("#wst").textContent=WH?"Estimasi nilai stok disembunyikan.":"Estimasi stok belum terjual: "+rp(Object.keys(ST).filter(k=>P[k]).reduce((a,k)=>a+ST[k]*ref(k),0)+JR*JL);
  const pp=PT(),nx=RW.map(r=>r[1]).filter(c=>c>pp).sort((a,b)=>a-b)[0];
  $("#wn").innerHTML=WH?"Poin disembunyikan.":nx?`<b>${nx-pp} poin lagi</b> untuk hadiah berikutnya: ${RW.find(r=>r[1]===nx)[0]}<div class="pg"><i style="width:${Math.min(100,pp/nx*100)}%"></i></div>`:"<b>Semua hadiah sudah bisa ditukar!</b> Buka menu Tukar poin.";
}
$("#we").onclick=()=>{WH=!WH;lsSet("ugc-wh",WH?1:0);drawW()};
let MH=ls("ugc-mh")===1;
const CL=jg("ugc-closed",{});
function rateUI(r){
  if(r.status!=="Selesai"||(!r.rt&&!isU()))return"";
  const m=esc(r.mitra||"mitra");
  return r.rt?`<p style="margin:14px 0 0">Penilaianmu untuk <b>${m}</b>: <b>${"★".repeat(r.rt)}${"☆".repeat(5-r.rt)}</b></p>`:`<p style="margin:14px 0 6px"><b>Beri nilai untuk ${m}</b> dan dapat 5 poin hijau</p><div class="stars">${[1,2,3,4,5].map(n=>`<button type="button" data-star="${n}" data-sid="${r.id}" aria-label="${n} bintang">☆</button>`).join("")}</div>`;
}
function drawBG(){
  const u=view();$("#bg").hidden=!u;if(!u)return;
  const d=MY().filter(r=>r.status==="Selesai"),kg=d.reduce((a,r)=>a+r.kg,0);
  const B=[["🌱","Pemula hijau","1 penjemputan selesai",d.length>=1],["🧴","Kolektif 10 kg","10 kg anorganik terjual",kg>=10],["🛢️","Pahlawan jelantah","Kumpulkan 5 liter jelantah",JR>=JMIN||d.some(r=>r.l>=JMIN)],["⭐","Penilai","Beri bintang untuk mitra",MY().some(r=>r.rt)],["🤝","Berbagi manfaat","Catat 1 alokasi bersama",WD.some(x=>x.k==="Alokasi")]];
  $("#bg").innerHTML=`<h3>Lencana (${B.filter(b=>b[3]).length} dari ${B.length})</h3><div class="bgs">${B.map(b=>`<div class="bgi${b[3]?"":" lk0"}"><i>${b[0]}</i><span>${b[1]}</span><small>${b[3]?"Terbuka":b[2]}</small></div>`).join("")}</div>`;
}
function drawMW(){
  if(!(S&&S.role==="admin"))return;
  const Q=RA(),nv=Q.filter(r=>r.status==="Selesai").reduce((a,r)=>a+r.nilai,0),rs=Q.filter(r=>r.rt),av=rs.length?rs.reduce((a,r)=>a+r.rt,0)/rs.length:0,cl=!!CL[S.nama],me=S.id==="mitra"?{m:M[0]}:MB.find(x=>x.id===S.id);
  $("#mb3").textContent=MH?"Rp ••••••":rp(nv);$("#me").textContent=MH?"🙈":"👁️";
  $("#mq").textContent=Q.filter(r=>r.status==="Menunggu").length;
  $("#md2").textContent=Q.filter(r=>r.status==="Dijadwalkan"||r.status==="Dijemput").length;
  $("#mg2").textContent=rs.length?av.toFixed(1)+" ★":"-";
  $("#mo").innerHTML=`<i>${cl?"🔴":"🟢"}</i>${cl?"Ditutup, ketuk untuk membuka":"Menerima penjemputan, ketuk untuk menutup"}`;
  const jd=Q.filter(r=>r.status==="Dijadwalkan"||r.status==="Dijemput").sort((a,b)=>a.tgl.localeCompare(b.tgl));
  $("#jd").innerHTML=jd.length?`<ul class="ls">${jd.map(r=>`<li><b>${fd(r.tgl)}, ${r.jam}</b><span class="mu">${esc(r.nama||"Warga")} di ${esc(arL(r.area))}${r.alamat?" ("+esc(r.alamat)+")":""}. ${r.kg} kg${r.l?" + "+r.l+" L jelantah":""}.</span>${act(r)}<button class="lk ok" data-chat="${r.id}">Chat</button></li>`).join("")}</ul>`:`<p class="mu">Belum ada penjemputan terjadwal. Jadwalkan dari daftar permintaan masuk.</p>`;
  $("#rv").innerHTML=`<h3>Ulasan warga</h3>`+(rs.length?`<p style="margin:0 0 6px"><b style="font-size:22px">${av.toFixed(1)} ★</b> <span class="mu">dari ${rs.length} ulasan</span></p><ul class="ls">${rs.slice(0,4).map(r=>`<li><b>${"★".repeat(r.rt)}${"☆".repeat(5-r.rt)}</b><span class="mu">${esc(r.nama||"Warga")}, ${r.id}</span></li>`).join("")}</ul>`:`<p class="mu">Belum ada ulasan. Warga bisa menilai setelah penjemputan selesai.</p>`);
  $("#pf").innerHTML=`<h3>Profil usaha</h3><ul class="ls"><li><b>Nama usaha</b><span class="mu">${esc(S.nama)}</span></li>`+(me?`<li><b>Area layanan</b><span class="mu">${me.m.u?area(me.m):me.m.k}</span></li><li><b>Alamat dan jam</b><span class="mu">${me.m.a}. ${me.m.h}</span></li><li><b>Menerima</b><span class="mu">${me.m.j}</span></li>`:`<li class="mu">Akun demo. Daftar sebagai mitra untuk mengisi profil usaha sungguhan.</li>`)+`<li><b>Status penerimaan</b><span class="mu">${cl?"Ditutup sementara":"Menerima penjemputan"}. Ubah lewat tombol Buka atau Tutup di dashboard.</span></li></ul>`;
}
$("#me").onclick=()=>{MH=!MH;lsSet("ugc-mh",MH?1:0);drawMW()};
$("#mo").onclick=()=>{CL[S.nama]=!CL[S.nama];jsv("ugc-closed",CL);drawMW();fillMt();toast(CL[S.nama]?"Penerimaan penjemputan ditutup sementara.":"Penerimaan penjemputan dibuka kembali.")};
document.addEventListener("click",e=>{
  const s=e.target.closest("[data-star]");
  if(s){const r=R.find(x=>x.id===s.dataset.sid);if(r&&!r.rt&&isU()&&r.u===S.id){r.rt=+s.dataset.star;save();lsSet(K2("ugc-bn"),ls(K2("ugc-bn"))+5);notify("Warga memberi "+r.rt+" bintang untuk penjemputan "+r.id+".","admin",r.mitra);render();toast("Terima kasih! Kamu dapat 5 poin hijau.")}return}
});
function drawPA(){
  const u=view();$("#pa").hidden=!u;if(!u)return;
  const r=MY().find(x=>x.status==="Menunggu"||x.status==="Dijadwalkan"||x.status==="Dijemput");
  if(!r){$("#pa").innerHTML=`<h3>Penjemputan aktif</h3><p class="mu">Belum ada penjemputan aktif. Kumpulkan stok sampai ${MIN} kg atau ${JMIN} liter, lalu daftarkan untuk jemput hari Rabu.</p><a class="btn" href="#anorganik">${isG()?"Lihat stok":"Catat setoran"}</a>`;return}
  const st=["Diajukan","Dijadwalkan","Dijemput","Selesai"],i={Menunggu:0,Dijadwalkan:1,Dijemput:2}[r.status];
  $("#pa").innerHTML=`<h3>Penjemputan aktif</h3><p style="margin:0 0 4px"><b>${r.id}</b> bersama <b>${esc(r.mitra||"mitra terdekat")}</b></p><p class="mu" style="margin:0 0 12px">${fd(r.tgl)}, ${r.jam}. ${esc(arL(r.area))}</p><div class="tr">${st.map((s,n)=>`<div class="${n<=i?"on":""}"><i>${n<i?"✓":n+1}</i><span>${s}</span></div>`).join("")}</div><p style="margin:14px 0 0"><a class="lnk" href="#riwayat" data-t="${r.id}">Lacak selengkapnya</a> ${isU()?`<button class="lk ok" data-chat="${r.id}">Chat mitra</button>`:""}</p>`;
}
function drawNM(){
  const u=!!S&&(S.role==="user"||S.role==="guest");$("#nm").hidden=!u;if(!u)return;
  const r0=MY()[0],a=r0&&KP[r0.area]?r0.area:"Kampus Tamansari",c=KP[a];
  const L=M.map((m,i)=>[i,m,Math.hypot(c[0]-m.p[0],c[1]-m.p[1])]).filter(x=>!x[1].u).sort((x,y)=>x[2]-y[2]).slice(0,4);
  $("#nm").innerHTML=`<h3>Mitra terdekat dari ${a.replace("Kampus ","")}</h3><ul class="ls">${L.map(x=>{const m=x[1],rs=R.filter(r=>norm(r.mitra)===norm(m.n)&&r.rt),av=rs.length?(rs.reduce((s,r)=>s+r.rt,0)/rs.length).toFixed(1)+" ★ ("+rs.length+" ulasan)":"belum ada ulasan",cl=!!CL[m.n];return `<li><b>${m.n}</b> <span class="b ${cl?"x":"s"}">${cl?"Tutup":"Buka"}</span><span class="mu">Sekitar ${(x[2]/60).toFixed(1)} km. Menerima ${m.j}. ${av}.</span><a class="lnk" href="#peta" data-i="${x[0]}">Lihat di peta</a></li>`}).join("")}</ul>`;
}
function drawFD(){
  const L=NF.filter(vis).slice(0,5),h=`<h3>Aktivitas terbaru</h3>`+(L.length?`<ul class="ls">${L.map(n=>`<li><b>${esc(n.m)}</b><span class="mu">${tm(n.t)}</span></li>`).join("")}</ul>`:`<p class="mu">Belum ada aktivitas.</p>`);
  $("#fd").hidden=!(S&&S.role==="user");$("#fm").hidden=!(S&&S.role==="admin");
  if(S&&S.role==="user")$("#fd").innerHTML=h;if(S&&S.role==="admin")$("#fm").innerHTML=h;
}
function drawMC(){
  if(!(S&&S.role==="admin"))return;
  const Q=RA().filter(r=>r.status==="Menunggu"||r.status==="Dijadwalkan"||r.status==="Dijemput");
  const D=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()+i);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());const k=d.toISOString().slice(0,10);return[k.slice(8),+Q.filter(r=>r.tgl===k).reduce((a,r)=>a+r.kg+(r.l||0),0).toFixed(1)]});
  $("#mc").innerHTML=`<h3>Muatan 7 hari ke depan (kg atau liter)</h3><svg id="mcs" viewBox="0 0 360 170" width="100%" role="img" aria-label="Grafik muatan 7 hari ke depan"></svg>`;
  bars("#mcs",D);
}
document.addEventListener("click",e=>{
  if(e.target.closest("[data-nf]")){$("#bl").click();return}
  if(e.target.closest("[data-bg]")){e.preventDefault();const b=$("#bg");if(b&&!b.hidden)b.scrollIntoView({behavior:"smooth",block:"center"})}
});
const CH=jg("ugc-chat",{}),QR={user:["Kapan dijemput?","Titik jemput di depan gerbang ya","Terima kasih!"],admin:["Saya otw ke lokasi","Mohon sampah dipilah dulu","Berat sudah saya timbang"]};
let cid=null;
function chatUI(r){try{return chatUI2(r)}catch(e){return""}}
function chatUI2(r){
  if(!r.mitra||r.status==="Dibatalkan"||!(isU()||(S&&S.role==="admin")))return"";
  return `<p style="margin:14px 0 0"><button class="btn" type="button" data-chat="${r.id}">Chat dengan ${esc(r.mitra)}</button></p>`+(r.wa&&r.status==="Dijemput"&&S.role==="user"?`<div class="est" style="margin-top:14px"><b>Konfirmasi timbangan</b><br>Mitra menimbang <b>${r.wa} kg</b> (perkiraanmu ${r.kg} kg). Nilai baru <b>${rp(r.wn)}</b>.<p style="margin:10px 0 0"><button class="btn" data-ok="${r.id}" type="button">Setujui</button> <button class="gh" style="width:auto;padding:8px 14px" data-chat="${r.id}" type="button">Tanyakan lewat chat</button></p></div>`:"");
}
function openChat(id){
  const r=R.find(x=>x.id===id);if(!r||!(isU()||(S&&S.role==="admin")))return;cid=id;
  const L=CH[id]||[],who=S.role==="user"?(r.mitra||"mitra"):(r.nama||"warga");
  $("#cmb").innerHTML=`<div class="nph"><b>Chat dengan ${esc(who)}</b><button class="lk ok" id="cx" type="button">Tutup</button></div><p class="mu" style="margin:0">Permintaan ${r.id}, ${r.kg} kg${r.l?" + "+r.l+" L":""}</p><div class="cl" id="cl">${L.length?L.map(m=>`<div class="cb${m.f===S.role?" me":""}"><small>${esc(m.n)}, ${tm(m.t)}</small>${esc(m.m)}</div>`).join(""):`<p class="mu">Belum ada pesan. Mulai percakapan.</p>`}</div><div class="chips">${QR[S.role].map(q=>`<button class="lk" data-q="${esc(q)}" type="button">${esc(q)}</button>`).join("")}</div><div class="cf"><input id="ci" placeholder="Tulis pesan" autocomplete="off"><button class="btn" id="cs2" type="button">Kirim</button></div>`;
  $("#cm").hidden=false;$("#cx").onclick=()=>{$("#cm").hidden=true};$("#cs2").onclick=()=>sendChat($("#ci").value);
  $("#ci").onkeydown=e=>{if(e.key==="Enter")sendChat($("#ci").value)};
  const l=$("#cl");l.scrollTop=l.scrollHeight;$("#ci").focus();
}
function sendChat(t){
  t=(t||"").trim();if(!t||!cid)return;const r=R.find(x=>x.id===cid);
  (CH[cid]||(CH[cid]=[])).push({f:S.role,n:S.nama,m:t,t:Date.now()});jsv("ugc-chat",CH);
  notify("Pesan baru dari "+S.nama+" ("+cid+"): "+t.slice(0,60),S.role==="user"?"admin":"user",S.role==="user"?r.mitra:(r.u||"-"));openChat(cid);
}
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-chat]");if(c){openChat(c.dataset.chat);return}
  const q=e.target.closest("[data-q]");if(q){sendChat(q.dataset.q);return}
  if(e.target===$("#cm")){$("#cm").hidden=true;return}
  const ok=e.target.closest("[data-ok]");
  if(ok){const r=R.find(x=>x.id===ok.dataset.ok);if(r&&r.wa&&isU()&&r.u===S.id){r.kg=r.wa;r.nilai=r.wn;r.status="Selesai";delete r.wa;delete r.wn;save();notify("Warga menyetujui timbangan "+r.id+" ("+r.kg+" kg). Permintaan selesai.","admin",r.mitra);notify("Permintaan "+r.id+" selesai. Nilai "+rp(r.nilai)+" masuk ke saldo kas bersama.","user");render();toast("Timbangan disetujui. Permintaan selesai.")}}
});
document.addEventListener("click",e=>{
  const b=e.target.closest('[data-a="sl"]');if(!b)return;
  const r=R.find(x=>x.id===b.dataset.id);if(!r)return;e.stopPropagation();
  if(!r.kg){r.status="Selesai";save();render();notify("Permintaan "+r.id+" selesai.","user",r.u||"-");toast("Permintaan "+r.id+" selesai.");return}
  $("#cmb").innerHTML=`<div class="nph"><b>Timbangan aktual ${r.id}</b><button class="lk ok" id="cx" type="button">Tutup</button></div><p class="mu">Perkiraan warga ${r.kg} kg. Masukkan berat hasil timbang, lalu warga akan menyetujui nilainya.</p><label style="display:flex;flex-direction:column;gap:5px;font-weight:600;font-size:13px">Berat aktual (kg)<input id="wv" type="number" min="0" step="0.1" value="${r.wa||r.kg}"></label><p style="margin:14px 0 0"><button class="btn" id="wk" type="button">Kirim ke warga</button></p>`;
  $("#cm").hidden=false;$("#cx").onclick=()=>{$("#cm").hidden=true};
  $("#wk").onclick=()=>{const v=parseFloat($("#wv").value);if(!(v>0)){toast("Isi berat dulu.");return}r.wa=+v.toFixed(1);r.wn=Math.max(0,Math.round((r.nilai+(r.ong||0))*(r.wa/r.kg))-(r.ong||0));save();$("#cm").hidden=true;notify("Mitra menimbang "+r.wa+" kg untuk "+r.id+" (perkiraanmu "+r.kg+" kg). Nilai baru "+rp(r.wn)+". Mohon konfirmasi di Riwayat.","user",r.u||"-");render();toast("Timbangan dikirim. Menunggu persetujuan warga.")};
},true);
function drawTD(){
  const d=R.filter(r=>r.status==="Selesai"),kg=d.reduce((a,r)=>a+r.kg,0),lt=d.reduce((a,r)=>a+(r.l||0),0);
  $("#tdv").innerHTML=[["🧴",kg.toFixed(1)+" kg","Anorganik terkumpul"],["🛢️",lt.toFixed(1)+" L","Jelantah terkumpul"],["🌍",eco(kg)[0].toFixed(0)+" kg","CO₂ dihemat"],["🏪",M.length,"Mitra di peta"]].map(s=>`<div class="bgi"><i>${s[0]}</i><span>${s[1]}</span><small>${s[2]}</small></div>`).join("");
}
const TUR=[["🖨️","Pasang poster di titik kumpul","Sediakan karung pilah dan jeriken, lalu cetak poster panduan. Penghuni atau warga menyetor tanpa membuka aplikasi."],["🧴","Catat stok kolektif","Catat setoran di tab Anorganik dan Jelantah. Estimasi nilainya langsung terlihat."],["🚛","Daftar jemput Rabu","Setelah 5 kg atau 5 liter, daftar paling lambat Selasa. Hasilnya dicatat untuk manfaat bersama."]];
function tur(n){
  const s=TUR[n];if(!s){lsSet("ugc-tur",1);$("#cm").hidden=true;return}
  $("#cmb").innerHTML=`<div style="display:flex;gap:12px;align-items:center"><svg viewBox="0 0 90 110" aria-hidden="true" style="width:56px;height:68px;flex:none"><use href="#c-bin"/></svg><div><p class="mu" style="margin:0">Tur ${n+1} dari ${TUR.length}</p><h3 style="margin:2px 0 4px">${s[0]} ${s[1]}</h3><p style="margin:0">${s[2]}</p></div></div><div class="mrow"><button class="gh" id="tsk" type="button">Lewati</button><button class="btn" id="tnx" type="button" style="flex:1">${n+1<TUR.length?"Lanjut":"Selesai"}</button></div>`;
  $("#cm").hidden=false;$("#tsk").onclick=()=>tur(99);$("#tnx").onclick=()=>tur(n+1);
}
$("#tr0").onclick=()=>tur(0);
function anM(j){return /anorganik/i.test(j)||!/jelantah/i.test(j)}
function hrg(k){try{const v=$("#mt").value;if(!/^Otomatis/.test(v))return pof(v,k);const[kg,L]=qty();return pof(near(f.area.value,kg||1,L),k)}catch(e){return ref(k)}}
function hrgM(k){try{return S&&S.role==="admin"?pof(S.nama,k):ref(k)}catch(e){return ref(k)}}
function wdT(){return WD.reduce((a,x)=>a+x.a,0)}
function saldo(){return Math.max(0,MY().filter(r=>r.status==="Selesai").reduce((a,r)=>a+r.nilai,0)-wdT())}
function drawCmp(){
  const k=$("#at").value,w=parseFloat($("#aw").value)||1,a=AR[$("#ar").selectedIndex],c=KP[a];
  const all=M.map((m,i)=>[i,m,Math.hypot(c[0]-m.p[0],c[1]-m.p[1])]).filter(x=>anM(x[1].j));
  const L=all.filter(x=>x[1].u).concat(all.filter(x=>!x[1].u).sort((x,y)=>x[2]-y[2]).slice(0,3)).map(x=>[x[0],x[1],x[2],pof(x[1].n,k)]),best=Math.max(...L.map(x=>x[3]));
  $("#cmp").innerHTML=`<h3>Perbandingan harga: ${k}</h3><ul class="ls">${L.map(x=>`<li><b>${x[1].n}</b>${x[1].u?` <span class="b i">Acuan</span>`:""}${x[3]===best&&L.some(y=>y[3]!==best)?` <span class="b s">Harga terbaik</span>`:""}${CL[x[1].n]?` <span class="b x">Tutup</span>`:""}<span class="mu">${rp(x[3])} per kg, ${x[1].u?"di Baleendah":(x[2]/60).toFixed(1)+" km"}. Estimasi untuk ${w} kg: ${rp(x[3]*w)}.</span></li>`).join("")}</ul><p class="mu">Mitra yang belum mengatur harga mengikuti harga acuan Bank Sampah Bersinar. Isi berat di kalkulator untuk melihat estimasi.</p>`;
}
function drawSD(){
  const el=$("#sdt"),m=manfaat(),cur=el.value;el.innerHTML=m.map(x=>`<option>${x}</option>`).join("");if(m.includes(cur))el.value=cur;
  $("#sdv").textContent=rp(saldo());
  $("#sdl").innerHTML=WD.slice(0,5).map(x=>`<li><b>${x.k==="Alokasi"?esc(x.to):esc(x.k)}: ${rp(x.a)}</b><span class="mu">${x.c?esc(x.c)+", ":""}${tm(x.t)}</span></li>`).join("")||`<li class="mu">Belum ada alokasi.</li>`;
}
$("#sdb").onclick=()=>{
  if(needU())return;const t=$("#sdt").value,n=parseInt($("#sdn").value);
  if(!(n>=5000)){toast("Minimal Rp5.000.");return}if(n>saldo()){toast("Saldo kas bersama tidak cukup.");return}
  WD.unshift({t:Date.now(),k:"Alokasi",a:n,to:t,c:$("#sdk").value.trim()});jsv(K2("ugc-wd"),WD);
  notify("Alokasi "+rp(n)+" untuk "+t+" dicatat.","user");$("#sdn").value="";$("#sdk").value="";drawSD();render();
  toast("Alokasi "+rp(n)+" untuk "+t+" dicatat (simulasi).");
};
function drawPoster(){
  const a=akun(),rt=isRT(),nm=a&&a.tmp?a.tmp:"Titik kumpul EcoTrade",tgl=fd(rabu());
  const setor=!a?"Penghuni kos setor setiap hari. Warga RT mengumpulkan sepekan, lalu setor ke Pos RT setiap Selasa.":rt?"Kumpulkan dan pilah di rumah selama sepekan, lalu setor serentak ke Pos RT setiap Selasa.":"Penghuni kos boleh setor setiap hari ke wadah di area bersama. Tidak perlu membuka aplikasi.";
  const untuk=!a?"kepentingan bersama: galon air minum atau token listrik area umum (kos), kas sosial atau pengurangan iuran kebersihan (RT)":rt?"kas sosial RT atau pengurangan iuran kebersihan":"subsidi galon air minum atau token listrik area umum";
  $("#poster").innerHTML=`<h2>Pilah di sini, hasilnya untuk bersama</h2><p><b>${esc(nm)}</b></p>
  <div class="po2"><div class="poy"><h3>🧺 Masuk karung pilah</h3><ul><li><b>Botol plastik PET</b>: kosong, dibilas, diremukkan</li><li><b>Kardus</b>: kering, lakban dilepas, diratakan</li><li><b>Kaleng</b> makanan atau minuman: kosong dan dibilas</li></ul></div><div class="poj"><h3>🛢️ Minyak jelantah</h3><ul><li><b>Sudah dingin</b>, saring sisa makanan, jangan dicampur air</li>${!a?"<li>RT: isi botol 600 ml/1,5 L di rumah, setor ke Pos RT saat penuh</li><li>Kos: tuang ke botol kolektif di dapur bersama (opsional)</li>":rt?"<li>Tampung di botol bekas tertutup (600 ml/1,5 L) di rumah</li><li>Setelah penuh, setor ke Pos RT untuk dituang ke jeriken kolektif</li>":"<li>Opsional: tuang ke satu botol kolektif di dekat kompor dapur bersama</li>"}</ul></div></div>
  <div class="pob pon"><b>✋ Jangan dimasukkan:</b> sisa makanan dan sampah organik, gelas plastik, plastik kemasan, kaca, kaleng aerosol, dan tabung gas.</div>
  <div class="pob"><h3>📅 Jadwal</h3><p>${setor}</p><p><b>Mitra menjemput hari Rabu, ${JAM}</b>, jika stok sudah ${MIN} kg atau ${JMIN} liter.</p></div>
  <div class="pob poy"><h3>🤝 Hasil penjualan</h3><p>Dipakai untuk ${untuk}.</p></div>
  <p style="text-align:center;font-size:12px">EcoTrade, prototipe layanan pengepulan sampah sekitar UNISBA</p>`;
  const w=["*Pilah sampah bersama EcoTrade* ♻️",nm,"","Diterima: botol plastik PET, kardus, kaleng, dan minyak jelantah (jeriken terpisah).","Belum diterima: organik, gelas plastik, plastik kemasan, kaca, kaleng aerosol, tabung gas.","",setor,"Jemput mitra berikutnya: Rabu, "+tgl+", "+JAM+" (minimal "+MIN+" kg atau "+JMIN+" liter)."];
  if(a)w.push("Stok saat ini: "+stot().toFixed(1)+" kg anorganik dan "+JR.toFixed(1)+" liter jelantah.");
  w.push("Hasilnya untuk "+untuk+".");
  $("#pwa").href="https://wa.me/?text="+encodeURIComponent(w.join("\n"));
}
$("#pcet").onclick=()=>window.print();
function drawSU(){
  if(!(S&&S.role==="su"))return;
  const nm=r=>{const a=A.find(x=>x.id===r.u);return a?a.tmp||a.nama:r.nama||"-"};
  $("#sus").innerHTML=[["🏘️",A.length,"Akun RT/Kos"],["🏪",MB.length+1,"Akun mitra"],["📥",R.length,"Total permintaan"],["🚛",R.filter(r=>r.tgl===rabu()&&r.status!=="Dibatalkan").length,"Terdaftar Rabu depan"]].map(s=>`<div class="card st"><i>${s[0]}</i><div><b>${s[1]}</b><span>${s[2]}</span></div></div>`).join("");
  $("#sr").innerHTML=R.length?R.map(r=>`<tr><td><b>${r.id}</b></td><td>${esc(nm(r))}</td><td>${fd(r.tgl)}<br><span class="mu">${r.jam}</span></td><td>${esc(r.mitra||"-")}</td><td>${r.kg} kg${r.l?" + "+r.l+" L":""}</td><td><span class="b ${BC[r.status]}">${r.status}</span></td></tr>`).join(""):`<tr><td colspan="6">Belum ada permintaan.</td></tr>`;
  $("#sua").innerHTML=A.map((a,i)=>`<li><b>${esc(akunL(a,i))}</b><span class="mu">${esc(a.nama)}, ${esc(a.id)}</span></li>`).join("")||`<li class="mu">Belum ada akun.</li>`;
  $("#sum").innerHTML=`<li><b>${BSB}</b><span class="mu">Akun simulasi</span></li>`+MB.map(x=>`<li><b>${esc(x.nama)}</b><span class="mu">${esc(x.id)}, ${esc(x.m.k)}</span></li>`).join("");
}
function drawRK(){
  const g={};R.filter(r=>r.rt).forEach(r=>{const k=norm(r.mitra);(g[k]||(g[k]={n:r.mitra,s:0,c:0})).s+=r.rt;g[k].c++});
  const L=Object.values(g).map(x=>({n:x.n,a:x.s/x.c,c:x.c})).sort((a,b)=>b.a-a.a||b.c-a.c).slice(0,6);
  $("#lb").innerHTML=L.length?L.map((x,i)=>`<div class="lr"><span>${i+1}. ${esc(x.n)}</span><i style="width:${x.a/5*100}%"></i><b>${x.a.toFixed(1)}★</b></div>`).join(""):`<p class="mu">Belum ada ulasan. Beri bintang setelah penjemputan selesai.</p>`;
}
function wk0(){const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());const g=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()-g+1);return d.toISOString().slice(0,10)}
function drawTW(){
  const u=view();$("#tw").hidden=!u;if(!u)return;
  const s=wk0(),e=new Date(s+"T00:00:00Z");e.setUTCDate(e.getUTCDate()+6);const en=e.toISOString().slice(0,10);
  const pk=MY().some(r=>r.tgl>=s&&r.tgl<=en&&r.status!=="Dibatalkan")||stot()>=MIN,jl=JR>=1||MY().some(r=>r.l>0&&r.tgl>=s&&r.tgl<=en);
  const T=[["Kumpulkan stok 5 kg atau daftar 1 penjemputan",pk?1:0,1,pk],["Catat stok jelantah 1 liter",jl?1:0,1,jl]],done=T.every(t=>t[3]);let got=false;try{got=localStorage.getItem(K2("ugc-wkd"))===s}catch(x){}
  $("#tw").innerHTML=`<h3>Tantangan mingguan</h3><p class="mu" style="margin:0 0 8px">${fd(s)} sampai ${fd(en)}. Selesaikan keduanya untuk 20 poin hijau.</p><ul class="ls">${T.map(t=>`<li><b>${t[3]?"✅":"⬜"} ${t[0]}</b><div class="pg"><i style="width:${t[1]/t[2]*100}%"></i></div></li>`).join("")}</ul>`+(got?`<p class="mu">Hadiah minggu ini sudah diklaim.</p>`:`<button class="btn" id="twb" type="button"${done?"":" disabled"}>Klaim 20 poin</button>`);
  const b=$("#twb");if(b)b.onclick=()=>{try{localStorage.setItem(K2("ugc-wkd"),s)}catch(x){}lsSet(K2("ugc-bn"),ls(K2("ugc-bn"))+20);notify("Tantangan mingguan selesai! Kamu dapat 20 poin hijau.","user");render();toast("20 poin hijau diklaim!")};
}
$("#mt").onchange=()=>{est();drawMti()};f.area.onchange=()=>{fillMt();est();drawMti()};
function fillMt(){
  const a=f.area.value,c=KP[a]||KP["Kampus Tamansari"],cur=$("#mt").value;
  $("#mt").innerHTML=`<option value="Otomatis (mitra terdekat)">Otomatis (mitra terdekat)</option>`+M.map(m=>({m,d:Math.hypot(c[0]-m.p[0],c[1]-m.p[1])})).sort((x,y)=>(y.m.u||0)-(x.m.u||0)||x.d-y.d).map(x=>`<option value="${esc(x.m.n)}">${x.m.n} (${x.m.u?"mitra utama, Baleendah":(x.d/60).toFixed(1)+" km"}${CL[x.m.n]?", tutup":""})</option>`).join("");
  if([...$("#mt").options].some(o=>o.value===cur))$("#mt").value=cur;
  drawMti();
}
function drawMti(){
  const v=$("#mt").value,el=$("#mti");
  if(!v||/^Otomatis/.test(v)){el.textContent="Sistem memilih mitra terdekat yang sedang buka dan menerima jenis sampahmu. Kamu juga bisa memilih mitra lain dari daftar.";return}
  const m=M.find(x=>norm(x.n)===norm(v));if(!m){el.textContent="";return}
  const rs=R.filter(r=>norm(r.mitra)===norm(m.n)&&r.rt),av=rs.length?(rs.reduce((s,r)=>s+r.rt,0)/rs.length).toFixed(1)+" ★ ("+rs.length+" ulasan)":"belum ada ulasan";
  el.innerHTML=`<b>${m.n}</b> ${CL[m.n]?'<span class="b x">Tutup</span>':'<span class="b s">Buka</span>'}<br>Menerima: ${m.j}. Jam antar sendiri: ${m.h}. Rating: ${av}.`;
}
const MB=jg("ugc-mitra",[]);
function rebuildM(){
  $("#ml").innerHTML=M.map((m,i)=>`<li><button class="mi" data-i="${i}"><b>${m.n}</b><span class="mu">${area(m)}</span></button></li>`).join("");
  $("#mt").innerHTML=`<option>Otomatis (mitra terdekat)</option>`+M.map(m=>`<option>${m.n}</option>`).join("");
  drawM();drawN();fillMt();
}
$("#mrA").innerHTML=AR.map(a=>`<option>${a}</option>`).join("");
MB.forEach(x=>M.push(x.m));if(MB.length)rebuildM();
$("#mb2").onclick=()=>showReg(false);
$("#mf").addEventListener("submit",async e=>{
  e.preventDefault();const id=$("#mrH").value.trim(),jn=[...document.querySelectorAll('input[name="mjn"]:checked')].map(c=>c.value);
  if(!jn.length){$("#mrE").textContent="Pilih minimal satu jenis sampah yang diterima.";return}
  if(id.toLowerCase()==="mitra"||MB.some(x=>x.id.toLowerCase()===id.toLowerCase())){$("#mrE").textContent="No. HP ini sudah terdaftar sebagai mitra. Silakan masuk.";return}
  if(norm($("#mrU").value)===norm(BSB)){$("#mrE").textContent="Nama ini dipakai akun mitra utama.";return}
  const a=$("#mrA").value,c=KP[a],nm=$("#mrU").value.trim(),cl=(v,lo,hi)=>Math.max(lo,Math.min(hi,Math.round(v)));
  const rec={id,nama:nm,pw:await hx($("#mrW").value),m:{n:esc(nm),k:a,p:[cl(c[0]+Math.random()*90-45,20,380),cl(c[1]+Math.random()*70-35,20,280)],a:esc($("#mrL").value.trim()),h:esc($("#mrO").value.trim())+" ("+$("#mrR").value+")",j:jn.join(", ")}};
  MB.push(rec);jsv("ugc-mitra",MB);M.push(rec.m);rebuildM();
  $("#mf").reset();showReg(false);start({role:"admin",id,nama:nm});notify("Pendaftaran mitra berhasil. Usahamu kini tampil di peta mitra.","admin");toast("Pendaftaran berhasil. Usahamu kini tampil di peta mitra.");
});
const BARS={user:[["dashboard","🏠","Beranda"],["anorganik","🧴","Anorganik"],["jelantah","🛢️","Jelantah"]],admin:[["admin","📊","Beranda"],["kelola","📋","Permintaan"],["laporan","📈","Laporan"]]};
BARS.guest=BARS.user;BARS.su=[["pantau","📊","Beranda"],["akun","👥","Akun"],["laporan","📈","Laporan"]];
const MORE={user:[["ajukan","🚛","Jemput Rabu"],["poster","🖨️","Poster"],["peta","🗺️","Peta mitra"],["tukar","🎁","Manfaat"],["edukasi","📚","Edukasi"],["riwayat","🕑","Riwayat"],["harga","💰","Harga"],["tentang","ℹ️","Tentang"]],admin:[["tentang","ℹ️","Tentang"],["atur","⚙️","Atur harga"],["peta","🗺️","Peta mitra"]],su:[["peta","🗺️","Peta mitra"],["harga","💰","Harga"],["tentang","ℹ️","Tentang"]]};
MORE.guest=MORE.user;
function buildBar(){
  const r=S.role,lk=x=>`<a href="#${x[0]}" data-v="${x[0]}"><i>${x[1]}</i><span>${x[2]}</span></a>`;
  $("#fb").innerHTML=BARS[r].map(lk).join("")+`<button id="mxo" type="button" aria-label="Menu lainnya"><i>☰</i><span>Lainnya</span></button>`;
  $("#mxb").innerHTML=`<p class="mu" style="margin:0 0 12px"><b>${esc(S.nama)}</b>, ${{admin:"mitra pengepul",guest:"tamu",su:"admin",user:(A.find(x=>x.id===S.id)||{}).tipe||"pengelola RT / Kos"}[r]}</p><div class="mg">${MORE[r].map(lk).join("")}</div><div class="mrow"><button class="gh" id="mth" type="button">${isDark()?"☀️ Tema terang":"🌙 Tema gelap"}</button><button class="gh" id="mlo" type="button">${r==="guest"?"Masuk atau daftar":"Keluar"}</button></div>`;
  $("#mxo").onclick=()=>{$("#mx").hidden=!$("#mx").hidden};
  $("#mth").onclick=()=>{const t=isDark()?"light":"dark";document.documentElement.dataset.theme=t;try{localStorage.setItem("ugc-theme",t)}catch(e){}paintTh();$("#mth").textContent=isDark()?"☀️ Tema terang":"🌙 Tema gelap"};
  $("#mlo").onclick=()=>{$("#mx").hidden=true;$("#lo").click()};
  route();
}
$("#mx").onclick=e=>{if(e.target.id==="mx")$("#mx").hidden=true};
calcA();drawA();drawN();drawJ();drawS();lbl();fillMt();drawMti();
