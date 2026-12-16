package zelfonderzoek.oldJson;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class JsonDatabase {

    private final ObjectMapper mapper;
    private final Path filePath;

    private DatabaseData data;

    public JsonDatabase(String fileName) {

        this.filePath = Path.of(fileName);

        this.mapper = new ObjectMapper()
                .enable(SerializationFeature.INDENT_OUTPUT);

        load();
    }

    // Load the database from the JSON file
    private void load() {

        try {
            if (Files.notExists(filePath)) {
                data = new DatabaseData();
                save();
                return;
            }

            data = mapper.readValue(
                    filePath.toFile(),
                    DatabaseData.class
            );

        } catch (IOException e) {
            throw new RuntimeException(
                    "Could not load database", e
            );
        }
    }

    // Save the current database state to the JSON file
    public void save() {

        try {
            mapper.writeValue(filePath.toFile(), data);

        } catch (IOException e) {
            throw new RuntimeException(
                    "Could not save database", e
            );
        }
    }

    public DatabaseData getData() {
        return data;
    }
}

