// Funciones extra para Herbario. Los datos siguen guardándose en este navegador.
const costosEjemplo={1:4,2:5.5,3:7,4:13,5:4,6:8,7:5,8:3,9:9,10:3,11:3.5,12:4,13:9,14:2.5,15:7,16:10,17:8,18:4.5,19:5.5,20:3};
products.forEach(p=>{if(p.cost==null)p.cost=costosEjemplo[p.id]||0;if(!p.expiry)p.expiry='';if(!p.supplier)p.supplier='';if(!p.supplierContact)p.supplierContact=''});
sales.forEach(s=>{(s.items||[]).forEach(i=>{if(i.cost==null)i.cost=products.find(p=>p.id===i.id)?.cost||0});if(s.profit==null)s.profit=(s.items||[]).reduce((a,i)=>a+(Number(i.price||0)-Number(i.cost||0))*Number(i.qty||0),0)});
persist();

function addExtraProductFields(){
 const modal=document.querySelector('#modal .modal');
 if(!modal||document.getElementById('pCost'))return;
 const stockRow=document.getElementById('pStock').closest('.fieldrow');
 const costRow=document.createElement('div');costRow.className='fieldrow';costRow.innerHTML='<div class="field"><label>Costo de compra (S/)</label><input id="pCost" type="number" min="0" step="0.10" placeholder="0.00"></div><div class="field"><label>Fecha de vencimiento</label><input id="pExpiry" type="date"></div>';
 const supplierRow=document.createElement('div');supplierRow.className='fieldrow';supplierRow.innerHTML='<div class="field"><label>Proveedor</label><input id="pSupplier" placeholder="Nombre del proveedor"></div><div class="field"><label>Contacto del proveedor</label><input id="pSupplierContact" placeholder="Teléfono o correo"></div>';
 stockRow.after(costRow,supplierRow);
}
const openProductBase=openProduct;
openProduct=function(id){addExtraProductFields();openProductBase(id);const p=products.find(x=>x.id===id);document.getElementById('pCost').value=p?.cost??'';document.getElementById('pExpiry').value=p?.expiry||'';document.getElementById('pSupplier').value=p?.supplier||'';document.getElementById('pSupplierContact').value=p?.supplierContact||'';document.getElementById('pCost').previousElementSibling.textContent='Costo de compra (S/)'};
const saveProductBase=saveProduct;
saveProduct=function(){
 const cost=Number(document.getElementById('pCost')?.value||0),expiry=document.getElementById('pExpiry')?.value||'',supplier=document.getElementById('pSupplier')?.value.trim()||'',supplierContact=document.getElementById('pSupplierContact')?.value.trim()||'';
 if(!Number.isFinite(cost)||cost<0)return toast('Ingresa un costo válido');
 const id=editing;
 saveProductBase();
 if(id){Object.assign(products.find(p=>p.id===id),{cost,expiry,supplier,supplierContact})}else{const p=products[products.length-1];Object.assign(p,{cost,expiry,supplier,supplierContact})}
 persist();renderAll();
};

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

const renderDashboardBase=renderDashboard;
renderDashboard=function(){
 renderDashboardBase();
 const existing=document.getElementById('profitMetric');if(existing)existing.remove();
 const todayStart=new Date();todayStart.setHours(0,0,0,0);const monthStart=new Date(new Date().getFullYear(),new Date().getMonth(),1);
 const profitToday=sales.filter(s=>new Date(s.date)>=todayStart).reduce((a,s)=>a+saleProfit(s),0),profitMonth=sales.filter(s=>new Date(s.date)>=monthStart).reduce((a,s)=>a+saleProfit(s),0);
 const card=document.createElement('div');card.className='card profit-card';card.id='profitMetric';card.innerHTML=`<div class="metrichead">Ganancia estimada del mes <span class="metricicon">✦</span></div><div class="metric">${money(profitMonth)}</div><div class="hint">Hoy: ${money(profitToday)} · ventas menos costo registrado</div>`;
 document.getElementById('metrics').appendChild(card);
 const alerts=products.filter(p=>p.expiry&&p.stock>0&&daysUntil(p.expiry)<=30).sort((a,b)=>a.expiry.localeCompare(b.expiry));
 let panel=document.getElementById('expiryPanel');if(!panel){panel=document.createElement('div');panel.id='expiryPanel';panel.className='panel expiry-panel';document.querySelector('#dashboard .grid>div:last-child').prepend(panel)}
 panel.innerHTML=`<div class="panelhead"><div><h2>Próximos a vencer</h2><div class="sub">Productos que vencen en 30 días o menos</div></div><span class="pill ${alerts.length?'warning':''}">${alerts.length}</span></div><div class="stocklist">${alerts.length?alerts.map(p=>`<div class="stockrow"><div class="producticon">${esc(p.emoji||'🌿')}</div><div class="grow"><div class="name">${esc(p.name)}</div><div class="category">${esc(new Date(p.expiry+'T12:00:00').toLocaleDateString('es-PE'))} · ${p.stock} un.</div></div><span class="qty ${daysUntil(p.expiry)<0?'expired':''}">${daysUntil(p.expiry)<0?'Vencido':daysUntil(p.expiry)===0?'Hoy':daysUntil(p.expiry)+' días'}</span></div>`).join(''):'<div class="empty">Sin vencimientos próximos. Agrega fechas al editar tus productos.</div>'}</div>`;
};
function daysUntil(date){const a=new Date();a.setHours(0,0,0,0);const b=new Date(date+'T00:00:00');return Math.ceil((b-a)/86400000)}

