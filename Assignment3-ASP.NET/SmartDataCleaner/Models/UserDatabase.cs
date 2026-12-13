
using Microsoft.Data.Sqlite;

namespace SmartDataCleaner.Models
{
    public class UserDatabase
    {
        private readonly string connectionString;

        public UserDatabase(IWebHostEnvironment environment)
        {
            connectionString = new SqliteConnectionStringBuilder
            {
                DataSource = Path.Combine(
                    environment.ContentRootPath, "cleaning.db")
            }.ToString();

            using var connection = new SqliteConnection(connectionString);
            connection.Open();

            using var command = connection.CreateCommand();
            command.CommandText = @"
                CREATE TABLE IF NOT EXISTS UserAccounts (
                    Id INTEGER PRIMARY KEY AUTOINCREMENT,
                    FullName TEXT NOT NULL,
                    Email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                    PasswordHash TEXT NOT NULL
                )";

            command.ExecuteNonQuery();
        }

        public bool CreateUser(UserAccount user)
        {
            using var connection = new SqliteConnection(connectionString);
            connection.Open();

            using var command = connection.CreateCommand();
            command.CommandText = @"
                INSERT OR IGNORE INTO UserAccounts
                (FullName, Email, PasswordHash)
                VALUES ($name, $email, $hash)";

            command.Parameters.AddWithValue("$name", user.FullName);
            command.Parameters.AddWithValue("$email", user.Email);
            command.Parameters.AddWithValue("$hash", user.PasswordHash);

            return command.ExecuteNonQuery() == 1;
        }

        public UserAccount? FindByEmail(string email)
        {
            using var connection = new SqliteConnection(connectionString);
            connection.Open();

            using var command = connection.CreateCommand();
            command.CommandText = @"
                SELECT Id, FullName, Email, PasswordHash
                FROM UserAccounts
                WHERE Email = $email";

            command.Parameters.AddWithValue("$email", email);

            using var reader = command.ExecuteReader();

            if (!reader.Read())
                return null;

            return new UserAccount
            {
                Id = reader.GetInt32(0),
                FullName = reader.GetString(1),
                Email = reader.GetString(2),
                PasswordHash = reader.GetString(3)
            };
        }
    }
}
