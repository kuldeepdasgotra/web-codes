<?php
// Settings shared by contact.php and admin.php.

const DB_HOST = 'localhost';
const DB_NAME = 'shopease';
const DB_USER = 'root';
const DB_PASS = '';


const ADMIN_PASSWORD = 'admin123';

function getDB()
{
    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';

    return new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,  // problems throw errors we can catch
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,        // rows come back as ['name' => '...']
    ]);
}
