// ================= 1. SEUS LINKS, WALLPAPER E FOTOS =================
const MEU_CANAL = "https://www.youtube.com/@eoon1x";
const MEU_VIDEO = "https://www.youtube.com";
const MEU_DISCORD = "https://discord.com";
const PEDIR_COMENTARIO = true;
const FUNDO_URL = "Project 6 [78B6961].mp4";
const FOTO_LOGO = "IMG-20261214-WA0001.jpg";
const FOTO_DISCORD = "IMG-20261214-WA0001.jpg";
const FOTO_YOUTUBE = "IMG-20261214-WA0002.jpg";

// ================= 2. SEUS EXECUTORES E JOGOS =================
const ITENS = [
  {id:"delta",grupo:"EXECUTORES ANDROID",categoria:"Executores Android",nome:"DELTA EXECUTOR",imagem:"",link:"https://link-target.net/11166291/Hrltc1lkg8cW",linkDireto:"",tutorial:""},
  {id:"exec-2",grupo:"EXECUTORES ANDROID",categoria:"Executores Android",nome:"EXECUTOR ANDROID 2",imagem:"",link:"",linkDireto:"",tutorial:""},
  {id:"exec-3",grupo:"EXECUTORES ANDROID",categoria:"Executores Android",nome:"EXECUTOR ANDROID 3",imagem:"",link:"",linkDireto:"",tutorial:""},
  {id:"exec-4",grupo:"EXECUTORES ANDROID",categoria:"Executores Android",nome:"EXECUTOR ANDROID 4",imagem:"",link:"",linkDireto:"",tutorial:""},

  {id:"99n-1",grupo:"99 NIGHTS IN FOREST",nome:"99 NIGHTS HUB 1",imagem:"roblox-99.webp",link:"",linkDireto:"",tutorial:""},
  {id:"99n-2",grupo:"99 NIGHTS IN FOREST",nome:"99 NIGHTS HUB 2",imagem:"roblox-99.webp",link:"",linkDireto:"",tutorial:""},
  {id:"99n-3",grupo:"99 NIGHTS IN FOREST",nome:"99 NIGHTS HUB 3",imagem:"roblox-99.webp",link:"",linkDireto:"",tutorial:""},
  {id:"99n-4",grupo:"99 NIGHTS IN FOREST",nome:"99 NIGHTS HUB 4",imagem:"roblox-99.webp",link:"",linkDireto:"",tutorial:""},

  {id:"blox-fruits",grupo:"BLOX FRUITS",statusTexto:"ATUALIZADO E SEM KEY!",nome:"BLOOM HUB",imagem:"H6UTJVZMWBM6ZOVX47ZBKAEUPQ.jpg",link:"https://link-hub.net/11166291/eACjGTNMe65b",linkDireto:"",tutorial:""},
  {id:"bf-2",grupo:"BLOX FRUITS",nome:"OLD CENTUDOX V3",imagem:"IMG-20261214-WA0003.jpg",link:"https://link-target.net/11166291/gAWp7F7iNA7L",linkDireto:"",tutorial:""},
  {id:"bf-3",grupo:"BLOX FRUITS",nome:"BLOX FRUITS HUB 3",imagem:"IMG-20261214-WA0003.jpg",link:"",linkDireto:"",tutorial:""},
  {id:"bf-4",grupo:"BLOX FRUITS",nome:"BLOX FRUITS HUB 4",imagem:"IMG-20261214-WA0003.jpg",link:"",linkDireto:"",tutorial:""},

  {id:"vs-1",grupo:"VOX SEAS",nome:"VOX SEAS HUB 1",imagem:"channels4_profile.jpg",link:"",linkDireto:"",tutorial:""},
  {id:"vs-2",grupo:"VOX SEAS",nome:"VOX SEAS HUB 2",imagem:"channels4_profile.jpg",link:"",linkDireto:"",tutorial:""},
  {id:"vs-3",grupo:"VOX SEAS",nome:"VOX SEAS HUB 3",imagem:"channels4_profile.jpg",link:"",linkDireto:"",tutorial:""},
  {id:"vs-4",grupo:"VOX SEAS",nome:"VOX SEAS HUB 4",imagem:"channels4_profile.jpg",link:"",linkDireto:"",tutorial:""},

  {id:"kl-1",grupo:"KING LEGACY",nome:"KING LEGACY HUB 1",imagem:"kinglegacy.jpeg",link:"",linkDireto:"",tutorial:""},
  {id:"kl-2",grupo:"KING LEGACY",nome:"KING LEGACY HUB 2",imagem:"kinglegacy.jpeg",link:"",linkDireto:"",tutorial:""},
  {id:"kl-3",grupo:"KING LEGACY",nome:"KING LEGACY HUB 3",imagem:"kinglegacy.jpeg",link:"",linkDireto:"",tutorial:""},
  {id:"kl-4",grupo:"KING LEGACY",nome:"KING LEGACY HUB 4",imagem:"kinglegacy.jpeg",link:"",linkDireto:"",tutorial:""},

  {id:"ad-1",grupo:"ANIME DIMENSIONS",nome:"ANIME DIMENSIONS HUB 1",imagem:"animedimensions.jpeg",link:"",linkDireto:"",tutorial:""},
  {id:"ad-2",grupo:"ANIME DIMENSIONS",nome:"ANIME DIMENSIONS HUB 2",imagem:"animedimensions.jpeg",link:"",linkDireto:"",tutorial:""},
  {id:"ad-3",grupo:"ANIME DIMENSIONS",nome:"ANIME DIMENSIONS HUB 3",imagem:"animedimensions.jpeg",link:"",linkDireto:"",tutorial:""},
  {id:"ad-4",grupo:"ANIME DIMENSIONS",nome:"ANIME DIMENSIONS HUB 4",imagem:"animedimensions.jpeg",link:"",linkDireto:"",tutorial:""},

  {id:"tf-1",grupo:"THROW FOOD",nome:"THROW FOOD HUB 1",imagem:"animal.jpeg",link:"",linkDireto:"",tutorial:""},
  {id:"tf-2",grupo:"THROW FOOD",nome:"THROW FOOD HUB 2",imagem:"animal.jpeg",link:"",linkDireto:"",tutorial:""},
  {id:"tf-3",grupo:"THROW FOOD",nome:"THROW FOOD HUB 3",imagem:"animal.jpeg",link:"",linkDireto:"",tutorial:""},
  {id:"tf-4",grupo:"THROW FOOD",nome:"THROW FOOD HUB 4",imagem:"animal.jpeg",link:"",linkDireto:"",tutorial:""},

  {id:"apl-1",grupo:"ANIME PIXEL LEGENDS",nome:"ANIME PIXEL HUB 1",imagem:"pixel.jpg",link:"",linkDireto:"",tutorial:""},
  {id:"apl-2",grupo:"ANIME PIXEL LEGENDS",nome:"ANIME PIXEL HUB 2",imagem:"pixel.jpg",link:"",linkDireto:"",tutorial:""},
  {id:"apl-3",grupo:"ANIME PIXEL LEGENDS",nome:"ANIME PIXEL HUB 3",imagem:"pixel.jpg",link:"",linkDireto:"",tutorial:""},
  {id:"apl-4",grupo:"ANIME PIXEL LEGENDS",nome:"ANIME PIXEL HUB 4",imagem:"pixel.jpg",link:"",linkDireto:"",tutorial:""}
];

