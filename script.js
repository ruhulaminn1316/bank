// ===============================
// 💻 Login Page JS
// ===============================

// Hardcoded credentials for testing
const validMobile = "01737145602";  // Replace with your test number
const validPin = "1234";            // Replace with your 4-digit pin

// Login button event
document.getElementById("loginButton").addEventListener("click", function(e) {
    e.preventDefault();

    // Get user input
    const mobileNumber = document.getElementById("mobile-Number").value.trim();
    const pinNumber = document.getElementById("pin-Number").value.trim();

    // Basic validations
    if (!mobileNumber || mobileNumber.length !== 11) {
        alert("Please enter a valid 11-digit mobile number");
        return;
    }
    if (!pinNumber || pinNumber.length !== 4) {
        alert("Please enter a 4-digit pin number");
        return;
    }

    // Check credentials
    if (mobileNumber === validMobile && pinNumber === validPin) {
        alert("Login successful!");
        // Redirect to dashboard page (Payooo dashboard)
        window.location.href = "./home.html"; // Make sure your dashboard HTML is named this
    } else {
        alert("Invalid mobile number or pin");
    }
});
