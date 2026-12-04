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
];

const createCard = (pokemon, displayName, captureRate) => {
  const card = document.createElement('div');
  card.className = 'card';

  const searchTerm = document.createElement('h2');
  searchTerm.textContent = displayName;
  
  //  Image
  const image = document.createElement('img');
  image.src = pokemon.sprites.front_default;
  
  const catchRate = document.createElement('p');
  catchRate.textContent = `Capture Rate: ${captureRate}`;

  card.append(searchTerm, catchRate, image);
  return card;
};

const fetchPokemon = async ({searchTerm}) => {
  const searchTermLower = searchTerm.toLowerCase();
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchTermLower}`);
  const pokemon = await response.json();
  const speciesResponse = await fetch(pokemon.species.url);
  const species = await speciesResponse.json();
  return pokemon;
};

// pokeData.pokemon.sprites.front_default

const fetchData = async () => {
  const results = await Promise.allSettled(pokemonList.map(fetchPokemon));

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      content.append(
        createCard(
          result.value,
          pokemonList[index].displayName,
          result.value.capture_rate
        )
      );
    }
  });

};

fetchData();


//POKE FETCH ENDS HERE

const trainerName = localStorage.getItem("trainerName");

const buttonMap = document.getElementById("moveButton");
buttonMap.addEventListener("click", mapPage);


const message = document.querySelector("#message");
const tryAgainButton = document.getElementById("tryAgain")
const foundPokemon = document.querySelector(".foundPokemon")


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


async function searchSpot(number){
  const response = await fetch(`/search/${trainerName}/${number}`)
  const pokeData = await response.json(); 
  if (pokeData.pokemon === null) {
    // change the message innerText to Nothing here.. or You found + pokeData.pokemon?
    message.innerText = "There is nothing here."
    // need to show the Try Again button here
    // show Try Again by setting its class to "primary-button show".
    tryAgainButton.setAttribute("primary-button", "show")
  } else {
        console.log("Pokemon found:", pokeData.pokemon);
        message.innerText= "a wild" +pokeData.pokemon+ "has appeared. Click to catch"};
        const pokeHidingSpots = document.getElementById("roomImage");
        const pokeDataResponse = await fetchPokemon({ searchTerm: pokeData.pokemon });
        console.log("!!!!!!!!", pokeDataResponse);
        pokeHidingSpots.src = pokeDataResponse.sprites.front_default;

        //8. I think we need a pokemon picture here, then click the picture to catch?
        // but I dont know how to fetch it from the pokeAPI?
        // as the answer from gameBackend.py only return pokemon's name
        // we can reuse the function getPicture I think, also need in Win, progress Page
        // foundPokemon.src = ... function getPicture (function name, for example?)
        foundPokemon.alt=pokeData.pokemon;
        // 3 spot postions are now hardcoded, just add class "show" to show it, CSS already handles this
        // if Elise wants, you can write a function to randomize the position 
        // but it might look odd, for ex in the middle of sky/road..
        foundPokemon.classList.add("show","spot", number +1)
      }
      
      
      function searchHidingSpot() {
        console.log("FUNCTION CALLED");
          const hidingSpots = document.querySelectorAll(".hiding-spot");
          // 5. Loop, each bush addeventListener, wait for a click?
          for (let i=0; i<hidingSpots.length; i++) {
          // call a function inside a function with each spot's number (0,1,2)
          hidingSpots[i].addEventListener("click",function(){
            console.log("Hiding spot clicked:", i);
            searchSpot(i);
          })
        }
      }

playerData();
searchHidingSpot();