const $=id=>document.getElementById(id);
const catOf=i=>i.categoria||"Scripts",subOf=i=>i.subtitulo||(i.categoria==="Executores Android"?"EXECUTOR MOBILE":"SCRIPTS DOS VÍDEOS"),stOf=i=>i.statusTexto||"ATUALIZADO",descOf=i=>i.descricao||"Acesso rápido à página oficial.";
const copiarTexto=t=>navigator.clipboard?navigator.clipboard.writeText(t).then(()=>alert("Copiado!")).catch(()=>prompt("Copie:",t)):prompt("Copie:",t);
function limparUrl(r){if(!r)return null;let v=r.trim();if(!/^https?:\/\//i.test(v)){if(/^[a-z0-9.-]+\.[a-z]{2,}/i.test(v))v="https://"+v;else return null;}try{const u=new URL(v);return(u.protocol==="http:"||u.protocol==="https:")?u.href:null;}catch(e){return null;}}
function imgSegura(s){if(!s)return null;const v=s.trim();if(/^https?:\/\//i.test(v))return limparUrl(v);return /^[a-z0-9_.\-\/\[\] ]+\.(png|jpe?g|webp|gif)$/i.test(v)?encodeURI(v):null;}
function fundoSegura(s){if(!s)return null;const v=s.trim();if(/^https?:\/\//i.test(v))return limparUrl(v);return /^[a-z0-9_.\-\/\[\] ]+\.(mp4|webm|gif|png|jpe?g|webp)$/i.test(v)?encodeURI(v):null;}
function trocarFoto(el,a){const u=imgSegura(a);if(!el||!u)return;const t=el.textContent;el.textContent="";el.classList.add("overflow-hidden");const i=document.createElement("img");i.src=u;i.className="w-full h-full object-cover";i.onerror=()=>{el.textContent=t;};el.appendChild(i);}
function infoSt(s){const u=s.toUpperCase();if(/DESATUALIZADO|OFF|PATCH/.test(u))return{dot:"bg-red-500",txt:"text-red-400",tipo:"off"};if(/MANUTEN|ATUALIZANDO|BREVE/.test(u))return{dot:"bg-amber-400",txt:"text-amber-400",tipo:"wait"};return{dot:"bg-emerald-400",txt:"text-emerald-400",tipo:"ok"};}

const fUrl=fundoSegura(FUNDO_URL);
if(fUrl){
  ["telaCatalogo","telaBloqueio","telaGerador"].forEach(id=>{const el=$(id);el.style.position="relative";el.style.zIndex="10";});
  const bg=document.createElement("div");bg.style.cssText="position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden";
  const vid=/\.(mp4|webm)(\?|$)/i.test(fUrl),m=document.createElement(vid?"video":"img");
  m.src=fUrl;m.style.cssText="width:100%;height:100%;object-fit:cover;opacity:0.65";
  if(vid){m.autoplay=true;m.loop=true;m.muted=true;m.playsInline=true;m.setAttribute("muted","");m.setAttribute("playsinline","");}
  const ov=document.createElement("div");ov.style.cssText="position:absolute;inset:0;background:rgba(9,9,11,0.68)";
  bg.append(m,ov);document.body.prepend(bg);
}

const p=new URLSearchParams(location.search),go=p.get("go"),at=go?ITENS.find(x=>x.id===go):null;

if(p.get("gerar")==="1"){
  $("telaCatalogo").classList.add("hidden");$("telaGerador").classList.remove("hidden");
  $("gBtn").onclick=()=>{
    const d=limparUrl($("gDest").value);if(!d)return alert("Coloque o Link 1 válido!");
    const q=new URLSearchParams({bloquear:d,com:$("gCom").checked?"1":"0"});
    if($("gNome").value.trim())q.set("nome",$("gNome").value.trim());
    const yt=limparUrl($("gYt").value),lk=limparUrl($("gLike").value),dc=limparUrl($("gDc").value),d2=limparUrl($("gDest2").value);
    if(yt)q.set("yt",yt);if(lk)q.set("like",lk);if(dc)q.set("dc",dc);if(d2)q.set("link2",d2);
    $("gOut").value=location.href.split("?")[0]+"?"+q.toString();$("gRes").classList.remove("hidden");
  };
  $("gCopy").onclick=()=>copiarTexto($("gOut").value);
}else if(at||p.get("bloquear")){
  $("telaCatalogo").classList.add("hidden");$("telaBloqueio").classList.remove("hidden");
  const tit=p.get("nome")||(at?at.nome:null);if(tit)$("bTitulo").textContent=tit;
  const dest=limparUrl(p.get("bloquear"))||(at?limparUrl(at.link):null)||"index.html";
  const dest2=limparUrl(p.get("link2"))||(at?limparUrl(at.linkDireto):null);
  const yt=limparUrl(p.get("yt"))||limparUrl(MEU_CANAL),vid=limparUrl(p.get("like"))||limparUrl(MEU_VIDEO),dc=limparUrl(p.get("dc"))||limparUrl(MEU_DISCORD);
  const com=p.get("com")!==null?p.get("com")==="1":PEDIR_COMENTARIO;
  const passos=[];
  if(yt)passos.push({n:"Inscreva-se no Canal",u:yt,c:"bg-red-600",f:false});
  if(vid)passos.push({n:"Deixe o Like no Vídeo",u:vid,c:"bg-zinc-800 border border-zinc-700",f:false});
  if(com&&vid)passos.push({n:"Deixe um Comentário",u:vid,c:"bg-zinc-800 border border-zinc-700",f:false});
  if(dc&&dc!=="https://discord.com/")passos.push({n:"Entrar no Discord",u:dc,c:"bg-indigo-600",f:false});
  const cont=$("bContinuar"),cont2=$("bContinuar2");
  function checar(){
    const f=passos.filter(x=>x.f).length;$("bProgresso").textContent=f+" / "+passos.length;$("bBarra").style.width=(f/passos.length)*100+"%";
    if(f===passos.length){cont.disabled=false;cont.className="mt-6 w-full py-3.5 rounded-xl font-bold text-sm bg-emerald-500 text-zinc-950 cursor-pointer";cont.textContent="🔓 Continue / Acessar Download";if(dest2){cont2.href=dest2;cont2.classList.remove("hidden");}}
  }
  passos.forEach(it=>{
    const b=document.createElement("button");b.type="button";b.className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white flex justify-between items-center "+it.c;
    b.innerHTML="<span></span><span class='text-xs'>Abrir →</span>";b.querySelectorAll("span")[0].textContent=it.n;
    b.onclick=()=>{window.open(it.u,"_blank","noopener,noreferrer");if(it.f)return;b.disabled=true;b.querySelectorAll("span")[1].textContent="Verificando...";setTimeout(()=>{it.f=true;b.className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-emerald-300 bg-emerald-950/50 border border-emerald-700 flex justify-between items-center";b.querySelectorAll("span")[1].textContent="✓ Concluído";checar();},5000);};
    $("bPassos").appendChild(b);
  });
  checar();cont.onclick=()=>{if(!cont.disabled)location.href=dest;};
}else{
  $("bannerDiscord").href=limparUrl(MEU_DISCORD)||"https://discord.com";$("bannerYoutube").href=limparUrl(MEU_CANAL)||"https://youtube.com";
  $("menuBtn").onclick=()=>$("mobileMenu").classList.toggle("hidden");
  trocarFoto(document.querySelector("#telaCatalogo header .w-9"),FOTO_LOGO);
  trocarFoto($("bannerDiscord").parentElement.querySelector(".w-12"),FOTO_DISCORD);
  trocarFoto($("bannerYoutube").parentElement.querySelector(".w-12"),FOTO_YOUTUBE);
  let cat="Todos",busca="";
  function render(){
    const g=$("gridCards");g.innerHTML="";
    const fl=ITENS.filter(i=>(cat==="Todos"||catOf(i)===cat)&&(i.nome+" "+i.grupo+" "+subOf(i)+" "+descOf(i)).toLowerCase().includes(busca));
    $("qtdResultados").textContent=fl.length;
    if(!fl.length){g.innerHTML='<p class="text-center text-zinc-500 py-10 text-sm">Nenhum script encontrado.</p>';return;}
    const gr={};fl.forEach(i=>{(gr[i.grupo]=gr[i.grupo]||[]).push(i);});
    Object.keys(gr).forEach(ng=>{
      const s=document.createElement("section"),h=document.createElement("h3");
      h.className="text-[11px] font-extrabold tracking-[0.18em] text-red-400 uppercase pb-2 mb-3 border-b border-zinc-900";h.textContent=ng;s.appendChild(h);
      const w=document.createElement("div");w.className="space-y-3";
      gr[ng].forEach(it=>{
        const stTxt=stOf(it),st=infoSt(stTxt),c=document.createElement("div");
        c.className="rounded-2xl p-4 bg-gradient-to-br from-zinc-900/85 via-zinc-950/90 to-red-950/25 border border-red-900/25 backdrop-blur-sm flex items-center justify-between gap-3";
        const ini=it.nome.split(" ").slice(0,2).map(x=>x[0]).join("").toUpperCase(),im=imgSegura(it.imagem);
        c.innerHTML=`<div class="flex-1 min-w-0"><div class="flex items-center gap-3"><div class="ct w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden shrink-0 flex items-center justify-center font-black text-red-400 text-sm"></div><div class="min-w-0"><div class="cs text-[10px] font-bold tracking-wider text-red-400 uppercase truncate"></div><div class="flex items-center gap-1.5 mt-0.5"><span class="w-1.5 h-1.5 rounded-full ${st.dot} shrink-0"></span><span class="cst text-[10px] font-extrabold ${st.txt} uppercase truncate"></span></div><h4 class="cn text-sm sm:text-base font-black text-white uppercase truncate mt-0.5"></h4></div></div><p class="cd text-[11px] text-zinc-400 mt-2.5 truncate"></p></div><div class="cb flex flex-col gap-1.5 shrink-0 w-28 sm:w-32"></div>`;
        const tb=c.querySelector(".ct");if(im){const ig=document.createElement("img");ig.src=im;ig.alt=it.nome;ig.className="w-full h-full object-cover";ig.onerror=()=>{tb.textContent=ini;};tb.appendChild(ig);}else tb.textContent=ini;
        c.querySelector(".cs").textContent=subOf(it);c.querySelector(".cst").textContent=stTxt;c.querySelector(".cn").textContent=it.nome;c.querySelector(".cd").textContent=descOf(it);
        const bs=c.querySelector(".cb"),bd=document.createElement("a");
        if(st.tipo==="off"){bd.className="py-2 px-3 rounded-xl bg-red-950/80 border border-red-500/40 text-red-300 font-black text-[10px] text-center uppercase";bd.textContent="⚠ DESATUALIZADO";bd.onclick=e=>{if(!confirm("Este item está DESATUALIZADO. Abrir mesmo assim?"))e.preventDefault();};}
        else if(st.tipo==="wait"){bd.className="py-2 px-3 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-black text-[10px] text-center uppercase";bd.textContent="⏳ ATUALIZANDO";}
        else{bd.className="py-2 px-3 rounded-xl bg-emerald-500 text-zinc-950 font-black text-[10px] text-center uppercase";bd.textContent="⬇ DOWNLOAD";}
        bd.href=it.bloquear!==false?("?go="+encodeURIComponent(it.id)):(limparUrl(it.link)||"#");if(it.bloquear===false){bd.target="_blank";bd.rel="noopener noreferrer";}bs.appendChild(bd);
        const du=limparUrl(it.linkDireto);if(du){const b2=document.createElement("a");b2.className="py-2 px-3 rounded-xl bg-blue-600 text-white font-black text-[10px] text-center uppercase";b2.textContent="🔗 LINK DIRETO";b2.href=du;b2.target="_blank";b2.rel="noopener noreferrer";bs.appendChild(b2);}
        const tu=limparUrl(it.tutorial);if(tu){const b3=document.createElement("a");b3.className="py-2 px-3 rounded-xl bg-amber-400 text-zinc-950 font-black text-[10px] text-center uppercase";b3.textContent="▶ TUTORIAL";b3.href=tu;b3.target="_blank";b3.rel="noopener noreferrer";bs.appendChild(b3);}
        w.appendChild(c);
      });
      s.appendChild(w);g.appendChild(s);
    });
  }
  $("busca").oninput=e=>{busca=e.target.value.toLowerCase();render();};
  document.onkeydown=e=>{if(e.key==="/"&&document.activeElement.tagName!=="INPUT"){e.preventDefault();$("busca").focus();}};
  document.querySelectorAll(".tab-btn").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;document.querySelectorAll(".tab-btn").forEach(x=>x.className="tab-btn pb-3 border-b-2 border-transparent text-zinc-500");b.className="tab-btn pb-3 border-b-2 border-red-500 text-white";render();});
  render();
    }
