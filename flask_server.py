import json
from flask import Flask, Response, send_from_directory, request
from gameBackend import Game

#one game object holds all the players, the server calls its methods
game = Game()

app = Flask(__name__)

#this builds an error response with a message and a status code,
# it's a function so the same lines don't have to be repeated in every endpoint
def error(message, status):
    response = {"message": message}
    json_response = json.dumps(response)
    http_response = Response(response=json_response, status=status, mimetype="application/json")
    return http_response


#this starts the game with the player's name from the address, loads their save or creates a new one
@app.route("/start/<player>")
def start(player):
    data = game.start(player)
    return data

#this sends back the player's current data 
@app.route("/state/<player>")
def state(player):
    if player not in game.players:
        return error("Player not found", 400)
    data = game.players[player]
    return data

#this moves the player to the location in the address, sends an error if the player or the location doesn't exist
@app.route("/move/<player>/<room>")
def move(player, room):
    if player not in game.players:
        return error("Player not found", 400)
    data = game.move(player, room)
    if data is None:
        return error("Room not found", 400)
    return data

#this searches the bush in the address and sends back what was in it.
# The bush number comes as text so it is turned into a number first, if it isn't a number an error is sent instead of the server crashing.
@app.route("/search/<player>/<bush>")
def search(player, bush):
    if player not in game.players:
        return error("Player not found", 400)
    try:
        bush_number = int(bush)
    except ValueError:
        return error("Invalid bush number", 400)
    data = game.search(player, bush_number)
    if data is None:
        return error("Bush not found", 400)
    return data

#this tries to catch the pokemon the player found
@app.route("/catch/<player>")
def catch(player):
    if player not in game.players:
        return error("Player not found", 400)
    data = game.catch(player)
    if data is None:
        return error("Search a bush first", 400)
    return data

#this starts the player's game over, it is used by the play again button on the win page
@app.route("/reset/<player>")
def reset(player):
    data = game.new_game(player)
    return data

#this receives the pokemon list from the start page with the catch scores and saves it as a json
@app.route("/save-scores", methods=["POST"])
def save_scores():
    scores = request.get_json()
    game.save_scores(scores)
    return {"message": "Scores saved"}


#these serve the pages of the game. The start page opens with just the address,
#everything is in static folder including the images in a subfolder
@app.route("/")
def home():
    return send_from_directory("static", "index.html")

@app.route("/<path:filename>")
def serve_file(filename):
    return send_from_directory("static", filename)

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, use_reloader=True)