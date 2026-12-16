package zelfonderzoek.service;

import zelfonderzoek.domain.*;
import zelfonderzoek.repository.GameRepository;

public class GameService {
    private final GameRepository gameRepository;
    private final PlayerService playerService;

    public GameService(GameRepository gameRepository, PlayerService playerService) {
        this.gameRepository = gameRepository;
        this.playerService = playerService;
    }

    public Game getGameById(int id){
        return gameRepository.getGame(id);
    }

    public Game postNewGame(Game game){
        return gameRepository.saveNewGame(game);
    }

    public Game updateGame(Game game){
        return gameRepository.updateGameInfo(game);
    }

    public RoundResultDTO playRound(PlayerInputRequest playerInputRequest){
        Game game = getGameById(playerInputRequest.getSelectedGameId());
        Option playerChoice = playerInputRequest.getPlayerOption();
        Option computerChoice = game.getNextOption();
        GameResult result = game.playRound(playerChoice);
        game.doRoundEnd(result);
        Game updatedGame = updateGame(game);
        if (!updatedGame.isOngoing()) {
            Player player = playerService.getPlayerById(
                    playerInputRequest.getPlayerId()
            );

            playerService.updatePlayerHighscore(
                    player,
                    updatedGame.getScore()
            );
        }
        return new RoundResultDTO(playerChoice, computerChoice, result, updatedGame);
    }
}
