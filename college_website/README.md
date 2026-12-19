# College Website (HTML, CSS, JavaScript, PHP, MySQL)

Government College of Engineering and Technology - Web Technology Lab.
The admission form of the college website now saves data in a MySQL database using PHP.

## How to run (XAMPP)

1. Put this folder in `C:\xampp\htdocs\` (so the path is `C:\xampp\htdocs\college-website`).
2. Open the XAMPP Control Panel and start **Apache** and **MySQL**.
3. Open `http://localhost/phpmyadmin`, click **Import**, choose `database.sql` and click **Go**.
   This creates the database `college_db` and the table `admissions`.
4. Copy `config.sample.php`, rename the copy to `config.php` and write your MySQL details in it
   (XAMPP default: user `root`, empty password).
5. Open `http://localhost/college-website/admission.html` in the browser.
   Admin page: `http://localhost/college-website/admin_admissions.php`

Always open the site with `http://localhost/...`. Opening the files directly or with the
VS Code Live Server extension will not run PHP.

## Files added for the PHP and MySQL assignment

| File | Purpose |
|------|---------|
| `admission.html` | Existing form. Now sends data to `process_admission.php` (POST). A Roll Number field was added. |
| `process_admission.php` | Receives `$_POST`, validates, sanitizes, saves in MySQL (CREATE) and shows the result. |
| `admin_admissions.php` | Shows all records in a table (READ) with Edit and Delete buttons. |
| `edit_admission.php` | Edit form and update query (UPDATE). |
| `delete_admission.php` | Deletes one record (DELETE) after the confirm message. |
| `db_connect.php` | MySQL connection (MySQLi). |
| `functions.php` | Helper functions: validation, sanitizing, prepared statements. |
| `header.php`, `footer.php` | Common top and bottom part of the PHP pages. |
| `database.sql` | Creates `college_db` and the `admissions` table. |
| `config.sample.php` | Sample of the database login file. |

## Security

- All database queries use **MySQLi prepared statements**.
- Input is cleaned with `trim()` and `strip_tags()`, and every value is printed with
  `htmlspecialchars()` to stop XSS.
- The database password is only in `config.php`, which is listed in `.gitignore`
  and is **not uploaded to GitHub**.
