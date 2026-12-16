package zelfonderzoek;

import zelfonderzoek.config.DatabaseInit;
import zelfonderzoek.controller.GameController;
import zelfonderzoek.controller.PlayerController;
import io.javalin.Javalin;
import zelfonderzoek.repository.GameRepository;
import zelfonderzoek.repository.PlayerRepository;
import zelfonderzoek.service.GameService;
import zelfonderzoek.service.PlayerService;

public class HelloJavalin {

    public static void main(String[] args) {
        // Create database
        DatabaseInit.initialize();

        PlayerRepository repository = new PlayerRepository();
        GameRepository gameRepository = new GameRepository();

        PlayerService playerService = new PlayerService(repository);
        GameService gameService = new GameService(gameRepository, playerService);

        Javalin app = Javalin.create(config -> {

            PlayerController.register(config, playerService);
            GameController.register(config, gameService, playerService);

        }).start(7000);
    }
}