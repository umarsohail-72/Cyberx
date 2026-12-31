window.CYBERX_MODULES = window.CYBERX_MODULES || {};
window.CYBERX_MODULES[2] = {
  num: 2,
  file: "module-02.html",
  title: "CIA Triad and AAA",
  description: "Master Confidentiality, Integrity, Availability (CIA) and Authentication, Authorization, Accounting (AAA).",
  difficulty: "Beginner",
  time: "25 mins",
  objectives: [
    "Explain Confidentiality, Integrity, and Availability.",
    "Distinguish between Authentication, Authorization, and Accounting.",
    "Map real-world security controls to CIA and AAA."
  ],
  topics: [
    {
      title: "2.1 The CIA Triad",
      explanation: "Confidentiality ensures data is accessible only to authorized users (e.g., encryption). Integrity ensures data is accurate and unaltered (e.g., hashing). Availability ensures systems and data are accessible when needed (e.g., backups, redundancy).",
      example: "Online banking uses HTTPS (Confidentiality), digital signatures (Integrity), and redundant servers (Availability).",
      note: "Every security control supports at least one part of the CIA Triad."
    },
    {
      title: "2.2 The AAA Framework",
      explanation: "Authentication verifies who you are (passwords, MFA). Authorization determines what you are allowed to do (admin vs guest). Accounting logs what actions you performed.",
      example: "Logging into a university portal with your student ID and OTP (Authentication), viewing only your own grades (Authorization), and recording login timestamps (Accounting).",
      note: "Authentication always comes before Authorization."
    }
  ],
  summary: "The CIA Triad defines what we protect, while AAA controls who accesses systems and tracks their actions.",
  mcqs: [
    { q: "What does 'C' in the CIA Triad stand for?", opts: ["Control", "Confidentiality", "Compliance", "Cryptography"], ans: 1, exp: "Confidentiality keeps data secret from unauthorized users." },
    { q: "What does 'I' in the CIA Triad stand for?", opts: ["Internet", "Integrity", "Identity", "Inspection"], ans: 1, exp: "Integrity ensures data is accurate and not tampered with." },
    { q: "What does 'A' in the CIA Triad stand for?", opts: ["Availability", "Authentication", "Authorization", "Auditing"], ans: 0, exp: "Availability ensures systems are accessible when needed." },
    { q: "Which control primarily supports Confidentiality?", opts: ["Encryption", "DDoS attack", "Deleting backups", "Public Wi-Fi"], ans: 0, exp: "Encryption scrambles data so only authorized parties can read it." },
    { q: "Which control primarily supports Integrity?", opts: ["SHA-256 Hashing", "Screen brightness", "Rebooting", "Dark mode"], ans: 0, exp: "Hashing verifies that data has not been altered." },
    { q: "Which control supports Availability?", opts: ["Offline backups and redundancy", "Weak passwords", "Disabling antivirus", "Sharing OTPs"], ans: 0, exp: "Backups and redundancy keep services and data available." },
    { q: "In AAA, what does Authentication do?", opts: ["Logs user activity", "Verifies user identity", "Assigns permissions", "Encrypts hard drives"], ans: 1, exp: "Authentication verifies who the user is." },
    { q: "In AAA, what does Authorization do?", opts: ["Determines what an authenticated user can access", "Asks for a password", "Creates a backup", "Scans ports"], ans: 0, exp: "Authorization defines user permissions." },
    { q: "In AAA, what does Accounting do?", opts: ["Tracks and logs user actions", "Blocks firewalls", "Generates passwords", "Compresses files"], ans: 0, exp: "Accounting records what the user did." },
    { q: "Which comes first when logging into a system?", opts: ["Accounting", "Authorization", "Authentication", "Deletion"], ans: 2, exp: "You must authenticate your identity before being authorized." }
  ]
};
