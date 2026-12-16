

export class GameService {

    getGame(id){
        return fetch(`/games/${id}`, {
            method: "GET",
        }).then(response => {
            if (!response.ok) {
                throw new Error("Failed to get game")
            }
            return response.json();
        })
    }

    postNewGame(gameData){
        return fetch(`/games`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(gameData)
        }).then(response => {
            if (!response.ok) {
                throw new Error("Could not create game");
            }

            return response.json();
        })
    }

    playRound(gameId, playerId, option) {
        return fetch(`/games/${gameId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                selectedGameId: gameId,
                playerId: playerId,
                playerOption: option
            })
        }).then(response => {
            if (!response.ok) {
                throw new Error("Could not play round");
            }

            return response.json();
        })
    }
}