document.getElementById('date').textContent=today();
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>go(b.dataset.page));
addUtilityButtons();
renderAll();
