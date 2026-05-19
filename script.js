const scriptURL = 'https://script.google.com/macros/s/AKfycbzuquVHVb-1K9WzGg6_aaqRlSQNZF2Yx8PUS5n6orRBNeUO6ZWGpnfFseJkdZFnQjSCGQ/exec';
const form = document.getElementById('salaryForm');

function switchMode(mode) {
    const expenseFields = document.getElementById('expenseExtraFields');
    const incomeFields = document.getElementById('incomeFields');
    const typeInput = document.getElementById('type');
    const mainCard = document.getElementById('mainCard');
    
    if (mode === 'expense') {
        typeInput.value = 'expense';
        expenseFields.style.display = 'block';
        incomeFields.style.display = 'none';
        mainCard.classList.add('expense-mode');
        document.getElementById('tabExpense').classList.add('active');
        document.getElementById('tabIncome').classList.remove('active');
        document.getElementById('formTitle').innerText = "Add Expense";
    } else {
        typeInput.value = 'income';
        expenseFields.style.display = 'none';
        incomeFields.style.display = 'block';
        mainCard.classList.remove('expense-mode');
        document.getElementById('tabIncome').classList.add('active');
        document.getElementById('tabExpense').classList.remove('active');
        document.getElementById('formTitle').innerText = "Add Income";
    }
}

function toggleExpenseInput(choice) {
    const needsDrop = document.getElementById('needsCategory');
    const wantsInput = document.getElementById('wantsDescription');
    const descLabel = document.getElementById('descLabel');

    if (choice === 'needs') {
        needsDrop.style.display = 'block';
        wantsInput.style.display = 'none';
        descLabel.innerText = "Category";
    } else {
        needsDrop.style.display = 'none';
        wantsInput.style.display = 'block';
        descLabel.innerText = "Description";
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

    // Expense handling (safe existing logic)
    if (type === 'expense') {
        const isNeeds = document.getElementById('needs').checked;
        const finalDesc = isNeeds 
            ? document.getElementById('needsCategory').value 
            : document.getElementById('wantsDescription').value;

        formData.append('description', finalDesc);
    }

    fetch(scriptURL, { method: 'POST', body: formData })
        .then(res => res.text())
        .then(() => {
            msg.innerText = "✅ Successfully Recorded!";
            msg.style.color = type === 'income' ? "#00c853" : "#ff5252";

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

