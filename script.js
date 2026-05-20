const scriptURL = 'https://script.google.com/macros/s/AKfycbzuquVHVb-1K9WzGg6_aaqRlSQNZF2Yx8PUS5n6orRBNeUO6ZWGpnfFseJkdZFnQjSCGQ/exec';
const form = document.getElementById('salaryForm');

function switchMode(mode) {
    const income = document.getElementById('incomeFields');
    const expense = document.getElementById('expenseExtraFields');
    const transfer = document.getElementById('transferExtraFields');

    document.getElementById('tabIncome').classList.remove('active');
    document.getElementById('tabExpense').classList.remove('active');
    document.getElementById('tabTransfer').classList.remove('active');

    income.style.display = 'none';
    expense.style.display = 'none';
    transfer.style.display = 'none';

    if (mode === 'income') {
        income.style.display = 'block';
        document.getElementById('tabIncome').classList.add('active');
        document.getElementById('type').value = 'income';
        document.getElementById('formTitle').innerText = "Add Income";
    }

    if (mode === 'expense') {
        expense.style.display = 'block';
        document.getElementById('tabExpense').classList.add('active');
        document.getElementById('type').value = 'expense';
        document.getElementById('formTitle').innerText = "Add Expense";
    }

    if (mode === 'transfer') {
        transfer.style.display = 'block';
        document.getElementById('tabTransfer').classList.add('active');
        document.getElementById('type').value = 'transfer';
        document.getElementById('formTitle').innerText = "Transfer Money";
    }
}

function toggleExpenseInput(choice) {
    const needs = document.getElementById('needsCategory');
    const wants = document.getElementById('wantsDescription');

    if (choice === 'needs') {
        needs.style.display = 'block';
        wants.style.display = 'none';
    } else {
        needs.style.display = 'none';
        wants.style.display = 'block';
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = document.getElementById('submitBtn');
    const msg = document.getElementById('msg');
    const type = document.getElementById('type').value;

    btn.disabled = true;
    btn.innerText = "Recording...";

    const formData = new FormData(form);

    if (type === 'expense') {
        const isNeeds = document.getElementById('needs').checked;

        const desc = isNeeds
            ? document.getElementById('needsCategory').value
            : document.getElementById('wantsDescription').value;

        formData.append('description', desc);
    }

    if (type === 'transfer') {
        formData.append('fromAccount', document.getElementById('fromAccount').value);
        formData.append('toAccount', document.getElementById('toAccount').value);
    }

    fetch(scriptURL, {
        method: 'POST',
        body: formData
    })
    .then(res => res.text())
    .then(() => {
        msg.innerText = "✅ Successfully Recorded!";
        msg.style.color =
            type === 'income' ? "#00c853"
            : type === 'expense' ? "#ff5252"
            : "#2196f3";

        form.reset();
        switchMode(type);

        btn.disabled = false;
        btn.innerText = "Record Entry";

        setTimeout(() => msg.innerText = "", 3000);
    })
    .catch(() => {
        msg.innerText = "❌ Error Connecting";
        msg.style.color = "#ff5252";

        btn.disabled = false;
        btn.innerText = "Try Again";
    });
});