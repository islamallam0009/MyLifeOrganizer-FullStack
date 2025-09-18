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
    public class QuransController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public QuransController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Qurans
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Quran>>> GetQuran()
        {
            return await _context.Quran.ToListAsync();
        }

        // GET: api/Qurans/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Quran>> GetQuran(int id)
        {
            var quran = await _context.Quran.FindAsync(id);

            if (quran == null)
            {
                return NotFound();
            }

            return quran;
        }

        // PUT: api/Qurans/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutQuran(int id, Quran quran)
        {
            if (id != quran.Id)
            {
                return BadRequest();
            }

            _context.Entry(quran).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!QuranExists(id))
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

        // POST: api/Qurans
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Quran>> PostQuran(Quran quran)
        {
            _context.Quran.Add(quran);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetQuran", new { id = quran.Id }, quran);
        }

        // DELETE: api/Qurans/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteQuran(int id)
        {
            var quran = await _context.Quran.FindAsync(id);
            if (quran == null)
            {
                return NotFound();
            }

            _context.Quran.Remove(quran);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool QuranExists(int id)
        {
            return _context.Quran.Any(e => e.Id == id);
        }
    }
}
