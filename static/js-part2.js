// Step 1: Search a hiding spot
// 4. take all 3 bushes & the message by id 
const spots = document.querySelectorAll(".hiding-spot");

// 5. Loop, each bush addeventListener, wait for a click?
for (let i=0; i<spots.length; i++) {
    // call a function inside a function with each spot's number (0,1,2)
    spots[i].addEventListener("click",function(){
        searchSpot();
    })
}
// 6. search function (like ask server, what is inside this bush?)
const message = document.querySelector("#message");
const tryAgainButton = document.getElementById("tryAgain")
const foundPokemon = document.querySelector(".foundPokemon")
async function searchSpot(number){
    // Viktoria code: @app.route("/search/<player>/<bush>")
    // gameBackend.py: server check if bush < 0 or >2: return None/Bush not found
    const response = await fetch(`/search/${trainerName}/${number}`)
    const data = await response.json();
    // Viktoria code: answer = {"pokemon": pokemon, "player": player}     
    // 7. here check if there is a pokemon or null?
    if (data.pokemon === null) {
        // change the message innerText to Nothing here.. or You found + data.pokemon?
        message.innerText = "There is nothing here."
        // need to show the Try Again button here
        // show Try Again by setting its class to "primary-button show".
        tryAgainButton.setAttribute("primary-button show")
    } else {
        message.innerText= "a wild" +data.pokemon+ "has appeared. Click to catch"};
        //8. I think we need a pokemon picture here, then click the picture to catch?
        // but I dont know how to fetch it from the pokeAPI?
        // as the answer from gameBackend.py only return pokemon's name
        // we can reuse the function getPicture I think, also need in Win, progress Page
        // foundPokemon.src = ... function getPicture (function name, for example?)
        foundPokemon.alt=data.pokemon;
        // 3 spot postions are now hardcoded, just add class "show" to show it, CSS already handles this
        // if Elise wants, you can write a function to randomize the position 
        // but it might look odd, for ex in the middle of sky/road..
        foundPokemon.classList.add("show","spot", number +1)
}

// step2: catch
// 9. Give .foundPokemon a click listener that calls a catch function.
foundPokemon.addEventListener("click", catchPokemon);
async function catchPokemon () {
    // 10. fetch catch, Viktoria code: flask_server.py
    // @app,route("/catch/<player>")
    const response = await fetch("/catch" +trainerName);
    const data = await response.json();
    // 11. use if/else to show a message: caught, escape, already caught, empty
    if (data.result === "caught") {
        message.innerText = "You caught " +data.pokemon;
    } else if (data.result==="escaped") {
        message.innerText = data.pokemon + "escaped."
    }else if (data.result==="already caught") {
        message.innerText = "You already have " + data.pokemon;
    } else if (data.result==="empty") {
        message.innerText = "Nothing here..";
    }
    // 12. Hide the Pokemon by setting its class back to just "foundPokemon", 
    // and show Try Again.
    foundPokemon.setAttribute("class","foundPokemon")
    tryAgainButton.classList.add("show") 
    // 13. if won is true, go to win.html with setTimeout (3 seconds)
    if (data.won) {
        setTimeout(function(){
            window.location.href="win.html";
        }, 3000)
    }
}

// 6 PROGRESS PAGE

// 7 WIN PAGE
// 1. Async function: fetch the player's data, 
// and empty team with innerHTML.
// 2. Loop through pokemon_list with a for...of loop. 
// 3. For each Pokemon: make a div containing an img 
// with the class round (picture from section 5, name in alt) 
// and a p with the name (because now html: each card is a div (inside an img + a p))
// append the div to team
// Play again (playAgain): go to index.html. The same name loads the finished save again; a new name starts a new game.
async function showTeam(){
    const response = await fetch ("/start/" +trainerName)
    const data = response.json();
    const team = document.getElementById("team")
    team.innerHTML = '';
    for (const pokemon of data.pokemon_list) {
        const box = document.createElement("div");
        const image = document.createElement ("img");
        const name = document.createElement("p")
        image.classList.add("round");
        // image.src = await getPicture() we need this function first
        image.alt = pokemon;
        name.innerText=pokemon;

        box.appendChild(image);
        box.appendChild(name);
        team.appendChild(box);
    }
}
// 4. Play again (playAgain): go to index.html.
document.getElementById("playAgain").addEventListener("click", function () {
  window.location.href = "index.html";
});