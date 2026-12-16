export class PlayerService {


    getAllPlayers() {
        return fetch("/players", {
            method: "GET"
        }).then(response => {
            if (!response.ok) {
                throw new Error("Failed to get players");
            }
            return response.json();
        });
    }

    getPlayer(id){
        return fetch(`/players/${id}`, {
            method: "GET"
        }).then(response => {
            if (!response.ok) {
                throw new Error("Failed to get player")
            }
            return response.json();
        })
    }

    postNewPlayer(playerData){
        return fetch(`/players`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(playerData)
        }).then(response => {
            if (!response.ok) {
                throw new Error("Could not create player");
            }

            return response.json();
        })
    }

    updatePlayerScore(playerId, score){
        return fetch(`/players/${playerId}`, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(score)
        }).then(response => {
            if (!response.ok) {
                throw new Error("Could not update score");
            }

            return response.json();
        })
    }
}