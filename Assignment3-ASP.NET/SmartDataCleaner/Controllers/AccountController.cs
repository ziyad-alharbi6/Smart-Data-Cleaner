using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;

namespace SmartDataCleaner.Controllers
{
    public class AccountController : Controller
    {
        [HttpPost]
        public IActionResult Register(string name, string email, string password, string confirmPassword)
        {
            if (string.IsNullOrWhiteSpace(name) ||
                string.IsNullOrWhiteSpace(email) ||
                !new EmailAddressAttribute().IsValid(email) ||
                string.IsNullOrEmpty(password) || password.Length < 6 ||
                password != confirmPassword)
            {
                return BadRequest("Enter a valid name, email and matching passwords of at least six characters.");
            }

            HttpContext.Session.SetString("UserName", name.Trim());
            return RedirectToAction("Welcome");
        }

        [HttpGet]
        public IActionResult Welcome()
        {
            string? userName = HttpContext.Session.GetString("UserName");
            if (string.IsNullOrEmpty(userName))
                return Content("No active session found.");

            return Content("Welcome, " + userName +
                "! Your name was saved in ASP.NET Session.");
        }
    }
}
