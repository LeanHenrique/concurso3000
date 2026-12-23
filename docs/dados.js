// Guarda tudo no aparelho e sincroniza com um repositório privado do GitHub.
// Oferece à página a mesma interface de banco que ela já usa: collection().onSnapshot e doc().set/delete.
{
const K='c3000.dados',KC='c3000.conta',A=window.Android,$=s=>document.querySelector(s);
const le=(k,p)=>{try{return JSON.parse(localStorage.getItem(k))??p}catch{return p}};
let D=le(K,{}),conta=le(KC,null),ouv=[],pronto=false,sujo=false,rodando=null,estado='local',ultimo=0,erro='',tent=0,tm;
const salva=()=>{try{localStorage.setItem(K,JSON.stringify(D))}catch{muda('erro','O armazenamento do aparelho está cheio. Baixe uma cópia de segurança.')}};
const COLS=['disciplinas','tarefas','sessoes','concursos','radar','config','materiais','cartoes'];
// cada assunto é um registro próprio: estudar assuntos diferentes em dois aparelhos não gera conflito
const vivo=k=>D[k]&&D[k].d!==null;
function monta(c){const o={};for(const k in D)if(vivo(k)){const p=k.split('/');if(p[0]==c&&p.length==2)o[p[1]]=c=='disciplinas'?{...D[k].d,assuntos:{}}:D[k].d}
  if(c=='disciplinas')for(const k in D)if(vivo(k)){const p=k.split('/');if(p[0]=='assunto'&&o[p[1]])o[p[1]].assuntos[p[2]]=D[k].d}return o}
const avisa=c=>{if(!pronto)return;const o=monta(c),docs=Object.entries(o).map(([id,v])=>({id,exists:true,data:()=>v}));for(const x of ouv)if(x[0]==c)x[1]({docs,metadata:{fromCache:false}})};
const igual=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const poe=(k,d,t)=>{if(D[k]&&igual(D[k].d,d))return;D[k]={d,t:t??Math.max(Date.now(),(D[k]?.t||0)+1)}};
function grava(path,d){const [c,i]=path.split('/');
  if(c=='disciplinas'){const pre=`assunto/${i}/`,A=d?.assuntos||{};for(const k in D)if(k.startsWith(pre)&&vivo(k)&&!(k.slice(pre.length) in A))poe(k,null);for(const a in A)poe(pre+a,A[a]);if(d){const {assuntos,...r}=d;poe(path,r)}else poe(path,null)}
  // plano montado sozinho nunca vence algo que você já fez em outro aparelho
  else if(/^tarefas\/d\d{4}-/.test(path)&&!D[path]&&d&&!d.feita){const [y,m,x]=path.slice(9,19).split('-');poe(path,d,+new Date(y,m-1,x))}
  else poe(path,d);
  if(path=='config/timer')alarme(d);salva();avisa(c);sujo=true;agenda(3500)}
function alarme(t){if(!A)return;if(t?.fase&&t.on&&!t.livre)A.alarme(t.fim,t.fase=='pausa'?'Fim da pausa':'Bloco concluído',t.fase=='pausa'?'Pronto para o próximo?':(t.t||'Estudo')+': toque para anotar os acertos');else A.cancelaAlarme()}
const db={collection:c=>({onSnapshot:f=>{ouv.push([c,f]);avisa(c);return()=>{}}}),doc:p=>({set:async d=>grava(p,JSON.parse(JSON.stringify(d))),delete:async()=>grava(p,null)})};
const baixa=async({filename,data})=>{if(A){A.salvar(filename,data);return new Promise(()=>{})}const u=URL.createObjectURL(new Blob([data],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),2e4)};
window.claude={use:async n=>n=='db'?db:n=='downloads'?{save:baixa}:null};

// ---------- GitHub ----------
const b64=s=>{const b=new TextEncoder().encode(s);let o='';for(let i=0;i<b.length;i+=8192)o+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(o)},de64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
class Falha extends Error{constructor(s,m){super(m);this.s=s}}
async function api(arq,op={}){let r;try{r=await fetch(`https://api.github.com/repos/${conta.repo}/contents/${arq}${op.method?'':'?t='+Date.now()}`,{cache:'no-store',...op,headers:{Authorization:'Bearer '+conta.chave,Accept:op.raw?'application/vnd.github.raw+json':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}})}catch{throw new Falha(0,'Sem internet. Suas mudanças estão salvas neste aparelho.')}
  if(r.ok)return op.raw?r.text():r.json();if(r.status==404&&!op.method)return null;
  throw new Falha(r.status,r.status==401?'A chave não é aceita. Ela pode ter vencido: gere outra no GitHub.':r.status==403||r.status==429?'O GitHub recusou. Confira se a chave tem permissão de escrita (Contents) ou espere alguns minutos.':r.status==404?'Repositório não encontrado, ou a chave não dá acesso a ele.':'O GitHub respondeu com erro '+r.status+'.')}
async function puxa(arq){const j=await api(arq);if(!j)return{sha:undefined,v:null};const s=j.content?de64(j.content):await api(arq,{raw:true});return{sha:j.sha,v:JSON.parse(s)}}
function junta(R){let m=false;for(const k in R){const r=R[k];if(!r||typeof r.t!='number')continue;if(!D[k]||r.t>D[k].t){D[k]=r;m=true}}return m}
// o arquivo da varredura é só de leitura: seus alvos, edições e histórico ficam como estão
function varredura(V){let m=false;const p=(k,d)=>{const a=JSON.stringify(D[k]);poe(k,d);if(JSON.stringify(D[k])!=a)m=true};
  for(const [i,c] of Object.entries(V.concursos||{})){const k='concursos/'+i,L=D[k];if(L&&(L.d===null||L.d.manual||(L.d.atualizado||'')>=(c.atualizado||'')))continue;p(k,{...c,alvo:!!(L?.d?.alvo??c.alvo),manual:false})}
  for(const [d,X] of Object.entries(V.assuntos||{}))if(vivo('disciplinas/'+d))for(const [i,a] of Object.entries(X)){const k=`assunto/${d}/${i}`;if(!D[k])p(k,{n:String(a.n||i),p:+a.p||2,st:'novo',ult:'',et:0,o:99,orig:a.orig||'',novo:true})}
  for(const [i,r] of Object.entries(V.radar||{}))if(!D['radar/'+i])p('radar/'+i,r);return m}
function limpa(){const v=Date.now()-120*864e5;for(const k in D)if((D[k].d===null&&D[k].t<v)||(k.startsWith('tarefas/')&&D[k].t<v))delete D[k]}
const muda=(e,m='')=>{estado=e;erro=m;mostra()};
async function sinc(){if(!conta)return;if(rodando)return rodando;return rodando=(async()=>{muda('indo');try{
    for(let n=0;;n++){sujo=false;const [E,V]=await Promise.all([puxa('estudo.json'),puxa('varredura.json')]);let m=junta(E.v?.docs||{});if(V.v&&varredura(V.v))m=true;
      limpa();if(m)salva();
      const R=E.v?.docs||{},falta=Object.keys(D).some(k=>D[k].t>0&&(!R[k]||R[k].t<D[k].t))||!E.v;
      if(m&&pronto)COLS.forEach(avisa);if(!falta)break;
      try{await api('estudo.json',{method:'PUT',body:JSON.stringify({message:'Estudos: '+new Date().toLocaleString('pt-BR'),content:b64(JSON.stringify({v:1,docs:D})),...(E.sha?{sha:E.sha}:{})})});break}catch(x){if((x.s!=409&&x.s!=422)||n>3)throw x;await new Promise(r=>setTimeout(r,400+Math.random()*900*(n+1)))}}
    tent=0;ultimo=Date.now();muda('ok');if(sujo)agenda(3500)}catch(x){sujo=true;tent++;muda(x.s===0?'fora':'erro',x.message);if(x.s!=401&&x.s!=404)agenda(Math.min(3e5,8e3*2**tent))}finally{rodando=null}})()}
const agenda=ms=>{if(!conta)return;clearTimeout(tm);tm=setTimeout(sinc,ms)};
addEventListener('online',()=>sinc());document.addEventListener('visibilitychange',()=>{if(document.hidden){if(sujo)sinc()}else sinc()});setInterval(()=>{if(!document.hidden&&conta&&Date.now()-ultimo>55e3)sinc()},2e4);

// ---------- tela ----------
const IC={nuvem:'<path d="M7 18.500a4 4 0 0 1-.5-8 5.500 5.500 0 0 1 10.700-1A4.500 4.500 0 0 1 17 18.500z"/>'};
const TX={local:['Só neste aparelho','var(--sub)'],indo:['Sincronizando','var(--pen)'],ok:['Sincronizado','var(--ok)'],fora:['Sem internet','#c77700'],erro:['Erro ao sincronizar','var(--alerta)']};
function mostra(){const b=$('#sinc');if(!b)return;b.style.color=TX[estado][1];b.setAttribute('aria-label',TX[estado][0]+'. Abrir sincronização');b.title=TX[estado][0];const e=$('#sest');if(e){e.textContent=TX[estado][0]+(estado=='ok'?' às '+new Date(ultimo).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):'');e.style.color=TX[estado][1];$('#smsg').textContent=erro}}
function abre(){let g=$('#dsinc');if(!g){g=document.createElement('dialog');g.id='dsinc';document.body.append(g)}
  g.innerHTML=`<form method="dialog"><div class="row"><h2 style="font-size:20px">Sincronização</h2><span class="sp"></span><button type="button" id="sx" class="x">Fechar</button></div><div><b id="sest"></b><p class="s" id="smsg" role="status"></p></div>${conta?`<p class="s">Conectado a <span id="srep"></span>.</p><div class="row"><button type="button" class="p" id="sagora">Sincronizar agora</button><button type="button" id="ssai">Desconectar</button></div>`:`<p class="s">Para ver os mesmos dados no computador e no celular, conecte seu repositório privado. A chave fica só neste aparelho.</p><label>Repositório de dados<input id="frep" autocapitalize="off" autocomplete="off" spellcheck="false"></label><label>Chave de acesso do GitHub<input id="fch" type="password" autocomplete="off" placeholder="github_pat_…"></label><a target="_blank" rel="noopener" href="https://github.com/settings/personal-access-tokens/new">Criar chave no GitHub</a><button class="p" id="scon">Conectar</button>`}<div class="row" style="border-top:1px solid var(--linha);padding-top:14px"><button type="button" id="simp">Importar cópia de segurança</button>${A?'<button type="button" id="slem">Lembretes do celular</button>':''}</div><input type="file" id="sarq" accept=".json,application/json" hidden></form>`;
  if(conta)$('#srep').textContent=conta.repo;else $('#frep').value='LeanHenrique/concurso3000-dados';mostra();if(!g.open)g.showModal();
  $('#sx').onclick=()=>g.close();g.querySelector('form').onsubmit=async e=>{e.preventDefault();if(conta)return;const repo=$('#frep').value.trim().replace(/^https:\/\/github\.com\//,'').replace(/(\.git)?\/*$/,''),chave=$('#fch').value.trim();if(!/^[\w.-]+\/[\w.-]+$/.test(repo)||!chave){$('#smsg').textContent='Preencha o repositório como usuario/nome e a chave.';return}
    $('#scon').disabled=true;$('#smsg').textContent='Conferindo o acesso…';try{const r=await fetch('https://api.github.com/repos/'+repo,{cache:'no-store',headers:{Authorization:'Bearer '+chave}});if(!r.ok)throw Error(r.status==401?'Chave recusada. Copie de novo, inteira.':'Não encontrei o repositório com essa chave. Confira o nome e se a chave inclui esse repositório.');const j=await r.json();if(!j.private)throw Error('Esse repositório é público. Use um privado, para seus dados não ficarem abertos.');
      conta={repo,chave};localStorage.setItem(KC,JSON.stringify(conta));await sinc();if(estado=='erro'){const m=erro;conta=null;localStorage.removeItem(KC);muda('local');abre();$('#smsg').textContent=m}else abre()}catch(x){$('#scon').disabled=false;$('#smsg').textContent=x instanceof TypeError?'Sem internet. Tente de novo.':x.message}};
  if(conta){$('#sagora').onclick=()=>sinc();$('#ssai').onclick=()=>{conta=null;localStorage.removeItem(KC);clearTimeout(tm);muda('local');abre()}}
  if(A)$('#slem').onclick=()=>A.lembretes();$('#simp').onclick=()=>$('#sarq').click();
  $('#sarq').onchange=async e=>{try{const S=JSON.parse(await e.target.files[0].text());if(!S.disciplinas||!S.sessoes)throw 0;let n=0;for(const c of COLS)for(const [i,d] of Object.entries(S[c]||{}))if(c+'/'+i!='config/timer'){grava(c+'/'+i,d);n++}$('#smsg').textContent=n+' registros importados.'}catch{$('#smsg').textContent='Esse arquivo não é uma cópia de segurança do sistema.'}}}
addEventListener('DOMContentLoaded',async()=>{const b=document.createElement('button');b.id='sinc';b.className='q';b.innerHTML=`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC.nuvem}</svg>`;b.onclick=abre;$('#ajustes').before(b);mostra();
  // dados iniciais têm data zero: qualquer registro real vence
  for(const k in SEMENTE){const [c,i]=k.split('/');if(c=='disciplinas'){const {assuntos,...r}=SEMENTE[k];D[k]??={d:r,t:0};for(const a in assuntos)D[`assunto/${i}/${a}`]??={d:assuntos[a],t:0}}else D[k]??={d:SEMENTE[k],t:0}}salva();
  // espera a nuvem antes de montar o dia, para não refazer o que já foi feito em outro aparelho
  if(conta)await Promise.race([sinc(),new Promise(r=>setTimeout(r,6000))]);pronto=true;COLS.forEach(avisa)});
}
