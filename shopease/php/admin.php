<?php
// Open it at http://localhost/shopease/php/admin.php

session_start();
require __DIR__ . '/config.php';


function e($text)
{
    return htmlspecialchars((string) $text, ENT_QUOTES, 'UTF-8');
}

// ---------------------------------------------------------------------
//  LOGIN / LOGOUT
// ---------------------------------------------------------------------
if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: admin.php');
    exit;
}

$loginError = '';
if (isset($_POST['password'])) {
    if (hash_equals(ADMIN_PASSWORD, (string) $_POST['password'])) {
        $_SESSION['is_admin'] = true;
        header('Location: admin.php');
        exit;
    }
    $loginError = 'Wrong password.';
}

if (empty($_SESSION['is_admin'])) {

    ?>
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ShopEase - Admin Login</title>
        <link rel="stylesheet" href="../style.css">
    </head>
    <body>
        <main class="container" style="max-width: 400px;">
            <h2>Admin Login</h2>
            <form method="post" class="form">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required>
                <small class="error-text"><?= e($loginError) ?></small>
                <div class="form-buttons">
                    <button type="submit" class="btn primary-btn">Log in</button>
                </div>
            </form>
        </main>
    </body>
    </html>
    <?php
    exit;
}

// ---------------------------------------------------------------------
//  DATABASE
// ---------------------------------------------------------------------
try {
    $db = getDB();
} catch (PDOException $e) {
    exit('Could not connect to the database. Is MySQL running, and did you import database.sql?');
}


if (isset($_POST['action'])) {
    $id = (int) ($_POST['id'] ?? 0);

    if ($_POST['action'] === 'set_status') {
        $status = $_POST['status'] ?? '';
        if (in_array($status, ['new', 'read'], true)) {
            $stmt = $db->prepare('UPDATE contact_messages SET status = :status WHERE id = :id');
            $stmt->execute(['status' => $status, 'id' => $id]);
        }
    } elseif ($_POST['action'] === 'delete') {
        $stmt = $db->prepare('DELETE FROM contact_messages WHERE id = :id');
        $stmt->execute(['id' => $id]);
    }


    header('Location: admin.php');
    exit;
}


$messages = $db->query('SELECT * FROM contact_messages ORDER BY created_at DESC, id DESC')->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ShopEase - Admin</title>
    <link rel="stylesheet" href="../style.css">
    <style>
        .table-wrap { overflow-x: auto; }
        .admin-table { width: 100%; border-collapse: collapse; }
        .admin-table th, .admin-table td {
            padding: 8px;
            border: 1px solid var(--border-color);
            text-align: left;
            vertical-align: top;
        }
        .admin-table form { display: inline; }
        .status-new { font-weight: bold; color: var(--primary-color); }
    </style>
</head>
<body>
    <main class="container">
        <h2>Contact Messages (<?= count($messages) ?>)</h2>
        <p><a href="../contact.html">Back to site</a> | <a href="admin.php?logout=1">Log out</a></p>

        <div class="table-wrap">
            <table class="admin-table">
                <tr>
                    <th>#</th><th>Date</th><th>Name</th><th>Email</th><th>Phone</th>
                    <th>Subject</th><th>Message</th><th>Status</th><th>Actions</th>
                </tr>

                <?php if (count($messages) === 0): ?>
                    <tr><td colspan="9">No messages yet.</td></tr>
                <?php endif; ?>

                <?php foreach ($messages as $row): ?>
                    <?php $newStatus = ($row['status'] === 'new') ? 'read' : 'new'; ?>
                    <tr>
                        <td><?= e($row['id']) ?></td>
                        <td><?= e($row['created_at']) ?></td>
                        <td><?= e($row['name']) ?></td>
                        <td><?= e($row['email']) ?></td>
                        <td><?= e($row['phone']) ?></td>
                        <td><?= e($row['subject']) ?></td>
                        <td><?= nl2br(e($row['message'])) ?></td>
                        <td class="status-<?= e($row['status']) ?>"><?= e($row['status']) ?></td>
                        <td>
                        
                            <form method="post">
                                <input type="hidden" name="action" value="set_status">
                                <input type="hidden" name="id" value="<?= e($row['id']) ?>">
                                <input type="hidden" name="status" value="<?= e($newStatus) ?>">
                                <button type="submit" class="btn">Mark <?= e($newStatus) ?></button>
                            </form>

                
                            <form method="post" onsubmit="return confirm('Delete this message?');">
                                <input type="hidden" name="action" value="delete">
                                <input type="hidden" name="id" value="<?= e($row['id']) ?>">
                                <button type="submit" class="remove-btn">Delete</button>
                            </form>
                        </td>
                    </tr>
                <?php endforeach; ?>
            </table>
        </div>
    </main>
</body>
</html>
