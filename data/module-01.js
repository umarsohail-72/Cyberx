window.CYBERX_MODULES = window.CYBERX_MODULES || {};
window.CYBERX_MODULES[1] = {
  num: 1,
  file: "module-01.html",
  title: "Introduction to Cybersecurity",
  description: "Understand what cybersecurity is, why it matters, and the three core pillars: People, Processes, and Technology.",
  difficulty: "Beginner",
  time: "20 mins",
  objectives: [
    "Define cybersecurity and its primary goals.",
    "Identify common motivations behind cyberattacks.",
    "Explain the People, Processes, and Technology pillars."
  ],
  topics: [
    {
      title: "1.1 What is Cybersecurity?",
      explanation: "Cybersecurity is the practice of protecting systems, networks, programs, and data from digital attacks. These attacks aim to access, change, or destroy sensitive information, extort money, or interrupt normal operations.",
      example: "A hospital using encrypted databases and firewalls to protect patient medical records from ransomware.",
      note: "Cybersecurity is not just an IT problem—it is a shared responsibility across every user."
    },
    {
      title: "1.2 The Three Core Pillars",
      explanation: "Effective cybersecurity relies on three pillars: People (security awareness, training, safe habits), Processes (security policies, incident response, risk management), and Technology (firewalls, encryption, IDS/IPS, endpoint protection).",
      example: "Even the best firewall (Technology) cannot stop an employee who shares their password (People) without a verification policy (Processes).",
      note: "A weakness in any single pillar can compromise the entire organization."
    }
  ],
  summary: "Cybersecurity protects digital assets through a balanced combination of People, Processes, and Technology.",
  mcqs: [
    { q: "What is the primary goal of cybersecurity?", opts: ["Slow down internet speed", "Protect systems, networks, and data from digital attacks", "Delete user files", "Disable firewalls"], ans: 1, exp: "Cybersecurity protects systems, networks, programs, and data from digital attacks." },
    { q: "Which of the following is a common aim of cyberattacks?", opts: ["Improving battery life", "Accessing or destroying sensitive information", "Updating software", "Creating backups"], ans: 1, exp: "Cyberattacks aim to access, alter, or destroy sensitive data or extort money." },
    { q: "What are the three core pillars of cybersecurity?", opts: ["People, Processes, Technology", "HTML, CSS, JavaScript", "Routers, Switches, Cables", "Windows, Linux, macOS"], ans: 0, exp: "Cybersecurity is built on People, Processes, and Technology." },
    { q: "Security awareness training belongs to which pillar?", opts: ["Technology", "People", "Hardware", "Networking"], ans: 1, exp: "The People pillar focuses on user awareness, training, and safe habits." },
    { q: "Incident response plans and security policies belong to which pillar?", opts: ["Processes", "People", "Cables", "Browsers"], ans: 0, exp: "Processes include policies, risk management, and incident response." },
    { q: "Firewalls and encryption belong to which pillar?", opts: ["People", "Processes", "Technology", "Marketing"], ans: 2, exp: "Firewalls, encryption, and IDS/IPS are part of the Technology pillar." },
    { q: "Why is cybersecurity a shared responsibility?", opts: ["Only hackers use computers", "Human error can bypass technical controls", "Firewalls never work", "Passwords are not needed"], ans: 1, exp: "Every user's actions affect overall security." },
    { q: "Which of these is an example of endpoint protection?", opts: ["Antivirus/EDR on a laptop", "A desk chair", "A printer cable", "A monitor"], ans: 0, exp: "Endpoint protection secures user devices like laptops and phones." },
    { q: "What does IDS/IPS stand for?", opts: ["Internet Data Service", "Intrusion Detection/Prevention System", "Internal Disk Storage", "Image Display System"], ans: 1, exp: "IDS/IPS monitors and blocks suspicious network activity." },
    { q: "Which statement is true?", opts: ["Technology alone guarantees 100% security", "All three pillars must work together", "Policies are unnecessary", "Backups are only for developers"], ans: 1, exp: "People, Processes, and Technology must work together." }
  ]
};
