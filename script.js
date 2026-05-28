let transactions = [];
let chart;

const form = document.getElementById('transaction-form');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const list = document.getElementById('transaction-list');
const balanceEl = document.getElementById('total-balance');

function initChart() {
    const ctx = document.getElementById('budgetChart').getContext('2d');
    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Przychody', 'Wydatki'],
            datasets: [{
                data: [0, 0],
                backgroundColor: ['#2ecc71', '#e74c3c']
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
}

function updateUI() {
    list.innerHTML = '';
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
        const li = document.createElement('li');
        li.classList.add(t.type);
        li.innerHTML = `${t.title} <span>${t.type === 'expense' ? '-' : ''}${t.amount.toFixed(2)} zł</span>`;
        list.appendChild(li);

        if (t.type === 'income') income += t.amount;
        else expense += t.amount;
    });

    const total = income - expense;
    balanceEl.innerText = total.toFixed(2);
    
    chart.data.datasets[0].data = [income, expense];
    chart.update();
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const transaction = {
        id: Date.now(),
        title: titleInput.value,
        amount: parseFloat(amountInput.value),
        type: typeInput.value
    };

    transactions.push(transaction);
    updateUI();
    form.reset();
});

initChart();