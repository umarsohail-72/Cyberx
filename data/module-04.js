window.CYBERX_MODULES = window.CYBERX_MODULES || {};
window.CYBERX_MODULES[4] = {
  num: 4,
  file: "module-04.html",
  title: "Network Security",
  description: "Learn how firewalls, VPNs, IDS/IPS, and secure protocols protect data in transit.",
  difficulty: "Intermediate",
  time: "25 mins",
  objectives: [
    "Understand how Firewalls filter network traffic.",
    "Explain how VPNs protect privacy on untrusted networks.",
    "Differentiate between IDS and IPS."
  ],
  topics: [
    {
      title: "4.1 Firewalls & VPNs",
      explanation: "A Firewall monitors and filters incoming and outgoing network traffic based on security rules. A VPN (Virtual Private Network) encrypts your internet traffic and masks your IP address.",
      example: "Using a VPN on public café Wi-Fi prevents attackers on the same network from reading your traffic.",
      note: "Firewalls act as gatekeepers; VPNs act as encrypted tunnels."
    },
    {
      title: "4.2 IDS vs IPS",
      explanation: "An Intrusion Detection System (IDS) monitors traffic and alerts admins to suspicious activity. An Intrusion Prevention System (IPS) actively blocks detected threats in real time.",
      example: "An IPS automatically dropping packets from an IP address attempting a port scan.",
      note: "IDS = Detect & Alert; IPS = Detect & Block."
    }
  ],
  summary: "Network security uses firewalls, VPNs, and IDS/IPS to defend data while it travels across networks.",
  mcqs: [
    { q: "What is the primary function of a Firewall?", opts: ["Filter incoming and outgoing network traffic", "Increase Wi-Fi range", "Format hard drives", "Create spreadsheets"], ans: 0, exp: "Firewalls filter traffic based on predefined security rules." },
    { q: "What does a VPN do?", opts: ["Encrypts internet traffic and masks your IP address", "Deletes viruses", "Increases CPU speed", "Disables HTTPS"], ans: 0, exp: "A VPN creates an encrypted tunnel for your traffic." },
    { q: "When is a VPN especially important?", opts: ["On untrusted public Wi-Fi", "When offline", "When printing locally", "When charging a phone"], ans: 0, exp: "Public Wi-Fi is untrusted; a VPN protects your data in transit." },
    { q: "What does IDS stand for?", opts: ["Intrusion Detection System", "Internet Data Service", "Internal Disk System", "Identity Defense Standard"], ans: 0, exp: "IDS stands for Intrusion Detection System." },
    { q: "How does IPS differ from IDS?", opts: ["IPS actively blocks threats; IDS only alerts", "IPS is slower", "IDS blocks traffic", "They are identical"], ans: 0, exp: "IPS actively prevents/blocks attacks in real time." },
    { q: "Which device routes traffic between different networks?", opts: ["Router", "Monitor", "Keyboard", "Printer"], ans: 0, exp: "Routers forward packets between different IP networks." },
    { q: "What does 'data in transit' mean?", opts: ["Data moving across a network", "Data deleted from disk", "Data printed on paper", "Data stored in RAM only"], ans: 0, exp: "Data in transit is data actively traveling over a network." },
    { q: "Which protocol secures web traffic in transit?", opts: ["HTTPS", "Telnet", "FTP", "HTTP"], ans: 0, exp: "HTTPS encrypts web traffic using TLS/SSL." },
    { q: "What is port scanning?", opts: ["Probing a host to find open ports and services", "Cleaning a keyboard", "Updating a browser", "Backing up files"], ans: 0, exp: "Port scanning discovers open ports and running services." },
    { q: "Which tool is commonly used for packet analysis?", opts: ["Wireshark", "Notepad", "Calculator", "Paint"], ans: 0, exp: "Wireshark captures and inspects network packets." }
  ]
};
