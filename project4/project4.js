function checkNumber(num) {
  if (isNaN(num) || num == "") {
    alert("Enter a number!");
  } else if (num % 2 == 0) {
    alert("this is an even number");
  } else {
    alert("this is an odd number");
  }
}

let num = prompt("Enter a number");
checkNumber(num);
