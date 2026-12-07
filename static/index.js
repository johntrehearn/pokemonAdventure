"use strict";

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


const fetchPokemon = async ({ searchTerm, displayName }) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchTerm}`);
  const pokemon = await response.json();
  const speciesResponse = await fetch(pokemon.species.url);
  const species = await speciesResponse.json();
  return { pokemon, displayName, captureRate: species.capture_rate };
};


const saveScores = async () => {
  const results = await Promise.allSettled(pokemonList.map(fetchPokemon));

 

  //collects the name and capture rate of each pokemon that was found into a list
  const scores = {};
  for (const result of results) {
    if (result.status === 'fulfilled') {
      scores[result.value.displayName] = result.value.captureRate;
    }
  }

  //sends the list to the server, which saves it in pokemon_scores.json for the game
  const data = {
    body: JSON.stringify(scores),
    method: 'POST',
    headers: {
      'Content-type': 'application/json',
    },
  };
  await fetch('/save-scores', data);

};

const button = document.getElementById("start-button");
// button.addEventListener("click", mapPage);

function mapPage() {
  const nameInput = document.getElementById("startForm");

  nameInput.addEventListener("submit", async function (event) {
    event.preventDefault();

    const trainerName = document.getElementById("trainerName").value;
    localStorage.setItem("trainerName", trainerName);
    await saveScores();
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