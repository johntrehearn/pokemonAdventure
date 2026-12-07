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

const createCard = (pokemon, displayName, captureRate) => {
  const card = document.createElement('div');
  card.className = 'card';

  const searchTerm = document.createElement('h2');
  searchTerm.textContent = displayName;
  
  const image = document.createElement('img');
  image.src = pokemon.sprites.front_default;
  
  const catchRate = document.createElement('p');
  catchRate.textContent = `Capture Rate: ${captureRate}`;

  card.append(searchTerm, catchRate, image);
  return card;
};

const fetchPokemon = async ({ searchTerm, displayName }) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchTerm}`);
  const pokemon = await response.json();
  const speciesResponse = await fetch(pokemon.species.url);
  const species = await speciesResponse.json();
  return { pokemon, displayName, captureRate: species.capture_rate };
};

const fetchData = async () => {
  const results = await Promise.allSettled(pokemonList.map(fetchPokemon));

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      content.append(
        createCard(
          result.value.pokemon,
          result.value.displayName,
          result.value.captureRate
        )
      );
    }
  });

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

fetchData();