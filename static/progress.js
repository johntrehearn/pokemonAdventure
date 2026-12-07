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

async function showCards (caughtList) {
  const grid = document.getElementById("pokemonGrid");
  for (let i = 0; i<6; i++) {
    const card = document.createElement("div");
    card.classList.add("card");
    const number = document.createElement("h2");
    number.innerText = "#" + (i+1);

    const picture = document.createElement("img");
    const name = document.createElement("h3");

    if (i<caughtList.length) {
      name.innerText = caughtList[i];
      picture.alt = caughtList[i];
      try {
        const pokemonData = await fetchPokemon(caughtList[i]);
        // get a better picture compared tothe 1st front-default
        picture.src = pokemonData.sprites.other["official-artwork"].front_default;
      } catch (error) {
        picture.src = "./images/unknown.svg";
      }
    } else {
      picture.src = "./images/unknown.svg";
      picture.alt = "Not caught yet";
      name.innerText = "???";
    }
    card.appendChild(number);
    card.appendChild(picture);
    card.appendChild(name);
    grid.appendChild(card);
  }
}
const startGame = async (name) => {
  const response = await fetch(`/start/${encodeURIComponent(name)}`);
  const data = await response.json();
  const count = data.pokemon_list.length;
  const caughtCount = document.getElementById("caughtCount");
  caughtCount.innerText = count;
  document.getElementById("progressHint").innerText = `Catch ${6 - count} more Pokemon to win!`;
  document.getElementById("progressFill").style.width = (count / 6 * 100) + "%";
  showCards(data.pokemon_list);
  if (count == 6) {
    window.location.href = "win.html";
  }
};

startGame(trainerName);