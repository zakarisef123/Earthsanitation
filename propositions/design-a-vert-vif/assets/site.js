{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
// menus
addEventListener('click',e=>$$('.nav details[open],.mob[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('a'))d.open=false}));
addEventListener('keydown',e=>{if(e.key==='Escape')$$('.nav details[open],.mob[open]').forEach(d=>d.open=false)});
// videos : lecture seulement quand elles sont visibles, bouton pause
const IC={p:'M7 5h4v14H7zM13 5h4v14h-4z',l:'M8 5v14l11-7z'};
const vus=new IntersectionObserver(l=>l.forEach(({target:v,isIntersecting:i})=>{if(i&&!v.dataset.arret)v.play().catch(()=>{});else v.pause()}),{threshold:.15});
$$('.v').forEach(b=>{const v=$('video',b),k=$('.pause',b);v.muted=true;if(calme)v.dataset.arret=1;
 const maj=()=>{const a=v.paused;$('path',k).setAttribute('d',a?IC.l:IC.p);k.setAttribute('aria-label',a?'Lire la vidéo':'Mettre la vidéo en pause')};
 k.onclick=()=>{if(v.paused){delete v.dataset.arret;v.play()}else{v.dataset.arret=1;v.pause()}};v.onplay=v.onpause=maj;maj();vus.observe(v)});
// film explicatif : 4 etapes de 5 s, liees a la video
$$('.film').forEach(f=>{const v=$('video',f),b=$$('button.e',f);
 const maj=()=>{const n=Math.min(3,Math.floor(v.currentTime/5));b.forEach((x,i)=>{i===n?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current');x.style.setProperty('--p',i<n?1:i>n?0:(v.currentTime%5)/5)});if(!v.paused)requestAnimationFrame(maj)};
 b.forEach((x,i)=>x.onclick=()=>{v.currentTime=i*5+.05;delete v.dataset.arret;v.play()});v.addEventListener('play',maj);v.addEventListener('seeked',maj);maj()});
// choix du symptome
$$('[data-symptome]').forEach(b=>b.onclick=()=>{$$('[data-symptome]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-reponse]').forEach(r=>r.hidden=r.dataset.reponse!==b.dataset.symptome)});
// formulaire : prepare un message WhatsApp ou e-mail, sans serveur
const f=$('#demande');if(f){const maj=()=>{const d=Object.fromEntries(new FormData(f)),m=`Bonjour Earth Sanitation,\n\nNom : ${d.nom||''}\nTéléphone : ${d.tel||''}\nVille : ${d.ville||''}\nBesoin : ${d.service||''}\n\n${d.message||''}`;
 $('#wa').href=f.dataset.wa+'?text='+encodeURIComponent(m);$('#mel').href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Demande : '+(d.service||'devis'))+'&body='+encodeURIComponent(m)};
 f.addEventListener('input',maj);f.addEventListener('submit',e=>e.preventDefault());$$('#wa,#mel').forEach(a=>a.addEventListener('click',e=>{maj();if(!f.reportValidity())e.preventDefault()}));maj();
 const h=self.claude&&claude.hot;if(h&&h.snapshot){h.snapshot(()=>[...f.elements].map(e=>e.value));h.ready&&h.ready(v=>{if(Array.isArray(v)){v.forEach((x,i)=>{if(f.elements[i]&&'value'in f.elements[i])f.elements[i].value=x});maj()}})}}
// apercu en un seul fichier : une page visible a la fois
const pages=$$('[data-page]');if(pages.length>1){const va=()=>{const id=location.hash.slice(1),p=pages.find(x=>x.dataset.page===id)||pages[0];pages.forEach(x=>x.hidden=x!==p);document.body.dataset.p=p.dataset.page;$$('header a').forEach(a=>a.getAttribute('href')==='#'+p.dataset.page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo({top:0,behavior:'instant'})};addEventListener('hashchange',va);va()}
}
