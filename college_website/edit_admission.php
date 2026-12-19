<?php
// edit_admission.php
// UPDATE operation: shows a form filled with the old details of one student.
// When the form is submitted, the changes are validated and saved in the database.

include "db_connect.php";
include "functions.php";

$errors = array();
$not_found = false;

// values shown in the form
$id = 0;
$name = "";
$roll = "";
$email = "";
$mobile = "";
$gender = "";
$course = "";


if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // ---------- the form was submitted: validate and update ----------
    $id     = (int) get_post("id");
    $name   = get_post("name");
    $roll   = strtoupper(get_post("roll_number"));
    $email  = get_post("email");
    $mobile = get_post("mobile");
    $gender = get_post("gender");
    $course = get_post("course");

    $errors = check_student_fields($name, $roll, $email, $mobile, $gender, $course);

    // no other student should have the same roll number
    if (count($errors) == 0 && roll_exists($conn, $roll, $id)) {
        $errors[] = "Another student already has this roll number.";
    }

    if (count($errors) == 0) {
        $course_name = COURSE_LIST[$course];
        $gender_name = GENDER_LIST[$gender];

        $sql = "UPDATE admissions SET student_name = ?, roll_number = ?, email = ?, mobile = ?, course = ?, gender = ? WHERE id = ?";
        $stmt = prepare_query($conn, $sql);
        mysqli_stmt_bind_param($stmt, "ssssssi", $name, $roll, $email, $mobile, $course_name, $gender_name, $id);
        mysqli_stmt_execute($stmt);
        mysqli_stmt_close($stmt);

        // go to the admin page, it shows the updated record
        header("Location: admin_admissions.php?msg=updated&id=" . $id);
        exit;
    }

} else {

    // ---------- first visit: load the old details from the database ----------
    if (isset($_GET["id"])) {
        $id = (int) $_GET["id"];
    }

    $sql = "SELECT student_name, roll_number, email, mobile, course, gender FROM admissions WHERE id = ?";
    $stmt = prepare_query($conn, $sql);
    mysqli_stmt_bind_param($stmt, "i", $id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $row = mysqli_fetch_assoc($result);
    mysqli_stmt_close($stmt);

    if ($row == null) {
        $not_found = true;
    } else {
        $name   = $row["student_name"];
        $roll   = $row["roll_number"];
        $email  = $row["email"];
        $mobile = $row["mobile"];

        // the database keeps the text (B.Tech, Male) but the form needs the key (btech, male)
        $course = array_search($row["course"], COURSE_LIST);
        $gender = array_search($row["gender"], GENDER_LIST);

        if ($course === false) {
            $course = "";
        }
        if ($gender === false) {
            $gender = "";
        }
    }
}


$page_title = "Edit Admission";
include "header.php";
?>

    <section class="section">
        <h2>Edit Student Details</h2>

<?php if ($not_found) { ?>
        <p class="error-msg">Student record not found.</p>
        <a href="admin_admissions.php" class="btn submit-btn">Back to Admission Records</a>

<?php } else { ?>
<?php if (count($errors) > 0) { ?>
        <ul class="error-list">
<?php foreach ($errors as $error) { ?>
            <li><?php echo show($error); ?></li>
<?php } ?>
        </ul>
<?php } ?>

        <form class="admission-form" action="edit_admission.php" method="post">
            <input type="hidden" name="id" value="<?php echo show($id); ?>">

            <div class="form-group">
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" value="<?php echo show($name); ?>">
            </div>
            <div class="form-group">
                <label for="roll">Roll Number:</label>
                <input type="text" id="roll" name="roll_number" value="<?php echo show($roll); ?>">
            </div>
            <div class="form-group">
                <label for="email">Email:</label>
                <input type="text" id="email" name="email" value="<?php echo show($email); ?>">
            </div>
            <div class="form-group">
                <label for="mobile">Mobile Number:</label>
                <input type="tel" id="mobile" name="mobile" value="<?php echo show($mobile); ?>">
            </div>
            <div class="form-group">
                <label>Gender:</label>
<?php foreach (GENDER_LIST as $key => $label) { ?>
                <input type="radio" id="<?php echo $key; ?>" name="gender" value="<?php echo $key; ?>"<?php if ($gender == $key) { echo " checked"; } ?>>
                <label for="<?php echo $key; ?>"><?php echo $label; ?></label>
<?php } ?>
            </div>
            <div class="form-group">
                <label for="course">Course:</label>
                <select id="course" name="course">
                    <option value="">-- Select Course --</option>
<?php foreach (COURSE_LIST as $key => $label) { ?>
                    <option value="<?php echo $key; ?>"<?php if ($course == $key) { echo " selected"; } ?>><?php echo $label; ?></option>
<?php } ?>
                </select>
            </div>

            <div class="form-buttons">
                <button type="submit" class="btn submit-btn">Update</button>
                <a href="admin_admissions.php" class="btn reset-btn">Cancel</a>
            </div>
        </form>
<?php } ?>
    </section>

<?php include "footer.php"; ?>
