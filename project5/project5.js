const correctUsername = "admin";
const correctPassword = 1234;

function login() {
  if (username == correctUsername && password == correctPassword) {
    alert("Login Successful✅!");
  } else {
    alert("invalid login details!");
  }
}

let username = prompt("enter username");
let password = prompt("enter password");

login();
