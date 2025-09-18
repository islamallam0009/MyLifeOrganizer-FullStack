using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MyLifeOrganizerAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddQuran : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Quran",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    SurahName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    JuzNumber = table.Column<int>(type: "int", nullable: false),
                    IsMemorized = table.Column<bool>(type: "bit", nullable: false),
                    IsCompleted = table.Column<bool>(type: "bit", nullable: false),
                    UserId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Quran", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Quran_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Quran_UserId",
                table: "Quran",
                column: "UserId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Quran");
        }
    }
}
