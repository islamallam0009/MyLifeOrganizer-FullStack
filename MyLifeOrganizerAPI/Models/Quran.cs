namespace MyLifeOrganizerAPI.Models
{
    public class Quran
    {
        public int Id { get; set; }
        public string? SurahName { get; set; }
        public int JuzNumber { get; set; }
        public bool IsMemorized { get; set; }
        public bool IsCompleted { get; set; }

        public int UserId { get; set; }
        public User? User { get; set; }
    }
}