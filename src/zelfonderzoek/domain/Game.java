package zelfonderzoek.domain;


import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class Game {
    private int id;
    private int score;
    private String playerName;
    private boolean isOngoing;
    private Option nextOption;

    public Game(String playerName){
        this.score = 0;
        this.playerName = playerName;
        this.isOngoing = true;
        this.nextOption = newRandomOption();
    }

    public Game(int id, int score, String playerName, boolean isOngoing, Option nextOption){
        this.id = id;
        this.score = score;
        this.playerName = playerName;
        this.isOngoing = isOngoing;
        this.nextOption = nextOption;
    }

    public Game() {
        this.score = 0;
        this.isOngoing = true;
        this.nextOption = newRandomOption();
    }

    public GameResult playRound(Option playerOption){
        if (playerOption.equals(this.nextOption)){
            return GameResult.TIE;
        }
        else if (playerOption.equals(Option.ROCK) && nextOption.equals(Option.PAPER)){
            return GameResult.LOSS;
        }
        else if (playerOption.equals(Option.PAPER) && nextOption.equals(Option.ROCK)){
            return GameResult.WIN;
        }
        else if (playerOption.ordinal() < nextOption.ordinal()){
            return GameResult.LOSS;
        }
        else {
            return GameResult.WIN;
        }
    }

    private Option newRandomOption(){
        List<Option> optionList = Arrays.asList(Option.values());
        Collections.shuffle(optionList);
        return optionList.get(0);
    }

    public void doRoundEnd(GameResult gameResult){
        if (!this.isOngoing){
            return;
        }
        if (gameResult.equals(GameResult.LOSS)){
            this.isOngoing = false;
        }
        else if (gameResult.equals(GameResult.WIN)){
            this.score += 1;
        }
        this.nextOption = newRandomOption();
    }

    public int getId() {
        return id;
    }

    public int getScore() {
        return score;
    }

    public String getPlayerName() {
        return playerName;
    }

    public Option getNextOption() {
        return nextOption;
    }

    public boolean isOngoing() {
        return isOngoing;
    }

    public void setId(int id) {
        this.id = id;
    }

    public void setNextOption(Option nextOption) {
        this.nextOption = nextOption;
    }

    public void setOngoing(boolean ongoing) {
        isOngoing = ongoing;
    }

    public void setPlayerName(String playerName) {
        this.playerName = playerName;
    }

    public void setScore(int score) {
        this.score = score;
    }
}
