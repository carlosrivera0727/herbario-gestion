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
