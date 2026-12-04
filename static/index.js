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

    const response = await fetch(
      `/start/${encodeURIComponent(trainerName)}`
    );
    if (!response.ok) {
      throw new Error("Could not start the game.");
    }

    window.location.href = "Map.html";
  });
}

mapPage();