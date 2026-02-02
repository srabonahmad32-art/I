
function send(){
  const c=document.getElementById('chat');
  const i=document.getElementById('input');
  c.innerHTML+=`<p><b>You:</b> ${i.value}</p>`;
  c.innerHTML+=`<p><b>Bolting:</b> Demo AI response.</p>`;
  i.value='';
}
