let cloudMode=false,cloudClient=null,cloudUser=null,cloudSaveTimer=null;
async function initializeHerbario(){
  const shell=document.querySelector('.shell');
  try{
    if(location.protocol==='file:') throw new Error('local');
    const response=await fetch('/api/config',{cache:'no-store'});
    if(!response.ok) throw new Error('local');
    const config=await response.json();
    if(!config.url||!config.publishableKey||!window.supabase) throw new Error('local');
    cloudClient=window.supabase.createClient(config.url,config.publishableKey);
    cloudMode=true;
    cloudClient.auth.onAuthStateChange((_event,next)=>{if(!next){cloudUser=null;showAuth()}});
    const {data:{session}}=await cloudClient.auth.getSession();
    if(!session){showAuth();return}
    await enterCloud(session.user);
  }catch(_error){cloudMode=false;document.getElementById('cloudStatus').textContent='Guardado en este dispositivo';startApp()}
}
function showAuth(message=''){document.querySelector('.shell').classList.add('hide');const gate=document.getElementById('authGate');gate.classList.remove('hide');document.getElementById('authMessage').textContent=message;}
function showAuthMessage(message){document.getElementById('authMessage').textContent=message}
async function submitAuth(event,mode){event.preventDefault();const email=document.getElementById('authEmail').value.trim(),password=document.getElementById('authPassword').value;const button=document.getElementById('authSubmit');button.disabled=true;showAuthMessage('Conectando…');try{const result=mode==='signup'?await cloudClient.auth.signUp({email,password}):await cloudClient.auth.signInWithPassword({email,password});if(result.error)throw result.error;if(!result.data.session){showAuthMessage('Revisa tu correo para confirmar la cuenta. Después vuelve e inicia sesión.');return}await enterCloud(result.data.user)}catch(error){showAuthMessage(error.message||'No se pudo iniciar sesión. Revisa el correo y la contraseña.')}finally{button.disabled=false}}
async function enterCloud(user){cloudUser=user;showAuthMessage('Cargando datos…');try{const {data,error}=await cloudClient.from('herbario_store_data').select('products,sales').eq('owner_id',user.id).maybeSingle();if(error)throw error;if(data){products=Array.isArray(data.products)?data.products:[];sales=Array.isArray(data.sales)?data.sales:[]}else{const localProducts=JSON.parse(localStorage.getItem('herbario_products')||'null'),localSales=JSON.parse(localStorage.getItem('herbario_sales')||'[]');if(localProducts&&confirm('Encontré datos guardados en este navegador. ¿Quieres copiarlos a tu cuenta de nube?')){products=localProducts;sales=localSales}else{products=seed.map(item=>({...item}));sales=[]}const saved=await cloudClient.from('herbario_store_data').upsert({owner_id:user.id,products,sales}).select();if(saved.error)throw saved.error;localStorage.removeItem('herbario_products');localStorage.removeItem('herbario_sales')}document.querySelector('.shell').classList.remove('hide');document.getElementById('authGate').classList.add('hide');document.getElementById('cloudStatus').textContent='Sincronizado · '+user.email;document.getElementById('logoutCloud').style.display='inline-block';localStorage.removeItem('herbario_products');localStorage.removeItem('herbario_sales');startApp()}catch(error){showAuth('No pude cargar la tabla de Supabase. Verifica que ejecutaste el archivo supabase-schema.sql. Detalle: '+(error.message||''))}}
function queueCloudSave(){if(!cloudMode||!cloudUser)return;clearTimeout(cloudSaveTimer);document.getElementById('cloudStatus').textContent='Guardando en la nube…';cloudSaveTimer=setTimeout(async()=>{const {error}=await cloudClient.from('herbario_store_data').upsert({owner_id:cloudUser.id,products,sales,updated_at:new Date().toISOString()});document.getElementById('cloudStatus').textContent=error?'Error al sincronizar · revisa tu conexión':'Sincronizado · '+cloudUser.email},600)}
async function logoutCloud(){if(cloudClient)await cloudClient.auth.signOut()}
function startApp(){document.getElementById('date').textContent=today();document.querySelectorAll('.nav').forEach(button=>button.onclick=()=>go(button.dataset.page));addUtilityButtons();renderAll()}
document.getElementById('authForm').addEventListener('submit',event=>submitAuth(event,'signin'));
document.getElementById('authSignup').addEventListener('click',()=>submitAuth({preventDefault(){}},'signup'));
document.getElementById('logoutCloud').addEventListener('click',logoutCloud);
document.addEventListener('DOMContentLoaded',initializeHerbario);
