window.CYBERX_MODULES = window.CYBERX_MODULES || {};
window.CYBERX_MODULES[5] = {
  num: 5,
  file: "module-05.html",
  title: "Information Security",
  description: "Explore symmetric and asymmetric encryption, cryptographic hashing, and digital signatures.",
  difficulty: "Intermediate",
  time: "30 mins",
  objectives: [
    "Compare Symmetric and Asymmetric encryption.",
    "Understand how Hashing verifies data integrity.",
    "Explain Digital Signatures."
  ],
  topics: [
    {
      title: "5.1 Symmetric vs Asymmetric Encryption",
      explanation: "Symmetric encryption (e.g., AES-256) uses the same key for both encryption and decryption—it is fast and used for bulk data. Asymmetric encryption (e.g., RSA, ECC) uses a Public Key to encrypt and a Private Key to decrypt.",
      example: "HTTPS uses asymmetric encryption to safely exchange a symmetric session key, then uses AES for fast data transfer.",
      note: "Never share your Private Key with anyone."
    },
    {
      title: "5.2 Hashing & Digital Signatures",
      explanation: "Hashing (e.g., SHA-256) is a one-way mathematical function that produces a fixed-size digest to verify integrity. A Digital Signature uses a sender's Private Key to prove authenticity and integrity.",
      example: "Verifying a downloaded ISO file's SHA-256 checksum to ensure it was not tampered with.",
      note: "Hashing is one-way—you cannot decrypt a hash back into the original text."
    }
  ],
  summary: "Cryptography protects confidentiality with encryption and guarantees integrity and authenticity with hashing and digital signatures.",
  mcqs: [
    { q: "Which encryption uses the SAME key for encryption and decryption?", opts: ["Asymmetric", "Symmetric", "Hashing", "Encoding"], ans: 1, exp: "Symmetric encryption uses one shared key." },
    { q: "Which is a widely used Symmetric encryption algorithm?", opts: ["AES-256", "RSA", "SHA-256", "MD5"], ans: 0, exp: "AES-256 is the standard symmetric encryption algorithm." },
    { q: "In Asymmetric encryption, which key is kept secret?", opts: ["Public Key", "Private Key", "Session ID", "IP Address"], ans: 1, exp: "The Private Key must always remain secret." },
    { q: "Which is an example of Asymmetric encryption?", opts: ["RSA", "AES", "SHA-256", "XOR"], ans: 0, exp: "RSA is a classic asymmetric algorithm." },
    { q: "What is Hashing primarily used for?", opts: ["Verifying data integrity", "Compressing videos", "Assigning IPs", "Speeding up Wi-Fi"], ans: 0, exp: "Hashing produces a unique digest to detect any data tampering." },
    { q: "Can you decrypt a SHA-256 hash back to plaintext?", opts: ["Yes, easily", "No, hashing is one-way", "Only with a firewall", "Only on Linux"], ans: 1, exp: "Hashing is a one-way mathematical function." },
    { q: "What does a Digital Signature prove?", opts: ["Authenticity and integrity", "Fast internet speed", "Free storage", "Anonymous browsing"], ans: 0, exp: "Digital signatures prove who sent the data and that it wasn't altered." },
    { q: "What is Plaintext?", opts: ["Readable unencrypted data", "Scrambled ciphertext", "A hash digest", "A firewall rule"], ans: 0, exp: "Plaintext is readable data before encryption." },
    { q: "What is Ciphertext?", opts: ["Unreadable encrypted data", "A plain text file", "A password manager", "A network cable"], ans: 0, exp: "Ciphertext is the scrambled output of encryption." },
    { q: "Why does HTTPS use both asymmetric and symmetric encryption?", opts: ["Asymmetric exchanges keys safely; symmetric encrypts bulk data fast", "To slow down browsers", "Because HTTP is deprecated", "To disable TLS"], ans: 0, exp: "Hybrid encryption combines the security of asymmetric key exchange with symmetric speed." }
  ]
};
