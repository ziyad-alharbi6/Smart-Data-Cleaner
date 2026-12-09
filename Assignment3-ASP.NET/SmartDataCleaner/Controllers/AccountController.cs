
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;

namespace SmartDataCleaner.Controllers
{
    public class AccountController : Controller
    {
        [HttpPost]
        public IActionResult Register(string name, string email)
        {
            if (string.IsNullOrWhiteSpace(name) ||
                string.IsNullOrWhiteSpace(email))
            {
                return BadRequest("Name and email are required.");
            }

            // Save the user's name in Session
            HttpContext.Session.SetString("UserName", name);

            return RedirectToAction("Welcome");
        }

        [HttpGet]
        public IActionResult Welcome()
        {
            // Read the user's name from Session
            string? userName =
                HttpContext.Session.GetString("UserName");

            if (string.IsNullOrEmpty(userName))
            {
                return Content("No active session found.");
            }

            return Content("Welcome, " + userName +
                "! Your name was saved in ASP.NET Session.");
        }
    }
}
