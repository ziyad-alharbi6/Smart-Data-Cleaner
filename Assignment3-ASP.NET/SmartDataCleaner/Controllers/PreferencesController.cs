using Microsoft.AspNetCore.Mvc;

namespace SmartDataCleaner.Controllers;

public class PreferencesController : Controller
{
    [HttpGet]
    public IActionResult Language()
    {
        Response.Headers.CacheControl = "no-store";
        var language = Request.Cookies["SiteLanguage"];
        return Content(language == "ar" ? "ar" : language == "en" ? "en" : "");
    }

    [HttpPost]
    public IActionResult Language(string language)
    {
        if (language != "en" && language != "ar")
            return BadRequest("Invalid language.");

        Response.Cookies.Append("SiteLanguage", language, new CookieOptions
        {
            HttpOnly = true,
            SameSite = SameSiteMode.Strict,
            Secure = Request.IsHttps,
            MaxAge = TimeSpan.FromDays(30),
            IsEssential = true
        });
        return Ok();
    }
}
