package zelfonderzoek.service;

import zelfonderzoek.domain.Player;
import zelfonderzoek.repository.PlayerRepository;

import java.util.List;

public class PlayerService {

    private final PlayerRepository repository;

    public PlayerService(PlayerRepository repository) {
        this.repository = repository;
    }

    public List<Player> getAllPlayers() {
        return repository.findAll();
    }

    public Player getPlayerById(int id) {
        return repository.findById(id);
    }

    public Player addPlayer(Player player) {
        return repository.save(player);
    }

    public Player updatePlayerHighscore(Player player, int newScore){
        return repository.updateHighscore(player, newScore);
    }
}