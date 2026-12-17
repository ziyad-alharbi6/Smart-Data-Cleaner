using Microsoft.Data.Sqlite;

namespace SmartDataCleaner.Models;

public class CleaningDatabase
{
    private readonly string connectionString;

    public CleaningDatabase(IWebHostEnvironment environment)
    {
        connectionString = new SqliteConnectionStringBuilder
        {
            DataSource = Path.Combine(environment.ContentRootPath, "cleaning.db")
        }.ToString();

        using var connection = Open();
        using var command = connection.CreateCommand();
        // Keep old, unowned records intact; new history belongs to a signed-in user.
        command.CommandText = """
            CREATE TABLE IF NOT EXISTS UserCleaningRecords (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                UserId INTEGER NOT NULL,
                FileName TEXT NOT NULL,
                Notes TEXT NOT NULL,
                CreatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                IssuesFixed INTEGER
            )
            """;
        command.ExecuteNonQuery();
    }

    private SqliteConnection Open()
    {
        var connection = new SqliteConnection(connectionString);
        connection.Open();
        return connection;
    }

    public List<CleaningRecord> Search(int userId, string search, bool oldestFirst = false)
    {
        using var connection = Open();
        using var command = connection.CreateCommand();
        command.CommandText = """
            SELECT Id, FileName, Notes, CreatedAt, IssuesFixed
            FROM UserCleaningRecords
            WHERE UserId = $userId AND (
                instr(lower(FileName), lower($search)) > 0
                OR instr(lower(Notes), lower($search)) > 0 OR $search = ''
            )
            """ + (oldestFirst ? " ORDER BY Id ASC" : " ORDER BY Id DESC");
        command.Parameters.AddWithValue("$userId", userId);
        command.Parameters.AddWithValue("$search", search);
        using var reader = command.ExecuteReader();
        var records = new List<CleaningRecord>();
        while (reader.Read())
            records.Add(new(reader.GetInt32(0), reader.GetString(1), reader.GetString(2),
                reader.GetString(3), reader.IsDBNull(4) ? null : reader.GetInt32(4)));
        return records;
    }

    public void Add(int userId, string fileName, string notes, int? issuesFixed = null)
    {
        using var connection = Open();
        using var command = connection.CreateCommand();
        command.CommandText = """
            INSERT INTO UserCleaningRecords (UserId, FileName, Notes, IssuesFixed)
            VALUES ($userId, $fileName, $notes, $issuesFixed)
            """;
        command.Parameters.AddWithValue("$userId", userId);
        command.Parameters.AddWithValue("$fileName", fileName);
        command.Parameters.AddWithValue("$notes", notes);
        command.Parameters.AddWithValue("$issuesFixed", (object?)issuesFixed ?? DBNull.Value);
        command.ExecuteNonQuery();
    }

    public bool Update(int userId, int id, string fileName, string notes)
    {
        using var connection = Open();
        using var command = connection.CreateCommand();
        command.CommandText = """
            UPDATE UserCleaningRecords SET FileName = $fileName, Notes = $notes
            WHERE Id = $id AND UserId = $userId
            """;
        command.Parameters.AddWithValue("$userId", userId);
        command.Parameters.AddWithValue("$id", id);
        command.Parameters.AddWithValue("$fileName", fileName);
        command.Parameters.AddWithValue("$notes", notes);
        return command.ExecuteNonQuery() > 0;
    }

    public bool Delete(int userId, int id)
    {
        using var connection = Open();
        using var command = connection.CreateCommand();
        command.CommandText = "DELETE FROM UserCleaningRecords WHERE Id = $id AND UserId = $userId";
        command.Parameters.AddWithValue("$userId", userId);
        command.Parameters.AddWithValue("$id", id);
        return command.ExecuteNonQuery() > 0;
    }
}
