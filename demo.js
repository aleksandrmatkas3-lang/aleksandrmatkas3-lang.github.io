const demo=document.body.dataset.demo;
if(demo==='coffee'){
const items=[
 {name:'Espresso',category:'Coffee',price:2.8,desc:'Rich, balanced and freshly extracted.'},
 {name:'Flat white',category:'Coffee',price:3.9,desc:'Silky milk over a double espresso.'},
 {name:'Filter coffee',category:'Coffee',price:3.5,desc:'A gently brewed seasonal single origin.'},
 {name:'Butter croissant',category:'Pastries',price:3.2,desc:'Golden layers, baked fresh.'},
 {name:'Almond pastry',category:'Pastries',price:4.1,desc:'Flaky pastry with a soft almond centre.'},
 {name:'Matcha latte',category:'Other',price:4.6,desc:'Earthy matcha and creamy milk.'}
];let basket=new Map(),active='All';
const fmt=n=>'€'+n.toFixed(2);
const menu=document.querySelector('#menuItems');
function render(){
 menu.replaceChildren();
 for(const item of items.filter(i=>active==='All'||i.category===active)){
 const card=document.createElement('article');card.className='item';
 const title=document.createElement('h3');title.textContent=item.name;
 const copy=document.createElement('p');copy.textContent=item.desc;
 const foot=document.createElement('div');foot.className='item-foot';
 const price=document.createElement('span');price.textContent=fmt(item.price);
 const button=document.createElement('button');button.textContent='Add';button.setAttribute('aria-label','Add '+item.name);
 button.addEventListener('click',()=>{basket.set(item.name,(basket.get(item.name)||0)+1);update()});
 foot.append(price,button);card.append(title,copy,foot);menu.append(card);
 }
}
function update(){let total=0,count=0,parts=[];
 for(const item of items){let n=basket.get(item.name)||0;if(n){count+=n;total+=n*item.price;parts.push(n+' × '+item.name)}}
 document.querySelector('#basketText').textContent=count?parts.join(' · '):'Choose something from the menu to see your order preview.';
 document.querySelector('#basketTotal').textContent=fmt(total);
}
document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>{active=button.dataset.category;document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render()}));
document.querySelector('#clearBasket').addEventListener('click',()=>{basket.clear();update()});render();update();
}
if(demo==='detailing'){
const v=document.querySelector('#vehicle'),p=document.querySelector('#package'),f=document.querySelector('#finish');
function update(){document.querySelector('#estimate').textContent='€'+(Number(v.value)+Number(p.value)+Number(f.value));document.querySelector('#estimateDetails').textContent=v.selectedOptions[0].textContent+' · '+p.selectedOptions[0].textContent+' · '+f.selectedOptions[0].textContent;document.querySelector('#estimateTime').textContent='Indicative duration: '+p.selectedOptions[0].dataset.time;}
[v,p,f].forEach(s=>s.addEventListener('change',update));update();
}
if(demo==='beauty'){
const t=document.querySelector('#treatment'),d=document.querySelector('#day'),h=document.querySelector('#time');
function update(){document.querySelector('#appointmentPrice').textContent='€'+t.value;document.querySelector('#appointmentDetails').textContent=t.selectedOptions[0].textContent+' · '+t.selectedOptions[0].dataset.time;document.querySelector('#appointmentWhen').textContent=d.value+' at '+h.value;}
[t,d,h].forEach(s=>s.addEventListener('change',update));update();
}
