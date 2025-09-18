using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MyLifeOrganizerAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddProgressTrackingToAchievements : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "CurrentValue",
                table: "Achievements",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "TargetValue",
                table: "Achievements",
                type: "int",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CurrentValue",
                table: "Achievements");

            migrationBuilder.DropColumn(
                name: "TargetValue",
                table: "Achievements");
        }
    }
}
