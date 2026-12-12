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
        command.CommandText = """
            CREATE TABLE IF NOT EXISTS CleaningRecords (
                Id INTEGER PRIMARY KEY AUTOINCREMENT,
                FileName TEXT NOT NULL,
                Notes TEXT NOT NULL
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

    public List<CleaningRecord> Search(string search)
    {
        using var connection = Open();
        using var command = connection.CreateCommand();
        command.CommandText = """
            SELECT Id, FileName, Notes FROM CleaningRecords
            WHERE instr(lower(FileName), lower($search)) > 0
               OR instr(lower(Notes), lower($search)) > 0
               OR $search = ''
            ORDER BY Id DESC
            """;
        command.Parameters.AddWithValue("$search", search);
        using var reader = command.ExecuteReader();
        var records = new List<CleaningRecord>();
        while (reader.Read())
            records.Add(new(reader.GetInt32(0), reader.GetString(1), reader.GetString(2)));
        return records;
    }

    public void Add(string fileName, string notes)
    {
        Execute("INSERT INTO CleaningRecords (FileName, Notes) VALUES ($fileName, $notes)",
            fileName, notes);
    }

    public bool Update(int id, string fileName, string notes)
    {
        return Execute("UPDATE CleaningRecords SET FileName = $fileName, Notes = $notes WHERE Id = $id",
            fileName, notes, id) > 0;
    }

    public bool Delete(int id)
    {
        return Execute("DELETE FROM CleaningRecords WHERE Id = $id", id: id) > 0;
    }

    private int Execute(string sql, string? fileName = null, string? notes = null, int? id = null)
    {
        using var connection = Open();
        using var command = connection.CreateCommand();
        command.CommandText = sql;
        if (fileName != null) command.Parameters.AddWithValue("$fileName", fileName);
        if (notes != null) command.Parameters.AddWithValue("$notes", notes);
        if (id.HasValue) command.Parameters.AddWithValue("$id", id.Value);
        return command.ExecuteNonQuery();
    }
}
