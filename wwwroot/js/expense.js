let transactions = JSON.parse(
    localStorage.getItem("transactions") || "[]"
);

function addTransaction() {
    const description = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;

    if (!description.trim() || !Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid description and amount!");
        return;
    }

    transactions.push({
        id: Date.now(),
        description,
        amount,
        type
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    render();
}

function deleteTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    render();
}

function render() {
    const income = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    document.getElementById("balance").textContent = "$" + (income - expenses);
    document.getElementById("income").textContent = "$" + income;
    document.getElementById("expenses").textContent = "$" + expenses;

    document.getElementById("history").innerHTML = transactions.map(t => `
        <li class="list-group-item d-flex justify-content-between">
            <span>${escapeHtml(t.description)} — $${t.amount}</span>
            <button class="btn btn-danger btn-sm"
                onclick="deleteTransaction(${t.id})">Delete</button>
        </li>
    `).join("");
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

render();