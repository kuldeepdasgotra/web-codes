<?php
// functions.php
// Small helper functions and lists used by the PHP pages of the college website.


// ---------- LISTS (arrays) ----------
// key = value sent by the form, value = text that is saved in the database
define("COURSE_LIST", array(
    "btech" => "B.Tech",
    "mtech" => "M.Tech",
    "bba"   => "BBA",
    "mba"   => "MBA"
));

define("GENDER_LIST", array(
    "male"   => "Male",
    "female" => "Female"
));


// ---------- get_post() ----------
// Reads one value from $_POST and cleans it (sanitizing the input):
//   trim()       removes extra spaces from the start and the end
//   strip_tags() removes HTML tags like <script>
function get_post($field) {
    // if the field is missing (or someone sent an array), treat it as empty
    if (!isset($_POST[$field]) || is_array($_POST[$field])) {
        return "";
    }

    $value = trim($_POST[$field]);
    $value = strip_tags($value);
    return $value;
}


// ---------- show() ----------
// Use this every time a value is printed on the page.
// htmlspecialchars() turns < and > into harmless text, so a script typed in a
// form field can not run in the browser (this stops basic XSS attacks).
function show($text) {
    return htmlspecialchars($text, ENT_QUOTES, "UTF-8");
}


// ---------- prepare_query() ----------
// Makes a prepared statement. If it fails, the error is shown.
function prepare_query($conn, $sql) {
    $stmt = mysqli_prepare($conn, $sql);

    if ($stmt == false) {
        die("Database error: " . mysqli_error($conn) . " (did you import database.sql in phpMyAdmin?)");
    }

    return $stmt;
}


// ---------- check_student_fields() ----------
// Server side validation of the fields that are saved in the database.
// It returns an array of error messages (empty array = everything is correct).
// It is used by process_admission.php and edit_admission.php.
function check_student_fields($name, $roll, $email, $mobile, $gender, $course) {
    $errors = array();

    // name
    if ($name == "") {
        $errors[] = "Name is required.";
    } else if (!preg_match('/^[A-Za-z][A-Za-z .\'-]*$/', $name)) {
        $errors[] = "Name can contain only letters, spaces, dots, apostrophes and hyphens.";
    } else if (strlen($name) > 100) {
        $errors[] = "Name must not be more than 100 characters.";
    }

    // roll number
    if ($roll == "") {
        $errors[] = "Roll number is required.";
    } else if (!preg_match('/^[A-Za-z0-9-]{3,20}$/', $roll)) {
        $errors[] = "Roll number must be 3 to 20 characters long (letters, digits and hyphen only).";
    }

    // email
    if ($email == "") {
        $errors[] = "Email is required.";
    } else if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Please enter a valid email address (example: name@gmail.com).";
    } else if (strlen($email) > 100) {
        $errors[] = "Email must not be more than 100 characters.";
    }

    // mobile number (exactly 10 digits)
    if ($mobile == "") {
        $errors[] = "Mobile number is required.";
    } else if (!preg_match('/^[0-9]{10}$/', $mobile)) {
        $errors[] = "Mobile number must have exactly 10 digits.";
    }

    // gender
    if ($gender == "") {
        $errors[] = "Please select a gender.";
    } else if (!array_key_exists($gender, GENDER_LIST)) {
        $errors[] = "The selected gender is not valid.";
    }

    // course
    if ($course == "") {
        $errors[] = "Please select a course.";
    } else if (!array_key_exists($course, COURSE_LIST)) {
        $errors[] = "The selected course is not valid.";
    }

    return $errors;
}


// ---------- roll_exists() ----------
// Checks if a roll number is already in the admissions table.
// $skip_id is the id of the record being edited (use 0 for a new admission).
function roll_exists($conn, $roll, $skip_id) {
    $sql = "SELECT id FROM admissions WHERE roll_number = ? AND id != ?";
    $stmt = prepare_query($conn, $sql);
    mysqli_stmt_bind_param($stmt, "si", $roll, $skip_id);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_store_result($stmt);

    $found = false;
    if (mysqli_stmt_num_rows($stmt) > 0) {
        $found = true;
    }

    mysqli_stmt_close($stmt);
    return $found;
}
