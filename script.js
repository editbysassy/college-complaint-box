document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let errorMsg = document.getElementById("errorMsg");

    if (email === "" || password === "") {
        errorMsg.textContent = "All fields are required!";
        return;
    }

    if (email === "admin@nist.edu" && password === "1234") {
        alert("Login Successful ✅");
        errorMsg.textContent = "";
    } else {
        errorMsg.textContent = "Invalid Email or Password ❌";
    }
});