"use strict";

const button = document.getElementById("start-button");
// button.addEventListener("click", mapPage);

function mapPage() {
    const nameInput = document.getElementById("startForm");
    nameInput.addEventListener("submit", async function (event) {
      event.preventDefault();
      const trainerName = document.getElementById("trainerName").value;
      localStorage.setItem("trainerName", trainerName);
      console.log("Trainer name saved:", localStorage.getItem("trainerName"));
      window.location.href = "Map.html";
    });
}

mapPage();
