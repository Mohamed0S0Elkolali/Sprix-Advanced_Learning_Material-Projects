/*
put the input tag and the button tag and the paragraph which
is where the age will be displayed in variables for ease of use
 */
const birthYear = document.getElementById("birth-year-input");
const calculateBtn = document.getElementById("calculate-button");
const result = document.getElementById("result");
//this is the logic that will be applied when the butoon is clicked
calculateBtn.addEventListener("click", function () {
  let birthYearValue = birthYear.value;
  let currentYear = 2026;
  const age = currentYear - birthYearValue;
  //if the input tag blank remind the user
  if (birthYearValue === "") {
    result.innerHTML = "<p>Please don't leave the field empty.</p>";
    return;
  } else if (
    age > 150 ||
    age < 0
  ) /*if the age is too old or negative remind the user*/ {
    birthYear.value = "";
    result.innerHTML = "<p>Please enter a valid birth year.</p>";
    return;
  }
  /* display the result to the user */
  result.innerHTML = `<p>Your age is: <a id="age-link" href="https://www.google.com/search?q=what+is+the+best+thing+to+do+as+a+${age}+year+old">${age}</a></p>`;
});
