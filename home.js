// ===============================
// 💰 Payooo JS - Add Money, Cashout, Transactions
// ===============================

// Valid pin for authentication
const validPin = 1234;

// Array to store transactions
const TransactionsData = [];

// ===============================
// Utility Functions
// ===============================

// Get input value and convert to integer
function getInputValue(id) {
    const inputField = document.getElementById(id);
    const inputValue = inputField.value;
    const inputValueNumber = parseInt(inputValue);
    return inputValueNumber;
}

// Get value from a text field (like bank name)
function getInputValueBank(id) {
    const inputField = document.getElementById(id);
    return inputField.value;
}

// Get inner text of an element and convert to integer
function getInnerTextValue(id) {
    const textElement = document.getElementById(id);
    const textValue = textElement.innerText;
    const textValueNumber = parseInt(textValue);
    return textValueNumber;
}

// Set inner text of the balance
function setInnerTextValue(value) {
    const balanceElement = document.getElementById("available-balance");
    balanceElement.innerText = value;
}

// ===============================
// Toggle Form Sections
// ===============================

function handleToggle(id) {
    const forms = document.getElementsByClassName("form");
    for (const form of forms) {
        form.style.display = "none";
    }
    document.getElementById(id).style.display = "block";
}

// Toggle button active styles
function buttonToggle(id) {
    const formBtns = document.getElementsByClassName("form-btn");
    for (const btn of formBtns) {
        btn.classList.remove("border-[#8874F2]", "bg-[#0874f20d]");
        btn.classList.add("border-gray-300");
    }
    const activeBtn = document.getElementById(id);
    activeBtn.classList.remove("border-gray-300");
    activeBtn.classList.add("border-[#8874F2]", "bg-[#0874f20d]");
}

// ===============================
// Add Money Functionality
// ===============================
document.getElementById("add-money-btn").addEventListener("click", function (e) {
    e.preventDefault();

    // Get input values
    const bank = getInputValueBank("bank");
    const accountNumber = document.getElementById("account-number").value;
    const addAmount = getInputValue("add-amount");
    const pinNumber = getInputValue("pin-Number");

    // Validations
    if (!bank || bank === "Select a bank") {
        alert("Please select a bank");
        return;
    }
    if (accountNumber.length !== 11) {
        alert("Account number must be 11 digits");
        return;
    }
    if (addAmount <= 0 || isNaN(addAmount)) {
        alert("Please enter a valid amount");
        return;
    }
    if (pinNumber !== validPin) {
        alert("Pin number is incorrect");
        return;
    }

    // Update balance
    const currentBalance = getInnerTextValue("available-balance");
    const newBalance = currentBalance + addAmount;
    setInnerTextValue(newBalance);

    // Add transaction
    TransactionsData.push({
        name: "Add Money",
        bank,
        accountNumber,
        amount: addAmount,
        Date: new Date().toLocaleDateString(),
    });

    alert(`Successfully added $${addAmount} to your account`);
});

// ===============================
// Cashout Functionality
// ===============================
document.getElementById("withdraw-btn").addEventListener("click", function (e) {
    e.preventDefault();

    const withdrawAmount = getInputValue("withdraw-amount");
    const withdrawPinNumber = getInputValue("withdraw-pin-Number");
    const currentBalance = getInnerTextValue("available-balance");

    // Validations
    if (withdrawAmount <= 0 || withdrawAmount > currentBalance) {
        alert("Please enter a valid amount");
        return;
    }
    if (withdrawPinNumber !== validPin) {
        alert("Pin number is incorrect");
        return;
    }

    // Update balance
    const newBalance = currentBalance - withdrawAmount;
    setInnerTextValue(newBalance);

    // Add transaction
    TransactionsData.push({
        name: "Cash Out",
        amount: withdrawAmount,
        Date: new Date().toLocaleDateString(),
    });

    alert(`Successfully withdrew $${withdrawAmount}`);
});

// ===============================
// Section Toggle Buttons
// ===============================
document.getElementById("add-button").addEventListener("click", function () {
    handleToggle("add-money-parent-div");
    buttonToggle("add-button");
});

document.getElementById("cash-out-button").addEventListener("click", function () {
    handleToggle("cashout-parent-div");
    buttonToggle("cash-out-button");
});

document.getElementById("transfer-button").addEventListener("click", function () {
    handleToggle("transfer-parent-div");
    buttonToggle("transfer-button");
});

document.getElementById("bonus-button").addEventListener("click", function () {
    handleToggle("GetBonus-parent-div");
    buttonToggle("bonus-button");
});

document.getElementById("paybill").addEventListener("click", function () {
    handleToggle("paybill-parent-div");
    buttonToggle("paybill");
});

document.getElementById("Transactions-btn").addEventListener("click", function () {
    handleToggle("Transactions-parent-div");
    buttonToggle("Transactions-btn");

    // Render transactions
    const container = document.getElementById("Transactions-container");
    container.innerHTML = ""; // Clear old data

    for (const data of TransactionsData) {
        const div = document.createElement("div");
        div.innerHTML = `
            <div class="bg-white rounded-xl p-3 flex justify-between items-center mt-3">
                <div class="flex items-center">
                    <div class="bg-[#f4f5f7] p-3 rounded-full flex items-center">
                        <img src="./assets/wallet1.png" alt="" class="mx-auto">
                        <div class="ml-3">
                            <h1>${data.name}</h1>
                            <p>${data.Date}</p>
                        </div>
                    </div>
                </div>
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
        `;
        container.appendChild(div);
    }
});
