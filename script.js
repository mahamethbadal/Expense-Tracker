// ===== VANILLA JS (DESIGN UNCHANGED) =====
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

const form = document.getElementById('transactionForm');
const balanceEl = document.getElementById('balance');
const list = document.getElementById('transactions');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const amount = Number(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const type = document.querySelector('input[name="type"]:checked').value;
    const month = document.getElementById('month').value;

    if (!amount || !category || !month) return;

    const transaction = {
        id: Date.now(),
        amount,
        category,
        type,
        month
    };

    transactions.push(transaction);
    saveAndRender();
    form.reset();
});

function saveAndRender() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
    render();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    saveAndRender();
}

function render() {
    list.innerHTML = '';

    transactions.forEach(t => {
        const div = document.createElement('div');
        div.className = 'item';
        div.innerHTML = `
      <div>
        <strong>${t.category}</strong><br />
        <small>${t.month}</small>
      </div>
      <div style="display:flex;gap:10px;align-items:center">
        <strong style="color:${t.type === 'income' ? 'green' : 'red'}">
          ${t.type === 'income' ? '+' : '-'}$${t.amount}
        </strong>
        <button class="remove" onclick="deleteTransaction(${t.id})">×</button>
      </div>
    `;
        list.appendChild(div);
    });

    updateBalance();
}

function updateBalance() {
    const total = transactions.reduce((sum, t) => {
        return t.type === 'income' ? sum + t.amount : sum - t.amount;
    }, 0);

    balanceEl.textContent = `$ ${total}`;
}

render();
