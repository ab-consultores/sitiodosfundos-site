const cf=document.querySelector(".calc"),rs=document.querySelector(".res");let contou=false;
const num=s=>{s=s.replace(/[R$\s]/g,"");if(!s)return null;if(s.includes(","))s=s.replace(/\./g,"").replace(",",".");else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,"");return/^\d+(\.\d+)?$/.test(s)?+s:NaN};
const rs$=n=>n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const custoDuzia=(duzias,saco,dias,outros)=>(saco*30/dias+outros)/(duzias*30/7);
cf.addEventListener("submit",ev=>{ev.preventDefault();const er=cf.querySelector(".e"),v={};er.textContent="";rs.hidden=true;
 const nomes={duzias:"quantas dúzias você vende por semana",saco:"o preço do saco de ração",dias:"quantos dias dura um saco",outros:"os outros gastos",preco:"o preço da dúzia"};
 for(const k in nomes){const n=num(cf[k].value),obr=k!="outros"&&k!="preco";if(Number.isNaN(n)||(obr&&!(n>0))){er.textContent="Confira "+nomes[k]+". Use só números.";cf[k].focus();return}v[k]=n}
 const c=custoDuzia(v.duzias,v.saco,v.dias,v.outros||0),r=k=>rs.querySelector(`[data-r=${k}]`);
 r("custo").textContent=rs$(c);
 if(v.preco){const d=Math.round((v.preco-c)*100)/100,m=(v.preco-c)*v.duzias*30/7;r("sobra").textContent=d>0?`Vendendo a ${rs$(v.preco)}, sobram ${rs$(d)} por dúzia, cerca de ${rs$(m)} por mês.`:d<0?`Vendendo a ${rs$(v.preco)}, faltam ${rs$(-d)} por dúzia, cerca de ${rs$(-m)} por mês.`:`Vendendo a ${rs$(v.preco)}, você empata: não sobra nem falta.`}
 else r("sobra").textContent="Abaixo desse preço, há prejuízo.";
 r("nota").textContent=v.outros?"Conta feita para um mês de 30 dias, sem as suas horas de trabalho.":"Esta conta só tem a ração, porque os outros gastos ficaram em branco. As suas horas de trabalho também não entraram.";
 rs.hidden=false;rs.focus({preventScroll:true});rs.scrollIntoView({behavior:"smooth",block:"center"});
 if(!contou){contou=true;conta("calculou")}});
