package zelfonderzoek.repository;

import zelfonderzoek.config.DatabaseConnection;
import zelfonderzoek.domain.Game;
import zelfonderzoek.domain.Option;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class GameRepository {

    public Game getGame(int id) {
        String sql = "SELECT * FROM game WHERE id = ?";

        try (Connection connection =
                     DatabaseConnection.getConnection();

             PreparedStatement statement =
                     connection.prepareStatement(sql)) {

            statement.setInt(1, id);

            try (ResultSet result = statement.executeQuery()) {

                if (result.next()) {
                    return new Game(
                            result.getInt("id"),
                            result.getInt("score"),
                            result.getString("playername"),
                            result.getBoolean("isongoing"),
                            Option.valueOf(result.getString("nextoption")));
                }
            }
        } catch (
                SQLException e) {
            throw new RuntimeException(e);
        }

        return null;
    }

    public Game saveNewGame(Game game){

        String sql = """
                INSERT INTO game (playername, score, isongoing, nextoption)
                VALUES (?,?,?,?)
                RETURNING id
                """;

        try (Connection connection =
                     DatabaseConnection.getConnection();

             PreparedStatement statement =
                     connection.prepareStatement(sql)) {

            statement.setString(1, game.getPlayerName());
            statement.setInt(2, game.getScore());
            statement.setBoolean(3, game.isOngoing());
            statement.setString(4, game.getNextOption().name());

            try (ResultSet result = statement.executeQuery()) {

                if (result.next()) {
                    game.setId(result.getInt("id"));
                }
            }

        } catch (SQLException e) {
            throw new RuntimeException(e);
        }

        return game;
    }

    public Game updateGameInfo(Game game){
        String sql = """
                UPDATE game
                    SET score = ?, isongoing = ?, nextoption = ?
                    WHERE id = ?
                """;

        try (Connection connection =
                     DatabaseConnection.getConnection();

             PreparedStatement statement =
                     connection.prepareStatement(sql)) {


            statement.setInt(1, game.getScore());
            statement.setBoolean(2, game.isOngoing());
            statement.setString(3, game.getNextOption().name());
            statement.setInt(4, game.getId());

            statement.executeUpdate();

        } catch (SQLException e) {
            throw new RuntimeException(e);
        }
        return game;
    }
}
