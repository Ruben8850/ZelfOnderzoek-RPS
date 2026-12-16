package zelfonderzoek.controller;

import io.javalin.config.JavalinConfig;
import zelfonderzoek.domain.Player;
import zelfonderzoek.service.PlayerService;

public class PlayerController {

    public static void register(
            JavalinConfig config,
            PlayerService playerService
    ) {

        // GET all players
        config.routes.get("/players", ctx -> {
            ctx.json(playerService.getAllPlayers());
        });

        //POST new player
        config.routes.post("/players", ctx -> {
            Player newPlayer = ctx.bodyAsClass(Player.class);
            Player createdPlayer = playerService.addPlayer(newPlayer);

            ctx.status(201);
            ctx.json(createdPlayer);
        });

        // GET player by ID
        config.routes.get("/players/{id}", ctx -> {

            int id = Integer.parseInt(ctx.pathParam("id"));

            Player player = playerService.getPlayerById(id);

            if (player == null) {
                ctx.status(404);
                return;
            }

            ctx.json(player);
        });
        // PUT new highscore for player
        config.routes.put("/players/{id}", ctx -> {
            int id = Integer.parseInt(ctx.pathParam("id"));
            int newHighscore = Integer.parseInt(ctx.body());
            Player selectedPlayer = playerService.getPlayerById(id);
            if (selectedPlayer == null) {
                ctx.status(404);
                return;
            }
            Player returnedPlayer = playerService.updatePlayerHighscore(selectedPlayer, newHighscore);
            ctx.json(returnedPlayer);
        });

    }
}
