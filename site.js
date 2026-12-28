const U="https://aijsgpgxbcdnagyotuci.supabase.co/rest/v1/rpc/",C="sb_publishable_t4SPXsWQhJKHZOeHnyXFRQ_xxyplj7b",P="sitio-dos-fundos";
const q=new URLSearchParams(location.search),N=document.body.dataset.n||"",S=N?"o_"+N:"o";let O=(q.get("o")||q.get("utm_source")||"").toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,40);
try{O=O||sessionStorage[S]||"direto";sessionStorage[S]=O}catch(e){O=O||"direto"}
if(N&&!O.startsWith(N+"-"))O=(N+"-"+O).slice(0,40);
const rpc=(f,b)=>fetch(U+f,{method:"POST",keepalive:true,headers:{apikey:C,"Content-Type":"application/json"},body:JSON.stringify({p_projeto:P,p_origem:O,...b})});
const conta=e=>rpc("contar",{p_evento:e}).catch(()=>{});
if(document.body.dataset.v)conta("visita");
document.querySelectorAll("[data-e]").forEach(a=>a.addEventListener("click",()=>conta(a.dataset.e)));
const f=document.querySelector("form:not(.calc)");
if(f)f.addEventListener("submit",async ev=>{ev.preventDefault();const er=f.querySelector(".e"),b=f.querySelector("button");er.textContent="";
 if(f.site.value)return;b.disabled=true;
 try{const r=await rpc("cadastrar",{p_email:f.email.value,p_nome:f.nome?f.nome.value:"",p_aceita:f.aceita.checked});
  if(r.ok&&await r.json()===true){location.href=(N?N+"-":"")+"obrigado.html";return}
  er.textContent="Não consegui salvar. Confira o e-mail e tente de novo."}
 catch(e){er.textContent="Sem conexão agora. Tente de novo em um minuto."}b.disabled=false});