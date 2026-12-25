const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5514998493656";
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da i9 e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.72);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// relógio de Avaré (UTC-3 o ano todo): os campos UTC desta data são a hora local
const H={0:null,1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,22],6:[8,12]},FER=["1/1","21/4","1/5","7/9","12/10","2/11","15/11","20/11","25/12"],SEM=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const aqui=()=>new Date(Date.now()-108e5),dm=d=>`${d.getUTCDate()}/${d.getUTCMonth()+1}`,grande=s=>s[0].toUpperCase()+s.slice(1);
// placar: próximos seis dias de treino, sem domingo nem feriado nacional
let dia=null,hora=null;const horas=d=>{const[a,z]=H[d.getUTCDay()],n=aqui(),o=[];for(let h=a;h<z;h++)if(dm(d)!=dm(n)||h>n.getUTCHours()+1)o.push(h);return o};
const dias=[];for(let i=0,n=aqui();dias.length<6;i++){const d=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+i));if(H[d.getUTCDay()]&&!FER.includes(dm(d))&&horas(d).length)dias.push([d,i])}
const nome=([d,i])=>i==0?"hoje":i==1?"amanhã":SEM[d.getUTCDay()];
const put=(u,v)=>$$(`[data-u=${u}] svg`).forEach((s,i)=>{const x="#d"+(v+"").padStart(2,"0")[i],e=$("use",s);if(e.getAttribute("href")!=x){e.setAttribute("href",x);s.classList.remove("muda");void s.getBoundingClientRect();s.classList.add("muda")}});
const conta=()=>{const f=Math.max(0,Math.floor((dia[0].getTime()+hora*36e5-aqui())/1e3));put("dias",Math.floor(f/86400));put("h",Math.floor(f/3600)%24);put("m",Math.floor(f/60)%60);put("s",f%60)};
const mostra=()=>{const hs=horas(dia[0]);if(!hs.includes(hora))hora=hs.includes(7)?7:hs[0];$$("[data-dias] button").forEach((b,i)=>b.setAttribute("aria-pressed",dias[i]==dia));
$("[data-horas]").replaceChildren(...hs.map(h=>{const b=document.createElement("button");b.type="button";b.textContent=h+"h";b.setAttribute("aria-pressed",h==hora);b.onclick=()=>{hora=h;mostra();$$("[data-horas] button")[horas(dia[0]).indexOf(h)]?.focus({preventScroll:true})};return b}));
const d=dia[0],q=`${nome(dia)}, ${d.getUTCDate()} de ${MES[d.getUTCMonth()]}, às ${hora}h`;$("[data-sua]").textContent=grande(q)+".";liga($("[data-envia]"),`Olá! Vi o site da i9 e quero começar a treinar ${dia[1]<2?"":d.getUTCDay()==6?"no ":"na "}${q}. Pode ser?`);conta()};
$("[data-dias]").append(...dias.map(x=>{const b=document.createElement("button"),s=document.createElement("small");b.type="button";b.textContent=grande(nome(x));s.textContent=dm(x[0]);b.append(s);b.onclick=()=>{dia=x;mostra()};return b}));dia=dias[0];mostra();setInterval(conta,1000);
// horário: a bolinha corre a moldura da logo
const agora=()=>{const n=aqui(),d=n.getUTCDay(),t=n.getUTCHours()+n.getUTCMinutes()/60,j=H[d],on=!!j&&t>=j[0]&&t<j[1];let s;if(on)s=`até as ${j[1]}h de hoje`;else if(j&&t<j[0])s=`abre hoje às ${j[0]}h`;else{let i=1;while(!H[(d+i)%7])i++;s=`abre ${i==1?"amanhã":SEM[(d+i)%7]} às ${H[(d+i)%7][0]}h`}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=grande(s);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on));
$$(".qs li").forEach(l=>{const h=l.dataset.d.split(",").includes(""+d),q=$(".q1",l),b=$(".qb",l),v=h&&on&&l.classList.contains("vi")?(t-j[0])/(j[1]-j[0]):0;l.classList.toggle("hoje",h);q.style.strokeDasharray=v?`${v} 2`:"0 2";if(v){const p=q.getPointAtLength(q.getTotalLength()*v);b.setAttribute("cx",p.x);b.setAttribute("cy",p.y)}else{b.setAttribute("cx",94.5);b.setAttribute("cy",240.5)}})};agora();setInterval(agora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target);if(e.target.matches(".qs li"))agora()}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v],h2").forEach(e=>io.observe(e));
