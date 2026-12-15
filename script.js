function togglePass(id, el){
  let f=document.getElementById(id);
  f.type = f.type==='password' ? 'text' : 'password';
  el.innerHTML = f.type==='password' ? '<i class="bi bi-eye"></i>' : '<i class="bi bi-eye-slash"></i>';
}

// AJAX Basics - Fetch from PHP without reloading
function checkExists(type, value){
  fetch(`check.php?type=${type}&value=${value}`)
  .then(res => res.json())
  .then(data => {
    let el = document.getElementById(type==='user'?'userCheck':'emailCheck');
    if(el) el.innerText = data.exists ? `${type} already exists!` : "";
  })
  .catch(()=>{ // If PHP not running, dummy check
    let el = document.getElementById(type==='user'?'userCheck':'emailCheck');
    if(el && (value.toLowerCase()==='sony' || value.toLowerCase()==='admin')) el.innerText = `${type} already exists! (dummy)`;
    if(el && value.toLowerCase()!=='sony' && value.toLowerCase()!=='admin') el.innerText = "";
  });
}
let u=document.getElementById('regUser'); 
if(u) u.addEventListener('blur', ()=> checkExists('user', u.value));
let e=document.getElementById('regEmail'); 
if(e) e.addEventListener('blur', ()=> checkExists('email', e.value));

// Password Match Check
let c=document.getElementById('regConfirm');
if(c) c.addEventListener('input', function(){
  let p1=document.getElementById('regPass').value, msg=document.getElementById('passMatchMsg');
  if(this.value===p1 && this.value!==""){
 msg.innerText="Passwords match ✔"; msg.style.color="green";
 }
  else {
 msg.innerText="Passwords do not match ✖"; msg.style.color="red"; 
}
});
// Validation - Login Form
let lf = document.getElementById('loginForm');

if (lf) {
  lf.addEventListener('submit', function(ev) {
    ev.preventDefault();

    if (!this.checkValidity()) {
      this.classList.add('was-validated');
      return;
    }

    new bootstrap.Modal(
      document.getElementById('successModal')
    ).show();
  });
}

// Validation - Register Form
let rf = document.getElementById('registerForm');

if (rf) {
  rf.addEventListener('submit', function(ev) {
    ev.preventDefault();

    let pass1 = document.getElementById('regPass').value;
    let pass2 = document.getElementById('regConfirm').value;

    if (pass1 !== pass2) {
      alert("Passwords do not match!");
      return;
    }

    if (!this.checkValidity()) {
      this.classList.add('was-validated');
      return;
    }

    new bootstrap.Modal(
      document.getElementById('successModal')
    ).show();
  });
}
