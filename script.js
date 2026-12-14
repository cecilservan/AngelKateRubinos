
// ================= PAGE INITIALIZATION =================

document.addEventListener("DOMContentLoaded", function() {

    const loggedIn = sessionStorage.getItem("learnOnlineLoggedIn");

    if (loggedIn === "true") {
        showHome();
    } else {
        showLogin();
    }

});


// ================= SHOW LOGIN =================

function showLogin() {

    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("homePage").classList.add("hidden");

    window.scrollTo(0, 0);

}


// ================= SHOW REGISTER =================

function showRegister() {

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.remove("hidden");
    document.getElementById("homePage").classList.add("hidden");

    document.getElementById("registerMessage").textContent = "";

    window.scrollTo(0, 0);

}


// ================= SHOW HOMEPAGE =================

function showHome() {

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("homePage").classList.remove("hidden");

    const currentUser = JSON.parse(
        sessionStorage.getItem("learnOnlineUser")
    );

    if (currentUser) {
        document.getElementById("welcomeUser").textContent =
            "Welcome, " + currentUser.name + "!";
    }

    window.scrollTo(0, 0);

}


// ================= PASSWORD SHOW/HIDE =================

function togglePassword(id, button) {

    const password = document.getElementById(id);

    if (password.type === "password") {

        password.type = "text";
        button.textContent = "Hide";

    } else {

        password.type = "password";
        button.textContent = "Show";

    }

}


// ================= CREATE ACCOUNT =================

document.getElementById("registerForm").addEventListener(
    "submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();

    const email = document.getElementById("registerEmail").value.trim().toLowerCase();

    const password = document.getElementById("registerPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("registerMessage");

    // CHECK PASSWORD FORMAT

    const strongPassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!strongPassword.test(password)) {

        message.style.color = "red";

        message.textContent =
            "Use at least 8 characters, one uppercase, one lowercase, and one number.";

        return;

    }

    // CHECK PASSWORD MATCH

    if (password !== confirmPassword) {

        message.style.color = "red";
        message.textContent = "Passwords do not match.";

        return;

    }

    // GET REGISTERED USERS

    let users = JSON.parse(
        localStorage.getItem("learnOnlineUsers")
    ) || [];

    // CHECK EXISTING EMAIL

    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {

        message.style.color = "red";
        message.textContent = "Email is already registered.";

        return;

    }

    // SAVE NEW ACCOUNT

    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem(
        "learnOnlineUsers",
        JSON.stringify(users)
    );

    // RESET FORM

    document.getElementById("registerForm").reset();

    showLogin();

    showPopup(
        "Account Created!",
        "Your LearnOnline account has been successfully created. You can now login."
    );

});


// ================= LOGIN =================

document.getElementById("loginForm").addEventListener(
    "submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();

    const password = document.getElementById("password").value;

    const errorMessage = document.getElementById("errorMessage");

    let users = JSON.parse(
        localStorage.getItem("learnOnlineUsers")
    ) || [];

    // CHECK ACCOUNT

    const user = users.find(
        item => item.email === email &&
                item.password === password
    );

    if (user) {

        sessionStorage.setItem(
            "learnOnlineLoggedIn",
            "true"
        );

        sessionStorage.setItem(
            "learnOnlineUser",
            JSON.stringify({
                name: user.name,
                email: user.email
            })
        );

        document.getElementById("loginForm").reset();

        errorMessage.textContent = "";

        showHome();

    } else {

        errorMessage.textContent =
            "Incorrect email or password. Please try again.";

    }

});


// ================= LOGOUT =================

function logout() {

    sessionStorage.removeItem("learnOnlineLoggedIn");

    sessionStorage.removeItem("learnOnlineUser");

    document.getElementById("loginForm").reset();

    document.getElementById("errorMessage").textContent = "";

    closePopup();

    showLogin();

}


// ================= POPUP FUNCTION =================

function showPopup(title, message) {

    document.getElementById("popupTitle").textContent = title;

    document.getElementById("popupMessage").textContent = message;

    document.getElementById("popup").style.display = "flex";

}


// ================= COURSE ENROLLMENT =================

function showCourse(courseName) {

    if (sessionStorage.getItem("learnOnlineLoggedIn") !== "true") {

        showLogin();
        return;

    }

    showPopup(
        "Course Selected!",
        "You selected " + courseName +
        ". Welcome to LearnOnline! Happy learning."
    );

}


// ================= CONTACT FORM =================

document.getElementById("contactForm").addEventListener(
    "submit", function(event) {

    event.preventDefault();

    showPopup(
        "Message Submitted!",
        "Thank you for contacting LearnOnline. Your message has been received in this demonstration."
    );

    this.reset();

});


// ================= CLOSE POPUP =================

function closePopup() {

    document.getElementById("popup").style.display = "none";

}


// CLOSE WHEN CLICKING OUTSIDE

window.addEventListener("click", function(event) {

    if (event.target.id === "popup") {
        closePopup();
    }

});
