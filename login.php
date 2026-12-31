<?php
require_once __DIR__ . '/php/config.php';
$error = '';
$redirect = $_GET['redirect'] ?? 'index.html';
$notice = '';
if (isset($_GET['msg']) && $_GET['msg'] === 'learn') {
    $notice = 'Please log in or create an account to start your learning journey.';
} elseif (isset($_GET['redirect'])) {
    $notice = 'Please log in or create an account to attempt this quiz.';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $login = trim($_POST['login'] ?? '');
    $password = $_POST['password'] ?? '';
    $redirect = $_POST['redirect'] ?? 'index.html';

    if (!$login || !$password) {
        $error = 'Please enter both your email/username and password.';
    } else {
        $stmt = $pdo->prepare('SELECT id, username, password_hash FROM users WHERE email = ? OR username = ?');
        $stmt->execute([$login, $login]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password_hash'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
            if (!empty($_POST['remember'])) {
                setcookie('cyberx_user', $user['username'], time() + (86400 * 30), '/');
            }
            header('Location: ' . $redirect);
            exit;
        } else {
            $error = 'Invalid email/username or password.';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Login | CyberX</title>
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
    <div class="card" style="max-width:460px; margin:2rem auto;">
      <span class="section-tag">Authentication Required</span>
      <h1 style="font-size:1.75rem; margin-bottom:0.75rem;">Login to CyberX</h1>
      <?php if ($notice && !$error): ?>
        <p class="mono" style="color:var(--electric-cyan); margin-bottom:1rem; font-size:0.85rem;"><?= htmlspecialchars($notice) ?></p>
      <?php endif; ?>
      <?php if ($error): ?>
        <p class="mono" style="color:var(--accent-rose); margin-bottom:1rem; font-size:0.85rem;"><?= htmlspecialchars($error) ?></p>
      <?php endif; ?>
      <form method="POST" action="login.php">
        <input type="hidden" name="redirect" value="<?= htmlspecialchars($redirect) ?>" />
        <div class="form-group">
          <label class="form-label">Email or Username</label>
          <input type="text" name="login" class="form-control" value="<?= htmlspecialchars($_COOKIE['cyberx_user'] ?? '') ?>" required />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <div style="display:flex; gap:0.5rem;">
            <input type="password" id="loginPassword" name="password" class="form-control" required />
            <button type="button" class="btn btn-outline" onclick="const p=document.getElementById('loginPassword'); p.type=p.type==='password'?'text':'password';">Show</button>
          </div>
        </div>
        <div class="form-group" style="display:flex; align-items:center; gap:0.5rem;">
          <input type="checkbox" id="rememberMe" name="remember" />
          <label for="rememberMe" style="font-size:0.86rem; color:var(--text-secondary);">Remember Me</label>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%; justify-content:center;">Login</button>
      </form>
      <p class="card-text" style="margin-top:1rem; text-align:center;">
        Don't have an account? <a href="signup.php?redirect=<?= urlencode($redirect) ?>">Sign Up</a>
      </p>
    </div>
  </main>
</body>
</html>
