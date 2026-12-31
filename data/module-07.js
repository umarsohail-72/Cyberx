window.CYBERX_MODULES = window.CYBERX_MODULES || {};
window.CYBERX_MODULES[7] = {
  num: 7,
  file: "module-07.html",
  title: "Digital Privacy",
  description: "Master password management, Multi-Factor Authentication (MFA), and everyday digital hygiene.",
  difficulty: "Beginner",
  time: "20 mins",
  objectives: [
    "Apply strong password management practices.",
    "Enable Multi-Factor Authentication (MFA) effectively.",
    "Protect your digital footprint and keep software updated."
  ],
  topics: [
    {
      title: "7.1 Passwords & MFA",
      explanation: "Use a Password Manager to generate and store unique, 14+ character passwords for every account. Enable Multi-Factor Authentication (MFA)—prefer authenticator apps or hardware keys over SMS.",
      example: "Even if a hacker steals your password, MFA blocks them from logging in without your second factor.",
      note: "Never reuse the same password across multiple websites."
    },
    {
      title: "7.2 Updates & Digital Hygiene",
      explanation: "Keep your operating system, browsers, and apps updated to patch known vulnerabilities. Audit app permissions and avoid oversharing personal info on social media.",
      example: "Enabling automatic security updates on your phone and laptop.",
      note: "Good digital hygiene prevents over 80% of common everyday attacks."
    }
  ],
  summary: "Strong unique passwords, MFA, and regular updates form the foundation of personal digital privacy.",
  mcqs: [
    { q: "What is the strongest password practice?", opts: ["Using '123456'", "Reusing one password everywhere", "Unique 14+ character passwords with a password manager", "Sharing passwords with friends"], ans: 2, exp: "A password manager with unique 14+ character passwords is best." },
    { q: "What does MFA stand for?", opts: ["Multi-Factor Authentication", "Managed File Access", "Main Firewall Alert", "Multiple File Archive"], ans: 0, exp: "MFA stands for Multi-Factor Authentication." },
    { q: "Which MFA method is generally MORE secure than SMS?", opts: ["Authenticator app or hardware key", "Writing it on paper", "No MFA", "Emailing yourself"], ans: 0, exp: "Authenticator apps and hardware keys are resistant to SIM-swapping." },
    { q: "Why should you avoid reusing passwords?", opts: ["If one site is breached, attackers try the same password elsewhere", "It slows down your PC", "Websites forbid it", "It deletes cookies"], ans: 0, exp: "Credential stuffing attacks exploit password reuse." },
    { q: "Why should you keep your OS and apps updated?", opts: ["To patch known security vulnerabilities", "To use more battery", "To remove MFA", "To disable firewalls"], ans: 0, exp: "Updates fix known security flaws." },
    { q: "What is a Password Manager?", opts: ["An encrypted vault that stores unique passwords", "A type of malware", "A network cable", "A browser cookie"], ans: 0, exp: "Password managers securely store and generate strong passwords." },
    { q: "Which of these is an example of 'Something you have' in MFA?", opts: ["Hardware security key or phone", "Your password", "Your fingerprint", "Your username"], ans: 0, exp: "A phone or hardware key is a possession factor." },
    { q: "Which is an example of 'Something you are' in MFA?", opts: ["Fingerprint or Face ID", "A PIN", "A password", "A secret question"], ans: 0, exp: "Biometrics represent 'something you are'." },
    { q: "What should you do before connecting to public Wi-Fi?", opts: ["Use a VPN and avoid sensitive banking", "Disable your firewall", "Share your hotspot password", "Turn off updates"], ans: 0, exp: "A VPN protects your traffic on untrusted public Wi-Fi." },
    { q: "What is a digital footprint?", opts: ["The trail of data you leave behind online", "A computer virus", "A hard drive partition", "A type of router"], ans: 0, exp: "Your digital footprint is the data trail created by your online activity." }
  ]
};
