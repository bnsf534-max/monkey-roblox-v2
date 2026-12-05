let balance = parseInt(localStorage.getItem('rolox_balance') || '0', 10);
const balanceEl = document.getElementById('userBalance');
const statusEl = document.getElementById('statusMsg');

function updateUI() {
  if (balanceEl) balanceEl.textContent = balance.toLocaleString();
  localStorage.setItem('rolox_balance', balance.toString());
}

function addBalance(amount) {
  balance += amount;
  updateUI();
  logTransaction('TOPUP', 'Self', amount);
  showStatus(`Added ${amount.toLocaleString()} R$ to your balance.`);
}

function sendBalance() {
  const user = document.getElementById('recipientUser').value.trim();
  const amount = parseInt(document.getElementById('sendAmount').value, 10);

  if (!user) {
    showStatus('Please enter a recipient username.', true);
    return;
  }
  if (isNaN(amount) || amount <= 0) {
    showStatus('Please enter a valid positive amount.', true);
    return;
  }
  if (amount > balance) {
    showStatus('Insufficient balance.', true);
    return;
  }

  balance -= amount;
  updateUI();
  logTransaction('TRANSFER', user, amount);
  showStatus(`Successfully sent ${amount.toLocaleString()} R$ to ${user}!`);
  document.getElementById('recipientUser').value = '';
  document.getElementById('sendAmount').value = '';
}

function logTransaction(type, target, amount) {
  const logs = JSON.parse(localStorage.getItem('rolox_logs') || '[]');
  logs.unshift({
    id: 'TX-' + Math.floor(100000 + Math.random() * 900000),
    type,
    target,
    amount,
    date: new Date().toLocaleString()
  });
  localStorage.setItem('rolox_logs', JSON.stringify(logs));
}

function showStatus(msg, isError = false) {
  if (!statusEl) return;
  statusEl.textContent = msg;
  statusEl.style.color = isError ? '#f87171' : '#00e691';
}

updateUI();
