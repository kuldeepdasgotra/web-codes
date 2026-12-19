<?php
// delete_admission.php
// DELETE operation: removes one student record.
// The Delete button on admin_admissions.php sends the id here with the POST method
// (after the confirm message in script.js).

include "db_connect.php";
include "functions.php";

if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST["id"])) {
    $id = (int) get_post("id");

    $sql = "DELETE FROM admissions WHERE id = ?";
    $stmt = prepare_query($conn, $sql);
    mysqli_stmt_bind_param($stmt, "i", $id);
    mysqli_stmt_execute($stmt);
    $deleted_rows = mysqli_stmt_affected_rows($stmt);
    mysqli_stmt_close($stmt);

    if ($deleted_rows > 0) {
        header("Location: admin_admissions.php?msg=deleted");
        exit;
    }
}

// opened directly, or the record was not found: go back to the admin page
header("Location: admin_admissions.php");
exit;
