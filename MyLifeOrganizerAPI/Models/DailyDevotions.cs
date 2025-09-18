namespace MyLifeOrganizerAPI.Models
{
    public class DailyDevotions
    {
        public int Id { get; set; }
        public bool TasbeehCompleted { get; set; }
        public bool IstighfarCompleted { get; set; }
        public bool CharityCompleted { get; set; }
        public string? DailyTip { get; set; }
        public DateTime Date { get; set; }

        public int UserId { get; set; }
        public User? User { get; set; }
    }
}