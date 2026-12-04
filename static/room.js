"use strict";

const trainerName = localStorage.getItem("trainerName");

const buttonMap = document.getElementById("moveButton");
buttonMap.addEventListener("click", mapPage);

function mapPage() {
  window.location.href = "Map.html";
}

async function playerData() {
    const response = await fetch(`start/${trainerName}`);
    if (!response.ok) {
        throw new Error("Failed to fetch player data.");
    }
    const data = await response.json();
    const location = data.location;
    console.log("Location data fetched:", location);

  document.getElementById("roomName").innerText = location;

  console.log("Location data fetched:", location);

  const roomImage = document.getElementById("roomImage");
  roomImage.src = `/static/images/rooms/${location.replace(" ","")}.png`;

  console.log(roomImage)
//   roomImage.src = `/static/images/rooms/PalletTown.png`;
//   roomImage.alt = location.alt;
//   console.log("Room image set:", roomImage.src, roomImage.alt);

//   document.getElementById("roomScene").setAttribute("class", "room-scene " + location.class);

//   document.querySelectorAll(".hiding-spot").forEach((spot) => {
//     spot.src = location.spot;
//     console.log("Hiding spot image set:", spot.src);
//   });

  console.log("Player data fetched:", data);

    return data;

}

playerData();