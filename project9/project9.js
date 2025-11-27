function calculateFare(age) {
  if (age < 12) {
    alert(100);
  } else if (age >= 12 && age <= 17) {
    alert(200);
  } else if (age > 18) {
    alert(300);
  }
}

let age = prompt("enter age...");
calculateFare(age);
