<?php
// admin_admissions.php
// READ operation: the administrator can see all admission records here.
// Every row has an Edit button (UPDATE) and a Delete button (DELETE).

include "db_connect.php";
include "functions.php";


// message shown after an edit or a delete (it comes in the address bar, example: ?msg=updated)
$message = "";
$updated_id = 0;

if (isset($_GET["msg"])) {
    if ($_GET["msg"] == "updated") {
        $message = "The student record was updated successfully. The updated record is highlighted below.";

        if (isset($_GET["id"])) {
            $updated_id = (int) $_GET["id"];
        }
    } else if ($_GET["msg"] == "deleted") {
        $message = "The student record was deleted successfully.";
    }
}


// get all the records from the database
$sql = "SELECT id, student_name, roll_number, email, mobile, course, gender FROM admissions ORDER BY id";
$stmt = prepare_query($conn, $sql);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);
$total = mysqli_num_rows($result);


$page_title = "Admin - Admissions";
include "header.php";
?>

    <section class="section">
        <h2>Admission Records (Admin)</h2>

<?php if ($message != "") { ?>
        <p class="msg-box"><?php echo show($message); ?></p>
<?php } ?>

        <p>
            Total records: <b><?php echo $total; ?></b>
            &nbsp;|&nbsp; <a href="admission.html" class="page-link">Open the admission form</a>
        </p>

<?php if ($total == 0) { ?>
        <p>No admission records found yet.</p>

<?php } else { ?>
        <div class="table-scroll">
        <table class="student-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Roll Number</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Course</th>
                    <th>Gender</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
<?php while ($row = mysqli_fetch_assoc($result)) { ?>
                <tr<?php if ($row["id"] == $updated_id) { echo ' class="updated-row"'; } ?>>
                    <td><?php echo show($row["id"]); ?></td>
                    <td><?php echo show($row["student_name"]); ?></td>
                    <td><?php echo show($row["roll_number"]); ?></td>
                    <td><?php echo show($row["email"]); ?></td>
                    <td><?php echo show($row["mobile"]); ?></td>
                    <td><?php echo show($row["course"]); ?></td>
                    <td><?php echo show($row["gender"]); ?></td>
                    <td>
                        <a href="edit_admission.php?id=<?php echo show($row["id"]); ?>" class="action-btn edit-btn">Edit</a>

                        <!-- the confirm message for Delete is in script.js (section 14) -->
                        <form method="post" action="delete_admission.php" class="delete-form" data-name="<?php echo show($row["student_name"]); ?>">
                            <input type="hidden" name="id" value="<?php echo show($row["id"]); ?>">
                            <button type="submit" class="action-btn delete-btn">Delete</button>
                        </form>
                    </td>
                </tr>
<?php } ?>
            </tbody>
        </table>
        </div>
<?php } ?>
    </section>

<?php
mysqli_stmt_close($stmt);
include "footer.php";
?>
