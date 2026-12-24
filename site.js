'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
let ru=false,choice=0;
const tr=x=>x[ru?1:0];
const routes=[
 {icon:'crane',image:'terminal', heading:['Heavy equipment & project cargo','Техника и проектные грузы'],short:['Project cargo','Проектный груз'],
 expl:['For machinery arriving by sea, we check how it will leave the vessel, which trailer it needs and whether any parts must travel separately.','Если техника прибывает морем, проверим способ выгрузки, подберём трал и уточним, какие узлы нужно везти отдельно.'],
 start:['Durban','Дурбан'],end:['Kolwezi','Колвези'],
 sample:['Collect an excavator at the port in South Africa and deliver it to a mine in the DRC.','Забрать экскаватор в порту ЮАР и доставить на рудник в ДР Конго.'],
 hint:['Include the model, transport dimensions and weight per piece if known.','Укажите модель, габариты и вес каждого места в транспортном положении, если они известны.'],scope:4},
 {icon:'box',image:'cargo',heading:['Full & shared containers','Контейнеры и сборные грузы'],short:['FCL / LCL','Контейнер / LCL'],
 expl:['If your shipment may fit in a shared container, we can compare consolidation with the cost of booking a full container.','Если груз занимает часть контейнера, сравним стоимость сборной отправки и отдельного контейнера.'],
 start:['Guangzhou','Гуанчжоу'],end:['Cape Town','Кейптаун'],
 sample:['Compare a 20 ft container with a shared container for the same shipment from China.','Сравнить доставку одной партии из Китая в отдельном 20-футовом контейнере и в составе сборного груза.'],
 hint:['Include the goods, number of packages and their dimensions. If known, add the container size.','Укажите товар, число мест и их размеры. Если знаете тип контейнера, добавьте его.'],scope:1},
 {icon:'cold',image:'terminal',heading:['Refrigerated cargo','Рефрижераторные грузы'],short:['Refrigerated cargo','Рефрижератор'],
 expl:['For fresh produce, we check the required temperature, packing dates and delivery window against available sailings.','Для свежих фруктов и овощей сверим дату упаковки и срок доставки с расписанием судов. Уточним температурный режим.'],
 start:['Cape Town','Кейптаун'],end:['St Petersburg','Санкт-Петербург'],
 sample:['Check sailing options for a refrigerated container of fruit from South Africa.','Проверить варианты морской перевозки фруктов из ЮАР в рефрижераторном контейнере.'],
 hint:['Include the product, temperature setting and latest acceptable arrival date.','Укажите продукт, температуру и крайний срок доставки.'],scope:1},
 {icon:'vessel',image:'bulk',heading:['Dry bulk cargo','Навалочные грузы'],short:['Dry bulk','Навалочный груз'],
 expl:['For a bulk parcel, we check inland access to the terminal, stockpile capacity and the loading window before quoting.','Для навалочной партии проверим доставку до терминала, условия накопления груза и доступные даты погрузки.'],
 start:['Mpumalanga','Мпумаланга'],end:['Maputo','Мапуту'],
 sample:['Check rail and road options for moving a bulk shipment from South Africa to a terminal in Mozambique.','Сравнить доставку навалочного груза из ЮАР до терминала в Мозамбике по железной дороге и автотранспортом.'],
 hint:['Include the commodity, tonnage per shipment and loading window.','Укажите вид груза, тоннаж партии и даты погрузки.'],scope:3}
];
const form=$('#request'), fields=form.elements, dialog=$('dialog');
const strings=$$('[data-ru]').map(n=>[n,n.textContent,n.dataset.ru]);
const holders=$$('[data-ph]').map(n=>[n,n.placeholder,n.dataset.ph]);
const defaultHint=['Include the goods, packaging and any special handling requirements.','Укажите наименование, упаковку и особые условия перевозки.'];
function hint(){
 const r=routes[fields.kind.value];
 $('#tip').textContent=tr(r?r.hint:defaultHint);
}
function selectRoute(i){
 choice=i;const r=routes[i];
 $$('.choice').forEach((el,j)=>{
  el.querySelector('button').setAttribute('aria-expanded',String(i===j));
  
  el.querySelector('p').hidden=i!==j;
 });
 $$('figure img').forEach(pic=>pic.hidden=pic.id!==r.image);
 $('#origin').textContent=tr(r.start);$('#destination').textContent=tr(r.end);
 $('#example').textContent=tr(r.sample);
}
function switchLanguage(useRu){
 ru=useRu;
 document.documentElement.lang=ru?'ru':'en';
 document.title=ru?'SCV Logistics | Доставка грузов в Африку и из неё':'SCV Logistics | Freight to, from and across Africa';

 for(const [n,en,rus] of strings)n.textContent=ru?rus:en;
 for(const [n,en,rus] of holders)n.placeholder=ru?rus:en;
 $('.close').setAttribute('aria-label',ru?'Закрыть':'Close');
 $('.menu').setAttribute('aria-label',ru?'Меню':'Menu');

 const k=fields.kind.value;
 const sel=fields.kind;
 sel.replaceChildren(new Option(ru?'Другой груз':'Other cargo','other'));
 $('#choices').replaceChildren();
 routes.forEach((r,i)=>{
  const item=document.createElement('div');item.className='choice';
  item.innerHTML='<button aria-controls="info'+i+'"><svg aria-hidden="true"><use href="#'+r.icon+'"/></svg><span>'+tr(r.heading)+'</span></button><p id="info'+i+'">'+tr(r.expl)+'</p>';
  item.querySelector('button').onclick=()=>{
   const b=item.querySelector('button');
   if(choice===i && b.getAttribute('aria-expanded')==='true'){
    b.setAttribute('aria-expanded','false');item.querySelector('p').hidden=true;
   }else{selectRoute(i)}
  };
  $('#choices').append(item);sel.add(new Option(tr(r.short),i));
 });
 sel.value=k||'other';selectRoute(choice);hint();
}
function menu(show){$('.menu').setAttribute('aria-expanded',String(show))}
$('.menu').onclick=()=>menu($('.menu').getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

fields.kind.onchange=hint;
form.onreset=()=>queueMicrotask(()=>{fields.kind.value='other';hint();form.querySelectorAll('input,textarea').forEach(n=>n.setCustomValidity(''))});
const endpoint='https://script.google.com/macros/s/AKfycbyM5V9NfXqwTfDR8vOF1YKhTH-KCi7asXPPXZ6KZNZZ-iyx7U3djrs2_GmfIGmtgKZA/exec';
const send=$('#send'), progress=$('#progress'), check=$('#check'), receipt=$('#receipt');
let busy=false, waiting='', accepted=false;
function resetState(){
 waiting='';accepted=false;progress.textContent='';check.hidden=true;
 receipt.hidden=true;form.hidden=false;send.disabled=false;send.hidden=false;
}
function openForm(example){
 if(accepted)resetState();
 if(example && !busy && !waiting){
  form.querySelectorAll('input,textarea').forEach(n=>n.setCustomValidity(''));
  const r=routes[choice];
  fields.from.value=tr(r.start);fields.to.value=tr(r.end);fields.kind.value=String(choice);
  fields.scope.selectedIndex=r.scope;fields.description.value=tr(r.sample);
  fields.size.value='';fields.when.value='';
 }
 hint();dialog.showModal();dialog.scrollTop=waiting?dialog.scrollHeight:0;
}
$$('[data-open]').forEach(node=>node.onclick=()=>openForm(false));
$('#use').onclick=()=>openForm(true);
$('.close').onclick=$('#done').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
 const b=dialog.getBoundingClientRect();
 if(e.target===dialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))dialog.close();
});
function freeze(yes){
 for(const el of form.elements)el.disabled=yes;
 form.setAttribute('aria-busy',String(busy));
 send.textContent=busy?tr(['Sending…','Отправляем…']):tr(['Send enquiry','Отправить']);
}
function completed(reply){
 accepted=true;waiting='';check.hidden=true;progress.textContent='';
 form.reset();form.hidden=true;receipt.hidden=false;
 $('#receipt-id').textContent=tr(['Reference ','Номер заявки '])+'SCV '+reply.ref;
 dialog.scrollTop=0;$('#sent-title').focus();
}
function uncertain(id){
 waiting=id;check.hidden=false;
 progress.textContent=tr(['Delivery is unconfirmed. Please check the status before sending again. Reference ','Отправка пока не подтверждена. Проверьте статус, прежде чем отправлять повторно. Номер заявки '])+'SCV '+id.substring(0,10).toUpperCase();
}
const errors={
 invalid:['Check the route, cargo description and email address.','Проверьте маршрут, описание груза и адрес почты.'],
 busy:['The form is busy. Please try again shortly.','Сервис занят. Попробуйте чуть позже.'],
 limited:['Too many requests. Please try later or email logistics@scv.mu.','Слишком много запросов. Попробуйте позже или напишите на logistics@scv.mu.'],
 unavailable:['The form is temporarily unavailable. Please email logistics@scv.mu.','Форма временно недоступна. Напишите на logistics@scv.mu.']
};
async function request(id,data){
 const url=endpoint+(data?'':'?id='+id+'&t='+Date.now());
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),data?30000:12000);
 try{
  const opts={credentials:'omit',referrerPolicy:'no-referrer',signal:ctrl.signal};
  if(data)Object.assign(opts,{method:'POST',body:JSON.stringify(data),headers:{'Content-Type':'text/plain;charset=UTF-8'}});
  const res=await fetch(url,opts);
  if(!res.ok)throw Error('unconfirmed');
  const result=await res.json();
  if(result.service!=='scv-inbox-v1'||(result.id!==id&&result.status!=='invalid'))throw Error('unconfirmed');
  return result;
 }finally{clearTimeout(timer)}
}
async function deliver(id,data){
 if(busy)return;
 busy=true;check.hidden=true;progress.textContent=data?'':tr(['Checking status…','Проверяем статус…']);freeze(true);
 try{
  let reply;
  try{reply=await request(id,data)}
  catch(err){if(!data)throw err;reply=await request(id,null)}
  if(reply.status==='sent' && /^[0-9A-F]{10}$/.test(reply.ref))completed(reply);
  else if(data && Object.prototype.hasOwnProperty.call(errors,reply.status))progress.textContent=tr(errors[reply.status]);
  else uncertain(id);
 }catch{uncertain(id)}
 finally{
  busy=false;freeze(Boolean(waiting));send.disabled=Boolean(waiting);
  if(waiting){send.hidden=true;form.querySelector('[type=reset]').disabled=false}
  if(progress.textContent)dialog.scrollTop=dialog.scrollHeight;
 }
}
check.onclick=()=>{if(waiting)deliver(waiting,null)};
form.addEventListener('input',e=>{e.target.setCustomValidity('');progress.textContent=''});
form.addEventListener('reset',()=>{
 if(!busy){resetState();send.hidden=false;freeze(false)}
});
form.onsubmit=e=>{
 e.preventDefault();
 if(busy||waiting||accepted)return;
 for(const el of form.querySelectorAll('[required]')){
  el.setCustomValidity(el.value.trim()?'':tr(['Please fill in this field','Заполните поле']));
  if(!el.reportValidity())return;
 }
 if(!endpoint){progress.textContent=tr(errors.unavailable);dialog.scrollTop=dialog.scrollHeight;return}
 if(!navigator.onLine){progress.textContent=tr(['You are offline. Reconnect to send your enquiry.','Нет подключения к интернету. Восстановите соединение и нажмите «Отправить».']);dialog.scrollTop=dialog.scrollHeight;return}
 const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
 const data={id,lang:ru?'ru':'en',scope:fields.scope.selectedIndex};
 for(const field of ['from','to','kind','description','size','when','contact','website'])data[field]=fields[field].value.trim();
 deliver(id,data);
};
switchLanguage(document.documentElement.lang==='ru');
