let account = null;
let transactions = [];

function getTime() {
    return new Date().toLocaleString();
}

function addTransaction(type, amount) {
    let entry = `${type} ₹${amount} | ${getTime()}`;
    transactions.push(entry);

    let historyDiv = document.getElementById("history");
    historyDiv.innerHTML += `<div class="transaction">${entry}</div>`;
}

function createAccount() {
    account = {
        accNo: document.getElementById("accNo").value,
        name: document.getElementById("name").value,
        balance: parseFloat(document.getElementById("balance").value)
    };

    transactions = [];
    document.getElementById("history").innerHTML = "";

    document.getElementById("output").innerHTML = "✅ Account Created!";
}

function deposit() {
    let amt = parseFloat(document.getElementById("amount").value);

    if (account && amt > 0) {
        account.balance += amt;
        addTransaction("Deposit", amt);
        document.getElementById("output").innerHTML = "💰 Deposited: " + amt;
    } else {
        alert("Invalid");
    }
}

function withdraw() {
    let amt = parseFloat(document.getElementById("amount").value);

    if (account && amt > 0 && amt <= account.balance) {
        account.balance -= amt;
        addTransaction("Withdraw", amt);
        document.getElementById("output").innerHTML = "💸 Withdrawn: " + amt;
    } else {
        alert("Insufficient Balance");
    }
}

function display() {
    if (account) {
        document.getElementById("output").innerHTML =
            `Account No: ${account.accNo}<br>
             Name: ${account.name}<br>
             Balance: ₹${account.balance}`;
    }
}