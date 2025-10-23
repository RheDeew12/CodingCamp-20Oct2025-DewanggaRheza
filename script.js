function formatNow(){
  const d = new Date();
  return d.toLocaleString("id-ID", { dateStyle:"full", timeStyle:"medium" });
}
document.getElementById("now").textContent = "Current time: " + formatNow();

const form = document.getElementById('contactForm');
const el = {
  name: document.getElementById('name'),
  email: document.getElementById('email'),
  phone: document.getElementById('phone'),
  message: document.getElementById('message'),
  err: {
    name: document.querySelector('[data-error="name"]'),
    email: document.querySelector('[data-error="email"]'),
    phone: document.querySelector('[data-error="phone"]'),
    message: document.querySelector('[data-error="message"]'),
  },
  sum: {
    name: document.getElementById('sName'),
    email: document.getElementById('sEmail'),
    phone: document.getElementById('sPhone'),
    message: document.getElementById('sMessage'),
  },
  submitInfo: document.getElementById('submitInfo')
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const phoneRe = /^\d{10,15}$/;

function setError(inputEl, errEl, msg){
  inputEl.classList.add('error');
  errEl.textContent = msg;
}
function clearError(inputEl, errEl){
  inputEl.classList.remove('error');
  errEl.textContent = '';
}

function validateName(){
  const v = el.name.value.trim();
  if(!v){ setError(el.name, el.err.name, 'Nama wajib diisi'); return false; }
  if(v.length < 3){ setError(el.name, el.err.name, 'Nama minimal 3 karakter'); return false; }
  clearError(el.name, el.err.name); return true;
}
function validateEmail(){
  const v = el.email.value.trim();
  if(!v){ setError(el.email, el.err.email, 'Email wajib diisi'); return false; }
  if(!emailRe.test(v)){ setError(el.email, el.err.email, 'Format email tidak valid'); return false; }
  clearError(el.email, el.err.email); return true;
}
function validatePhone(){
  const v = el.phone.value.trim();
  if(!v){ setError(el.phone, el.err.phone, 'Telepon wajib diisi'); return false; }
  if(!phoneRe.test(v)){ setError(el.phone, el.err.phone, 'Telepon harus 10–15 digit'); return false; }
  clearError(el.phone, el.err.phone); return true;
}
function validateMessage(){
  const v = el.message.value.trim();
  if(!v){ setError(el.message, el.err.message, 'Pesan wajib diisi'); return false; }
  if(v.length < 10){ setError(el.message, el.err.message, 'Pesan minimal 10 karakter'); return false; }
  clearError(el.message, el.err.message); return true;
}

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const ok = [validateName(), validateEmail(), validatePhone(), validateMessage()].every(Boolean);
  if(!ok) return;

  el.sum.name.textContent = el.name.value.trim();
  el.sum.email.textContent = el.email.value.trim();
  el.sum.phone.textContent = el.phone.value.trim();
  el.sum.message.textContent = el.message.value.trim();
  el.submitInfo.textContent = '✔ Data berhasil divalidasi & ditampilkan.';
});

form.addEventListener('reset', ()=>{
  setTimeout(()=>{
    Object.keys(el.err).forEach(k => clearError(el[k], el.err[k]));
    el.sum.name.textContent = el.sum.email.textContent = el.sum.phone.textContent = el.sum.message.textContent = '-';
    el.submitInfo.textContent = '';
  },0);
});

// Navbar berubah saat discroll
window.addEventListener("scroll", () => {
  const topbar = document.querySelector(".topbar");
  if (window.scrollY > 60) {
    topbar.classList.add("shrink");
  } else {
    topbar.classList.remove("shrink");
  }
});

// Highlight menu aktif saat klik
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
    link.classList.add("active");
  });
});
