package zelfonderzoek.controller;

import io.javalin.config.JavalinConfig;
import zelfonderzoek.domain.*;
import zelfonderzoek.service.GameService;
import zelfonderzoek.service.PlayerService;

public class GameController {
    public static void register(
            JavalinConfig config,
            GameService gameService,
            PlayerService playerService
    ){

        // GET game by ID
        config.routes.get("/games/{id}", ctx -> {

            int id = Integer.parseInt(ctx.pathParam("id"));

            Game game = gameService.getGameById(id);

            if (game == null) {
                ctx.status(404);
                return;
            }

            ctx.json(game);
        });

        // POST new game
        config.routes.post("/games", ctx -> {
            Player player = playerService.getPlayerById(Integer.parseInt(ctx.body()));
            Game newGame = new Game(player.getName());
            Game postedGame = gameService.postNewGame(newGame);
            if (postedGame == null) {
                ctx.status(400);
                return;
            }
            ctx.status(201);
            ctx.json(postedGame);
        });

        // Play a round of the game
        config.routes.put("/games/{id}", ctx -> {
            int id;

            try {
                id = Integer.parseInt(ctx.pathParam("id"));
            } catch (NumberFormatException e) {
                ctx.status(400);
                return;
            }

            PlayerInputRequest input =
                    ctx.bodyAsClass(PlayerInputRequest.class);

            input.setSelectedGameId(id);

            RoundResultDTO roundResultDTO = gameService.playRound(input);

            if (roundResultDTO == null) {
                ctx.status(400);
                return;
            }

            ctx.json(roundResultDTO);
        });
    }
}
