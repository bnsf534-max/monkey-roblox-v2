const ADMIN_CREDENTIALS = {
  email: 'namoc766@gmail.com',
  pass: 'namonamo'
};

const loginView = document.getElementById('loginView');
const dashboardView = document.getElementById('dashboardView');
const loginForm = document.getElementById('adminLoginForm');
const loginError = document.getElementById('loginError');

function checkAuth() {
  const isAuthed = sessionStorage.getItem('mtc_admin_auth') === 'true';
  if (isAuthed) {
    loginView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    renderDashboard();
  } else {
    loginView.classList.remove('hidden');
    dashboardView.classList.add('hidden');
  }
}

loginForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const email = document.getElementById('adminEmail').value.trim();
  const pass = document.getElementById('adminPass').value;

  if (email === ADMIN_CREDENTIALS.email && pass === ADMIN_CREDENTIALS.pass) {
    sessionStorage.setItem('mtc_admin_auth', 'true');
    loginError.textContent = '';
    checkAuth();
  } else {
    loginError.textContent = 'Invalid admin email or password.';
  }
});

function logoutAdmin() {
  sessionStorage.removeItem('mtc_admin_auth');
  checkAuth();
}

function renderDashboard() {
  const balance = parseInt(localStorage.getItem('rolox_balance') || '0', 10);
  const logs = JSON.parse(localStorage.getItem('rolox_logs') || '[]');

  document.getElementById('adminBalanceDisplay').textContent = balance.toLocaleString() + ' R$';
  document.getElementById('totalTxDisplay').textContent = logs.length;

  const tbody = document.getElementById('txTableBody');
  tbody.innerHTML = '';

  if (logs.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="color:#64748b;">No transactions recorded yet.</td></tr>';
    return;
  }

  logs.forEach(tx => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${tx.id}</td>
      <td>${tx.type}</td>
      <td>${tx.target}</td>
      <td>${tx.amount.toLocaleString()} R$</td>
      <td>${tx.date}</td>
    `;
    tbody.appendChild(tr);
  });
}

function adminSetBalance() {
  const val = parseInt(document.getElementById('adjustAmount').value, 10);
  if (isNaN(val) || val < 0) return;
  localStorage.setItem('rolox_balance', val.toString());
  document.getElementById('adjustAmount').value = '';
  renderDashboard();
}

function adminResetLogs() {
  localStorage.setItem('rolox_logs', '[]');
  renderDashboard();
}

checkAuth();
