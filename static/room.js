"use strict";

const trainerName = localStorage.getItem("trainerName");

const buttonMap = document.getElementById("moveButton");
buttonMap.addEventListener("click", mapPage);

function mapPage() {
  window.location.href = "Map.html";
}

