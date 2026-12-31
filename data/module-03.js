window.CYBERX_MODULES = window.CYBERX_MODULES || {};
window.CYBERX_MODULES[3] = {
  num: 3,
  file: "module-03.html",
  title: "Threats, Vulnerabilities & Risks",
  description: "Understand vulnerabilities, threats, exploits, risk calculation, phishing, and ransomware.",
  difficulty: "Beginner",
  time: "25 mins",
  objectives: [
    "Differentiate between Threats, Vulnerabilities, and Risks.",
    "Recognize Phishing and Ransomware attacks.",
    "Understand how patching reduces risk."
  ],
  topics: [
    {
      title: "3.1 Threats, Vulnerabilities & Risks",
      explanation: "A Vulnerability is a weakness in a system (e.g., unpatched software). A Threat is any potential danger that can exploit it (e.g., a hacker or malware). Risk is the likelihood and impact of a threat exploiting a vulnerability.",
      example: "An unlocked door is a vulnerability; a burglar is a threat; the chance of theft is the risk.",
      note: "Patching software removes vulnerabilities and lowers risk."
    },
    {
      title: "3.2 Phishing & Ransomware",
      explanation: "Phishing tricks users into clicking malicious links via fake emails. Ransomware is malware that encrypts a victim's files and demands payment for the decryption key.",
      example: "An email pretending to be your bank asking you to 'verify your password immediately' is phishing.",
      note: "Never pay ransomware—maintain offline 3-2-1 backups instead."
    }
  ],
  summary: "Managing risk requires identifying vulnerabilities, understanding threats like phishing and ransomware, and applying timely patches.",
  mcqs: [
    { q: "What is a Vulnerability?", opts: ["A weakness in a system or software", "A strong password", "A firewall rule", "An encrypted file"], ans: 0, exp: "A vulnerability is a flaw or weakness that can be exploited." },
    { q: "What is a Threat?", opts: ["A software update", "Any potential danger that can exploit a vulnerability", "A backup drive", "A user manual"], ans: 1, exp: "A threat is any danger capable of exploiting a vulnerability." },
    { q: "How is Risk commonly defined?", opts: ["Threat × Vulnerability", "Password + Username", "CPU × RAM", "HTTP + DNS"], ans: 0, exp: "Risk combines the likelihood of a threat exploiting a vulnerability and its impact." },
    { q: "What is Phishing?", opts: ["Tricking users via fake emails or messages", "Updating an OS", "Scanning open ports", "Encrypting backups"], ans: 0, exp: "Phishing uses deceptive messages to steal credentials or deliver malware." },
    { q: "What does Ransomware do?", opts: ["Speeds up your PC", "Encrypts files and demands payment", "Cleans temporary files", "Blocks spam"], ans: 1, exp: "Ransomware locks files with encryption and demands ransom." },
    { q: "What is the best defense against Ransomware?", opts: ["Offline 3-2-1 backups", "Paying the ransom", "Disabling antivirus", "Using weak passwords"], ans: 0, exp: "Offline backups let you restore data without paying." },
    { q: "Which of these is a warning sign of Phishing?", opts: ["Urgent threatening language and mismatched sender domain", "Official university portal notice", "Software update from OS settings", "2FA prompt you initiated"], ans: 0, exp: "Phishing emails often create false urgency and use lookalike domains." },
    { q: "How do software updates reduce risk?", opts: ["They patch known vulnerabilities", "They delete all files", "They turn off encryption", "They share passwords"], ans: 0, exp: "Updates fix known security flaws." },
    { q: "What is an Exploit?", opts: ["Code or technique that takes advantage of a vulnerability", "A type of monitor", "A backup schedule", "A strong password"], ans: 0, exp: "An exploit leverages a vulnerability to cause unintended behavior." },
    { q: "Which action increases your risk?", opts: ["Running unpatched software", "Enabling MFA", "Using a password manager", "Backing up data"], ans: 0, exp: "Unpatched software leaves known vulnerabilities open." }
  ]
};
