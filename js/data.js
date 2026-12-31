// ==========================================================================
// CyberX - Structured Knowledge Base & Interactive Data
// ==========================================================================

const CYBERX_DATA = {
  modules: [
    {
      id: "mod-1",
      title: "Module 1: Introduction to Cybersecurity",
      summary: "Core concepts, why cybersecurity matters, and the modern digital threat landscape.",
      content: `
        <p>Cybersecurity is the practice of protecting systems, networks, programs, and data from digital attacks. These cyberattacks are usually aimed at accessing, changing, or destroying sensitive information, extorting money, or interrupting normal operations.</p>
        <h4>Three Core Pillars</h4>
        <ul>
          <li><strong>People:</strong> Security awareness, training, and safe digital habits.</li>
          <li><strong>Processes:</strong> Security policies, incident response plans, and risk management.</li>
          <li><strong>Technology:</strong> Firewalls, encryption, IDS/IPS, and endpoint protection.</li>
        </ul>
      `
    },
    {
      id: "mod-2",
      title: "Module 2: CIA Triad and AAA",
      summary: "Confidentiality, Integrity, Availability + Authentication, Authorization, Accounting.",
      content: `
        <p>The <strong>CIA Triad</strong> is the foundational model of information security:</p>
        <ul>
          <li><strong>Confidentiality:</strong> Ensuring data is accessible only to authorized individuals (e.g., AES encryption, access controls).</li>
          <li><strong>Integrity:</strong> Safeguarding accuracy and completeness of data (e.g., SHA-256 hashing, digital signatures).</li>
          <li><strong>Availability:</strong> Ensuring systems and data are accessible when needed (e.g., backups, redundancy, DDoS protection).</li>
        </ul>
        <p><strong>AAA Framework:</strong> <em>Authentication</em> (verifying identity), <em>Authorization</em> (defining permissions), and <em>Accounting</em> (logging activity).</p>
      `
    },
    {
      id: "mod-3",
      title: "Module 3: Threats, Vulnerabilities & Risks",
      summary: "Understanding the relationship between threats, vulnerabilities, exploits, and risk.",
      content: `
        <p>Security professionals distinguish between three core terms:</p>
        <ul>
          <li><strong>Vulnerability:</strong> A weakness in a system or software (e.g., unpatched server, weak password).</li>
          <li><strong>Threat:</strong> Any potential danger that can exploit a vulnerability (e.g., malware, attacker, natural disaster).</li>
          <li><strong>Risk:</strong> The likelihood of a threat exploiting a vulnerability and the resulting impact.</li>
          <li><strong>Phishing:</strong> A social engineering attack that tricks users into clicking malicious links via fake emails.</li>
          <li><strong>Ransomware:</strong> Malware that encrypts a victim's files and demands payment for the decryption key.</li>
        </ul>
      `
    },
    {
      id: "mod-4",
      title: "Module 4: Network Security",
      summary: "Firewalls, VPNs, IDS/IPS, and securing data in transit.",
      content: `
        <p>Network security protects the usability and integrity of your network and data:</p>
        <ul>
          <li><strong>Firewalls:</strong> Filter incoming and outgoing traffic based on predefined security rules.</li>
          <li><strong>VPN (Virtual Private Network):</strong> Encrypts internet traffic and masks IP addresses over untrusted networks.</li>
          <li><strong>IDS/IPS:</strong> Intrusion Detection and Prevention Systems monitor network traffic for suspicious activity.</li>
        </ul>
      `
    },
    {
      id: "mod-5",
      title: "Module 5: Information Security",
      summary: "Symmetric vs Asymmetric encryption, hashing, and data protection.",
      content: `
        <p>Cryptography secures information by transforming readable plaintext into unreadable ciphertext:</p>
        <ul>
          <li><strong>Symmetric Encryption:</strong> Same key for encryption and decryption (e.g., AES-256).</li>
          <li><strong>Asymmetric Encryption:</strong> Public key encrypts, Private key decrypts (e.g., RSA, ECC).</li>
          <li><strong>Hashing:</strong> One-way mathematical function producing a fixed-size digest (e.g., SHA-256) for integrity verification.</li>
        </ul>
      `
    },
    {
      id: "mod-6",
      title: "Module 6: Web Security Basics",
      summary: "OWASP Top 10, SQL Injection, XSS, and HTTPS.",
      content: `
        <p>Web applications are prime targets for attackers. Common vulnerabilities include:</p>
        <ul>
          <li><strong>SQL Injection (SQLi):</strong> Injecting malicious SQL queries into input fields to manipulate databases.</li>
          <li><strong>Cross-Site Scripting (XSS):</strong> Injecting malicious JavaScript into trusted websites.</li>
          <li><strong>Defense:</strong> Input validation, parameterized queries, Content Security Policy (CSP), and <strong>HTTPS</strong> (which encrypts web traffic using TLS/SSL on Port 443).</li>
        </ul>
      `
    },
    {
      id: "mod-7",
      title: "Module 7: Digital Privacy",
      summary: "Password management, MFA, and protecting your digital footprint.",
      content: `
        <p>Good digital hygiene drastically reduces your attack surface:</p>
        <ul>
          <li>Use a <strong>Password Manager</strong> with unique, 14+ character passwords for every account.</li>
          <li>Enable <strong>Multi-Factor Authentication (MFA)</strong>—prefer authenticator apps or hardware keys.</li>
          <li>Keep operating systems, browsers, and applications updated.</li>
        </ul>
      `
    }
  ],

  threats: [
    {
      id: "malware",
      name: "Malware",
      severity: "High",
      short: "Malicious software designed to damage, disrupt, or gain unauthorized access.",
      definition: "Malware (malicious software) is an umbrella term for viruses, worms, trojans, and other harmful programs.",
      signs: ["Slow system performance", "Unexpected pop-ups or crashes", "Unknown programs running in Task Manager"],
      prevention: ["Use reputable antivirus/EDR", "Avoid pirated software", "Keep OS and apps updated"]
    },
    {
      id: "phishing",
      name: "Phishing",
      severity: "Critical",
      short: "Deceptive emails or messages tricking users into revealing sensitive data.",
      definition: "Phishing is a social engineering attack where attackers impersonate trusted entities to steal credentials or install malware.",
      signs: ["Urgent or threatening language", "Mismatched sender email domain", "Suspicious shortened or misspelled URLs"],
      prevention: ["Verify sender address carefully", "Never click unexpected login links", "Enable MFA on all accounts"]
    },
    {
      id: "ransomware",
      name: "Ransomware",
      severity: "Critical",
      short: "Malware that encrypts files and demands payment for the decryption key.",
      definition: "Ransomware locks victims out of their own data using strong encryption and demands cryptocurrency ransom.",
      signs: ["Files renamed with strange extensions", "Ransom note (.txt/.html) on desktop", "High disk/CPU activity"],
      prevention: ["Maintain offline 3-2-1 backups", "Never open suspicious email attachments", "Restrict macro execution"]
    },
    {
      id: "spyware",
      name: "Spyware",
      severity: "Medium",
      short: "Covert software that monitors user activity and steals data silently.",
      definition: "Spyware secretly records keystrokes (keyloggers), browsing history, and credentials without user consent.",
      signs: ["Battery draining unusually fast", "Unexplained network data usage", "Browser homepage changed"],
      prevention: ["Audit installed browser extensions", "Run regular anti-spyware scans", "Download apps only from official stores"]
    },
    {
      id: "trojan",
      name: "Trojan Horse",
      severity: "High",
      short: "Malicious program disguised as legitimate, useful software.",
      definition: "Unlike viruses, Trojans do not self-replicate; they trick users into installing them by pretending to be helpful tools.",
      signs: ["Antivirus disabled unexpectedly", "Unusual outbound network traffic", "Unknown background processes"],
      prevention: ["Verify software checksums/hashes", "Avoid cracked software", "Use application allowlisting"]
    },
    {
      id: "social-eng",
      name: "Social Engineering",
      severity: "High",
      short: "Manipulating human psychology rather than exploiting technical flaws.",
      definition: "Attackers exploit trust, fear, or curiosity (pretexting, baiting, tailgating) to bypass security controls.",
      signs: ["Requests to bypass standard verification", "Too-good-to-be-true offers", "Unsolicited IT support calls"],
      prevention: ["Follow strict verification protocols", "Conduct security awareness training", "Never share OTPs or passwords"]
    },
    {
      id: "ddos",
      name: "DDoS Attack",
      severity: "High",
      short: "Overwhelming a server with massive traffic to make it unavailable.",
      definition: "Distributed Denial of Service (DDoS) uses a botnet of compromised devices to flood a target's bandwidth or resources.",
      signs: ["Sudden traffic spike from similar IPs", "Website becomes unreachable", "Server CPU/bandwidth maxed out"],
      prevention: ["Use a CDN/DDoS protection", "Configure rate limiting", "Use load balancers"]
    },
    {
      id: "password-attacks",
      name: "Password Attacks",
      severity: "High",
      short: "Techniques like brute-force, dictionary, and credential stuffing to crack passwords.",
      definition: "Attackers use automated tools to guess passwords or reuse leaked credentials across multiple websites.",
      signs: ["Multiple failed login alerts", "Account lockouts", "Logins from unfamiliar locations"],
      prevention: ["Use unique, long passwords", "Enable Multi-Factor Authentication (MFA)", "Implement account lockout policies"]
    }
  ],

  osiLayers: [
    { num: 7, name: "Application Layer", pdu: "Data", protocols: "HTTP, HTTPS, DNS, FTP, SMTP, SSH", function: "Provides network services directly to end-user applications (browsers, email clients)." },
    { num: 6, name: "Presentation Layer", pdu: "Data", protocols: "SSL/TLS, JPEG, MPEG, ASCII", function: "Handles data translation, encryption/decryption, and compression." },
    { num: 5, name: "Session Layer", pdu: "Data", protocols: "NetBIOS, RPC, PPTP", function: "Establishes, manages, and terminates communication sessions between applications." },
    { num: 4, name: "Transport Layer", pdu: "Segments / Datagrams", protocols: "TCP, UDP", function: "Ensures reliable (TCP) or fast connectionless (UDP) end-to-end data delivery and port addressing." },
    { num: 3, name: "Network Layer", pdu: "Packets", protocols: "IP (IPv4/IPv6), ICMP, OSPF, BGP", function: "Handles logical addressing (IP addresses) and routing packets across different networks." },
    { num: 2, name: "Data Link Layer", pdu: "Frames", protocols: "Ethernet, MAC, ARP, PPP, Wi-Fi (802.11)", function: "Provides node-to-node data transfer, MAC addressing, and error detection on the local link." },
    { num: 1, name: "Physical Layer", pdu: "Bits", protocols: "Ethernet Cables, Fiber Optics, Radio Waves, Hubs", function: "Transmits raw binary bitstreams (1s and 0s) over physical media." }
  ],

  linuxCommands: [
    { cmd: "ls -la", category: "Files", desc: "List all files including hidden ones with detailed permissions." },
    { cmd: "cd /var/log", category: "Files", desc: "Change current directory to system logs folder." },
    { cmd: "cat /etc/passwd", category: "Files", desc: "Display user account information on the system." },
    { cmd: "grep -rn 'error' /var/log", category: "Files", desc: "Search recursively for 'error' in log files." },
    { cmd: "chmod 755 script.sh", category: "Permissions", desc: "Set rwxr-xr-x permissions on a script file." },
    { cmd: "chown user:group file.txt", category: "Permissions", desc: "Change owner and group of a file." },
    { cmd: "sudo apt update", category: "Permissions", desc: "Run package list update with superuser privileges." },
    { cmd: "ip a", category: "Network", desc: "Display all network interfaces and IP addresses." },
    { cmd: "ping -c 4 8.8.8.8", category: "Network", desc: "Send 4 ICMP echo requests to test connectivity." },
    { cmd: "ss -tulnp", category: "Network", desc: "Show active listening TCP/UDP ports and processes." },
    { cmd: "nmap -sV 192.168.1.1", category: "Network", desc: "Scan target host for open ports and service versions." },
    { cmd: "curl -I https://example.com", category: "Network", desc: "Fetch HTTP response headers from a URL." }
  ],

  resources: [
    { name: "Wireshark", category: "Network Analysis", logo: "https://cdn.simpleicons.org/wireshark/1679A7", desc: "Network protocol analyzer for capturing and inspecting packets in real time.", url: "https://www.wireshark.org/" },
    { name: "Nmap", category: "Network Scanning", logo: "https://nmap.org/images/sitelogo-nmap.svg", desc: "Open-source utility for network discovery, port scanning, and security auditing.", url: "https://nmap.org/" },
    { name: "VirtualBox", category: "Virtualization", logo: "https://cdn.simpleicons.org/virtualbox/183A61", desc: "Free hypervisor to safely run isolated virtual machines for cybersecurity labs.", url: "https://www.virtualbox.org/" },
    { name: "Kali Linux", category: "Security OS", logo: "https://cdn.simpleicons.org/kalilinux/557C94", desc: "Debian-based Linux distribution packed with penetration testing and forensics tools.", url: "https://www.kali.org/" },
    { name: "Cisco Packet Tracer", category: "Network Simulation", logo: "https://cdn.simpleicons.org/cisco/1BA0D7", desc: "Visual network simulation tool for practicing routing, switching, and topologies.", url: "https://www.netacad.com/courses/packet-tracer" },
    { name: "VirusTotal", category: "Threat Intelligence", logo: "https://cdn.simpleicons.org/virustotal/394EFF", desc: "Online service that analyzes suspicious files and URLs using 70+ antivirus engines.", url: "https://www.virustotal.com/" }
  ]
};
