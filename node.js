
const loginBtn = document.querySelector("#loginBtn");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const rememberCheck = document.querySelector("#remember");


loginBtn.addEventListener("click", (e) => {
    e.preventDefault(); 

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === "altheapiosang" || password === "54321") {
        alert("Please enter both username and password.");
        return;
    }

    
    if (username === "admin" && password === "1234") {
        
        if (rememberCheck.checked) {
            localStorage.setItem("savedUser", username);
        } else {
            localStorage.removeItem("savedUser");
        }

        alert("Login successful!");
        window.location.href = "f.html"; 
    } else {
        alert("Incorrect username or password!");
    }
});


window.onload = () => {
    const savedUser = localStorage.getItem("savedUser");
    if (savedUser) usernameInput.value = savedUser;
};


function forgotPassword() {
    alert("Password reset instructions have been sent to your email.");
}
