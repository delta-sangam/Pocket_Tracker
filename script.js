
let transactions = [];


const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expensesElement = document.getElementById("expenses");
const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const addButton = document.getElementById("add-button");
const transactionList = document.getElementById("transaction-list");
const emptyMessage = document.getElementById("empty-message");
const messageElement = document.getElementById("message");


function addTransaction() {
    const transactionName = nameInput.value;
    const transactionAmount = Number(amountInput.value);
    const transactionType = typeInput.value;
    const transactionCategory = categoryInput.value;

    if (transactionName === "" || transactionAmount <= 0) {
        messageElement.textContent = "Please enter a description and an amount above £0.";
    } else {
        const newTransaction = {
            name: transactionName,
            amount: transactionAmount,
            type: transactionType,
            category: transactionCategory
        };

        transactions.push(newTransaction);

        nameInput.value = "";
        amountInput.value = "";
        messageElement.textContent = "";

        updateTracker();
    }
}


function updateTracker() {
    let totalIncome = 0;
    let totalExpenses = 0;

    for (let i = 0; i < transactions.length; i++) {
        if (transactions[i].type === "income") {
            totalIncome = totalIncome + transactions[i].amount;
        } else {
            totalExpenses = totalExpenses + transactions[i].amount;
        }
    }

    const currentBalance = totalIncome - totalExpenses;

    balanceElement.textContent = "£" + currentBalance.toFixed(2);
    incomeElement.textContent = "£" + totalIncome.toFixed(2);
    expensesElement.textContent = "£" + totalExpenses.toFixed(2);

    showTransactions();
}


function showTransactions() {
    let output = "";

    if (transactions.length === 0) {
        emptyMessage.textContent = "Your transactions will appear here.";
    } else {
        emptyMessage.textContent = "";

        for (let i = 0; i < transactions.length; i++) {
            let sign = "-";
            let transactionClass = "expense-text";

            if (transactions[i].type === "income") {
                sign = "+";
                transactionClass = "income-text";
            }

            output = output +
                '<div class="transaction">' +
                '<strong>' + transactions[i].name + '</strong><br>' +
                'Category: ' + transactions[i].category + '<br>' +
                '<span class="' + transactionClass + '">' +
                sign + "£" + transactions[i].amount.toFixed(2) +
                '</span></div>';
        }
    }

    transactionList.innerHTML = output;
}


addButton.addEventListener("click", addTransaction);

updateTracker();
