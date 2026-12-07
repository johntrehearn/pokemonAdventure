"use strict";

// POKEfETCH STARTS HERE

const content = document.querySelector('.pokemon-grid');
const status = document.getElementById('status');
const pokemonList = [
  { searchTerm: 'pikachu', displayName: 'Pikachu' },
  { searchTerm: 'lugia', displayName: 'Lugia' },
  { searchTerm: 'zapdos', displayName: 'Zapdos' },
  { searchTerm: 'zapdos-galar', displayName: 'Galarian Zapdos' },
  { searchTerm: 'articuno', displayName: 'Articuno' },
  { searchTerm: 'articuno-galar', displayName: 'Galarian Articuno' },
  { searchTerm: 'moltres', displayName: 'Moltres' },
  { searchTerm: 'moltres-galar', displayName: 'Galarian Moltres' },
  { searchTerm: 'squirtle', displayName: 'Squirtle' },
  { searchTerm: 'charmander', displayName: 'Charmander' },
  { searchTerm: 'bulbasaur', displayName: 'Bulbasaur' },
  { searchTerm: 'mewtwo', displayName: 'Mewtwo' },
  { searchTerm: 'mew', displayName: 'Mew' },
  { searchTerm: 'suicune', displayName: 'Suicune' },
  { searchTerm: 'eevee', displayName: 'Eevee' },
  { searchTerm: 'snorlax', displayName: 'Snorlax' },
  { searchTerm: 'snorlax-gmax', displayName: 'Gigantamax Snorlax' },
  { searchTerm: 'raichu', displayName: 'Raichu' },
  { searchTerm: 'pichu', displayName: 'Pichu' },
  { searchTerm: 'raichu-alola', displayName: 'Alolan Raichu' },
  { searchTerm: 'lapras', displayName: 'Lapras' },
  { searchTerm: 'jolteon', displayName: 'Jolteon' },
  { searchTerm: 'umbreon', displayName: 'Umbreon' },
  { searchTerm: 'flareon', displayName: 'Flareon' },
  { searchTerm: 'eternatus', displayName: 'Eternatus' },
  // Easy catch additions
  { searchTerm: 'caterpie', displayName: 'Caterpie' },
  { searchTerm: 'weedle', displayName: 'Weedle' },
  { searchTerm: 'pidgey', displayName: 'Pidgey' },
  { searchTerm: 'rattata', displayName: 'Rattata' },
  { searchTerm: 'rattata-alola', displayName: 'Alolan Rattata' },
  { searchTerm: 'magikarp', displayName: 'Magikarp' },
  { searchTerm: 'sentret', displayName: 'Sentret' },
  { searchTerm: 'hoothoot', displayName: 'Hoothoot' },
  { searchTerm: 'zigzagoon', displayName: 'Zigzagoon' },
  { searchTerm: 'zigzagoon-galar', displayName: 'Galarian Zigzagoon' },
  { searchTerm: 'wurmple', displayName: 'Wurmple' },
  { searchTerm: 'bidoof', displayName: 'Bidoof' },
  { searchTerm: 'starly', displayName: 'Starly' },
  { searchTerm: 'wooloo', displayName: 'Wooloo' },
  { searchTerm: 'lechonk', displayName: 'Lechonk' },
];

/*
const fetchPokemon = async ({searchTerm}) => {
  const searchTermLower = searchTerm.toLowerCase();
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchTermLower}`);
  const pokemon = await response.json();
  return pokemon;
};
*/

async function fetchPokemon(displayName) {
  let searchTerm = "";
  for (const entry of pokemonList) {
    if (entry.displayName === displayName) {
      searchTerm = entry.searchTerm;
    }
  }
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchTerm}`);
  const pokemon = await response.json();
  return pokemon;
}

// pokeData.pokemon.sprites.front_default


//POKE FETCH ENDS HERE

const trainerName = localStorage.getItem("trainerName");

const buttonMap = document.getElementById("moveButton");
buttonMap.addEventListener("click", mapPage);


const message = document.querySelector("#message");
const tryAgainButton = document.getElementById("tryAgain")
const foundPokemon = document.querySelector(".foundPokemon")
let catchRequestInProgress = false;

foundPokemon.addEventListener("click", catchPokemon);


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

  document.getElementById("roomName").innerText = location;

  console.log("Location data fetched:", location);

  

  const roomImage = document.getElementById("roomImage");
  roomImage.src = `/static/images/rooms/${location.replace(" ","")}.png`;
  roomImage.alt = location;
    return data;

}

async function catchPokemon () {
    if (catchRequestInProgress) {
        return;
    }

    catchRequestInProgress = true;
    try {
        const response = await fetch(`catch/${trainerName}`);
        const data = await response.json();

        if (data.result === "caught") {
            if (data.won) {
                window.location.href = "win.html";
            }
            message.innerText = "You caught " + data.pokemon + "\n The Pokemon are scared off. Please return later!";
        } else if (data.result === "escaped") {
            message.innerText = data.pokemon + " escaped. \n The commotion scared off the Pokemons. Please come back later.";
        } else if (data.result === "already caught \n Come back later and see if you can find a new Pokemon!") {
            message.innerText = "You already have " + data.pokemon;
        } else if (data.result === "empty") {
            message.innerText = "Nothing here. \n Try again later.";
        }
        foundPokemon.classList.remove("show", "spot1", "spot2", "spot3");
    } finally {
        catchRequestInProgress = false;
    }
}


async function searchSpot(number){
  const response = await fetch(`/search/${trainerName}/${number}`)
  const pokeData = await response.json(); 
  if (pokeData.pokemon === null) {
    message.innerText = "There is nothing here."
    // tryAgainButton.setClass("primary-button", "show")
  } else {
        message.innerText= "A wild " +pokeData.pokemon+ " has appeared. Click to catch"};
        //const pokeDataResponse = await fetchPokemon({ searchTerm: pokeData.pokemon });//
        const pokeDataResponse = await fetchPokemon(pokeData.pokemon);
        foundPokemon.src = pokeDataResponse.sprites.front_default;
        foundPokemon.alt=pokeData.pokemon;
        foundPokemon.classList.remove("spot1", "spot2", "spot3");
        foundPokemon.classList.add("show", `spot${number + 1}`);
        document.querySelectorAll(".hiding-spot").forEach((spot) => {
          spot.style.display = "none";
        });
      }

      function searchHidingSpot() {
        console.log("FUNCTION CALLED");
          const hidingSpots = document.querySelectorAll(".hiding-spot");
          for (let i=0; i<hidingSpots.length; i++) {
          hidingSpots[i].addEventListener("click",function(){
            console.log("Hiding spot clicked:", i);
            searchSpot(i);
          })
        }
      }


playerData();
searchHidingSpot();