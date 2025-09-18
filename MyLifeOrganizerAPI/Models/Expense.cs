namespace MyLifeOrganizerAPI.Models
{
    public class Expense
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public required decimal Amount { get; set; }
        public required string Category { get; set; }
        public required DateTime Date { get; set; }
        public string? Description { get; set; }

        public User? User { get; set; }
    }
}