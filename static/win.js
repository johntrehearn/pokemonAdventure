"use strict";

const trainerName = localStorage.getItem("trainerName");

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

// This function shows the whole team on the win page
// Each caught pokeon gets a round picture & name

async function showTeam () {
   const response = await fetch(`/start/${encodeURIComponent(trainerName)}`);
   const data = await response.json();

   const team = document.getElementById("team");
   for (const pokemon of data.pokemon_list) {
    const box = document.createElement("div");
    const picture = document.createElement("img");
    picture.classList.add("round");
    picture.alt = pokemon;
    try {
      const pokemonData = await fetchPokemon(pokemon);
      picture.src = pokemonData.sprites.other["official-artwork"].front_default;
    } catch (error) {
      picture.src = "./images/unknown.svg";
    }
    const  name = document.createElement("p");
    name.innerText = pokemon;

    box.appendChild(picture);
    box.appendChild(name);
    team.appendChild(box);
   }
}
showTeam();

//play again starts the player's game over on the server first, then goes back to the start page
const playAgain = document.getElementById("playAgain");
playAgain.addEventListener("click", async function () {
  await fetch(`/reset/${encodeURIComponent(trainerName)}`);
  location.href = "index.html";
});