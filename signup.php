<?php
require_once __DIR__ . '/php/config.php';
$error = '';
$redirect = $_GET['redirect'] ?? 'index.html';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $fullName = trim($_POST['full_name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';
    $confirm = $_POST['confirm_password'] ?? '';
    $redirect = $_POST['redirect'] ?? 'index.html';

    if (!$fullName || !$email || !$username || !$password || !$confirm) {
        $error = 'All fields are required.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = 'Please enter a valid email address.';
    } elseif ($password !== $confirm) {
        $error = 'Password and Confirm Password do not match.';
    } elseif (strlen($password) < 6) {
        $error = 'Password must be at least 6 characters.';
    } else {
        $check = $pdo->prepare('SELECT id FROM users WHERE email = ? OR username = ?');
        $check->execute([$email, $username]);
        if ($check->fetch()) {
            $error = 'An account with that email or username already exists.';
        } else {
            $hash = password_hash($password, PASSWORD_DEFAULT);
            $ins = $pdo->prepare('INSERT INTO users (full_name, email, username, password_hash) VALUES (?, ?, ?, ?)');
            $ins->execute([$fullName, $email, $username, $hash]);
            $_SESSION['user_id'] = $pdo->lastInsertId();
            $_SESSION['username'] = $username;
            header('Location: ' . $redirect);
            exit;
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sign Up | CyberX</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <link rel="stylesheet" href="css/style.css" />
  <link rel="stylesheet" href="css/footer.css" />
  <link rel="stylesheet" href="css/responsive.css" />
</head>
<body>
  <header class="navbar">
    <div class="nav-container">
      <a href="index.html" class="brand"><i class="fa-solid fa-shield-halved"></i> Cyber<span class="accent">X</span></a>
      <nav class="nav-links" id="navLinks">
        <a href="index.html" class="nav-link" title="Home"><i class="fa-solid fa-house"></i></a>
        <a href="learn.html" class="nav-link">Learn</a>
        <a href="threats.html" class="nav-link">Threats</a>
        <a href="crypto.html" class="nav-link">Crypto</a>
        <a href="tools.html" class="nav-link">Tools</a>
        <a href="forensics.html" class="nav-link">Forensics</a>
        <a href="resources.html" class="nav-link">Resources</a>
        <a href="about.html" class="nav-link">About</a>
      </nav>
    </div>
  </header>

  <main>
    <div class="card" style="max-width:480px; margin:2rem auto;">
      <span class="section-tag">Create Account</span>
      <h1 style="font-size:1.75rem; margin-bottom:1rem;">Sign Up for CyberX</h1>
      <?php if ($error): ?>
        <p class="mono" style="color:var(--accent-rose); margin-bottom:1rem; font-size:0.86rem;"><?= htmlspecialchars($error) ?></p>
      <?php endif; ?>
      <form method="POST" action="signup.php">
        <input type="hidden" name="redirect" value="<?= htmlspecialchars($redirect) ?>" />
        <div class="form-group"><label class="form-label">Full Name</label><input type="text" name="full_name" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Email Address</label><input type="email" name="email" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Username</label><input type="text" name="username" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Password</label><input type="password" name="password" class="form-control" required /></div>
        <div class="form-group"><label class="form-label">Confirm Password</label><input type="password" name="confirm_password" class="form-control" required /></div>
        <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center;">Create Account</button>
      </form>
      <p class="card-text" style="margin-top:1rem; text-align:center;">
        Already have an account? <a href="login.php?redirect=<?= urlencode($redirect) ?>">Login</a>
      </p>
    </div>
  </main>
</body>
</html>
