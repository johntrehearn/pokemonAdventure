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



const startGame = async (name) => {
  const response = await fetch(`/start/${encodeURIComponent(name)}`);
  const data = await response.json();

  const count = data.pokemon_list.length;
  const caughtCount = document.getElementById("caughtCount");
  caughtCount.innerText = count;
  document.getElementById("progressHint").innerText = `Catch ${6 - count} more Pokemon to win!`;
  if (count == 6) {
    window.location.href = "win.html";
  }

};

startGame(trainerName);