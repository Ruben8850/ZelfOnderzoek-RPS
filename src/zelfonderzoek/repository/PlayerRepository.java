package zelfonderzoek.repository;

import zelfonderzoek.config.DatabaseConnection;
import zelfonderzoek.domain.Player;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class PlayerRepository {

    // Retrieve all players
    public List<Player> findAll() {

        List<Player> players = new ArrayList<>();

        String sql = "SELECT * FROM players";

        try (Connection connection =
                     DatabaseConnection.getConnection();

             Statement statement =
                     connection.createStatement();

             ResultSet result = statement.executeQuery(sql)) {

            while (result.next()) {

                Player player = new Player(
                        result.getInt("id"),
                        result.getInt("highscore"),
                        result.getString("name")
                );

                players.add(player);
            }

        } catch (SQLException e) {
            throw new RuntimeException(e);
        }

        return players;
    }

    // Retrieve one player
    public Player findById(int id) {

        String sql = "SELECT * FROM players WHERE id = ?";

        try (Connection connection =
                     DatabaseConnection.getConnection();

             PreparedStatement statement =
                     connection.prepareStatement(sql)) {

            statement.setInt(1, id);

            try (ResultSet result = statement.executeQuery()) {

                if (result.next()) {

                    return new Player(
                            result.getInt("id"),
                            result.getInt("highscore"),
                            result.getString("name")
                    );
                }
            }

        } catch (SQLException e) {
            throw new RuntimeException(e);
        }

        return null;
    }

    // Insert a player
    public Player save(Player player) {

        String sql = """
                INSERT INTO players (name, highscore)
                VALUES (?, ?)
                RETURNING id
                """;

        try (Connection connection =
                     DatabaseConnection.getConnection();

             PreparedStatement statement =
                     connection.prepareStatement(sql)) {

            statement.setString(1, player.getName());
            statement.setInt(2, player.getHighScore());

            try (ResultSet result = statement.executeQuery()) {

                if (result.next()) {
                    player.setId(result.getInt("id"));
                }
            }

        } catch (SQLException e) {
            throw new RuntimeException(e);
        }

        return player;
    }

    // Update a player
    public Player updateHighscore(Player player, int newHighscore) {

        String sql = """
                UPDATE players
                    SET highscore = ?
                    WHERE id = ?
                    AND highscore < ?
                """;

        try (Connection connection =
                     DatabaseConnection.getConnection();

             PreparedStatement statement =
                     connection.prepareStatement(sql)) {


            statement.setInt(1, newHighscore);
            statement.setInt(2, player.getId());
            statement.setInt(3, newHighscore);

            statement.executeUpdate();

        } catch (SQLException e) {
            throw new RuntimeException(e);
        }

        return player;
    }
}

