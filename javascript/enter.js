var knockCount = 0;

function knock() {
  knockCount++;

  if (knockCount >= 6) {
    location.href = "/secret-code.html";
  }
}

window.addEventListener("input", function (event) {
  var value = event.target.value;

  if (value === "25") {
    event.target.value = "";
    location.href = "/mysterious-geometric-cavern.html";
  }
});
