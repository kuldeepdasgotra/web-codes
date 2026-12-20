# ShopEase - setup (XAMPP)

1. Copy this whole `shopease` folder into `C:\xampp\htdocs\`.
2. Start **Apache** and **MySQL** in the XAMPP control panel.
3. Open http://localhost/phpmyadmin -> **Import** -> choose `database.sql` -> Go.
4. Open the site at http://localhost/shopease/index.html
   (`contact.html` also works when double-clicked, because its form posts to the full
   address `http://localhost/shopease/php/contact.php`).
5. Read / update / delete messages at http://localhost/shopease/php/admin.php
   (password is `ADMIN_PASSWORD` in `php/config.php`).
{
   Run php -v in vs code terminal of the folder. Then php -S localhost:8000. Use folder in vs code which has the shop ease folder in it.(apache and mysql should be running in xampp)
}
If your folder or port is different, change the `action="..."` address on the form in `contact.html`.
