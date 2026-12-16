package zelfonderzoek.domain;

public record RoundResultDTO(
        Option playerOption,
        Option computerOption,
        GameResult result,
        Game game
) {}
