package zelfonderzoek.config;

import java.sql.Connection;
import java.sql.Statement;
import java.sql.SQLException;

public class DatabaseInit {

    public static void initialize() {

        String playerSql = """
                CREATE TABLE IF NOT EXISTS players (
                    id SERIAL PRIMARY KEY,
                    name VARCHAR(100) UNIQUE NOT NULL,
                    highscore INTEGER NOT NULL
                );
                """;
        String gameSql = """
                CREATE TABLE IF NOT EXISTS game (
                    id SERIAL PRIMARY KEY,
                    score INTEGER NOT NULL,
                    playername VARCHAR(100) NOT NULL,
                    isongoing BOOLEAN NOT NULL,
                    nextoption VARCHAR(10) NOT NULL
                );
                """;

        try (Connection connection =
                     DatabaseConnection.getConnection();

             Statement statement =
                     connection.createStatement()) {

            statement.execute(playerSql);
            statement.execute(gameSql);

            System.out.println("Database initialized!");

        } catch (SQLException e) {
            throw new RuntimeException(
                    "Could not initialize database", e
            );
        }
    }
}

