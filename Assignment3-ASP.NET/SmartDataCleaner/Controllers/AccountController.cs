using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using SmartDataCleaner.Models;
using System.ComponentModel.DataAnnotations;
using System.Security.Claims;

namespace SmartDataCleaner.Controllers
{
    public class AccountController : Controller
    {
        private readonly UserDatabase database;

        public AccountController(UserDatabase database)
        {
            this.database = database;
        }


        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Register(

                    string name,
            string email,
            string password,
            string confirmPassword)
        {
            if (string.IsNullOrWhiteSpace(name) ||
                name.Trim().Length < 3 ||
                string.IsNullOrWhiteSpace(email) ||
                !new EmailAddressAttribute().IsValid(email) ||
                string.IsNullOrEmpty(password) ||
                password.Length < 6 ||
                password != confirmPassword)
            {
                return Redirect("/cleaner/signup.html?error=invalid");
            }

            var user = new UserAccount
            {
                FullName = name.Trim(),
                Email = email.Trim()
            };

            // Hash the password before saving
            var hasher = new PasswordHasher<UserAccount>();

            user.PasswordHash =
                hasher.HashPassword(user, password);

            // Save the account in SQLite
            bool created = database.CreateUser(user);

            if (!created)
            {
                return Redirect("/cleaner/signup.html?error=duplicate");
            }

            return Redirect("/cleaner/login.html?registered=1");
        }

        

        [HttpGet]
        [AllowAnonymous]
        public IActionResult AntiForgeryToken(
    [FromServices] IAntiforgery antiforgery)
        {
            var tokens = antiforgery.GetAndStoreTokens(HttpContext);

            Response.Headers.CacheControl = "no-store";

            return Json(new { token = tokens.RequestToken });
        }


        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Login(

            string email, string password)
        {
            if (string.IsNullOrWhiteSpace(email) ||
                string.IsNullOrEmpty(password))
            {
                return Redirect("/cleaner/login.html?error=invalid");
            }

            // Find the user in the database
            var user = database.FindByEmail(email.Trim());

            if (user == null)
            {
                return Redirect("/cleaner/login.html?error=credentials");
            }

            // Verify the password
            var hasher = new PasswordHasher<UserAccount>();

            var result = hasher.VerifyHashedPassword(
                user, user.PasswordHash, password);

            if (result == PasswordVerificationResult.Failed)
            {
                return Redirect("/cleaner/login.html?error=credentials");
            }

            // Create authentication claims
            var claims = new List<Claim>
    {
        new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
        new Claim(ClaimTypes.Name, user.FullName),
        new Claim(ClaimTypes.Email, user.Email)
    };

            var identity = new ClaimsIdentity(
                claims,
                CookieAuthenticationDefaults.AuthenticationScheme);

            var principal = new ClaimsPrincipal(identity);

            // Sign in the user
            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                principal);

            // Save the name in Session
            HttpContext.Session.SetString("UserName", user.FullName);

            return RedirectToAction("Welcome");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Logout()
        {
            // Remove the authentication cookie
            await HttpContext.SignOutAsync(
                CookieAuthenticationDefaults.AuthenticationScheme);

            // Clear the current session
            HttpContext.Session.Clear();

            // Return to the login page
            return Redirect("/cleaner/login.html");
        }

        [HttpGet]
        [AllowAnonymous]
        public IActionResult Status()
        {
            Response.Headers.CacheControl = "no-store";
            return Json(new { signedIn = User.Identity?.IsAuthenticated == true, name = User.Identity?.Name });
        }

        [Authorize]
        [HttpGet]
        public IActionResult Welcome([FromServices] CleaningDatabase cleaningDatabase)
        {
            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out int userId))
                return Challenge();

            // Retrieve the display name from the session for the signed-in user.
            var accountName = User.Identity?.Name ?? "";
            var sessionName = HttpContext.Session.GetString("UserName");
            if (sessionName != accountName)
            {
                // Restore the session if it expired or belongs to a different login.
                sessionName = accountName;
                HttpContext.Session.SetString("UserName", sessionName);
            }
            ViewData["DisplayName"] = sessionName;

            return View(cleaningDatabase.Search(userId, ""));
        }

    }
}
