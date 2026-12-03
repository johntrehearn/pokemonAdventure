"use strict";

const trainerName = localStorage.getItem("trainerName");

const buttonMap = document.getElementById("moveButton");
buttonMap.addEventListener("click", mapPage);

function mapPage() {
  window.location.href = "Map.html";
}

// async function playerData() {
//     const response = await fetch(`/player/${trainerName}`);
//     if (!response.ok) {
//         throw new Error("Failed to fetch player data.");
//     }
//     const data = await response.json();
//     const location = data.location;

//   document.getElementById("roomName").innerText = location.name;

//   const roomImage = document.getElementById("roomImage");
//   roomImage.src = location.image;
//   roomImage.alt = location.alt;

//   document.getElementById("roomScene").setAttribute("class", "room-scene " + location.class);

//   document.querySelectorAll(".hiding-spot").forEach((spot) => {
//     spot.src = location.spot;
//   });

//   console.log("Player data fetched:", data);

//     return data;

// }
