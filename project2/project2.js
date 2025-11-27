// Create a function checkGrade(score) that uses if/else to classify scores:

function checkGrade(score) {
  if (score >= 70 && score <= 100) {
    alert("your grade is A");
  } else if (score < 70 && score >= 60) {
    alert("your grade is B");
  } else if (score >= 50 && score < 60) {
    alert("your grade is C");
  } else if (score >= 45 && score < 50) {
    alert("your grade is D");
  } else if (score >= 0 && score < 45) {
    alert("your grade is F");
  }
}

let score = prompt("Enter your score");
checkGrade(score);
