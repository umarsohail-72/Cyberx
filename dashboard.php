<?php
require_once __DIR__ . '/php/config.php';
if (!isset($_SESSION['user_id'])) {
    header('Location: login.php?redirect=dashboard.php');
    exit;
}

$uid = $_SESSION['user_id'];
$stmt = $pdo->prepare('SELECT COUNT(*) AS attempts, COUNT(DISTINCT CASE WHEN passed = 1 THEN module_num END) AS passed_mods, COALESCE(MAX(percentage), 0) AS best_score FROM quiz_results WHERE user_id = ?');
$stmt->execute([$uid]);
$stats = $stmt->fetch();
$overallPct = round(($stats['passed_mods'] / 7) * 100, 2);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>User Dashboard | CyberX</title>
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
      <div class="nav-actions">
        <a href="php/logout.php" class="btn btn-outline" style="padding:0.4rem 0.85rem; font-size:0.82rem;">Logout</a>
      </div>
    </div>
  </header>

  <main>
    <div class="section-header">
      <span class="section-tag">Student Dashboard</span>
      <h1 class="section-title">Welcome, <?= htmlspecialchars($_SESSION['username']) ?>!</h1>
    </div>

    <div class="stats-bar">
      <div class="stat-item"><div class="stat-num">7</div><div class="stat-label">Available Modules</div></div>
      <div class="stat-item"><div class="stat-num"><?= (int)$stats['attempts'] ?></div><div class="stat-label">Quiz Attempts</div></div>
      <div class="stat-item"><div class="stat-num"><?= (int)$stats['passed_mods'] ?></div><div class="stat-label">Completed Quizzes</div></div>
      <div class="stat-item"><div class="stat-num"><?= (float)$stats['best_score'] ?>%</div><div class="stat-label">Best Score</div></div>
      <div class="stat-item"><div class="stat-num"><?= $overallPct ?>%</div><div class="stat-label">Overall Progress</div></div>
    </div>

    <div style="display:flex; gap:1rem; flex-wrap:wrap;">
      <a href="learn.html" class="btn btn-primary">Go to Learning Modules →</a>
      <a href="php/logout.php" class="btn btn-outline">Logout</a>
    </div>
  </main>
</body>
</html>