const renderProductsBase=renderProducts;
renderProducts=function(){
 renderProductsBase();
 document.querySelectorAll('#inventory .itemcard').forEach(card=>{
  const edit=card.querySelector('.linkbtn');if(!edit)return;const id=Number(edit.getAttribute('onclick').match(/\d+/)?.[0]);const p=products.find(x=>x.id===id);if(!p)return;
  const foot=card.querySelector('.itemfoot');const expiry=p.expiry?`Vence: ${new Date(p.expiry+'T12:00:00').toLocaleDateString('es-PE')}`:'Sin vencimiento';
  const extra=document.createElement('div');extra.className='product-extra';extra.innerHTML=`<span>Costo ${money(p.cost||0)} · Ganancia ${money((p.price||0)-(p.cost||0))}/u</span><span>${esc(p.supplier||'Sin proveedor')} · ${esc(expiry)}</span>`;foot.after(extra);
 });
};

renderHistory=function(){
 const q=(document.getElementById('historySearch')?.value||'').toLowerCase(),arr=sales.filter(s=>(s.items||[]).some(i=>i.name.toLowerCase().includes(q))||String(s.payment||'').toLowerCase().includes(q));
 document.getElementById('historyCount').textContent=sales.length+' ventas';
 document.getElementById('history').innerHTML=arr.length?arr.map(s=>`<tr><td>${fmt(s.date)}</td><td>${s.items.map(i=>`${i.qty}× ${esc(i.name)}`).join(', ')}</td><td><span class="pill">${esc(s.payment)}</span></td><td>${money(s.total)}</td><td>${money(saleProfit(s))}</td><td><button class="linkbtn" onclick="printReceipt(${Number(s.id)})">Imprimir</button></td></tr>`).join(''):'<tr><td colspan="6" class="empty">Todavía no hay ventas registradas.</td></tr>';
};

function downloadFile(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function csvCell(v){return '"'+String(v??'').replace(/"/g,'""')+'"'}
function exportSales(){const rows=[['Fecha','Venta','Producto','Cantidad','Precio unitario','Costo unitario','Total línea','Ganancia','Pago']];sales.forEach(s=>(s.items||[]).forEach(i=>rows.push([new Date(s.date).toLocaleString('es-PE'),s.id,i.name,i.qty,i.price,i.cost??0,i.price*i.qty,(i.price-(i.cost??0))*i.qty,s.payment])));downloadFile('herbario-ventas.csv','\ufeff'+rows.map(r=>r.map(csvCell).join(';')).join('\n'),'text/csv;charset=utf-8');toast('Reporte de ventas descargado')}
function exportProducts(){const rows=[['Producto','Categoría','Precio','Costo','Stock','Vencimiento','Proveedor','Contacto'],...products.map(p=>[p.name,p.category,p.price,p.cost||0,p.stock,p.expiry||'',p.supplier||'',p.supplierContact||''])];downloadFile('herbario-productos.csv','\ufeff'+rows.map(r=>r.map(csvCell).join(';')).join('\n'),'text/csv;charset=utf-8');toast('Catálogo descargado')}
function backupData(){downloadFile('respaldo-herbario-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({version:1,createdAt:new Date().toISOString(),products,sales},null,2),'application/json');toast('Respaldo creado')}
function restoreData(event){const file=event.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const data=JSON.parse(reader.result);if(!Array.isArray(data.products)||!Array.isArray(data.sales))throw Error();if(!confirm('Esto reemplazará los productos y ventas actuales en este dispositivo. ¿Continuar?'))return;products=data.products.map(p=>({...p,cost:Number(p.cost||0),expiry:p.expiry||'',supplier:p.supplier||'',supplierContact:p.supplierContact||''}));sales=data.sales;persist();renderAll();toast('Respaldo restaurado')}catch{toast('El archivo no parece un respaldo válido')}finally{event.target.value=''}};reader.readAsText(file)}
function printReceipt(id){const s=sales.find(x=>x.id===id);if(!s)return;const w=window.open('','_blank','width=420,height=640');if(!w)return toast('Permite ventanas emergentes para imprimir');w.document.write(`<!doctype html><html lang="es"><meta charset="utf-8"><title>Comprobante ${s.id}</title><style>body{font:14px Arial,sans-serif;max-width:320px;margin:24px auto;color:#222}h1{text-align:center;font-size:22px}p{text-align:center;color:#555}.line{display:flex;justify-content:space-between;border-bottom:1px dashed #bbb;padding:8px 0}.total{font-weight:bold;font-size:18px;margin-top:14px}.foot{text-align:center;margin-top:24px}</style><h1>Herbario</h1><p>Comprobante de venta<br>${new Date(s.date).toLocaleString('es-PE')}<br>N.º ${s.id}</p>${s.items.map(i=>`<div class="line"><span>${i.qty} × ${esc(i.name)}</span><span>${money(i.price*i.qty)}</span></div>`).join('')}<div class="line total"><span>Total</span><span>${money(s.total)}</span></div><div class="foot">Pago: ${esc(s.payment)}<br>¡Gracias por tu compra!</div><script>window.onload=()=>window.print()<\/script></html>`);w.document.close()}

function addUtilityButtons(){
 const productToolbar=document.querySelector('#productos .toolbar');if(productToolbar&&!productToolbar.querySelector('[data-cost-note]')){const note=document.createElement('span');note.dataset.costNote='1';note.className='sub';note.textContent='Agrega costo y fecha de vencimiento al editar cada producto.';productToolbar.append(note)}
}
addUtilityButtons();renderAll();
