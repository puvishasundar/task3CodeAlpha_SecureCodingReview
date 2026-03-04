function validateLogin() {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    var correctUsername = "admin";
    var correctPassword = "12345";

    if (username === correctUsername && password === correctPassword) {
        document.getElementById("message").innerHTML = "Login Successful!";
    } else {
        document.getElementById("message").innerHTML = "Invalid Credentials!";
    }

    return false;
}