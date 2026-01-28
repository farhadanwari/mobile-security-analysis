<div align="center">

<!-- University and Program Logos -->
<table>
<tr>
<td align="center" width="50%">
<a href="https://www.uni.lu/" target="_blank">
<img src="https://raw.githubusercontent.com/farhadanwari/ai-security-metrics-project/main/visuals/University-of-Luxembourg-logo.png" alt="University of Luxembourg" width="280"/>
</a>
</td>
<td align="center" width="50%">
<img src="https://raw.githubusercontent.com/farhadanwari/ai-security-metrics-project/main/visuals/logo-cyberus-master.png" alt="CYBERUS Master" width="280"/>
</td>
</tr>
</table>

<br>

# Malware Analysis & Security Research Project

### Android Remote Access Trojan (RAT) with Ransomware Capabilities
**Educational Security Research Project**

**[University of Luxembourg](https://www.uni.lu/)** | **CYBERUS Erasmus Mundus Joint Master's Program**  
*(Cybersecurity specializing in Software Security)*

**Course:** Security of Mobile Computing  
**Semester:** 3rd Semester, Academic Year 2025-2026

---

### DISCLAIMER

**This repository contains educational and research material about malware analysis and cybersecurity.** 

- **No functional malware is included** — Code is for analysis and educational purposes only
- **Research context** — This project demonstrates malware analysis techniques as part of academic coursework
- **Not for deployment** — Do not attempt to compile, deploy, or use this code maliciously
- **University IP** — Developed as academic coursework at the University of Luxembourg

**Unauthorized access to computer systems is illegal.** This material is provided solely for educational purposes to understand cybersecurity threats and defenses.

---

### Authors & Contributors

<table align="center">
<tr>
<td align="center">
<a href="https://github.com/farhadanwari">
<img src="https://github.com/farhadanwari.png" width="70px;" alt="Farhad Anwari"/><br>
<sub><b>Farhad Anwari</b></sub><br>
<sub>Malware Integration & Core Payloads</sub>
</a><br>
<a href="https://www.linkedin.com/in/farhadanwari/">LinkedIn</a>
</td>
<td align="center">
<a href="https://github.com/Azamat0174">
<img src="https://github.com/Azamat0174.png" width="70px;" alt="Azamat Shirinshoev"/><br>
<sub><b>Azamat Shirinshoev</b></sub><br>
<sub>App Architecture & ProGuard</sub>
</a><br>
<a href="https://www.linkedin.com/in/azamat-shirinshoev/">LinkedIn</a>
</td>
<td align="center">
<a href="https://github.com/askazimov">
<img src="https://github.com/askazimov.png" width="70px;" alt="Aslan Kazimov"/><br>
<sub><b>Aslan Kazimov</b></sub><br>
<sub>Payload Obfuscation & Native Library</sub>
</a><br>
<a href="https://www.linkedin.com/in/aslan-kazimov-986740212/">LinkedIn</a>
</td>
<td align="center">
<a href="https://github.com/Wh02m1">
<img src="https://github.com/Wh02m1.png" width="70px;" alt="Abdelrahman Yousef"/><br>
<sub><b>Abdelrahman Yousef</b></sub><br>
<sub>C2 Server & API Infrastructure</sub>
</a><br>
<a href="https://www.linkedin.com/in/b0d4/">LinkedIn</a>
</td>
<td align="center">
<a href="https://github.com/N-Maronic">
<img src="https://github.com/N-Maronic.png" width="70px;" alt="Naomi Maronic"/><br>
<sub><b>Naomi Maronic</b></sub><br>
<sub>Environment Detection & TurboModules</sub>
</a><br>
<a href="https://www.linkedin.com/in/naomi-maronic/">LinkedIn</a>
</td>
</tr>
</table>

---

### Course Information

**Professor:** [Jordan Samhi](https://www.uni.lu/snt-en/people/jordan-samhi/)  
**Research Group:** [TruX - Trusted Execution Environments](https://www.uni.lu/snt-en/research-groups/TruX/)  
**Institution:** [University of Luxembourg](https://www.uni.lu/)  
**Program:** [CYBERUS Erasmus Mundus Joint Master](https://master-cyberus.eu/)

---

</div>

## Overview

This project is an **educational security research project** in malware analysis and mobile security. Developed as coursework for the "Security of Mobile Computing" class, it demonstrates:

- **Malware Architecture Patterns** - How modern RATs are structured
- **Data Exfiltration Techniques** - Contact/SMS/call log theft mechanisms  
- **Ransomware Implementation** - File encryption and ransom delivery
- **Evasion & Obfuscation** - Dynamic code loading and anti-analysis techniques
- **C&C Communication** - Network-based command and control protocols
- **Android Security Analysis** - Permission abuse, native code integration

**Learning Objective:** Understand mobile malware capabilities to better detect, analyze, and defend against such threats.

---

## Key Features

### Attack Vectors Implemented

1. **Data Theft Module**
   - Contacts and SMS message extraction
   - Call history harvesting
   - Sensitive data exfiltration to C&C server

2. **Ransomware Engine**
   - AES-256 file encryption (ECB mode)
   - Selective file targeting (media, documents, app data)
   - Ransom note generation
   - Encryption key transmission to attacker

3. **System Discovery**
   - Device fingerprinting and telemetry collection
   - Battery and storage status monitoring
   - Installed applications enumeration
   - Network and security information gathering

4. **Idle Detection & Attack Timing**
   - Optimal attack window detection
   - Device usage pattern analysis
   - Timing-based payload execution

5. **Obfuscation & Evasion**
   - Native library obfuscation (libimgproc.so with disguised function names)
   - XOR-based encryption for payload hiding
   - Smali code hiding in legitimate-looking packages
   - Dynamic class loading via InMemoryDexClassLoader
   - ProGuard optimization and minification

---

## Project Structure

```
Hey/
├── README.md                          # This file
├── LICENSE                            # Educational use + disclaimer
├── CREDITS.md                         # Attribution and contributors
│
├── android/                           # Android/React Native App
│   ├── app/src/main/java/com/anonymous/Hey/
│   │   ├── UserDataModule.java        # Contact/SMS theft
│   │   ├── FileProcessorModule.java   # Ransomware controller
│   │   ├── FileProcessorService.java  # Encryption engine
│   │   ├── SystemDiscovery.java       # Device fingerprinting
│   │   ├── IdleDetectionModule.java   # Timing optimization
│   │   ├── SystemDataService.java     # Data exfiltration
│   │   ├── CryptoHelper.java          # Cryptographic functions
│   │   └── [Other modules...]
│   │
│   └── app/src/main/res/
│       └── network_security_config.xml # C&C server config
│
├── app/                               # React Native Frontend
│   ├── (tabs)/
│   │   ├── index.tsx                  # Game UI & game logic
│   │   ├── profile.tsx                # Profile management
│   │   └── idle.tsx                   # Idle detection
│   └── [Other components...]
│
├── internal_modules/                  # Native extensions
│   └── react-native-sms/             # SMS permission handling
│
└── scripts/                           # Utility scripts

```

---

## Technical Deep Dive

### Architecture Overview

```
┌──────────────────────────────────────┐
│    React Native Frontend (TSX)       │
│   - Legitimate game appearance       │
│   - Hidden malicious triggers        │
└────────────────┬─────────────────────┘
                 │
                 ▼
┌──────────────────────────────────────┐
│    Native Bridge (NativeModules)     │
└────────────────┬─────────────────────┘
                 │
                 ▼
┌──────────────────────────────────────┐
│    Java Native Modules               │
│   - Data extraction                  │
│   - File encryption                  │
│   - System discovery                 │
│   - Attack timing                    │
└────────────────┬─────────────────────┘
                 │
                 ▼
┌──────────────────────────────────────┐
│    C&C Server (Remote)               │
│    [REDACTED_C2_SERVER]:5000         │
└──────────────────────────────────────┘
```

### Data Exfiltration Flow

1. **Permission Escalation** - Requests `READ_CONTACTS`, `READ_SMS`, `READ_CALL_LOG` permissions
2. **Data Collection** - Extracts sensitive user information
3. **Encryption** - Encrypts payload with AES-256 session key
4. **Transmission** - Sends to C&C server over HTTP/HTTPS
5. **Server Acknowledgment** - Receives commands for next stage

### Ransomware Encryption Process

1. **Key Generation** - Creates per-session AES-256 encryption key
2. **File Scanning** - Identifies target files (media, documents, app data)
3. **Encryption** - Encrypts files in ECB mode (pedagogically insecure)
4. **Ransom Note** - Generates `RANSOMWARE_NOTICE.txt` with demands
5. **Key Exfiltration** - Sends encryption key to C&C for decryption leverage

---

## Attack Flow Timeline

### Phase 1: Installation & Deception
- App appears as legitimate memory card game
- Hides malicious functionality in native code
- Requests permissions incrementally to avoid detection

### Phase 2: Permission Acquisition
- Requests contacts access (Level 1)
- Requests file/media permissions (Level 2)
- Requests storage permissions (Level 3)

### Phase 3: Reconnaissance
- Gathers device information
- Analyzes usage patterns
- Determines optimal attack timing

### Phase 4: Data Exfiltration
- Steals contacts and SMS messages
- Extracts photos and documents
- Sends data to C&C server
- Waits for attacker commands

### Phase 5: Ransomware Deployment
- Identifies all accessible files
- Encrypts files with session key
- Writes ransom demand note
- Sends encryption report to attacker

---

## Security Analysis

### Evasion Techniques Demonstrated

| Technique | Implementation | Detection Method |
|-----------|-----------------|-----------------|
| **Dynamic Code Loading** | XOR-encrypted payload loaded via InMemoryDexClassLoader | Hook native library calls, monitor class loading |
| **Native Library Obfuscation** | libimgproc.so with disguised names (getFinalImage, getImageName) | Static analysis of .so files |
| **Smali Code Hiding** | Payload hidden in com.facebook.common.time package | Decompile APK and inspect all packages |
| **String Obfuscation** | API endpoints encrypted in memory | Analyze stack traces |
| **ProGuard Minification** | Method/class name stripping | Symbolic analysis tools |
| **Timing Attacks** | Idle detection with anti-analysis sleep timing | Behavioral analysis |
| **Permission Obfuscation** | Gradual permission requests across levels | Manifest analysis |

### Cryptographic Implementation

**Encryption Method:** AES-256-ECB (educational, intentionally weak)
- Mode: ECB (deterministic, reveals patterns)
- Key Size: 256 bits
- Key Generation: `SecureRandom`
- Padding: PKCS5

**Why ECB is demonstrated:**
- Educational purposes - shows insecure patterns
- Easier to implement than CBC/GCM
- Illustrates the importance of proper padding and modes

---

## Network Communication

### C&C Server Endpoints

| Endpoint | Method | Purpose | Data |
|----------|--------|---------|------|
| `/user-data` | POST | Contact/SMS theft | Encrypted contacts + messages |
| `/device-report` | POST | Ransomware status | File count + encryption key |
| `/idle` | POST | Idle detection report | Device status + battery |
| `/Discovery-data` | POST | System information | Device fingerprint |
| `/upload-data` | POST | Profile data exfiltration | Stolen user information |
| `/get-images` | POST | Game images + commands | C&C commands embedded |
| `/level-complete` | POST | Game progression tracking | User behavior |

**Protocol:** Unencrypted HTTP with Base64 encoding (for educational clarity)

---

## Indicators of Compromise (IoCs)

### Network Indicators
- Cleartext HTTP traffic to `[REDACTED_C2_SERVER]:5000`
- Unusual POST requests to non-standard ports
- Large data exfiltration to single IP

### File System Indicators
- `RANSOMWARE_NOTICE.txt` in `/Documents/`
- `.processed` extensions on encrypted files
- `.encrypted` file extensions

### Process Indicators
- Native module execution from React Native bridge
- Permissions beyond app requirements
- Unusual FileProcessor service activity

### Behavioral Indicators
- Rapid permission requests across game levels
- Network activity during idle periods
- File access to personal data directories

---

## Defensive Measures

### Detection Strategies

1. **Static Analysis**
   - Scan for known malware signatures
   - Check for suspicious native libraries
   - Analyze permission manifests

2. **Dynamic Analysis**
   - Monitor network traffic
   - Track file system access
   - Log permission requests
   - Analyze behavioral patterns

3. **Runtime Protection**
   - App permission enforcement
   - Network traffic inspection
   - File access sandboxing
   - User notification systems

### Mitigation Steps

1. **Immediate Actions**
   - Disconnect device from network
   - Isolate affected device
   - Preserve evidence for analysis

2. **Recovery**
   - Factory reset if files are encrypted
   - Restore from backup (pre-infection)
   - Reinstall clean OS

3. **Prevention**
   - Install security updates
   - Use Android security patches
   - Enable Google Play Protect
   - Monitor installed apps
   - Block C&C server IPs

---

## Building & Deployment (Educational Context)

⚠️ **DO NOT DEPLOY** - This is analysis material only.

To analyze this codebase:

```bash
# Clone and examine code structure
git clone https://github.com/farhadanwari/mobile-security-analysis.git
cd mobile-security-analysis

# Install dependencies (optional, for code review)
npm install

# Review the malware structure
# - Examine android/app/src/main/java/com/anonymous/Hey/
# - Analyze React Native components in app/(tabs)/
# - Inspect network configuration
```

### Code Review Focus Areas

1. **Permission Abuse Patterns** - How permissions are requested and used
2. **Native Code Integration** - JNI bridges and native modules
3. **Encryption Implementation** - Cryptographic functions and key management
4. **Command & Control** - Network protocols and data transmission
5. **Obfuscation Techniques** - Code hiding and anti-analysis methods

---

## Testing & Analysis Results

### Threat Level Assessment

| Component | Risk | Impact |
|-----------|------|--------|
| **Data Theft** | CRITICAL | Exposes contacts, SMS, photos, documents |
| **Ransomware** | CRITICAL | Encrypts personal files with no recovery |
| **System Discovery** | HIGH | Full device fingerprinting for targeted attacks |
| **Evasion** | HIGH | Difficult to detect through standard means |
| **C&C Communication** | CRITICAL | Remote command execution capability |

### Academic Outcomes

- Implemented multi-stage attack chain  
- Demonstrated data exfiltration techniques  
- Implemented working ransomware encryption  
- Achieved system-level permissions through social engineering  
- Implemented post-compilation obfuscation with native libraries  
- Built C2 communication infrastructure  

---

## Educational Value

This project demonstrates:

1. **Attack Complexity** - How sophisticated mobile malware is constructed
2. **Defense Gaps** - Android security limitations and bypass techniques  
3. **System Interaction** - Low-level system APIs and their security implications
4. **Cryptography** - Practical (and impractical) encryption implementations
5. **Network Protocols** - C&C communication patterns and detection challenges

---

## Contributing & Academic Integrity

This is an academic project completed for coursework. While the code is published for research and educational analysis:

- **Modifications** should maintain educational integrity
- **Derivatives** must include attribution and disclaimers
- **Malicious use** is strictly prohibited
- **Responsible disclosure** should be followed for vulnerabilities

---

## Documentation & References

- [Android Security & Privacy](https://developer.android.com/privacy-and-security)
- [OWASP Mobile Security Testing Guide](https://owasp.org/www-project-mobile-security-testing-guide/)
- [Android Malware Analysis Techniques](https://www.infosecmatter.com/android-malware-analysis/)
- [Ransomware Understanding & Defense](https://www.cisa.gov/ransomware)

---

## License & Attribution

### License Terms

**Educational Use License with Security Disclaimer**

This work is provided for educational and research purposes only.

**Requirements for Use:**
- Attribution to University of Luxembourg and all contributors
- Course name (Security of Mobile Computing)
- Clear disclaimer about non-malicious intent
- Cannot be used for actual attacks or malicious purposes

**Restrictions:**
- No commercial use without explicit permission
- No deployment as functional malware
- No removal of educational disclaimers
- No misrepresentation of origins

See [LICENSE](LICENSE) for complete terms.

### University Attribution

**University of Luxembourg**  
- [Main Website](https://www.uni.lu/)
- [SNT Department](https://www.uni.lu/snt-en/)
- [Program: CYBERUS Master](https://master-cyberus.eu/)

**Course & Faculty**
- Course: Security of Mobile Computing
- Semester: 3rd Semester, 2025-2026
- Professor: [Jordan Samhi](https://www.uni.lu/snt-en/people/jordan-samhi/)
- Research Group: [TruX](https://www.uni.lu/snt-en/research-groups/TruX/)

---

## Support & Further Information

### For Academic Questions
- Contact course instructor: Jordan Samhi
- University of Luxembourg SNT Department
- TruX Research Group

### For Security Research Questions
- Consult OWASP Mobile Security Testing Guide
- Review academic papers on malware analysis
- Contact cybersecurity professionals

### For Bug Reports
Open issues with:
- Clear description of analysis findings
- Educational context
- No instructions for malicious deployment

---

<div align="center">

**University of Luxembourg | CYBERUS Master | Security of Mobile Computing**

*Developed for educational and research purposes*

---

**Last Updated:** January 2026

**This is educational material. Do not deploy maliciously.**

</div>
