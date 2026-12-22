
// Get HTML elements
const registerForm = document.getElementById("register-form");
const loginForm = document.getElementById("login-form");

const showLoginBtn = document.getElementById("show-login");
const showRegisterBtn = document.getElementById("show-register");

// Show Login Form
showLoginBtn.addEventListener("click", function() {

    registerForm.hidden = true;
    loginForm.hidden = false;

});

// Show Registration Form
showRegisterBtn.addEventListener("click", function() {

    loginForm.hidden = true;
    registerForm.hidden = false;

});

// Get Registration Elements
const registerBtn = document.getElementById("register-btn");

const usernameInput = document.getElementById("reg-username");
const emailInput = document.getElementById("reg-email");
const passwordInput = document.getElementById("reg-password");

const registerMessage = document.getElementById("register-message");

// Register Button Click
registerBtn.addEventListener("click", async function() {

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Check Empty Fields
    if (username === "" || email === "" || password === "") {
        registerMessage.textContent = "Please fill all fields!";
        registerMessage.style.color = "red";
        return;
    }

    // Password Length Validation
    if (password.length < 8) {
        registerMessage.textContent = "Password must be at least 8 characters!";
        registerMessage.style.color = "red";
        return;
    }

    // Check Number in Password
    if (!/\d/.test(password)) {
        registerMessage.textContent = "Password must contain at least one number!";
        registerMessage.style.color = "red";
        return;
    }

    // Get Existing Users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check Duplicate Username or Email
    const userExists = users.some(function(user) {
        return user.username.toLowerCase() === username.toLowerCase()
            || user.email.toLowerCase() === email.toLowerCase();
    });

    if (userExists) {
        registerMessage.textContent = "Username or Email already exists!";
        registerMessage.style.color = "red";
        return;
    }

    // Password Hashing
    const passwordHash = await hashPassword(password);

    // Save New User
    users.push({
        username: username,
        email: email,
        passwordHash: passwordHash
    });

    localStorage.setItem("users", JSON.stringify(users));

    registerMessage.textContent = "Registration Successful!";
    registerMessage.style.color = "green";

    // Clear Fields
    usernameInput.value = "";
    emailInput.value = "";
    passwordInput.value = "";

});
async function hashPassword(password) {
    const data = new TextEncoder().encode(password);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

const loginBtn = document.getElementById("login-btn");

const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-password");

const loginMessage = document.getElementById("login-message");

const dashboard = document.getElementById("dashboard");

// Login Button Click
loginBtn.addEventListener("click", async function() {

    const email = loginEmail.value.trim();
    const password = loginPassword.value;

    // Check Empty Fields
    if (email === "" || password === "") {
        loginMessage.textContent = "Please fill all fields!";
        loginMessage.style.color = "red";
        return;
    }

    // Get Registered Users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Hash Entered Password
    const enteredHash = await hashPassword(password);

    // Find Matching User
    const user = users.find(function(user) {
        return user.email.toLowerCase() === email.toLowerCase()
            && user.passwordHash === enteredHash;
    });

    // Check Credentials
    if (!user) {
        loginMessage.textContent = "Invalid email or password!";
        loginMessage.style.color = "red";
        return;
    }

    // Save Login Session
    localStorage.setItem("loggedInUser", user.email);

    // Show Dashboard
    loginForm.hidden = true;
    registerForm.hidden = true;
    dashboard.hidden = false;

    loginMessage.textContent = "";

    loginEmail.value = "";
    loginPassword.value = "";

});

const logoutBtn = document.getElementById("logout-btn");

logoutBtn.addEventListener("click", function() {

    // Clear Login Session
    localStorage.removeItem("loggedInUser");

    // Hide Dashboard
    dashboard.hidden = true;

    // Show Login Form
    loginForm.hidden = false;

    // Clear Login Message
    loginMessage.textContent = "";

});

function checkLoginSession() {

    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {

        registerForm.hidden = true;
        loginForm.hidden = true;
        dashboard.hidden = false;

    } else {

        dashboard.hidden = true;
        registerForm.hidden = true;
        loginForm.hidden = false;

    }

}

// Check session when page loads
checkLoginSession();
