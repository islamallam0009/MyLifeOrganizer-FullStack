using System.ComponentModel.DataAnnotations;

namespace MyLifeOrganizerAPI.Models
{
    public class Prayer
    {
        [Key]
        public int Id { get; set; }
        public int UserId { get; set; }
        public DateTime Date { get; set; }
        public bool Fajr { get; set; }
        public bool Dhuhr { get; set; }
        public bool Asr { get; set; }
        public bool Maghrib { get; set; }
        public bool Isha { get; set; }

        public User? User { get; set; }
    }
}