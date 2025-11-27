//create a function withdraw(amount). Balance = 5000

function withdraw(amount) {
  let balance = 5000;
  if (amount > balance) {
    alert("insufficient funds");
  } else {
    alert("take your cash");
  }
}

let amount = prompt("enter an amount...");
withdraw(amount);
