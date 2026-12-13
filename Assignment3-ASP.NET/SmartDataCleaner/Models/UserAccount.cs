
namespace SmartDataCleaner.Models
{
    public class UserAccount
    {
        public int Id { get; set; }

        public string FullName { get; set; } = "";

        public string Email { get; set; } = "";

        public string PasswordHash { get; set; } = "";
    }
}
