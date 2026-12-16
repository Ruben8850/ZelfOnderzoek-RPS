package zelfonderzoek.domain;

public class Player {
    private String name;
    private int highScore;
    private int id;

    public Player(String name){
        this.name = name;
        this.highScore = 0;
    }

    public Player(int id, int highScore, String name){
        this.id = id;
        this.name = name;
        this.highScore = highScore;
    }

    public Player() {
        // Required for Jackson
    }

    public void setHighScore(int highScore) {
        this.highScore = highScore;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getHighScore() {
        return highScore;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}
