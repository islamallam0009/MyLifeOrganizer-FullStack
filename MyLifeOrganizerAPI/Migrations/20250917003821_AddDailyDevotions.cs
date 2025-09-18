using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MyLifeOrganizerAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddDailyDevotions : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "DailyDevotions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TasbeehCompleted = table.Column<bool>(type: "bit", nullable: false),
                    IstighfarCompleted = table.Column<bool>(type: "bit", nullable: false),
                    CharityCompleted = table.Column<bool>(type: "bit", nullable: false),
                    DailyTip = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Date = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UserId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DailyDevotions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DailyDevotions_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_DailyDevotions_UserId",
                table: "DailyDevotions",
                column: "UserId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "DailyDevotions");
        }
    }
}
