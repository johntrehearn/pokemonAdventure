"use strict";

const trainerName = localStorage.getItem("trainerName");

const button1 = document.getElementById("altcave");
button1.addEventListener("click", altcave);

async function altcave() {
    const response = await fetch(`/move/${trainerName}/Altering Cave`);
    console.log(response);
   if (!response.ok) {
    throw new Error("You can't go there.");
  }

  window.location.href = "room.html";
}

const button2 = document.getElementById("paltown");
button2.addEventListener("click", paltown);

async function paltown() {
    // localStorage.setItem("trainerName", trainerName);
    // localStorage.setItem("room", "paltown");
     // const response = await fetch(`/move/${playerName}/Pallet Town`);
    const response = await fetch(`/move/${trainerName}/Pallet Town`);
    console.log(response);
     if (!response.ok) {
    throw new Error("You can't go there.");
  }
    window.location.href = "room.html";
}

const button3 = document.getElementById("viriforest");
button3.addEventListener("click", viriforest);

async function viriforest() {
    const response = await fetch(`/move/${trainerName}/Viridian Forest`);
    console.log(response);
     if (!response.ok) {
    throw new Error("You can't go there.");
  }
    window.location.href = "room.html";
}








