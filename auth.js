
document.getElementById('loginBtn').onclick = function() {
  document.getElementById('loginForm').style.display = 'block';
  document.getElementById('registerForm').style.display = 'none';
  this.classList.add('active');
  document.getElementById('registerBtn').classList.remove('active');
};
document.getElementById('registerBtn').onclick = function() {
  document.getElementById('loginForm').style.display = 'none';
  document.getElementById('registerForm').style.display = 'block';
  this.classList.add('active');
  document.getElementById('loginBtn').classList.remove('active');
};

// Simple demo login
const loginForm = document.getElementById('loginForm');
loginForm.onsubmit = async function(e) {
  e.preventDefault();
  // Demo login only, backend handles real auth
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  if(email === 'demo@skillshare.com' && password === 'demo123') {
    window.location.href = 'dashboard.html';
  } else {
    alert('Demo credentials only for preview. Real authentication handled by server.');
  }
};

// Simple demo register
const registerForm = document.getElementById('registerForm');
registerForm.onsubmit = async function(e) {
  e.preventDefault();
  alert('Demo register only for preview. Registration happens on backend.');
};
