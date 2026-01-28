# Attribution & Credits

## Academic Institution

**[University of Luxembourg](https://www.uni.lu/)**  
- Department: [SNT - Security & Trust](https://www.uni.lu/snt-en/)
- Location: Esch-sur-Alzette, Luxembourg

**[CYBERUS Erasmus Mundus Joint Master Program](https://master-cyberus.eu/)**  
- Full Name: Erasmus Mundus Joint Master in Cybersecurity specializing in Software Security
- Focus Area: Mobile Security & Advanced Threat Analysis
- Graduation: 2026

---

## Course Information

**Course Title:** Security of Mobile Computing  
**Academic Year:** 2025-2026  
**Semester:** 3rd Semester

---

## Faculty & Advisors

### Course Instructor

**[Prof. Jordan Samhi](https://www.uni.lu/snt-en/people/jordan-samhi/)**
- Title: Professor, Security of Mobile Systems
- Department: SNT (Security & Trust)
- Research Group: [TruX (Trusted Execution Environments)](https://www.uni.lu/snt-en/research-groups/TruX/)
- **LinkedIn:** [jordan-samhi](https://www.linkedin.com/in/jordan-samhi/)
- **GitHub:** [JordanSamhi](https://github.com/JordanSamhi)
- **Email:** jordan.samhi@uni.lu
- **University Profile:** https://www.uni.lu/snt-en/people/jordan-samhi/

---

## Project Team

### Core Contributors

#### 1. **Farhad Anwari** - Malware Integration Lead
- **Role:** Core Payload Development & Malware Integration
- **Key Contributions:**
  - Integrated malicious payloads into the React Native application
  - Developed SystemDiscovery module for device fingerprinting
  - Implemented IdleDetectionModule for optimal attack timing
  - Coordinated payload delivery mechanisms with frontend triggers
  - Branch: `malware-integration`
- **GitHub:** [farhadanwari](https://github.com/farhadanwari)
- **LinkedIn:** [farhadanwari](https://www.linkedin.com/in/farhadanwari/)
- **University:** University of Luxembourg, CYBERUS Master Program

#### 2. **Azamat Shirinshoev** - Application Architecture Lead
- **Role:** React Native Application Architecture & ProGuard Configuration
- **Key Contributions:**
  - Built the complete React Native application structure
  - Developed the memory card game UI as a disguise layer
  - Integrated native modules with JavaScript frontend
  - Configured ProGuard optimization and minification
  - Implemented clipboard monitoring and network callbacks
  - Branch Lead: `master`, `Clean-Pre-Production`
- **GitHub:** [Azamat0174](https://github.com/Azamat0174)
- **LinkedIn:** [azamat-shirinshoev](https://www.linkedin.com/in/azamat-shirinshoev/)
- **University:** University of Luxembourg, CYBERUS Master Program

#### 3. **Aslan Kazimov** - Payload Obfuscation Specialist
- **Role:** Post-Compilation Obfuscation & Native Library Development
- **Key Contributions:**
  - Developed native library `libimgproc.so` with disguised function names (`getFinalImage`, `getImageName`)
  - Implemented XOR-based encryption for payload obfuscation
  - Created smali code hiding in `com.facebook.common.time` package
  - Built dynamic class loading via `InMemoryDexClassLoader`
  - Implemented anti-analysis timing techniques with delayed execution
  - Used apktool for post-compilation APK manipulation
- **GitHub:** [askazimov](https://github.com/askazimov)
- **LinkedIn:** [aslan-kazimov-986740212](https://www.linkedin.com/in/aslan-kazimov-986740212/)
- **University:** University of Luxembourg, CYBERUS Master Program

#### 4. **Abdelrahman Yousef** - C2 Infrastructure Lead
- **Role:** Command & Control Server Development & API Design
- **Key Contributions:**
  - Designed and built the C2 server infrastructure
  - Implemented API endpoints for data exfiltration
  - Developed network communication protocols
  - Integrated ransomware reporting mechanisms
  - Created webhook-based command dispatch system
  - Wrote comprehensive project documentation
  - Branches: `C2-Server`, `API`
- **GitHub:** [Wh02m1](https://github.com/Wh02m1)
- **LinkedIn:** [b0d4](https://www.linkedin.com/in/b0d4/)
- **University:** University of Luxembourg, CYBERUS Master Program

#### 5. **Naomi Maronic** - Environment Detection & TurboModules
- **Role:** Environment Detection & Native Module Integration
- **Key Contributions:**
  - Developed environment detection and permission checking systems
  - Implemented TurboModules for native functionality
  - Built SMS sender module for data exfiltration
  - Integrated native libraries with React Native
  - Implemented conditional code execution based on environment
  - Branches: `check-env`, `malicious-node_module`
- **GitHub:** [N-Maronic](https://github.com/N-Maronic)
- **LinkedIn:** [naomi-maronic](https://www.linkedin.com/in/naomi-maronic/)
- **University:** University of Luxembourg, CYBERUS Master Program

---

## Research Group Affiliation

### TruX (Trusted Execution Environments)
- **Lead:** [Prof. Kévin Huguenin](https://www.uni.lu/snt-en/people/kevin-huguenin/)
- **Website:** https://www.uni.lu/snt-en/research-groups/TruX/
- **Focus Areas:**
  - Trusted Execution Environment Security
  - Mobile Platform Security
  - Threat Modeling and Analysis
  - Secure Software Development

---

## Related Course Work

**Previous Semester (Semester 2, 2025):**
- Similar security analysis project completed
- Advanced threat modeling techniques
- Mobile application reverse engineering
- Dynamic analysis and instrumentation

---

## Technology & Tools Used

### Development Stack
- **Frontend:** React Native, TypeScript, Expo
- **Backend (Simulated):** Node.js, Express.js
- **Mobile:** Android SDK, Java/Kotlin
- **Security:** ProGuard, Dex Encryption
- **Build Tools:** Gradle, npm, expo-cli

### Analysis & Development Tools
- Android Studio
- Frida (Dynamic instrumentation)
- apktool (APK decompilation and repackaging)
- drozer (Android security assessment)
- mitmproxy (Network analysis)
- smali/baksmali (Dalvik bytecode manipulation)

---

## Ethical & Legal Considerations

This project is developed under the supervision of the University of Luxembourg as part of formal academic coursework. 

**Ethical Guidelines Followed:**
- No actual deployment to real devices
- Laboratory environment only
- Supervisor approval and oversight
- Educational purpose with clear disclaimers
- Responsible disclosure practices

**Legal Disclaimer:**
This work is provided for **educational purposes only**. Unauthorized access to computer systems is illegal. Users of this code are responsible for ensuring their actions comply with all applicable laws and regulations.

---

## Licensing

This project is licensed under a custom educational license with security research disclaimers. See [LICENSE](LICENSE) for complete terms.

**Key Points:**
- Attribution required for all uses
- Educational use with proper disclaimers only
- No commercial deployment
- University acknowledgment mandatory
- Professor and institution credits must be preserved

---

## Publication & Attribution Guidelines

For anyone using, citing, or building upon this work:

### Required Attribution
```
Original Work: 
- Farhad Anwari, Azamat Shirinshoev, Aslan Kazimov, Abdelrahman Yousef, Naomi Maronic
- Course: Security of Mobile Computing
- Instructor: Prof. Jordan Samhi
- Institution: University of Luxembourg, CYBERUS Master Program
- Year: 2025-2026
```

### Recommended Citation Format
```bibtex
@misc{anwari2026malwareanalysis,
  author = {Anwari, Farhad and Shirinshoev, Azamat and Kazimov, Aslan and Yousef, Abdelrahman and Maronic, Naomi},
  title = {Malware Analysis \& Security Research: Android Remote Access Trojan with Ransomware Capabilities},
  school = {University of Luxembourg, CYBERUS Master Program},
  year = {2026},
  url = {https://github.com/farhadanwari/mobile-security-analysis},
  note = {Course: Security of Mobile Computing, Instructor: Prof. Jordan Samhi}
}
```

---

## Acknowledgments

- **University of Luxembourg** for providing the academic infrastructure and guidance
- **Prof. Jordan Samhi** for course direction and security research mentorship
- **TruX Research Group** for research facilities and collaboration
- **CYBERUS Program** for integrated cybersecurity education
- All team members for their dedicated contributions to this research project

---

## Contact Information

### For Academic Inquiries
- **Course Instructor:** Prof. Jordan Samhi (jordan.samhi@uni.lu)
- **Institution:** University of Luxembourg
- **Department:** SNT - Security & Trust
- **Website:** https://www.uni.lu/snt-en/

### For Project-Specific Questions
Contact any team member via their GitHub or LinkedIn profiles listed above.

---

## Related Repositories & Branches

| Branch | Contributor | Description |
|--------|-------------|-------------|
| `master` | Azamat Shirinshoev | Main development branch |
| `Clean-Pre-Production` | Azamat Shirinshoev | Production-ready codebase |
| `malware-integration` | Farhad Anwari | Core payload implementations |
| `C2-Server` | Abdelrahman Yousef | Command & Control server |
| `API` | Abdelrahman Yousef | API endpoint specifications |
| `check-env` | Naomi Maronic | Environment detection modules |
| `malicious-node_module` | Naomi Maronic | Native module integration |

**Note:** Aslan Kazimov's contributions (native library obfuscation, smali manipulation, dynamic class loading) were performed at the APK post-compilation level using tools like apktool and are not reflected in source code commits.

---

**Last Updated:** January 28, 2026  
**License:** Educational Use with Security Disclaimer  
**Status:** Public Release for Academic & Research Purposes
