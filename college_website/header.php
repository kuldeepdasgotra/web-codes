<?php
// header.php
// Top part of the PHP pages (same navbar as the HTML pages).
// The page sets $page_title before including this file.
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title><?php echo show($page_title); ?> - Government College of Engineering and Technology</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <nav class="navbar">
<img src="https://gcetj.ac.in/logo.jpg" alt="College Logo" class="logo-img">
        <div class="logo-text">Government College of Engineering and Technology</div>
        <button id="menuBtn" class="menu-btn">&#9776;</button>
        <ul class="nav-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="faculty.html">Faculty</a></li>
            <li><a href="students.html">Students</a></li>
            <li><a href="gallery.html">Photo Gallery</a></li>
            <li><a href="admission.html">Admission</a></li>
        </ul>
        <button id="darkBtn" class="dark-btn">Dark Mode</button>
    </nav>
