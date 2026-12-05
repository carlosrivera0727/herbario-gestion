function saleProfit(s){return Number(s.profit??(s.items||[]).reduce((a,i)=>a+(Number(i.price||0)-Number(i.cost||0))*Number(i.qty||0),0))}
const finishSaleBase=finishSale;
finishSale=function(){
 const ids=Object.keys(cart);if(!ids.length)return toast('Agrega productos antes de registrar');
 const items=ids.map(id=>{const p=products.find(x=>x.id==id);if(!p||p.stock<cart[id])return null;return{id:p.id,name:p.name,emoji:p.emoji,price:Number(p.price),cost:Number(p.cost||0),qty:cart[id]}});
 if(items.includes(null))return toast('Revisa el stock disponible');
 const total=items.reduce((a,i)=>a+i.price*i.qty,0),profit=items.reduce((a,i)=>a+(i.price-i.cost)*i.qty,0);
 items.forEach(i=>products.find(p=>p.id===i.id).stock-=i.qty);
 sales.unshift({id:Date.now(),date:new Date().toISOString(),items,total,profit,payment:document.getElementById('payment').value});
 persist();cart={};renderAll();toast('¡Venta registrada! · '+money(total));go('dashboard');
};

