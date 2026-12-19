<?php
// process_admission.php
// PART A + CREATE operation:
//   receives the admission form (POST), validates it on the server,
//   saves it in MySQL and shows an error list or a success message.

include "db_connect.php";
include "functions.php";

// If someone opens this file directly in the browser (GET method), send them to the form
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    header("Location: admission.html");
    exit;
}


// ---------- 1. RECEIVE the data using $_POST ----------
$name    = get_post("name");
$roll    = strtoupper(get_post("roll_number"));
$email   = get_post("email");
$dob     = get_post("dob");
$mobile  = get_post("mobile");
$gender  = get_post("gender");
$course  = get_post("course");
$hobbies = get_post("hobbies");
$address = get_post("address");


// ---------- 2. VALIDATE on the server ----------
// name, roll number, email, mobile, gender and course are checked in functions.php
$errors = check_student_fields($name, $roll, $email, $mobile, $gender, $course);

// date of birth
if ($dob == "") {
    $errors[] = "Date of birth is required.";
} else {
    $parts = explode("-", $dob);    // the date comes as yyyy-mm-dd

    if (count($parts) != 3 || !checkdate((int)$parts[1], (int)$parts[2], (int)$parts[0])) {
        $errors[] = "Please enter a valid date of birth.";
    } else if (strtotime($dob) > time()) {
        $errors[] = "Date of birth cannot be in the future.";
    }
}

// hobbies are optional
if (strlen($hobbies) > 100) {
    $errors[] = "Hobbies must not be more than 100 characters.";
}

// address
if ($address == "") {
    $errors[] = "Address is required.";
} else if (strlen($address) > 255) {
    $errors[] = "Address must not be more than 255 characters.";
}

// the same roll number should not be submitted two times
if (count($errors) == 0 && roll_exists($conn, $roll, 0)) {
    $errors[] = "An admission form with this roll number is already submitted.";
}


// ---------- 3. SAVE in the database (prepared statement) ----------
if (count($errors) == 0) {
    // the database keeps the readable text (B.Tech, Male), not the form value (btech, male)
    $course_name = COURSE_LIST[$course];
    $gender_name = GENDER_LIST[$gender];

    $sql = "INSERT INTO admissions (student_name, roll_number, email, mobile, course, gender) VALUES (?, ?, ?, ?, ?, ?)";
    $stmt = prepare_query($conn, $sql);
    mysqli_stmt_bind_param($stmt, "ssssss", $name, $roll, $email, $mobile, $course_name, $gender_name);
    $saved = mysqli_stmt_execute($stmt);
    mysqli_stmt_close($stmt);

    if ($saved == false) {
        $errors[] = "Sorry, the form could not be saved. Please try again.";
    }
}


// ---------- 4. SHOW the result ----------
$page_title = "Admission Result";
include "header.php";
?>

    <section class="section">
<?php if (count($errors) > 0) { ?>
        <h2>Admission Form Has Errors</h2>
        <p>Please correct the following and submit the form again:</p>
        <ul class="error-list">
<?php foreach ($errors as $error) { ?>
            <li><?php echo show($error); ?></li>
<?php } ?>
        </ul>
        <a href="admission.html" id="backLink" class="btn submit-btn">Go Back to the Form</a>

<?php } else { ?>
        <h2>Admission Submitted Successfully</h2>
        <p class="success-msg">Thank you, <?php echo show($name); ?>! Your admission form has been submitted successfully.</p>

        <h3>Student Details</h3>
        <div class="table-scroll">
        <table class="student-table">
            <tr>
                <th>Field</th>
                <th>Details</th>
            </tr>
            <tr>
                <td>Name</td>
                <td><?php echo show($name); ?></td>
            </tr>
            <tr>
                <td>Roll Number</td>
                <td><?php echo show($roll); ?></td>
            </tr>
            <tr>
                <td>Email</td>
                <td><?php echo show($email); ?></td>
            </tr>
            <tr>
                <td>Date of Birth</td>
                <td><?php echo show($dob); ?></td>
            </tr>
            <tr>
                <td>Mobile Number</td>
                <td><?php echo show($mobile); ?></td>
            </tr>
            <tr>
                <td>Gender</td>
                <td><?php echo show($gender_name); ?></td>
            </tr>
            <tr>
                <td>Course</td>
                <td><?php echo show($course_name); ?></td>
            </tr>
            <tr>
                <td>Hobbies</td>
                <td><?php if ($hobbies == "") { echo "-"; } else { echo show($hobbies); } ?></td>
            </tr>
            <tr>
                <td>Address</td>
                <td><?php echo nl2br(show($address)); ?></td>
            </tr>
        </table>
        </div>

        <p>
            <a href="admission.html" class="btn submit-btn">New Admission</a>
            <a href="admin_admissions.php" class="btn reset-btn">View All Admissions (Admin)</a>
        </p>
<?php } ?>
    </section>

<?php include "footer.php"; ?>
