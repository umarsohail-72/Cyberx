window.CYBERX_MODULES = window.CYBERX_MODULES || {};
window.CYBERX_MODULES[6] = {
  num: 6,
  file: "module-06.html",
  title: "Web Security Basics",
  description: "Learn about common web vulnerabilities like SQL Injection and XSS, and how HTTPS protects users.",
  difficulty: "Intermediate",
  time: "25 mins",
  objectives: [
    "Understand SQL Injection (SQLi) and how to prevent it.",
    "Explain Cross-Site Scripting (XSS).",
    "Understand how HTTPS (TLS/SSL) secures web traffic."
  ],
  topics: [
    {
      title: "6.1 SQL Injection & XSS",
      explanation: "SQL Injection (SQLi) occurs when attackers inject malicious SQL queries into input fields to manipulate a database. Cross-Site Scripting (XSS) occurs when malicious JavaScript is injected into a trusted website.",
      example: "Entering `' OR '1'='1` into an unprotected login form to bypass authentication.",
      note: "Always use parameterized queries (prepared statements) and output encoding."
    },
    {
      title: "6.2 HTTPS & Web Defenses",
      explanation: "HTTPS encrypts web traffic between your browser and the server using TLS/SSL on Port 443. Other key defenses include input validation and Content Security Policy (CSP).",
      example: "Checking for the padlock icon and `https://` before entering credentials on any site.",
      note: "Never enter passwords on plain `http://` websites."
    }
  ],
  summary: "Securing web applications requires parameterized queries, input validation, CSP, and HTTPS encryption.",
  mcqs: [
    { q: "What does SQL Injection (SQLi) target?", opts: ["Backend databases", "Monitor cables", "CPU fans", "Printer ink"], ans: 0, exp: "SQLi injects malicious SQL to manipulate backend databases." },
    { q: "What is the best defense against SQL Injection?", opts: ["Parameterized queries (Prepared Statements)", "Using HTTP", "Hiding the login button", "Disabling JavaScript"], ans: 0, exp: "Parameterized queries separate SQL code from user input." },
    { q: "What does XSS stand for?", opts: ["Cross-Site Scripting", "Extra Secure Server", "XML System Service", "Extended Socket Security"], ans: 0, exp: "XSS stands for Cross-Site Scripting." },
    { q: "What language is typically injected in an XSS attack?", opts: ["JavaScript", "C++", "Python", "Assembly"], ans: 0, exp: "XSS injects malicious JavaScript into web pages." },
    { q: "Which protocol encrypts web traffic?", opts: ["HTTPS", "HTTP", "FTP", "Telnet"], ans: 0, exp: "HTTPS encrypts web traffic using TLS/SSL." },
    { q: "Which port does HTTPS use by default?", opts: ["80", "21", "443", "22"], ans: 2, exp: "HTTPS uses Port 443 by default." },
    { q: "What does CSP stand for in web security?", opts: ["Content Security Policy", "Central Server Port", "Cyber System Protocol", "Client Side Password"], ans: 0, exp: "Content Security Policy helps prevent XSS and data injection." },
    { q: "Why is plain HTTP unsafe for logins?", opts: ["Data is sent in plaintext and can be intercepted", "It is too fast", "It uses Port 443", "It requires MFA"], ans: 0, exp: "HTTP sends data unencrypted in plaintext." },
    { q: "What is CSRF?", opts: ["Tricking a logged-in user into executing unwanted actions", "A type of firewall", "A Linux command", "An encryption key"], ans: 0, exp: "Cross-Site Request Forgery tricks authenticated users into unintended requests." },
    { q: "Which organization publishes the Web Top 10 vulnerabilities?", opts: ["OWASP", "NASA", "FIFA", "IEEE"], ans: 0, exp: "OWASP publishes the OWASP Top 10 web security risks." }
  ]
};
