const weakPasswords = [
    "password", "123456", "qwerty", "admin", "welcome",
    "abc123", "iloveyou", "monkey", "dragon"
];

function checkStrength() {
    let password = document.getElementById("password").value;
    let strengthText = document.getElementById("strength");
    let suggestionsList = document.getElementById("suggestions");

    suggestionsList.innerHTML = ""; 
    let strength = 0;
    let suggestions = [];

    if (password.length >= 8) strength++;
    else suggestions.push("Password is too short (minimum 8 characters).");

    if (/[A-Z]/.test(password)) strength++;
    else suggestions.push("Add at least one uppercase letter (A-Z).");

    if (/[a-z]/.test(password)) strength++;
    else suggestions.push("Add at least one lowercase letter (a-z).");

    if (/[0-9]/.test(password)) strength++;
    else suggestions.push("Add at least one number (0-9).");

    if (/[!@#$%^&*(),.?\":{}|<>]/.test(password)) strength++;
    else suggestions.push("Add at least one special character (!@#$ etc).");

    if (weakPasswords.includes(password.toLowerCase())) {
        suggestions.push("This password is too common and easy to guess.");
    }

    if (strength === 5) {
        strengthText.innerHTML = "Strong Password 💪";
        strengthText.style.color = "green";
    } else if (strength >= 3) {
        strengthText.innerHTML = "Medium Password ⚠️";
        strengthText.style.color = "orange";
    } else {
        strengthText.innerHTML = "Weak Password ❌";
        strengthText.style.color = "red";
    }

    suggestions.forEach(s => {
        let li = document.createElement("li");
        li.innerText = s;
        suggestionsList.appendChild(li);
    });
}
