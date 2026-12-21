let knockCount = 0;

document.querySelector(".door")?.addEventListener("click", () => {
  knockCount++;

  if (knockCount >= 6) {
    location.href = "/secret-code.html";
  }
});

document.querySelector("input")?.addEventListener("input", (event) => {
  if (event.target.value === "25") {
    event.target.value = "";
    location.href = "/mysterious-geometric-cavern.html";
  }
});
