package zelfonderzoek.oldJson;

import zelfonderzoek.domain.Player;

import java.util.ArrayList;
import java.util.List;

public class DatabaseData {

    private List<Player> players = new ArrayList<>();

    public DatabaseData() {
    }

    public List<Player> getPlayers() {
        return players;
    }

    public void setPlayers(List<Player> users) {
        this.players = users;
    }
}
