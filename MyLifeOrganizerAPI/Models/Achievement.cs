namespace MyLifeOrganizerAPI.Models
{
    public class Achievement
    {
        public int Id { get; set; }
        public required string Title { get; set; }
        public string? Description { get; set; }
        public int? TargetValue { get; set; }
        public int? CurrentValue { get; set; }
        public required DateTime DateAchieved { get; set; }

        public int UserId { get; set; }
        public User? User { get; set; }
    }
}