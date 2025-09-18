using Microsoft.EntityFrameworkCore;
using MyLifeOrganizerAPI.Models;
using Task = MyLifeOrganizerAPI.Models.Task;

namespace MyLifeOrganizerAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public DbSet<DailyDevotions> DailyDevotions { get; set; }
        public DbSet<Quran> Quran { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Task> Tasks { get; set; }
        public DbSet<Expense> Expenses { get; set; }
        public DbSet<Prayer> Prayers { get; set; }
        public DbSet<Achievement> Achievements { get; set; }

        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }
    }
}