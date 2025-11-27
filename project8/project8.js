function checkResult(score) {
  if (score < 0 || score > 100 || isNaN(score)) {
    alert("invalid score");
  } else if (score >= 0 && score < 40) {
    alert("Fail");
  } else if (score >= 40 && score < 60) {
    alert("Pass");
  } else if (score >= 60 && score < 80) {
    alert("Good");
  } else if (score >= 80 && score <= 100) {
    alert("Excellent");
  }
}

let score = prompt("Enter the score");
checkResult(score);
