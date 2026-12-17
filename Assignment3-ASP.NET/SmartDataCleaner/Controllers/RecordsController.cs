using Microsoft.AspNetCore.Mvc;
using SmartDataCleaner.Models;

namespace SmartDataCleaner.Controllers;

public class RecordsController(CleaningDatabase database) : Controller
{
    [HttpGet]
    public IActionResult Index(string? search)
    {
        var keyword = search?.Trim() ?? "";
        ViewBag.Search = keyword;
        return View(database.Search(keyword));
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Add(string fileName, string? notes)
    {
        if (string.IsNullOrWhiteSpace(fileName) || fileName.Length > 200 || notes?.Length > 1000)
            return BadRequest("Enter a file name (up to 200 characters) and notes (up to 1000 characters).");

        database.Add(fileName.Trim(), notes?.Trim() ?? "");
        return RedirectToAction(nameof(Index));
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Update(int id, string fileName, string? notes)
    {
        if (string.IsNullOrWhiteSpace(fileName) || fileName.Length > 200 || notes?.Length > 1000)
            return BadRequest("Invalid file name or notes.");

        if (!database.Update(id, fileName.Trim(), notes?.Trim() ?? ""))
            return NotFound();

        return RedirectToAction(nameof(Index));
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Delete(int id)
    {
        if (!database.Delete(id))
            return NotFound();

        return RedirectToAction(nameof(Index));
    }
}
