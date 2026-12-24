document.getElementById('copyEmail').addEventListener('click',async e=>{
 const email=e.currentTarget.dataset.email, status=document.getElementById('copyStatus');
 try{await navigator.clipboard.writeText(email);status.textContent='Email copied.'}
 catch{status.textContent=email}
});
