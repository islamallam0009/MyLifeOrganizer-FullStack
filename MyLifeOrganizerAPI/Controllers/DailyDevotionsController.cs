using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyLifeOrganizerAPI.Data;
using MyLifeOrganizerAPI.Models;

namespace MyLifeOrganizerAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DailyDevotionsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public DailyDevotionsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/DailyDevotions
        [HttpGet]
        public async Task<ActionResult<IEnumerable<DailyDevotions>>> GetDailyDevotions()
        {
            return await _context.DailyDevotions.ToListAsync();
        }

        // GET: api/DailyDevotions/5
        [HttpGet("{id}")]
        public async Task<ActionResult<DailyDevotions>> GetDailyDevotions(int id)
        {
            var dailyDevotions = await _context.DailyDevotions.FindAsync(id);

            if (dailyDevotions == null)
            {
                return NotFound();
            }

            return dailyDevotions;
        }

        // PUT: api/DailyDevotions/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutDailyDevotions(int id, DailyDevotions dailyDevotions)
        {
            if (id != dailyDevotions.Id)
            {
                return BadRequest();
            }

            _context.Entry(dailyDevotions).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!DailyDevotionsExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/DailyDevotions
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<DailyDevotions>> PostDailyDevotions(DailyDevotions dailyDevotions)
        {
            _context.DailyDevotions.Add(dailyDevotions);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetDailyDevotions", new { id = dailyDevotions.Id }, dailyDevotions);
        }

        // DELETE: api/DailyDevotions/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDailyDevotions(int id)
        {
            var dailyDevotions = await _context.DailyDevotions.FindAsync(id);
            if (dailyDevotions == null)
            {
                return NotFound();
            }

            _context.DailyDevotions.Remove(dailyDevotions);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool DailyDevotionsExists(int id)
        {
            return _context.DailyDevotions.Any(e => e.Id == id);
        }
    }
}
