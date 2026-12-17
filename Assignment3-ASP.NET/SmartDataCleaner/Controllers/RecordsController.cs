using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SmartDataCleaner.Models;
using System.Security.Claims;

namespace SmartDataCleaner.Controllers;

[Authorize]
public class RecordsController(CleaningDatabase database) : Controller
{
    private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet]
    public IActionResult Index(string? search, string? sort)
    {
        ViewBag.Search = search?.Trim() ?? "";
        ViewBag.Sort = sort == "oldest" ? "oldest" : "newest";
        return View(database.Search(UserId, (string)ViewBag.Search, sort == "oldest"));
    }

    private static bool ValidRecord(string? fileName, string? notes)
        => !string.IsNullOrWhiteSpace(fileName) && fileName.Length <= 200 && (notes?.Length ?? 0) <= 1000;

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Add(string fileName, string? notes)
    {
        if (!ValidRecord(fileName, notes))
            TempData["Error"] = "invalid";
        else
        {
            database.Add(UserId, fileName.Trim(), notes?.Trim() ?? "");
            TempData["Success"] = "added";
        }
        return RedirectToAction(nameof(Index));
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Update(int id, string fileName, string? notes)
    {
        if (!ValidRecord(fileName, notes))
            TempData["Error"] = "invalid";
        else if (!database.Update(UserId, id, fileName.Trim(), notes?.Trim() ?? ""))
            return NotFound();
        else
            TempData["Success"] = "updated";
        return RedirectToAction(nameof(Index));
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult Delete(int id)
    {
        if (!database.Delete(UserId, id))
            return NotFound();
        TempData["Success"] = "deleted";
        return RedirectToAction(nameof(Index));
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public IActionResult SaveResult(string fileName, string? notes, int issuesFixed)
    {
        if (!ModelState.IsValid || !ValidRecord(fileName, notes) || issuesFixed < 0)
            return BadRequest();
        database.Add(UserId, fileName.Trim(), notes?.Trim() ?? "", issuesFixed);
        return NoContent();
    }
}
