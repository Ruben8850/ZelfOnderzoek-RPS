package zelfonderzoek.domain;

public class PlayerInputRequest {
    private int selectedGameId;
    private Option playerOption;
    private int playerId;

    public PlayerInputRequest(){
    }

    public PlayerInputRequest(int id, Option playerOption, int playerId) {
        this.selectedGameId = id;
        this.playerOption = playerOption;
        this.playerId = playerId;
    }

    public int getSelectedGameId() {
        return selectedGameId;
    }

    public Option getPlayerOption() {
        return playerOption;
    }

    public int getPlayerId(){
        return playerId;
    }

    public void setPlayerId(int playerId){
        this.playerId = playerId;
    }

    public void setSelectedGameId(int selectedGameId) {
        this.selectedGameId = selectedGameId;
    }

    public void setPlayerOption(Option playerOption) {
        this.playerOption = playerOption;
    }
}
