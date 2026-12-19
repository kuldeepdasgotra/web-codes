<?php
// db_connect.php
// Connects PHP with the MySQL database college_db.
// Every PHP page that needs the database includes this file.

// the login details are kept in a separate file so the password is not in this file
include "config.php";

// show normal "false" results instead of big exception errors, so we can check them with if()
mysqli_report(MYSQLI_REPORT_OFF);

$conn = mysqli_connect($db_host, $db_user, $db_pass, $db_name);

if ($conn == false) {
    // mysqli_connect_error() helps while testing on localhost (remove it if the site is put online)
    die("Could not connect to the database. Start MySQL in XAMPP, import database.sql and check config.php. (" . mysqli_connect_error() . ")");
}

mysqli_set_charset($conn, "utf8mb4");
