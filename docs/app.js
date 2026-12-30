
'use strict';
const DATA={
 "short": [
  [
   "OSI and TCP/IP",
   "Draw both stacks from memory. Place five protocols in their correct layers and explain how a request travels.",
   "TCP and IP",
   "Planned",
   "",
   "",
   "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/"
  ],
  [
   "IP addressing and CIDR",
   "Solve 15 subnetting problems. Check network, broadcast and usable addresses. Compare private IPv4 and IPv6.",
   "TCP and IP",
   "Planned",
   "",
   "",
   "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/"
  ],
  [
   "TCP, UDP, ARP and ICMP",
   "Annotate a permitted sample capture. Label a handshake, a datagram and two control messages.",
   "Wireshark guide",
   "Planned",
   "",
   "",
   "https://www.wireshark.org/docs/wsug_html_chunked/"
  ],
  [
   "DNS, DHCP and NAT",
   "Draw the path from address assignment to DNS resolution. Explain where translation happens.",
   "Cloudflare DNS",
   "Planned",
   "",
   "",
   "https://www.cloudflare.com/learning/dns/what-is-dns/"
  ],
  [
   "Routing and VLANs",
   "Design a small office network on paper or Packet Tracer. Mark gateway, VLANs and remote access.",
   "TCP and IP",
   "Planned",
   "",
   "",
   "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/"
  ],
  [
   "Proxy, firewall and VPN",
   "Review your own normal browsing traffic. Explain the different decisions made by each control.",
   "Wireshark guide",
   "Planned",
   "",
   "",
   "https://www.wireshark.org/docs/wsug_html_chunked/"
  ],
  [
   "Network review",
   "Explain a browser request aloud without notes. Save a cheat sheet, a network map and a short capture report.",
   "TLS overview",
   "Planned",
   "",
   "",
   "https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/"
  ],
  [
   "Linux filesystem",
   "Map /etc, /var, /proc, /usr and /opt on Debian. Write two examples per directory.",
   "Debian handbook",
   "Planned",
   "",
   "",
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Users, groups and ACLs",
   "Create a disposable local directory. Compare ownership, group modes and effective access.",
   "Debian handbook",
   "Planned",
   "",
   "",
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Processes and services",
   "Compare two services, their processes, CPU and memory usage. Record one diagnostic clue.",
   "Debian handbook",
   "Planned",
   "",
   "",
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Pipes and regular expressions",
   "Extract dates, categories and counts from fictional logs. Verify totals by hand.",
   "journalctl manual",
   "Planned",
   "",
   "",
   "https://man7.org/linux/man-pages/man1/journalctl.1.html"
  ],
  [
   "System logs",
   "Trace a sample service failure from symptom to journal entry. Write one fix and how to verify it.",
   "journalctl manual",
   "Planned",
   "",
   "",
   "https://man7.org/linux/man-pages/man1/journalctl.1.html"
  ],
  [
   "Debian security",
   "Review updates, SSH settings, firewall state and scheduled jobs. Make a read-only checklist.",
   "Debian handbook",
   "Planned",
   "",
   "",
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Linux review",
   "Solve five scenarios covering access, disk, memory, logs and service status. Save a command reference.",
   "Debian handbook",
   "Planned",
   "",
   "",
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Python basics",
   "Complete ten short problems covering types, loops and conditions without generated answers.",
   "Python tutorial",
   "Planned",
   "",
   "",
   "https://docs.python.org/3/tutorial/"
  ],
  [
   "Functions and collections",
   "Build a student-record manager with fictional data. Test duplicate IDs and missing values.",
   "Python tutorial",
   "Planned",
   "",
   "",
   "https://docs.python.org/3/tutorial/"
  ],
  [
   "Files and exceptions",
   "Write a CSV-to-JSON converter. Check quoted fields, empty files and malformed rows.",
   "Python CSV",
   "Planned",
   "",
   "",
   "https://docs.python.org/3/library/csv.html"
  ],
  [
   "Regex and timestamps",
   "Extract event categories and dates from sample logs. Keep a separate count of rejected records.",
   "Python tutorial",
   "Planned",
   "",
   "",
   "https://docs.python.org/3/tutorial/"
  ],
  [
   "Modular CLI design",
   "Refactor a utility into modules. Add arguments, type hints, logging and a helpful error message.",
   "Python argparse",
   "Planned",
   "",
   "",
   "https://docs.python.org/3/library/argparse.html"
  ],
  [
   "Bash and Git",
   "Write a local resource report script. Commit it on a branch, inspect the diff and merge it.",
   "Pro Git",
   "Planned",
   "",
   "",
   "https://git-scm.com/book/en/v2"
  ],
  [
   "Testing and debugging",
   "Write ten tests across your utilities. Reproduce one failure, explain the cause and rerun the suite.",
   "pytest guide",
   "Planned",
   "",
   "",
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "HTML and CSS",
   "Create a responsive portfolio page. Include an introduction, two project summaries and contact links.",
   "MDN learn",
   "Planned",
   "",
   "",
   "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  ],
  [
   "JavaScript and DOM",
   "Add a form with input feedback. Try empty and valid values. Explain why the server must validate too.",
   "JavaScript",
   "Planned",
   "",
   "",
   "https://javascript.info/"
  ],
  [
   "HTTP messages",
   "Inspect a normal local request in DevTools. Label method, headers, body, status and response type.",
   "MDN HTTP",
   "Planned",
   "",
   "",
   "https://developer.mozilla.org/en-US/docs/Web/HTTP"
  ],
  [
   "Sessions and cookies",
   "Diagram sign-in, expiry and logout. Explain each cookie flag with a fictional example.",
   "MDN cookies",
   "Planned",
   "",
   "",
   "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
  ],
  [
   "SQL and SQLite",
   "Create two related tables with sample records. Run 15 queries using joins, filtering and aggregation.",
   "SQLBolt",
   "Planned",
   "",
   "",
   "https://sqlbolt.com/"
  ],
  [
   "Flask and REST",
   "Create a local JSON API to list and add sample records. Define response codes for bad input.",
   "Flask",
   "Planned",
   "",
   "",
   "https://flask.palletsprojects.com/"
  ],
  [
   "Connect the application",
   "Connect your page to the API. Demonstrate a success and an error. Document local setup.",
   "MDN HTTP",
   "Planned",
   "",
   "",
   "https://developer.mozilla.org/en-US/docs/Web/HTTP"
  ],
  [
   "OWASP risks",
   "Create a reference for ten web risks. Include impact, owner and one preventive control per risk.",
   "OWASP guides",
   "Planned",
   "",
   "",
   "https://cheatsheetseries.owasp.org/"
  ],
  [
   "Authorization",
   "Create a permission matrix for three roles. Define allowed and denied actions on your own app.",
   "Access control",
   "Planned",
   "",
   "",
   "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  ],
  [
   "SQL and XSS prevention",
   "Use bound database parameters and safe output encoding. Test harmless quotes and angle brackets.",
   "OWASP guides",
   "Planned",
   "",
   "",
   "https://cheatsheetseries.owasp.org/"
  ],
  [
   "Sessions, CSRF and CORS",
   "Write a control checklist for your app. Explain session expiry, origin boundaries and CSRF protection.",
   "MDN cookies",
   "Planned",
   "",
   "",
   "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
  ],
  [
   "SSRF and files",
   "Map trust boundaries for document handling and URL processing. Define allowed inputs and safe failure behavior.",
   "Threat modeling",
   "Planned",
   "",
   "",
   "https://owasp.org/www-community/Threat_Modeling"
  ],
  [
   "API access tests",
   "Add local authorization and input validation tests. Check expected allow and deny results.",
   "pytest guide",
   "Planned",
   "",
   "",
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "Defensive review",
   "Review your own app against the checklist. Document evidence, residual risks and known gaps.",
   "OWASP guides",
   "Planned",
   "",
   "",
   "https://cheatsheetseries.owasp.org/"
  ],
  [
   "Assessment scope",
   "Write scope, authorization, exclusions, test limits and reporting rules for your own app.",
   "OWASP reports",
   "Planned",
   "",
   "",
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Threat modeling",
   "Draw the Android converter's data flow. List assets, trust boundaries and three mitigations.",
   "Threat modeling",
   "Planned",
   "",
   "",
   "https://owasp.org/www-community/Threat_Modeling"
  ],
  [
   "CVE, CWE and CVSS",
   "Summarize five published security advisories. Distinguish the issue ID, weakness class and severity.",
   "NVD",
   "Planned",
   "",
   "",
   "https://nvd.nist.gov/"
  ],
  [
   "Evidence quality",
   "Build a finding template. Redact sample identifiers and keep original records private.",
   "OWASP reports",
   "Planned",
   "",
   "",
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Risk prioritization",
   "Create a risk register for your app. Explain likely impact, confidence, proposed fixes and owners.",
   "Threat modeling",
   "Planned",
   "",
   "",
   "https://owasp.org/www-community/Threat_Modeling"
  ],
  [
   "Write the report",
   "Combine scope, executive summary, methodology, findings, severity, impact, evidence, remediation, retest and limits.",
   "OWASP reports",
   "Planned",
   "",
   "",
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Client presentation",
   "Record a five-minute briefing. Explain one fix to a manager and a developer. Revise unclear wording.",
   "STAR method",
   "Planned",
   "",
   "",
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Windows architecture",
   "Use a Windows VM or Microsoft examples. Map users, services, registry, Defender and Event Viewer.",
   "Windows access",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control"
  ],
  [
   "NTFS permissions",
   "Model three accounts and a shared folder. Compare direct permissions, inherited permissions and groups.",
   "Windows access",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control"
  ],
  [
   "PowerShell",
   "Write five read-only scripts for local services, disk, files, processes and system information.",
   "PowerShell",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction"
  ],
  [
   "Windows event logs",
   "Annotate two sample events with account, event ID, host, timestamp, result and missing context.",
   "Windows 4624",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4624"
  ],
  [
   "Active Directory",
   "Draw a fictional domain with a forest, controller, organizational units, users and group memberships.",
   "AD basics",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"
  ],
  [
   "Kerberos, LDAP and GPO",
   "Explain authentication, directory lookups and policy application using your diagram.",
   "AD basics",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"
  ],
  [
   "Windows review",
   "Prepare a least-privilege checklist. Include one access mismatch, a correction and a verification step.",
   "Windows access",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control"
  ],
  [
   "SOC responsibilities",
   "Draw a workflow from data collection to closure. Identify analyst and escalation responsibilities.",
   "Wazuh concepts",
   "Planned",
   "",
   "",
   "https://documentation.wazuh.com/current/getting-started/architecture.html"
  ],
  [
   "SIEM and EDR",
   "Compare data sources, detections and blind spots. Explain how IDS, IPS and XDR fit.",
   "Wazuh concepts",
   "Planned",
   "",
   "",
   "https://documentation.wazuh.com/current/getting-started/architecture.html"
  ],
  [
   "Mini SOC architecture",
   "Plan a Wazuh lab for your 16 GB laptop. Use offline sample logs if the full stack is too heavy.",
   "Wazuh concepts",
   "Planned",
   "",
   "",
   "https://documentation.wazuh.com/current/getting-started/architecture.html"
  ],
  [
   "Linux log intake",
   "Collect permitted local events or create synthetic samples. Check timestamps and record counts.",
   "journalctl manual",
   "Planned",
   "",
   "",
   "https://man7.org/linux/man-pages/man1/journalctl.1.html"
  ],
  [
   "Windows event intake",
   "Import fictional Windows events into your viewer. Align account, time and result fields.",
   "Windows 4624",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4624"
  ],
  [
   "Dashboard and correlation",
   "Group events by source and outcome. Build a chart, then reconcile it against the input.",
   "Wazuh logs",
   "Planned",
   "",
   "",
   "https://documentation.wazuh.com/current/user-manual/capabilities/log-data-collection/index.html"
  ],
  [
   "Monitoring walkthrough",
   "Explain one event from collection to escalation. Save your diagram, redacted screenshots and notes.",
   "Wazuh concepts",
   "Planned",
   "",
   "",
   "https://documentation.wazuh.com/current/getting-started/architecture.html"
  ],
  [
   "Incident response",
   "Create a playbook covering triage, containment, recovery, evidence handling and ownership.",
   "NIST incidents",
   "Planned",
   "",
   "",
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "Case 1. Sign-in alert",
   "Compare a synthetic out-of-hours event with the user's timezone. List two explanations and a decision.",
   "Windows 4624",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4624"
  ],
  [
   "Case 2. Web incident",
   "Review sample web service logs. Build a timeline and separate an outage from a confirmed security issue.",
   "journalctl manual",
   "Planned",
   "",
   "",
   "https://man7.org/linux/man-pages/man1/journalctl.1.html"
  ],
  [
   "Case 3. Suspicious email",
   "Inspect a fictional message and headers without opening attachments. Record indicators and safe next steps.",
   "NIST incidents",
   "Planned",
   "",
   "",
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "Evidence integrity",
   "Catalog sample files. Record source, timestamp, integrity checks and custody. Normalize times to UTC.",
   "NIST incidents",
   "Planned",
   "",
   "",
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "Cases 4 and 5",
   "Investigate a missing log source and a scheduled restart using sample events. Explain escalation decisions.",
   "NIST incidents",
   "Planned",
   "",
   "",
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "Incident reports",
   "Finish five case notes and two reports. Brief a teammate on one finding, its uncertainty and next action.",
   "OWASP reports",
   "Planned",
   "",
   "",
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Analyzer architecture",
   "Define input schema, modules, CLI options, output and tests. Create synthetic Linux and Windows samples.",
   "GitHub README",
   "Planned",
   "",
   "",
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Parser implementation",
   "Write the core parser independently. Track accepted, malformed and missing records.",
   "Python tutorial",
   "Planned",
   "",
   "",
   "https://docs.python.org/3/tutorial/"
  ],
  [
   "Normalize events",
   "Standardize timestamps and event types. Handle timezone offsets and document your duplicate policy.",
   "Python dates",
   "Planned",
   "",
   "",
   "https://docs.python.org/3/library/datetime.html"
  ],
  [
   "Event summaries",
   "Group authentication outcomes and order events chronologically. Check counts against raw inputs.",
   "Python CSV",
   "Planned",
   "",
   "",
   "https://docs.python.org/3/library/csv.html"
  ],
  [
   "CLI and reporting",
   "Add argument handling, helpful errors and a Markdown summary. Export JSON or CSV for comparison.",
   "Python argparse",
   "Planned",
   "",
   "",
   "https://docs.python.org/3/library/argparse.html"
  ],
  [
   "Unit and integration tests",
   "Test malformed input, duplicates, empty files, missing fields and a complete file-to-report run.",
   "pytest guide",
   "Planned",
   "",
   "",
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "Release rehearsal",
   "Run the analyzer in a fresh environment. Record dependencies, test output, limitations and a short demo.",
   "GitHub README",
   "Planned",
   "",
   "",
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Cloud foundations",
   "Diagram a cloud web application. Label service models, data stores and provider versus customer responsibilities.",
   "Azure learning",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/training/azure/"
  ],
  [
   "IAM",
   "Assign least-privilege roles to fictional users and services. Include MFA, secret ownership and audit events.",
   "Azure learning",
   "Planned",
   "",
   "",
   "https://learn.microsoft.com/en-us/training/azure/"
  ],
  [
   "Docker",
   "Package your Flask app locally. Document environment variables, startup and a basic health check.",
   "Docker docs",
   "Planned",
   "",
   "",
   "https://docs.docker.com/"
  ],
  [
   "Docker Compose",
   "Connect app and database locally. Verify data persistence and document shutdown and restart.",
   "Docker docs",
   "Planned",
   "",
   "",
   "https://docs.docker.com/"
  ],
  [
   "Continuous integration",
   "Configure a Python test workflow. Check a passing run and explain how a failed test should affect release.",
   "Python CI",
   "Planned",
   "",
   "",
   "https://docs.github.com/en/actions/tutorials/build-and-test-code/python"
  ],
  [
   "DevSecOps checks",
   "Add dependency and static checks to your project. Classify results, record false positives and save an SBOM if available.",
   "Python CI",
   "Planned",
   "",
   "",
   "https://docs.github.com/en/actions/tutorials/build-and-test-code/python"
  ],
  [
   "Cloud review",
   "Annotate your architecture with network boundaries, IAM, logging, secrets and rollback decisions.",
   "Threat modeling",
   "Planned",
   "",
   "",
   "https://owasp.org/www-community/Threat_Modeling"
  ],
  [
   "Converter threat model",
   "Trace a file from selection to deletion. Identify where documents, metadata and configuration are stored.",
   "Threat modeling",
   "Planned",
   "",
   "",
   "https://owasp.org/www-community/Threat_Modeling"
  ],
  [
   "Android review",
   "Review your app permissions, credentials, logs and retention. Justify each permission.",
   "Android security",
   "Planned",
   "",
   "",
   "https://developer.android.com/privacy-and-security/security-tips"
  ],
  [
   "File handling",
   "Use benign supported and unsupported files. Test size boundaries and cancellation in a local copy.",
   "Android storage",
   "Planned",
   "",
   "",
   "https://developer.android.com/training/data-storage"
  ],
  [
   "Regression test",
   "Choose a verified issue or missing check. Save before-and-after results and identify any remaining uncertainty.",
   "pytest guide",
   "Planned",
   "",
   "",
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "AI security risks",
   "Summarize five OWASP GenAI risks. Describe the impact and a practical mitigation for each.",
   "OWASP GenAI",
   "Planned",
   "",
   "",
   "https://genai.owasp.org/"
  ],
  [
   "AI document assistant",
   "Map inputs, model, storage and actions. Define access controls, output validation and human approvals.",
   "OWASP GenAI",
   "Planned",
   "",
   "",
   "https://genai.owasp.org/"
  ],
  [
   "Security case study",
   "Document one converter improvement and an AI threat model. Separate your work from AI assistance.",
   "OWASP reports",
   "Planned",
   "",
   "",
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "CLI project verification",
   "Run offline tests and quality checks. Record revision, licensing, unresolved issues and current results. Keep real reports private.",
   "pytest guide",
   "Planned",
   "",
   "",
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "GitHub portfolio",
   "Polish two sanitized case studies. Verify links while signed out. Document architecture, tests and limitations.",
   "GitHub profile",
   "Planned",
   "",
   "",
   "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
  ],
  [
   "CV and LinkedIn",
   "Match CV claims to evidence. Prepare SOC and AppSec versions. Check certification details and update your profile.",
   "CV guide",
   "Planned",
   "",
   "",
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "Technical mock",
   "Practice 10 questions each on networking, Linux, web and SOC, then five each on Windows, Python and projects. Log weak answers.",
   "STAR method",
   "Planned",
   "",
   "",
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Interview communication",
   "Record a 60-second intro, two-minute project explanation and five-minute SOC demo. Prepare questions for interviewers.",
   "STAR method",
   "Planned",
   "",
   "",
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Final assessment",
   "Explain HTTP, troubleshoot Linux, interpret a Windows event, review an alert, write a parser and present a report. Score the rubric and review applications.",
   "STAR method",
   "Planned",
   "",
   "",
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ]
 ],
 "long": [
  [
   "Find two relevant job descriptions. Check eligibility, hours and deadlines.",
   "Match three requirements to evidence and record only real submissions.",
   "CV guide",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "Compare two local trainee roles with a remote role available to you.",
   "Save employer, deadline and eligibility. Tailor a CV for one role.",
   "Bdjobs",
   "Planned",
   "",
   "",
   3,
   "https://jobs.bdjobs.com/"
  ],
  [
   "Review GitHub profile README examples. Check your profile while signed out.",
   "Add a short introduction, certification and project summaries. Keep private repositories private.",
   "GitHub profile",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
  ],
  [
   "Compare your CV against a SOC post and a junior engineering post.",
   "Rewrite two bullets to show your own contribution. Remove claims you cannot explain.",
   "CV guide",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "List inputs, outputs and limitations for each existing project.",
   "Create a private evidence index. Link a test record, a screenshot and a design note.",
   "GitHub README",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Record a one-minute introduction in English. Replay it and remove vague claims.",
   "Save a second take. Explain one CLI project decision and your preferred role.",
   "STAR method",
   "Planned",
   "",
   "",
   2,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Review deadlines and check the first week's submissions against the target.",
   "Schedule follow-ups, log one gap and plan your next three study sessions.",
   "Bdjobs",
   "Planned",
   "",
   "",
   1,
   "https://jobs.bdjobs.com/"
  ],
  [
   "Draw the TCP handshake and describe why sequencing matters.",
   "Add a diagram to your networking notes. Contrast a dropped packet with a closed port.",
   "TCP and IP",
   "Planned",
   "",
   "",
   3,
   "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/"
  ],
  [
   "Split a private /24 into two /25 networks on paper. Identify the gateway role.",
   "Label network and broadcast addresses. Explain whether two example hosts need routing.",
   "TCP and IP",
   "Planned",
   "",
   "",
   3,
   "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/"
  ],
  [
   "Trace a DNS lookup from browser cache to authoritative server.",
   "Create a five-step diagram and annotate where a stale record could appear.",
   "Cloudflare DNS",
   "Planned",
   "",
   "",
   3,
   "https://www.cloudflare.com/learning/dns/what-is-dns/"
  ],
  [
   "Read the TLS overview. Inspect the certificate details of a page you already use.",
   "Label hostname, issuer and validity dates. Explain when a client should reject a certificate.",
   "TLS overview",
   "Planned",
   "",
   "",
   3,
   "https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/"
  ],
  [
   "Open a permitted sample capture or a short capture of your own browsing in Wireshark.",
   "Annotate DNS, TCP and TLS events. Keep only redacted screenshots.",
   "Wireshark guide",
   "Planned",
   "",
   "",
   3,
   "https://www.wireshark.org/docs/wsug_html_chunked/"
  ],
  [
   "Explain a browser request from URL to response without notes. Time your answer.",
   "Combine your diagrams. Add one possible failure and one diagnostic clue for each stage.",
   "MDN HTTP",
   "Planned",
   "",
   "",
   2,
   "https://developer.mozilla.org/en-US/docs/Web/HTTP"
  ],
  [
   "Answer the first six networking questions on Interviews. Retry the weakest response.",
   "Save your recording and update three Networking rows on Skills.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Read the Debian section on permissions. Compare modes on three of your own files.",
   "Write a table showing who can read, edit and traverse each path.",
   "Debian handbook",
   "Planned",
   "",
   "",
   3,
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Read journalctl examples and inspect your own boot log. Pick a warning or a sample message.",
   "Record the service, time, symptom and one plausible cause without copying private identifiers.",
   "journalctl manual",
   "Planned",
   "",
   "",
   3,
   "https://man7.org/linux/man-pages/man1/journalctl.1.html"
  ],
  [
   "Compare a local service's state with its log history. Explain process versus service.",
   "Write a troubleshooting note with a verification step and evidence still missing.",
   "Debian handbook",
   "Planned",
   "",
   "",
   3,
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Create a small Python command-line tool to summarize synthetic logs. Initialize Git.",
   "Save the revision and document dependencies. Write a sample test.",
   "Pro Git",
   "Planned",
   "",
   "",
   3,
   "https://git-scm.com/book/en/v2"
  ],
  [
   "Run the offline tests and document a baseline.",
   "Save the actual pass, fail and skip counts. Explain any difference. Leave the code unchanged.",
   "pytest guide",
   "Planned",
   "",
   "",
   3,
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "Review existing lint and security reports. Separate coding issues from security concerns.",
   "Record warnings, limitations and licensing questions. Explain how to verify them.",
   "Ruff docs",
   "Planned",
   "",
   "",
   2,
   "https://docs.astral.sh/ruff/"
  ],
  [
   "Review the week's work. Answer Interviews questions on Linux without notes.",
   "Finish the private release notes. Include blockers and which checks still need work.",
   "GitHub README",
   "Planned",
   "",
   "",
   1,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Read the README guide. Outline the problem, intended user and limits of CLI project.",
   "Draft a one-page project overview with a clear authorized-use statement.",
   "GitHub README",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Trace one existing function from its arguments to its return value. Explain exception handling.",
   "Draw how input, checks and reporting fit together. Mark the failure paths.",
   "Python tutorial",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/tutorial/"
  ],
  [
   "Create a fictional report with example.invalid and invented data. Check that the JSON parses.",
   "Prepare a matching HTML sample and verify both versions tell the same story.",
   "Python JSON",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/library/json.html"
  ],
  [
   "Map which data in the report can be shared. Review screenshots for account names and paths.",
   "Create a sanitized copy. Keep the originals and real outputs private.",
   "Threat modeling",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-community/Threat_Modeling"
  ],
  [
   "Rehearse explaining a compatibility fix and one unresolved design trade-off.",
   "Record two minutes without notes. Explain which work was AI-assisted.",
   "STAR method",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Ask a peer to find the project goal, example output and limitations in your draft.",
   "Revise confusing sections. Check any shareable links from a signed-out browser.",
   "GitHub README",
   "Planned",
   "",
   "",
   2,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Review the four-week block. Compare work completed with hours logged.",
   "Link the case study only if ready. Update milestones and schedule one improvement.",
   "GitHub profile",
   "Planned",
   "",
   "",
   1,
   "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
  ],
  [
   "Read HTTP messages. Use browser developer tools on a local page to identify request and response fields.",
   "Annotate method, path, status and headers using fictional values.",
   "MDN HTTP",
   "Planned",
   "",
   "",
   3,
   "https://developer.mozilla.org/en-US/docs/Web/HTTP"
  ],
  [
   "Compare GET and POST, then explain 200, 302, 401, 403 and 500 responses.",
   "Create a response reference with one user-facing action for each status.",
   "MDN HTTP",
   "Planned",
   "",
   "",
   3,
   "https://developer.mozilla.org/en-US/docs/Web/HTTP"
  ],
  [
   "Compare session and persistent cookies using the MDN examples.",
   "Draw a session lifecycle from sign-in to logout. Omit real tokens.",
   "MDN cookies",
   "Planned",
   "",
   "",
   3,
   "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
  ],
  [
   "Explain Secure, HttpOnly and SameSite. Give one limitation of each.",
   "Write a cookie review checklist with three checks and expected outcomes.",
   "MDN cookies",
   "Planned",
   "",
   "",
   3,
   "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
  ],
  [
   "Separate authentication from authorization using a fictional document app.",
   "Draft a permission matrix for guest, owner and reviewer across four actions.",
   "Access control",
   "Planned",
   "",
   "",
   3,
   "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  ],
  [
   "Compare a hidden button with server-side access enforcement. Explain default denial.",
   "Add expected allow and deny outcomes for each role in your matrix.",
   "Access control",
   "Planned",
   "",
   "",
   2,
   "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  ],
  [
   "Explain a login flow aloud in 90 seconds. Answer the session and access questions.",
   "Update Skills and save your diagram with a note about one control you misunderstood.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Read the input validation guide. List every untrusted input in the converter.",
   "Map filename, size and type to validation and a safe failure response.",
   "OWASP guides",
   "Planned",
   "",
   "",
   3,
   "https://cheatsheetseries.owasp.org/"
  ],
  [
   "Read the XSS prevention guide. Compare text and HTML output contexts.",
   "Document how to display a sample filename as plain text. Add a benign test case.",
   "OWASP guides",
   "Planned",
   "",
   "",
   3,
   "https://cheatsheetseries.owasp.org/"
  ],
  [
   "Read SQL injection prevention guidance. Explain parameter binding with an in-memory example.",
   "Write a test using a name with an apostrophe. Confirm the stored text is unchanged.",
   "OWASP guides",
   "Planned",
   "",
   "",
   3,
   "https://cheatsheetseries.owasp.org/"
  ],
  [
   "Read about origins and CORS. Classify four pairs of sample URLs by scheme, host and port.",
   "Create an origin matrix. Explain why CORS cannot enforce account permissions.",
   "MDN HTTP",
   "Planned",
   "",
   "",
   3,
   "https://developer.mozilla.org/en-US/docs/Web/HTTP"
  ],
  [
   "Read the CSP overview. Explain how a resource policy differs from output encoding.",
   "Draw where browser controls and server controls apply in your example.",
   "MDN HTTP",
   "Planned",
   "",
   "",
   3,
   "https://developer.mozilla.org/en-US/docs/Web/HTTP"
  ],
  [
   "Choose one input rule in your own converter. Design normal, boundary and invalid cases.",
   "Record expected and observed behavior. If untested, label the result pending.",
   "pytest guide",
   "Planned",
   "",
   "",
   2,
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "Answer interview questions about XSS, SQL and CORS in plain English.",
   "Save three revised answers and select a verified observation for your first report.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Read the reporting structure. Pick one permitted local exercise or your own sample application.",
   "Write scope, exclusions, audience and test dates for report one.",
   "OWASP reports",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Read a saved training request in Burp or developer tools. Explain each field.",
   "Save a redacted request and response, or a synthetic equivalent, with field labels.",
   "MDN HTTP",
   "Planned",
   "",
   "",
   3,
   "https://developer.mozilla.org/en-US/docs/Web/HTTP"
  ],
  [
   "Compare a documented expected control with the behavior you observed.",
   "Write a finding or a passing check. Include the condition, observation and evidence.",
   "OWASP reports",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Review the control's purpose. List affected users and assumptions about impact.",
   "Write a severity rationale and one reason your assessment could change.",
   "Access control",
   "Planned",
   "",
   "",
   3,
   "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
  ],
  [
   "Choose one relevant prevention guide. Translate its recommendation into a developer task.",
   "Define a fix, a verification step and the expected result.",
   "OWASP guides",
   "Planned",
   "",
   "",
   3,
   "https://cheatsheetseries.owasp.org/"
  ],
  [
   "Retest the same permitted case if a fix is available. Compare the results.",
   "Finish a one-page report. Clearly label any retest that remains pending.",
   "OWASP reports",
   "Planned",
   "",
   "",
   2,
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Brief a manager on the report in one minute without specialist jargon.",
   "Record feedback, revise the executive summary and update Reports.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Choose a different local control, such as temporary-file cleanup. Define its expected behavior.",
   "Create report two with scope, criteria and a small evidence checklist.",
   "OWASP reports",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Review the storage lifecycle and use a harmless sample document in your own app.",
   "Record what you can verify about retention. Mark inaccessible locations unknown.",
   "Android storage",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/training/data-storage"
  ],
  [
   "Write an observation with evidence and state how widely it applies.",
   "Add a practical recommendation and a reproducible retest description.",
   "OWASP reports",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Compare the reports. Ask a peer what evidence is missing or review them against the guide.",
   "Fix two unclear sentences and remove private paths or identifiers.",
   "GitHub README",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Practice the six project questions. Separate your own work from tool assistance.",
   "Record a timed mock. Save one follow-up question and a stronger answer.",
   "STAR method",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Compare your two reports against a current application security job description.",
   "Update one CV bullet if the evidence supports it. Apply to suitable roles.",
   "CV guide",
   "Planned",
   "",
   "",
   2,
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "Review applications and unfinished web topics. Check any due follow-ups.",
   "Close the second block with two report files and a list of remaining gaps.",
   "Bdjobs",
   "Planned",
   "",
   "",
   1,
   "https://jobs.bdjobs.com/"
  ],
  [
   "Read the Wazuh architecture overview. Compare a collector, index and dashboard.",
   "Sketch a local lab with one event source and indicate the direction of each data flow.",
   "Wazuh concepts",
   "Planned",
   "",
   "",
   3,
   "https://documentation.wazuh.com/current/getting-started/architecture.html"
  ],
  [
   "Check your available memory and disk on Debian. Compare with the monitoring stack's needs.",
   "Choose one lightweight local viewer or offline JSON files if a full lab is too heavy.",
   "Debian handbook",
   "Planned",
   "",
   "",
   3,
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Read how log collection works. Identify timestamp, host, account, action and result.",
   "Design a synthetic event schema and a private workspace for your lab.",
   "Wazuh logs",
   "Planned",
   "",
   "",
   3,
   "https://documentation.wazuh.com/current/user-manual/capabilities/log-data-collection/index.html"
  ],
  [
   "Review a few local log entries and replace identifiers with placeholders.",
   "Save five anonymized Linux events. Keep the raw data out of your portfolio.",
   "journalctl manual",
   "Planned",
   "",
   "",
   3,
   "https://man7.org/linux/man-pages/man1/journalctl.1.html"
  ],
  [
   "Read the Microsoft sign-in example. Identify account, logon type and time.",
   "Write five fictional Windows events with clearly labeled sample values.",
   "Windows 4624",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4624"
  ],
  [
   "Explain the difference between endpoint telemetry and centralized correlation.",
   "Update the lab diagram with one blind spot and an offline fallback.",
   "Wazuh concepts",
   "Planned",
   "",
   "",
   2,
   "https://documentation.wazuh.com/current/getting-started/architecture.html"
  ],
  [
   "Explain the lab design and its limitations to a nontechnical listener.",
   "Save a one-minute recording and verify that all sample files are safe to share.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Read the event collection guide. Compare file input and agent input.",
   "Document your source format, destination and expected record count.",
   "Wazuh logs",
   "Planned",
   "",
   "",
   3,
   "https://documentation.wazuh.com/current/user-manual/capabilities/log-data-collection/index.html"
  ],
  [
   "Load the five Linux examples into your viewer or parse a local JSON file.",
   "Record accepted, rejected and missing entries. Keep an original copy.",
   "Python JSON",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/library/json.html"
  ],
  [
   "Import your five synthetic Windows events. Compare field names with Linux.",
   "Write a mapping for host, account, action, timestamp and outcome.",
   "Windows 4624",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4624"
  ],
  [
   "Convert two timestamps from different time zones to UTC. Check the ordering manually.",
   "Create a single timeline and retain each original timestamp.",
   "Python dates",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/library/datetime.html"
  ],
  [
   "Add one duplicate and one incomplete event to a working copy. Reconcile counts.",
   "Write the duplicate policy and a reason for each excluded row.",
   "Python CSV",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/library/csv.html"
  ],
  [
   "Summarize events by host and outcome in a local viewer or spreadsheet.",
   "Save one chart or sanitized screenshot and verify its totals against the input.",
   "Wazuh concepts",
   "Planned",
   "",
   "",
   2,
   "https://documentation.wazuh.com/current/getting-started/architecture.html"
  ],
  [
   "Explain how you know records arrived correctly. Give an example of silent data loss.",
   "Update Skills and save the reconciliation note with the diagram.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Read the incident response overview. Distinguish event, alert and confirmed incident.",
   "Create a triage template with facts, uncertainty, next check and escalation decision.",
   "NIST incidents",
   "Planned",
   "",
   "",
   3,
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "Case 1. Examine a fictional late-night sign-in and compare it with the account's time zone.",
   "Write two explanations, the missing evidence and your decision.",
   "Windows 4624",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4624"
  ],
  [
   "Case 2. Review a synthetic service restart during a scheduled maintenance window.",
   "Compare change approval and event time. Record when you would escalate.",
   "journalctl manual",
   "Planned",
   "",
   "",
   3,
   "https://man7.org/linux/man-pages/man1/journalctl.1.html"
  ],
  [
   "Case 3. Imagine a monitored host stops sending logs. Compare outage and collection failure.",
   "List the evidence needed to distinguish them. Write a handoff note.",
   "Wazuh logs",
   "Planned",
   "",
   "",
   3,
   "https://documentation.wazuh.com/current/user-manual/capabilities/log-data-collection/index.html"
  ],
  [
   "Case 4. Review a fictional group membership change. Compare owner approval and effective access.",
   "Document the affected permission, urgency and next verification step.",
   "Windows access",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control"
  ],
  [
   "Case 5. Compare two identical-looking events recorded in different time zones.",
   "Determine whether they are duplicates. State your assumptions and confidence.",
   "Python dates",
   "Planned",
   "",
   "",
   2,
   "https://docs.python.org/3/library/datetime.html"
  ],
  [
   "Rank the five cases by urgency. Explain what evidence would reverse your top decision.",
   "Save five short reviews and one list of common false positives.",
   "NIST incidents",
   "Planned",
   "",
   "",
   1,
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "Choose the most uncertain alert from week 11. Separate observed facts from assumptions.",
   "Write the timeline and affected scope for incident report one.",
   "OWASP reports",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Compare the cost of delay with the risk of escalation in that case.",
   "Complete the report with urgency, next owner and missing evidence.",
   "NIST incidents",
   "Planned",
   "",
   "",
   3,
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "Choose a second, lower-risk event. Compare its timeline with normal activity.",
   "Write incident report two. Explain why it can be closed or needs more review.",
   "OWASP reports",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Turn your recurring checks into a one-page triage checklist.",
   "Add explicit escalation criteria, a handoff format and a closure check.",
   "NIST incidents",
   "Planned",
   "",
   "",
   3,
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "Follow the checklist on a fresh synthetic event without reading earlier notes.",
   "Time the review and fix any ambiguous instruction.",
   "Wazuh logs",
   "Planned",
   "",
   "",
   3,
   "https://documentation.wazuh.com/current/user-manual/capabilities/log-data-collection/index.html"
  ],
  [
   "Present an event from collection to decision in two minutes. Ask for one challenge.",
   "Record the demo and add a limitation you would investigate next.",
   "STAR method",
   "Planned",
   "",
   "",
   2,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Review the lab folder as if you were a hiring manager.",
   "Check that the diagram, five cases, two reports and playbook are complete and sanitized.",
   "GitHub README",
   "Planned",
   "",
   "",
   1,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Read the Windows access overview. Compare a user, a group and a service account.",
   "Create a glossary and give one appropriate use for each account type.",
   "Windows access",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control"
  ],
  [
   "Study access control lists and inheritance. Work through a fictional shared folder.",
   "Draw a permissions tree with one inherited and one explicit permission.",
   "Windows access",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control"
  ],
  [
   "Read the PowerShell introduction. Compare commands, objects and text pipelines.",
   "Explain one sample command from the guide. Describe the output fields in your own words.",
   "PowerShell",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction"
  ],
  [
   "Study the structure of a successful logon record. Distinguish subject and new logon.",
   "Annotate a synthetic record with account, host, outcome and time.",
   "Windows 4624",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4624"
  ],
  [
   "Compare interactive and network logon types in the reference.",
   "Write two sample cases and explain which additional context would clarify each one.",
   "Windows 4624",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4624"
  ],
  [
   "Compare a Linux sign-in log with the Windows event you annotated.",
   "Build a five-field comparison table. Explain which fields cannot be mapped directly.",
   "journalctl manual",
   "Planned",
   "",
   "",
   2,
   "https://man7.org/linux/man-pages/man1/journalctl.1.html"
  ],
  [
   "Explain one Windows record without looking at notes. Repeat after checking the example.",
   "Save the revised answer and update your Windows skill assessment.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Read the AD DS overview. Separate directory, domain, forest and domain controller.",
   "Draw a fictional small organization and label each component.",
   "AD basics",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"
  ],
  [
   "Place users and computers into sample organizational units. Compare units with groups.",
   "Explain your structure in a paragraph and identify one management benefit.",
   "AD basics",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"
  ],
  [
   "Build a role matrix for a trainee, analyst and team lead.",
   "Assign least-privilege access to reports, shared files and approval actions.",
   "Windows access",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control"
  ],
  [
   "Study the purpose of directory authentication and Kerberos. Sketch who verifies identity.",
   "Explain the difference between proving identity and granting access.",
   "AD basics",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"
  ],
  [
   "Describe what a Group Policy can standardize in your sample organization.",
   "Write a policy objective, intended scope and how an administrator could verify it.",
   "AD basics",
   "Planned",
   "",
   "",
   3,
   "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"
  ],
  [
   "Compare your access matrix with a fictional list of current group assignments.",
   "Write an access review with mismatches, owner, recommended change and verification.",
   "Windows access",
   "Planned",
   "",
   "",
   2,
   "https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control"
  ],
  [
   "Explain your domain diagram and defend two access choices without notes.",
   "Record a two-minute answer and mark the report milestone when complete.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Define what one input record should contain. Write three valid and three invalid examples.",
   "Create a README section with required fields and expected rejection reasons.",
   "Python tutorial",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/tutorial/"
  ],
  [
   "Write a small parsing function yourself. Start with one valid line and inspect the result.",
   "Save a working function and explain its return type and assumptions.",
   "Python tutorial",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/tutorial/"
  ],
  [
   "Handle a sample timestamp with a UTC offset. Decide how to treat missing offsets.",
   "Add tests for a date boundary and an unknown timezone.",
   "Python dates",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/library/datetime.html"
  ],
  [
   "Use specific exceptions to handle incomplete or malformed records.",
   "Return a reason for each rejected line. Ensure remaining lines are processed.",
   "Python tutorial",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/tutorial/"
  ],
  [
   "Write pytest cases for empty input, valid records, missing fields and duplicates.",
   "Run the tests and save a concise failure or success summary.",
   "pytest guide",
   "Planned",
   "",
   "",
   3,
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "Review your diff line by line. Remove unnecessary code and document one design decision.",
   "Commit the parser and tests locally. Keep sample data synthetic.",
   "Pro Git",
   "Planned",
   "",
   "",
   2,
   "https://git-scm.com/book/en/v2"
  ],
  [
   "Rebuild the smallest parser function from memory and explain it aloud.",
   "Compare the versions. Record where you still needed hints.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Read the argparse example. Define input, output and help options for the analyzer.",
   "Implement the help text. Verify a missing file produces a clear error.",
   "Python argparse",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/library/argparse.html"
  ],
  [
   "Export the normalized timeline as CSV. Include a comma inside a sample field.",
   "Reopen the file with a CSV reader and compare the fields with the input.",
   "Python CSV",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/library/csv.html"
  ],
  [
   "Export the same findings to JSON. Check string, number and date representations.",
   "Reload the output and confirm both files list the same accepted records.",
   "Python JSON",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/library/json.html"
  ],
  [
   "Add an end-to-end test using a temporary folder and a mixed sample file.",
   "Verify accepted plus rejected equals input. Confirm sorted output and a safe error path.",
   "pytest guide",
   "Planned",
   "",
   "",
   3,
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "Run lint checks and review each finding before editing your own analyzer.",
   "Resolve one justified issue or document why no change was needed. Rerun tests.",
   "Ruff docs",
   "Planned",
   "",
   "",
   3,
   "https://docs.astral.sh/ruff/"
  ],
  [
   "Follow the README from a fresh local environment. Note missing steps.",
   "Finish setup instructions and a sanitized example. Record a short walkthrough.",
   "GitHub README",
   "Planned",
   "",
   "",
   2,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Explain one parser edge case and your test strategy in a mock interview.",
   "Update the Log analyzer milestones and note the next feature you would defer.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Review Android security recommendations and list the app's assets.",
   "Create a private inventory of documents, metadata, configuration and temporary data.",
   "Android security",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/privacy-and-security/security-tips"
  ],
  [
   "Trace a sample file from selection to conversion and output.",
   "Draw the file lifecycle. Mark which storage locations you can verify.",
   "Android storage",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/training/data-storage"
  ],
  [
   "Identify components, external services and trust boundaries in the diagram.",
   "Add a short note on what each component needs to access.",
   "Threat modeling",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-community/Threat_Modeling"
  ],
  [
   "Review the permissions declared by your own app and compare them with its purpose.",
   "Write a permission justification table. Mark unnecessary or unexplained access for review.",
   "Android security",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/privacy-and-security/security-tips"
  ],
  [
   "Compare temporary and persistent storage. Review what happens after cancellation.",
   "Create a retention table covering success, failure, cancellation and restart.",
   "Android storage",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/training/data-storage"
  ],
  [
   "Rank three design risks by likely harm and available evidence.",
   "For each risk specify one control, one verification step and an owner.",
   "Threat modeling",
   "Planned",
   "",
   "",
   2,
   "https://owasp.org/www-community/Threat_Modeling"
  ],
  [
   "Explain the data journey to a user who asks where files go.",
   "Save a plain-language privacy summary. Flag any behavior you could not verify.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Read file upload guidance. Define accepted types and reasonable size limits for your app.",
   "Create a test matrix using only benign sample documents.",
   "OWASP guides",
   "Planned",
   "",
   "",
   3,
   "https://cheatsheetseries.owasp.org/"
  ],
  [
   "Try one supported document and one unsupported format on your own build.",
   "Record expected and observed messages and whether partial output remained.",
   "Android security",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/privacy-and-security/security-tips"
  ],
  [
   "Use small safe files and a reduced local test limit to exercise the size boundary.",
   "Compare below, at and above the threshold. Avoid large resource-intensive samples.",
   "Android storage",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/training/data-storage"
  ],
  [
   "Cancel a conversion in a test copy. Inspect user-visible output and app behavior.",
   "Record recovery steps and document cleanup that remains unverified.",
   "Android security",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/privacy-and-security/security-tips"
  ],
  [
   "Repeat a normal conversion after cancellation. Check for old output or confusing names.",
   "Compare both runs and add a cleanup check to your test matrix.",
   "Android storage",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/training/data-storage"
  ],
  [
   "Review results. Select one reproducible issue or missing test with a clear user impact.",
   "Write a private issue with scope, expected behavior and acceptance criteria.",
   "OWASP reports",
   "Planned",
   "",
   "",
   2,
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Explain what you tested, what you did not test and how you kept files private.",
   "Save the matrix and update your project evidence.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Read the Python build guide. Draw a pipeline for your separate Python analyzer.",
   "Define install, lint, test and report steps. List what must block a release.",
   "Python CI",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/actions/tutorials/build-and-test-code/python"
  ],
  [
   "Make a local branch on your converter or analyzer. Pick a previously documented issue.",
   "Record the baseline behavior and design a regression check before changing code.",
   "Pro Git",
   "Planned",
   "",
   "",
   3,
   "https://git-scm.com/book/en/v2"
  ],
  [
   "Run the relevant check before a fix. Use a local test fixture if the app has no failing case.",
   "Keep the real result. Label any deliberately simulated failure as a demonstration.",
   "pytest guide",
   "Planned",
   "",
   "",
   3,
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "Review the smallest appropriate corrective change for your own project.",
   "Implement it in the test branch if justified. Explain the trade-off in the commit message.",
   "Android security",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/privacy-and-security/security-tips"
  ],
  [
   "Repeat the check and run the rest of the available tests. Review dependency versions.",
   "Save before-and-after results and note any unsupported or untested dependencies.",
   "Python CI",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/actions/tutorials/build-and-test-code/python"
  ],
  [
   "Review a lint or dependency warning in the Python project. Check its actual relevance.",
   "Write a short release decision with the evidence and the remaining risks.",
   "Ruff docs",
   "Planned",
   "",
   "",
   2,
   "https://docs.astral.sh/ruff/"
  ],
  [
   "Explain one engineering decision to a reviewer who disagrees with you.",
   "Record the answer, then revise your release checklist.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Choose one converter control you can explain and verify. Gather redacted evidence.",
   "Draft the case study with scope, user problem and expected behavior.",
   "OWASP reports",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-project-web-security-testing-guide/latest/5-Reporting/README"
  ],
  [
   "Compare the design before and after your review. Explain one plausible failure mode.",
   "Add a data-flow diagram and a decision you made about risk.",
   "Threat modeling",
   "Planned",
   "",
   "",
   3,
   "https://owasp.org/www-community/Threat_Modeling"
  ],
  [
   "Describe how the app protects a document. Include what still needs testing.",
   "Write the software review section and tie each claim to a file or result.",
   "Android security",
   "Planned",
   "",
   "",
   3,
   "https://developer.android.com/privacy-and-security/security-tips"
  ],
  [
   "Check the repeatability of your example. Use the project's own test framework.",
   "Attach a sanitized test excerpt and document environment details.",
   "pytest guide",
   "Planned",
   "",
   "",
   3,
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "Separate your implementation, AI-generated suggestions and independent checks.",
   "Add an ownership section and explain why you accepted or rejected one suggestion.",
   "GitHub README",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Condense the case study into a truthful CV bullet and a two-minute presentation.",
   "Record the presentation. Keep sensitive code and real document details private.",
   "CV guide",
   "Planned",
   "",
   "",
   2,
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "Review your converter and reports folders against the Projects checks.",
   "Mark verified milestones and write one missing requirement for the next cycle.",
   "GitHub profile",
   "Planned",
   "",
   "",
   1,
   "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
  ],
  [
   "Collect one local VAPT listing and one SOC listing. Underline the evidence each expects.",
   "Create a two-column requirements map with one honest gap per job.",
   "CV guide",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "Choose your best engineering sample and your best investigation report.",
   "Write a two-sentence introduction for each. State your personal contribution.",
   "GitHub README",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Review your public profile while signed out. Check links, screenshots and file names.",
   "Remove sensitive material from drafts. Save an inventory of safe links.",
   "GitHub profile",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
  ],
  [
   "Read your CV aloud. Match every achievement to a short explanation and an artifact.",
   "Correct stale results and remove unsupported claims. Confirm contact details.",
   "CV guide",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "Find a suitable Dhaka role and an eligible remote role. Check location, hours and pay.",
   "Tailor the opening summary for each and record any actual submissions.",
   "Bdjobs",
   "Planned",
   "",
   "",
   3,
   "https://jobs.bdjobs.com/"
  ],
  [
   "Give a recruiter a two-minute tour of both samples. Ask what was unclear.",
   "Shorten the introduction and add one missing piece of evidence.",
   "STAR method",
   "Planned",
   "",
   "",
   2,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Review portfolio consistency from the CV to each project page.",
   "Fix one broken or confusing link. Update the evidence index and application log.",
   "GitHub README",
   "Planned",
   "",
   "",
   1,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Take a 15-minute networking screen without notes. Draw the web request sequence.",
   "Score the first six questions using the answer criteria. Retry the weakest one.",
   "TCP and IP",
   "Planned",
   "",
   "",
   3,
   "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/"
  ],
  [
   "Explain Linux permissions, process ownership and service troubleshooting aloud.",
   "Record a two-minute answer using one example from your own Debian notes.",
   "Debian handbook",
   "Planned",
   "",
   "",
   3,
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Compare authentication, authorization and session handling in a mock web interview.",
   "Answer three Web questions and save a corrected example for each weak answer.",
   "MDN cookies",
   "Planned",
   "",
   "",
   3,
   "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies"
  ],
  [
   "Review a previously unseen fictional alert or ask a peer to change one case.",
   "Give a 90-second handoff with confidence, next step and escalation threshold.",
   "NIST incidents",
   "Planned",
   "",
   "",
   3,
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "In 45 minutes, write a small parser and tests without generated solutions.",
   "Run it against synthetic data. Write down what failed and how you debugged it.",
   "Python tutorial",
   "Planned",
   "",
   "",
   3,
   "https://docs.python.org/3/tutorial/"
  ],
  [
   "Run a mixed mock interview with one question from each topic. Record your answers.",
   "Ask for feedback on accuracy and clarity. Choose two weak responses.",
   "STAR method",
   "Planned",
   "",
   "",
   2,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Repeat the two weak responses without notes. Compare recordings.",
   "Update Ready or Retry and log the number of completed mocks on Weeks.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Filter applications by market. Separate saved vacancies from actual submissions.",
   "Count local and remote submissions and interviews. Mark small samples as inconclusive.",
   "Bdjobs",
   "Planned",
   "",
   "",
   3,
   "https://jobs.bdjobs.com/"
  ],
  [
   "Review a role where you received no interview. Map CV wording to three requirements.",
   "Revise one weak bullet using evidence. Keep the previous version for comparison.",
   "CV guide",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "Review recruiter feedback and your most common technical challenge.",
   "Write one practice task tied directly to a gap and complete it.",
   "STAR method",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Identify two DIU alumni or security professionals whose work relates to your target role.",
   "Draft a concise question about one skill. Record only genuine contacts on Weeks.",
   "GitHub profile",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
  ],
  [
   "Review current vacancies. Check student eligibility, location, compensation and shift schedules.",
   "Prioritize three strong matches and add deadlines. Submit only tailored applications.",
   "Bdjobs",
   "Planned",
   "",
   "",
   3,
   "https://jobs.bdjobs.com/"
  ],
  [
   "Compare a submitted application with your new version. Check whether the change is specific.",
   "Save a revision note stating what changed and which future responses to review.",
   "CV guide",
   "Planned",
   "",
   "",
   2,
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "Rehearse a concise explanation of your degree progress and current availability.",
   "Set follow-up dates for active roles and archive expired leads.",
   "STAR method",
   "Planned",
   "",
   "",
   1,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Choose your strongest project. Prepare sanitized inputs, a diagram and example output.",
   "Build a ten-minute demo outline with a fallback screenshot in case the demo fails.",
   "GitHub README",
   "Planned",
   "",
   "",
   3,
   "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
  ],
  [
   "Reproduce the demonstration from the documented setup. Verify the latest results.",
   "Save the tested revision and update stale claims before recording.",
   "pytest guide",
   "Planned",
   "",
   "",
   3,
   "https://docs.pytest.org/en/stable/getting-started.html"
  ],
  [
   "Choose one SOC case and prepare an incident briefing for a team lead.",
   "Record a two-minute briefing with impact, uncertainty and a recommendation.",
   "NIST incidents",
   "Planned",
   "",
   "",
   3,
   "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
  ],
  [
   "Run the full project demonstration without notes. Ask for a difficult follow-up.",
   "Record the answer and improve the section where you hesitated most.",
   "STAR method",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Match the final CV and two strongest work samples to an eligible opening.",
   "Practice a short introduction. Submit if suitable and record the next action.",
   "CV guide",
   "Planned",
   "",
   "",
   3,
   "https://nationalcareers.service.gov.uk/careers-advice/cv-sections"
  ],
  [
   "Complete a final mock covering design, troubleshooting, communication and teamwork.",
   "Compare with week one. List three improvements and two gaps supported by evidence.",
   "STAR method",
   "Planned",
   "",
   "",
   2,
   "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method"
  ],
  [
   "Review all six project categories and your application outcomes. Revisit independent skill ratings.",
   "Save a final portfolio index and choose one practical goal, one role and one follow-up for next month.",
   "GitHub profile",
   "Planned",
   "",
   "",
   1,
   "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"
  ]
 ],
 "focus": [
  [
   "Networking"
  ],
  [
   "Linux administration"
  ],
  [
   "Python, Bash and Git"
  ],
  [
   "Web fundamentals"
  ],
  [
   "Web security"
  ],
  [
   "Assessment and reporting"
  ],
  [
   "Windows and AD"
  ],
  [
   "SOC and SIEM"
  ],
  [
   "Incident response"
  ],
  [
   "Security automation"
  ],
  [
   "Cloud and DevSecOps"
  ],
  [
   "Engineering and AI security"
  ],
  [
   "Portfolio and interviews"
  ]
 ],
 "weeks": [
  [
   "Career launch",
   "Find two suitable roles, tailor a CV and prepare a 60-second introduction.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Network basics",
   "Draw the path from a browser to a web server. Explain DNS, TCP, TLS and one failure at each stage.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Linux and tests",
   "Use Debian service logs to explain a failure. Rerun the private CLI project tests and save current results.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "CLI project case study",
   "Create a sanitized architecture diagram, sample report and two-minute recorded walkthrough.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Web fundamentals",
   "Diagram a login session. Explain cookie flags, access control and how a server should enforce them.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Secure web design",
   "Review how your own app treats untrusted input. Document one control, its limits and a test.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Security reporting",
   "Write a one-page assessment of a permitted exercise. Include evidence, impact, a fix and a retest.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Technical interview",
   "Present the case study without notes. Ask a peer to identify weak claims and revise the report.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "SOC setup",
   "Draw a small local lab. Start with one log source and document a fallback using sample event files.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Log collection",
   "Import sample Linux and Windows records. Check timestamps, fields and event counts against the inputs.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Alert review",
   "Review five sample alerts. Record evidence, uncertainty and when you would escalate each one.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Incident handoff",
   "Write two concise incident summaries and a repeatable triage checklist. Present one case aloud.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Windows basics",
   "Explain users, groups and file permissions. Interpret a Windows sign-in event from an example dataset.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Identity and access",
   "Sketch a sample domain, describe Kerberos and explain which group should receive access and why.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Python parser",
   "Write a log parser without generated code. Handle empty, malformed and valid records with tests.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Python release",
   "Export a timeline as CSV and JSON. Reconcile input and output counts and document a clean installation.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Android data flow",
   "Trace a document from selection through conversion and deletion. Identify where sensitive data can persist.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "File safety",
   "Test safe sample files against size and type limits. Check error messages and cleanup on failure.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Release checks",
   "Run unit tests and dependency checks. Record one issue, one decision and a repeatable verification step.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "App case study",
   "Write a short before-and-after account of one change with a regression test and known limitations.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Portfolio review",
   "Pick your best two samples. Check every link, remove private data and match CV claims to evidence.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Technical screen",
   "Run a timed mock interview on networking, log triage and Python. Repeat the two weakest answers.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Hiring review",
   "Compare local and eligible remote applications. Revise one CV bullet using recruiter feedback.",
   18,
   "",
   "",
   "Planned",
   ""
  ],
  [
   "Final demonstration",
   "Give a ten-minute project demo and a two-minute incident briefing. Choose the next gap from feedback.",
   18,
   "",
   "",
   "Planned",
   ""
  ]
 ],
 "skills": [
  [
   "Networking",
   "OSI model",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "TCP/IP stack",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "IPv4 and IPv6",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "MAC addresses",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "Public and private addresses",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "Subnetting and CIDR",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "TCP and UDP",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "TCP handshake",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "DNS",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "DHCP",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "ARP",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "ICMP",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "NAT and PAT",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "Routing and switching",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "VLANs",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "VPNs",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "Proxies",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "Firewalls",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "Common ports and protocols",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Networking",
   "Packet analysis in Wireshark",
   4,
   "0 Not started",
   "P0",
   7,
   ""
  ],
  [
   "Linux",
   "Filesystem hierarchy",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Users and groups",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "File modes",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Ownership",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Access control lists",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Processes and threads",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Daemons and services",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "systemd",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Package management",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Environment variables",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Pipes and redirection",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Regex and text processing",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Log management",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "SSH administration",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Scheduled tasks",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Disk usage",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Memory monitoring",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Firewall policy",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Secure configuration",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Linux",
   "Troubleshooting",
   4,
   "0 Not started",
   "P0",
   14,
   ""
  ],
  [
   "Python",
   "Variables and types",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Collections",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Loops and conditions",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Functions",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Modules and packages",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "File handling",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Exception handling",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Object-oriented programming",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "List comprehensions",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Regular expressions",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "JSON and CSV",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Timestamps and time zones",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Type annotations",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Logging",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "argparse",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Virtual environments",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Unit testing",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Dependency management",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Debugging",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Modular design",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Data processing",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Configuration management",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "Integration testing",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Python",
   "CLI and documentation",
   4,
   "0 Not started",
   "P0",
   70,
   ""
  ],
  [
   "Bash",
   "Variables and quoting",
   4,
   "0 Not started",
   "P0",
   21,
   ""
  ],
  [
   "Bash",
   "Conditions",
   4,
   "0 Not started",
   "P0",
   21,
   ""
  ],
  [
   "Bash",
   "Loops",
   4,
   "0 Not started",
   "P0",
   21,
   ""
  ],
  [
   "Bash",
   "Functions",
   4,
   "0 Not started",
   "P0",
   21,
   ""
  ],
  [
   "Bash",
   "Exit codes",
   4,
   "0 Not started",
   "P0",
   21,
   ""
  ],
  [
   "Bash",
   "Command substitution",
   4,
   "0 Not started",
   "P0",
   21,
   ""
  ],
  [
   "Bash",
   "Input and output redirection",
   4,
   "0 Not started",
   "P0",
   21,
   ""
  ],
  [
   "Bash",
   "Error handling",
   4,
   "0 Not started",
   "P0",
   21,
   ""
  ],
  [
   "Bash",
   "Script automation",
   4,
   "0 Not started",
   "P0",
   21,
   ""
  ],
  [
   "Git and GitHub",
   "Initialize a repository",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Git and GitHub",
   "Commits and history",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Git and GitHub",
   "Branches",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Git and GitHub",
   "Merging",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Git and GitHub",
   "Pull requests",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Git and GitHub",
   "Merge conflicts",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Git and GitHub",
   ".gitignore",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Git and GitHub",
   "Releases and tags",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Git and GitHub",
   "GitHub Actions",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Git and GitHub",
   "README and project evidence",
   4,
   "0 Not started",
   "P0",
   86,
   ""
  ],
  [
   "Web fundamentals",
   "HTML",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "CSS",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "DOM",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "HTTP methods",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Headers",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Status codes",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Requests and responses",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "HTTPS and TLS",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Cookies and sessions",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Authentication",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Authorization",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "REST APIs",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "JSON data",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Frontend and backend",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Web servers",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Reverse proxies",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Browser developer tools",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Same-origin policy",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "CORS",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web fundamentals",
   "Content Security Policy",
   4,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "Web security",
   "OWASP Top 10",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Broken access control",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Authentication failures",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Parameterized SQL",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "XSS prevention",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "CSRF protection",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "SSRF safeguards",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Object-level authorization",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "File upload controls",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Path safety",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Safe process invocation",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Security misconfiguration",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Secure library use",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "API permissions",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Business rules",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Security logging",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Burp request interpretation",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Input validation",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Secure defaults",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Credential protection",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "Web security",
   "Regression checks",
   4,
   "0 Not started",
   "P0",
   35,
   ""
  ],
  [
   "SQL",
   "Relational tables",
   3,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "SQL",
   "Keys and relationships",
   3,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "SQL",
   "SQLite",
   3,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "SQL",
   "Filtering",
   3,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "SQL",
   "Joins",
   3,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "SQL",
   "Aggregation",
   3,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "SQL",
   "Parameter binding",
   3,
   "0 Not started",
   "P0",
   28,
   ""
  ],
  [
   "JavaScript",
   "Variables and functions",
   3,
   "0 Not started",
   "P1",
   28,
   ""
  ],
  [
   "JavaScript",
   "DOM manipulation",
   3,
   "0 Not started",
   "P1",
   28,
   ""
  ],
  [
   "JavaScript",
   "Events",
   3,
   "0 Not started",
   "P1",
   28,
   ""
  ],
  [
   "JavaScript",
   "Client-side validation",
   3,
   "0 Not started",
   "P1",
   28,
   ""
  ],
  [
   "JavaScript",
   "Fetch and JSON",
   3,
   "0 Not started",
   "P1",
   28,
   ""
  ],
  [
   "JavaScript",
   "Error feedback",
   3,
   "0 Not started",
   "P1",
   28,
   ""
  ],
  [
   "Security reporting",
   "Assessment methodology",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Rules of engagement",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Scope and authorization",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Asset inventory",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Threat modeling",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Risk identification",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Evidence collection",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Vulnerability management",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "CVE",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "CWE",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "CVSS basics",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "False-positive analysis",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Risk prioritization",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Remediation",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Retesting",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Executive summaries",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Technical writing",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Security reporting",
   "Client briefing",
   4,
   "0 Not started",
   "P0",
   42,
   ""
  ],
  [
   "Windows",
   "Windows architecture",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Filesystem",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "NTFS permissions",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Users and groups",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Services",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Registry",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Event Viewer",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Defender",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Windows Firewall",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "PowerShell",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Task Scheduler",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Authentication",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Windows",
   "Security policies",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Domains",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Forests and trees",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Domain controllers",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Organizational units",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Group Policy",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "LDAP",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Kerberos",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "NTLM concepts",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Computer and user accounts",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Security groups",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "DNS integration",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Identity management",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Least privilege",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "Active Directory",
   "Authentication logging",
   3,
   "0 Not started",
   "P1",
   49,
   ""
  ],
  [
   "SOC operations",
   "SOC roles and responsibilities",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "EDR and XDR",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "IDS and IPS",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "Firewall monitoring",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "Endpoint telemetry",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "Alert severity",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "Alert prioritization",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "False positives and negatives",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "Detection basics",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "MITRE ATT&CK concepts",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SOC operations",
   "Escalation",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SIEM",
   "SIEM architecture",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SIEM",
   "Wazuh",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SIEM",
   "Log intake",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SIEM",
   "Normalization",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SIEM",
   "Correlation",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SIEM",
   "Dashboards",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SIEM",
   "Alert triage",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "SIEM",
   "Source coverage checks",
   3,
   "0 Not started",
   "P0",
   56,
   ""
  ],
  [
   "Incident response",
   "Response lifecycle",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Incident classification",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Alert triage",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Indicators of compromise",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Indicators of attack",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Timeline analysis",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Authentication events",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Web logs",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Endpoint investigation",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Phishing recognition",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Email header review",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Digital evidence preservation",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Chain of custody",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Metadata",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "File integrity",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Containment",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Recovery planning",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Root cause analysis",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Incident response",
   "Incident reporting",
   3,
   "0 Not started",
   "P1",
   63,
   ""
  ],
  [
   "Docker",
   "Container images",
   3,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Docker",
   "Dockerfile",
   3,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Docker",
   "Container lifecycle",
   3,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Docker",
   "Docker Compose",
   3,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Docker",
   "Storage and networks",
   3,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Docker",
   "Container security",
   3,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "IaaS PaaS SaaS",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "Shared responsibility",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "AWS basics",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "Azure basics",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "IAM policies and roles",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "Object storage",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "Virtual networking",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "Security groups",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "Audit logging",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "MFA",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "Cloud security",
   "Secret management",
   2,
   "0 Not started",
   "P1",
   77,
   ""
  ],
  [
   "DevSecOps",
   "CI/CD pipelines",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "DevSecOps",
   "Automated tests",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "DevSecOps",
   "Static code analysis",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "DevSecOps",
   "Software composition analysis",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "DevSecOps",
   "Dependency security",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "DevSecOps",
   "Secret scanning",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "DevSecOps",
   "Secure SDLC",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "DevSecOps",
   "Software bill of materials",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "DevSecOps",
   "Release decisions",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "DevSecOps",
   "Android file security",
   3,
   "0 Not started",
   "P1",
   81,
   ""
  ],
  [
   "AI security",
   "LLM basics",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "AI app architecture",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "Prompt injection risk",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "Information disclosure",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "Excessive agency",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "Supply chain risks",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "Data poisoning concepts",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "Model limits",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "Output validation",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "Human approval",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "AI security",
   "AI risk management",
   3,
   "0 Not started",
   "P2",
   84,
   ""
  ],
  [
   "Technical communication",
   "English explanations",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ],
  [
   "Technical communication",
   "Professional email",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ],
  [
   "Technical communication",
   "Executive briefings",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ],
  [
   "Technical communication",
   "Project walkthroughs",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ],
  [
   "Technical communication",
   "Interview practice",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ],
  [
   "Technical communication",
   "Documentation reading",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ],
  [
   "Technical communication",
   "Independent problem solving",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ],
  [
   "Technical communication",
   "Time management",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ],
  [
   "Technical communication",
   "Networking and outreach",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ],
  [
   "Technical communication",
   "Evidence-based CV writing",
   4,
   "0 Not started",
   "P0",
   90,
   ""
  ]
 ],
 "oldskills": [
  [
   "Networking",
   "TCP/IP and routing",
   2,
   "Draw the TCP handshake. Explain why two addresses in different subnets need a router.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Networking",
   "DNS and HTTPS",
   2,
   "Trace a browser request and explain certificate trust and a DNS failure.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Networking",
   "Wireshark",
   2,
   "Label DNS, TCP and TLS traffic in a permitted sample capture.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Linux",
   "Debian services",
   3,
   "Diagnose a failed local service from its status and journal. Document the fix.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Linux",
   "Permissions",
   3,
   "Explain an access denial from ownership and modes, then verify the intended access.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Engineering",
   "Git and Python",
   3,
   "Create a branch, review a small diff, run tests and explain how to undo a change.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Engineering",
   "Testing and linting",
   3,
   "Distinguish a failed test, a lint warning and a security finding using your own project.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Communication",
   "Technical demo",
   4,
   "Explain CLI project to a developer and a hiring manager in two minutes each.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Web security",
   "HTTP and cookies",
   5,
   "Annotate a sample response. Explain HttpOnly, Secure, SameSite and session expiry.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Web security",
   "Access control",
   5,
   "Draw a role matrix for a sample app and explain server-side permission checks.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Web security",
   "Input and output",
   6,
   "Explain context-aware encoding and parameterized SQL using safe examples.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Web security",
   "Browser security",
   6,
   "Compare CORS, same-origin policy and CSP using a simple diagram.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Web security",
   "Burp Suite basics",
   7,
   "Read your own training request and explain the method, headers, response and trust boundary.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Communication",
   "Risk reporting",
   7,
   "Write a finding with scope, evidence, likely impact, fix and retest.",
   "Unassessed",
   "",
   ""
  ],
  [
   "SOC",
   "SIEM and EDR",
   9,
   "Explain which data each collects and what neither tool can confirm.",
   "Unassessed",
   "",
   ""
  ],
  [
   "SOC",
   "Event normalization",
   10,
   "Convert two sample timestamps to UTC and identify a missing field.",
   "Unassessed",
   "",
   ""
  ],
  [
   "SOC",
   "Alert triage",
   11,
   "Give two plausible explanations for a synthetic alert and state what evidence distinguishes them.",
   "Unassessed",
   "",
   ""
  ],
  [
   "SOC",
   "Incident response",
   12,
   "Brief a teammate on scope, urgency, uncertainty and the next action.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Windows",
   "Windows event logs",
   13,
   "Identify the account, host, time and outcome in a sample sign-in record.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Windows",
   "Active Directory",
   14,
   "Explain users, groups, a domain controller, Group Policy and Kerberos at a high level.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Engineering",
   "Python from scratch",
   15,
   "Write a parser with error handling and three tests in 45 minutes without generated code.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Engineering",
   "CLI and files",
   16,
   "Read a sample log and export a summary. Explain failure handling and exit codes.",
   "Unassessed",
   "",
   ""
  ],
  [
   "App security",
   "Data protection",
   17,
   "Map file retention, secrets and deletion in your converter.",
   "Unassessed",
   "",
   ""
  ],
  [
   "App security",
   "CI and dependencies",
   19,
   "Explain a pipeline failure and justify whether it should delay release.",
   "Unassessed",
   "",
   ""
  ],
  [
   "Communication",
   "Interview English",
   22,
   "Explain a trade-off and a mistake in under two minutes without notes.",
   "Unassessed",
   "",
   ""
  ]
 ],
 "projects": [
  [
   7,
   "Network notes",
   "Planned",
   "P1",
   "A diagram, a packet analysis and a one-page protocol reference.",
   ""
  ],
  [
   14,
   "Debian security review",
   "Planned",
   "P1",
   "Administrative checklist and five troubleshooting examples.",
   ""
  ],
  [
   21,
   "Python and Bash utilities",
   "Planned",
   "P0",
   "Three Python programs, one Bash script and ten tests. Explain the core code without assistance.",
   ""
  ],
  [
   28,
   "Flask web application",
   "Planned",
   "P1",
   "Show a working frontend, local API, database and setup instructions.",
   ""
  ],
  [
   35,
   "Web security case study",
   "Planned",
   "P0",
   "Demonstrate one control, a negative test and a documented limitation.",
   ""
  ],
  [
   42,
   "Assessment report",
   "Planned",
   "P0",
   "Include scope, methodology, evidence, business impact, severity, fixes, retesting and limits.",
   ""
  ],
  [
   49,
   "Windows and AD notes",
   "Planned",
   "P1",
   "A domain diagram, five PowerShell scripts and a permissions review.",
   ""
  ],
  [
   56,
   "Mini SOC home lab",
   "Planned",
   "P0",
   "Architecture, dashboard, sanitized examples and a collection-to-escalation walkthrough.",
   ""
  ],
  [
   63,
   "Incident portfolio",
   "Planned",
   "P0",
   "Five documented alert reviews, two incident reports and one response playbook.",
   ""
  ],
  [
   70,
   "Python log analyzer",
   "Planned",
   "P0",
   "Parse Linux and sample Windows events. Handle duplicates, timezones and malformed data. Export reports with tests.",
   ""
  ],
  [
   77,
   "DevSecOps pipeline",
   "Planned",
   "P1",
   "Start the local containerized app. Reproduce automated tests and explain a security check.",
   ""
  ],
  [
   84,
   "Markdown converter review",
   "Planned",
   "P0",
   "Map temporary files, credentials and permissions. Show test results and unresolved issues.",
   ""
  ],
  [
   84,
   "AI threat model",
   "Planned",
   "P2",
   "Document trust boundaries, output checks and human approvals for a fictional AI app.",
   ""
  ],
  [
   85,
   "CLI project verification",
   "Planned",
   "P0",
   "Record test results, checks, licenses and known limitations for your CLI project.",
   ""
  ],
  [
   86,
   "Professional portfolio",
   "Planned",
   "P0",
   "Verify two sanitized case studies while signed out. Check contribution statements and links.",
   ""
  ]
 ],
 "milestones": [
  [
   "CLI project",
   1,
   "Modular CLI",
   "Create a modular Python tool that summarizes local sample logs.",
   "Planned",
   ""
  ],
  [
   "CLI project",
   1,
   "HTML and JSON reports",
   "Implement both report formats with synthetic data.",
   "Planned",
   ""
  ],
  [
   "CLI project",
   3,
   "Fresh quality checks",
   "Record commit, date and test results. Compare with your baseline.",
   "Planned",
   ""
  ],
  [
   "CLI project",
   3,
   "Review release risks",
   "Document data handling, errors and dependency licensing.",
   "Planned",
   ""
  ],
  [
   "CLI project",
   4,
   "Private release notes",
   "Document open risks, dependencies, supported versions and remaining integration tests.",
   "Planned",
   ""
  ],
  [
   "CLI project",
   4,
   "Public case study",
   "Use synthetic input, an architecture diagram, a sample report and a two-minute demo.",
   "Planned",
   ""
  ],
  [
   "SOC lab",
   9,
   "Lab diagram",
   "Show a log source, collector and dashboard. Start with one source on the 16 GB laptop.",
   "Planned",
   ""
  ],
  [
   "SOC lab",
   10,
   "Log collection",
   "Import sample records into Wazuh or a local viewer. Match event times and counts.",
   "Planned",
   ""
  ],
  [
   "SOC lab",
   11,
   "Five alert reviews",
   "For each alert, identify facts, context, likely false positives and escalation criteria.",
   "Planned",
   ""
  ],
  [
   "SOC lab",
   12,
   "Incident playbook",
   "Write the steps a teammate can follow to review, prioritize and document a suspicious sign-in.",
   "Planned",
   ""
  ],
  [
   "SOC lab",
   12,
   "Reviewable demo",
   "Show one anonymized event from collection to decision and explain one blind spot.",
   "Planned",
   ""
  ],
  [
   "Log analyzer",
   15,
   "Input contract",
   "Define required fields and synthetic examples for valid, missing and malformed lines.",
   "Planned",
   ""
  ],
  [
   "Log analyzer",
   15,
   "Independent Python code",
   "Write parsing and timestamp handling without AI help. Explain each function.",
   "Planned",
   ""
  ],
  [
   "Log analyzer",
   15,
   "Tests",
   "Include malformed input, empty files and timezone boundaries. Check rejected counts.",
   "Planned",
   ""
  ],
  [
   "Log analyzer",
   16,
   "Outputs",
   "Export JSON and CSV. Reconcile totals and verify chronological order.",
   "Planned",
   ""
  ],
  [
   "Log analyzer",
   16,
   "Reproducible release",
   "Run in a clean environment with pytest and Ruff. Record a short walkthrough.",
   "Planned",
   ""
  ],
  [
   "Converter",
   1,
   "Build Android APK",
   "Build a test document converter using dummy files.",
   "Planned",
   ""
  ],
  [
   "Converter",
   1,
   "Device test",
   "Test on a device or emulator and record the result.",
   "Planned",
   ""
  ],
  [
   "Converter",
   17,
   "Threat model",
   "Map storage, API credentials and temporary files. Identify trust boundaries.",
   "Planned",
   ""
  ],
  [
   "Converter",
   18,
   "Input and cleanup tests",
   "Check size limits, unsupported formats and deletion after failure using safe samples.",
   "Planned",
   ""
  ],
  [
   "Converter",
   19,
   "Regression test",
   "Show that one previously failing case now passes. Document remaining risk.",
   "Planned",
   ""
  ],
  [
   "Converter",
   20,
   "Security case study",
   "Explain your contribution, AI assistance, tests and the limits of your review.",
   "Planned",
   ""
  ],
  [
   "Reports",
   7,
   "Web assessment",
   "Explain one permitted exercise with scope, evidence, impact and remediation.",
   "Planned",
   ""
  ],
  [
   "Reports",
   8,
   "Second assessment",
   "Have a peer check a separate report for clarity. Record corrections and a retest.",
   "Planned",
   ""
  ],
  [
   "Reports",
   12,
   "Incident report one",
   "Write a timeline, confidence level and next steps for a synthetic alert.",
   "Planned",
   ""
  ],
  [
   "Reports",
   12,
   "Incident report two",
   "Explain why a second event is benign or needs escalation. Include uncertainty.",
   "Planned",
   ""
  ],
  [
   "Reports",
   14,
   "Access review",
   "Compare intended and effective permissions in a sample Linux or Windows setup.",
   "Planned",
   ""
  ],
  [
   "Reports",
   20,
   "Software review",
   "Document one risk, a design decision and how you verified the fix.",
   "Planned",
   ""
  ],
  [
   "Career",
   1,
   "Tailored CVs",
   "Prepare separate engineer and intern versions.",
   "Planned",
   ""
  ],
  [
   "Career",
   1,
   "Professional profile",
   "Align LinkedIn and GitHub with your certification, student status and project responsibilities.",
   "Planned",
   ""
  ],
  [
   "Career",
   4,
   "Project introduction",
   "Explain one design trade-off and one limitation without reading notes.",
   "Planned",
   ""
  ],
  [
   "Career",
   21,
   "Portfolio links",
   "Check two shareable work samples from a signed-out browser. Hide private identifiers.",
   "Planned",
   ""
  ],
  [
   "Career",
   23,
   "Application review",
   "Compare responses by role and market. Make one targeted change and record it.",
   "Planned",
   ""
  ],
  [
   "Career",
   24,
   "Final mock interview",
   "Explain a project and incident. Save feedback and your next practice objective.",
   "Planned",
   ""
  ]
 ],
 "tools": [
  [
   "Operating system",
   "Debian Linux",
   "P0",
   "Planned",
   "Explain services and permission troubleshooting.",
   ""
  ],
  [
   "Operating system",
   "Windows",
   "P1",
   "Planned",
   "Read an event and explain its significance.",
   ""
  ],
  [
   "Networking",
   "Wireshark",
   "P0",
   "Planned",
   "Label a permitted packet trace.",
   ""
  ],
  [
   "Networking",
   "Cisco Packet Tracer",
   "P1",
   "Planned",
   "Draw a small office network.",
   ""
  ],
  [
   "Networking",
   "tcpdump",
   "P1",
   "Planned",
   "Read a sample capture and identify protocols.",
   ""
  ],
  [
   "Networking",
   "dig",
   "P0",
   "Planned",
   "Explain a DNS answer and TTL.",
   ""
  ],
  [
   "Networking",
   "curl",
   "P0",
   "Planned",
   "Read headers from a local application.",
   ""
  ],
  [
   "Programming",
   "Python",
   "P0",
   "Planned",
   "Write and test a parser.",
   ""
  ],
  [
   "Programming",
   "Bash",
   "P0",
   "Planned",
   "Automate a local resource summary.",
   ""
  ],
  [
   "Programming",
   "PowerShell",
   "P1",
   "Planned",
   "Summarize a local service list.",
   ""
  ],
  [
   "Programming",
   "JavaScript",
   "P1",
   "Planned",
   "Explain a browser event handler.",
   ""
  ],
  [
   "Database",
   "SQL",
   "P0",
   "Planned",
   "Explain a join and a bound parameter.",
   ""
  ],
  [
   "Database",
   "SQLite",
   "P0",
   "Planned",
   "Build a local sample database.",
   ""
  ],
  [
   "Development",
   "Git",
   "P0",
   "Planned",
   "Inspect a diff and merge a branch.",
   ""
  ],
  [
   "Development",
   "GitHub",
   "P0",
   "Planned",
   "Document a project with a clean README.",
   ""
  ],
  [
   "Development",
   "VS Code",
   "P1",
   "Planned",
   "Follow a function in the debugger.",
   ""
  ],
  [
   "Development",
   "Python venv",
   "P0",
   "Planned",
   "Recreate a clean test environment.",
   ""
  ],
  [
   "Web",
   "Browser DevTools",
   "P0",
   "Planned",
   "Explain a local HTTP response.",
   ""
  ],
  [
   "Web",
   "Burp Suite Community",
   "P0",
   "Planned",
   "Interpret one permitted training request.",
   ""
  ],
  [
   "Web",
   "Postman or Bruno",
   "P1",
   "Planned",
   "Check a normal local API response.",
   ""
  ],
  [
   "Web",
   "Flask",
   "P1",
   "Planned",
   "Serve a JSON response locally.",
   ""
  ],
  [
   "SOC",
   "Wazuh",
   "P0",
   "Planned",
   "Trace a sample event through the monitoring workflow.",
   ""
  ],
  [
   "SOC",
   "Windows Event Viewer",
   "P0",
   "Planned",
   "Read a logon event and its fields.",
   ""
  ],
  [
   "SOC",
   "Sysmon",
   "P1",
   "Planned",
   "Describe the context in a sample process event.",
   ""
  ],
  [
   "SOC",
   "Splunk",
   "P1",
   "Planned",
   "Explain a log count by category.",
   ""
  ],
  [
   "SOC",
   "Elastic Stack",
   "P2",
   "Planned",
   "Describe collection, indexing and visualization.",
   ""
  ],
  [
   "Forensics",
   "Autopsy",
   "P2",
   "Planned",
   "Review metadata in a sample evidence set.",
   ""
  ],
  [
   "Virtualization",
   "KVM/QEMU",
   "P1",
   "Planned",
   "Explain guest resources and host constraints.",
   ""
  ],
  [
   "Virtualization",
   "Virtual Machine Manager",
   "P1",
   "Planned",
   "Document a lab VM configuration.",
   ""
  ],
  [
   "DevOps",
   "Docker",
   "P1",
   "Planned",
   "Run a local container and describe its lifecycle.",
   ""
  ],
  [
   "DevOps",
   "Docker Compose",
   "P1",
   "Planned",
   "Connect an app and database.",
   ""
  ],
  [
   "DevOps",
   "GitHub Actions",
   "P1",
   "Planned",
   "Explain one test workflow.",
   ""
  ],
  [
   "Quality",
   "pytest",
   "P0",
   "Planned",
   "Write tests for normal and invalid data.",
   ""
  ],
  [
   "Quality",
   "Ruff",
   "P0",
   "Planned",
   "Interpret a lint message and verify a correction.",
   ""
  ],
  [
   "Quality",
   "Bandit",
   "P1",
   "Planned",
   "Explain a warning in your own code.",
   ""
  ],
  [
   "Quality",
   "Mypy",
   "P1",
   "Planned",
   "Resolve a type mismatch.",
   ""
  ],
  [
   "Engineering",
   "Semgrep",
   "P1",
   "Planned",
   "Review a secure coding warning in a private project.",
   ""
  ],
  [
   "Engineering",
   "Trivy",
   "P1",
   "Planned",
   "Review a dependency report for your own image.",
   ""
  ],
  [
   "Documentation",
   "Markdown",
   "P0",
   "Planned",
   "Write a reproducible case study.",
   ""
  ],
  [
   "Documentation",
   "Obsidian",
   "P1",
   "Planned",
   "Link a project note to a concept.",
   ""
  ],
  [
   "Documentation",
   "draw.io",
   "P1",
   "Planned",
   "Draw a service and data-flow diagram.",
   ""
  ],
  [
   "Productivity",
   "Google Sheets",
   "P1",
   "Planned",
   "Record progress and check weekly totals.",
   ""
  ]
 ],
 "habits": [
  [
   "English speaking",
   "15 minutes",
   "Daily",
   "Planned",
   "Explain a technical decision aloud.",
   ""
  ],
  [
   "Technical writing",
   "1 summary",
   "Weekly",
   "Planned",
   "Turn one exercise into a one-page explanation.",
   ""
  ],
  [
   "Professional email",
   "2 drafts",
   "Weekly",
   "Planned",
   "Practice a concise application and a follow-up.",
   ""
  ],
  [
   "Presentation",
   "1 recording",
   "Weekly",
   "Planned",
   "Explain an architecture diagram or report.",
   ""
  ],
  [
   "Interview",
   "1 mock",
   "Weekly",
   "Planned",
   "Use the Interviews tab and repeat weak answers.",
   ""
  ],
  [
   "Problem solving",
   "3 exercises",
   "Weekly",
   "Planned",
   "Solve before asking for feedback.",
   ""
  ],
  [
   "Time management",
   "Update the log",
   "Daily",
   "Planned",
   "Record actual hours and the next action.",
   ""
  ],
  [
   "Networking",
   "5 connections",
   "Weekly",
   "Planned",
   "Reach out with a specific professional question.",
   ""
  ],
  [
   "LinkedIn",
   "1 technical post",
   "Weekly",
   "Planned",
   "Share a lesson without sensitive evidence.",
   ""
  ],
  [
   "Documentation",
   "20 minutes",
   "Daily",
   "Planned",
   "Read one section and explain it from memory.",
   ""
  ],
  [
   "Research",
   "1 paper",
   "Weekly",
   "Planned",
   "Summarize question, method and limitation.",
   ""
  ],
  [
   "Applications",
   "6–10 suitable roles",
   "Weekly",
   "Planned",
   "Record actual submissions in Applications.",
   ""
  ],
  [
   "GitHub",
   "1 improvement",
   "Weekly",
   "Planned",
   "Refine a README, test or example.",
   ""
  ]
 ],
 "commands": [
  [
   "Network configuration     ip addr, ip route, ip neigh, ss -tuln"
  ],
  [
   "Connectivity and DNS     ping, traceroute, dig, nslookup, host, curl"
  ],
  [
   "Files and text     ls, find, grep, awk, sed, cut, sort, uniq, xargs"
  ],
  [
   "Access and services     chmod, chown, getfacl, ps, top, htop, systemctl, journalctl"
  ],
  [
   "Storage and archives     df, du, free, tar, rsync"
  ]
 ],
 "resources": [
  [
   "Networking",
   "Practical Networking",
   "https://www.practicalnetworking.net/"
  ],
  [
   "Networking",
   "Professor Messer",
   "https://www.professormesser.com/"
  ],
  [
   "Networking",
   "Cloudflare Learning",
   "https://www.cloudflare.com/learning/"
  ],
  [
   "Networking",
   "Cisco learning",
   "https://skillsforall.com/"
  ],
  [
   "Debian",
   "Linux Journey",
   "https://linuxjourney.com/"
  ],
  [
   "Debian",
   "Linux Command Line",
   "https://linuxcommand.org/tlcl.php"
  ],
  [
   "Shell",
   "Bash manual",
   "https://www.gnu.org/software/bash/manual/"
  ],
  [
   "Shell",
   "Debian handbook",
   "https://www.debian.org/doc/manuals/debian-handbook/"
  ],
  [
   "Python",
   "CS50P",
   "https://cs50.harvard.edu/python/"
  ],
  [
   "Python",
   "Automate the Boring Stuff",
   "https://automatetheboringstuff.com/"
  ],
  [
   "Software",
   "GitHub Skills",
   "https://skills.github.com/"
  ],
  [
   "Software",
   "Real Python",
   "https://realpython.com/"
  ],
  [
   "Web",
   "freeCodeCamp",
   "https://www.freecodecamp.org/"
  ],
  [
   "Web",
   "MDN",
   "https://developer.mozilla.org/"
  ],
  [
   "Web security",
   "OWASP Top 10",
   "https://owasp.org/www-project-top-ten/"
  ],
  [
   "Web security",
   "OWASP API Security",
   "https://owasp.org/www-project-api-security/"
  ],
  [
   "Reporting",
   "FIRST CVSS",
   "https://www.first.org/cvss/"
  ],
  [
   "Reporting",
   "CWE",
   "https://cwe.mitre.org/"
  ],
  [
   "Windows",
   "Sysinternals",
   "https://learn.microsoft.com/en-us/sysinternals/"
  ],
  [
   "Windows",
   "Microsoft Learn",
   "https://learn.microsoft.com/"
  ],
  [
   "SOC",
   "MITRE ATT&CK",
   "https://attack.mitre.org/"
  ],
  [
   "SOC",
   "Elastic docs",
   "https://www.elastic.co/docs/"
  ],
  [
   "Monitoring",
   "Splunk training",
   "https://www.splunk.com/en_us/training.html"
  ],
  [
   "Monitoring",
   "Wazuh docs",
   "https://documentation.wazuh.com/"
  ],
  [
   "Investigations",
   "CyberDefenders",
   "https://cyberdefenders.org/"
  ],
  [
   "Investigations",
   "LetsDefend",
   "https://letsdefend.io/"
  ],
  [
   "Forensics",
   "Autopsy",
   "https://www.autopsy.com/"
  ],
  [
   "Forensics",
   "Blue Team Labs",
   "https://blueteamlabs.online/"
  ],
  [
   "Cloud",
   "AWS Skill Builder",
   "https://skillbuilder.aws/"
  ],
  [
   "Cloud",
   "Azure learning",
   "https://learn.microsoft.com/en-us/training/azure/"
  ],
  [
   "DevSecOps",
   "OWASP DevSecOps",
   "https://owasp.org/www-project-devsecops-guideline/"
  ],
  [
   "DevSecOps",
   "GitHub Actions",
   "https://docs.github.com/en/actions"
  ],
  [
   "Mobile",
   "OWASP MAS",
   "https://mas.owasp.org/"
  ],
  [
   "Mobile",
   "Android security",
   "https://developer.android.com/privacy-and-security"
  ],
  [
   "AI security",
   "NIST AI RMF",
   "https://www.nist.gov/itl/ai-risk-management-framework"
  ],
  [
   "AI security",
   "Google SAIF",
   "https://saif.google/"
  ]
 ],
 "interviews": [
  [
   "Networking",
   "What happens after you enter a URL?",
   "Explain DNS, transport, TLS, HTTP and the browser response in order.",
   "Untried",
   "",
   ""
  ],
  [
   "Networking",
   "Why use TCP instead of UDP?",
   "Discuss reliability, ordering, latency and an application for each.",
   "Untried",
   "",
   ""
  ],
  [
   "Networking",
   "How does DNS resolution work?",
   "Distinguish the resolver, cache, authoritative server and TTL.",
   "Untried",
   "",
   ""
  ],
  [
   "Networking",
   "Why might two hosts need a router?",
   "Use a subnet example and explain the default gateway.",
   "Untried",
   "",
   ""
  ],
  [
   "Networking",
   "What does NAT change?",
   "Describe address translation and distinguish it from firewall policy.",
   "Untried",
   "",
   ""
  ],
  [
   "Networking",
   "What makes a certificate trustworthy?",
   "Cover hostname, chain, validity and a reason to stop a connection.",
   "Untried",
   "",
   ""
  ],
  [
   "Linux",
   "How does a process differ from a service?",
   "Explain supervision, lifecycle and logs.",
   "Untried",
   "",
   ""
  ],
  [
   "Linux",
   "Why can a user read a file but fail to open its path?",
   "Explain file modes, ownership and directory traversal permissions.",
   "Untried",
   "",
   ""
  ],
  [
   "Linux",
   "How would you investigate a local service failure?",
   "Describe status, logs, configuration, one change and a retest.",
   "Untried",
   "",
   ""
  ],
  [
   "Linux",
   "How do you identify a listening application?",
   "Name a local tool and explain address, port, protocol and process.",
   "Untried",
   "",
   ""
  ],
  [
   "Linux",
   "How do sudo and su differ?",
   "Describe identity, scope of privileges, policy and audit trails.",
   "Untried",
   "",
   ""
  ],
  [
   "Web",
   "How do authentication and authorization differ?",
   "Give an example of a logged-in user who should be denied access.",
   "Untried",
   "",
   ""
  ],
  [
   "Web",
   "What does a session cookie do?",
   "Explain the server session, cookie flags and logout.",
   "Untried",
   "",
   ""
  ],
  [
   "Web",
   "How should developers prevent XSS?",
   "Cover untrusted output, context-specific encoding and CSP limits.",
   "Untried",
   "",
   ""
  ],
  [
   "Web",
   "Why use parameterized database queries?",
   "Explain separation of query structure and user data.",
   "Untried",
   "",
   ""
  ],
  [
   "Web",
   "What does CORS control?",
   "Explain origins, browser enforcement and why APIs still need authorization.",
   "Untried",
   "",
   ""
  ],
  [
   "Web",
   "Why can server-side URL fetching be risky?",
   "Discuss trust boundaries, allowed destinations and safe redirects.",
   "Untried",
   "",
   ""
  ],
  [
   "Web",
   "Why should a client verify TLS certificates?",
   "Explain impersonation risk, hostname matching and safe failures.",
   "Untried",
   "",
   ""
  ],
  [
   "SOC",
   "What does a SIEM do?",
   "Describe collection, correlation, review and one blind spot.",
   "Untried",
   "",
   ""
  ],
  [
   "SOC",
   "How do IDS and IPS differ?",
   "Compare visibility, blocking and a false-positive consequence.",
   "Untried",
   "",
   ""
  ],
  [
   "SOC",
   "What is a false negative?",
   "Compare a missed incident with a benign event that triggers an alert.",
   "Untried",
   "",
   ""
  ],
  [
   "SOC",
   "What do you check after a sign-in alert?",
   "State the event context, corroborating evidence and escalation decision.",
   "Untried",
   "",
   ""
  ],
  [
   "SOC",
   "How does EDR help an analyst?",
   "Explain endpoint telemetry, investigation and visibility limits.",
   "Untried",
   "",
   ""
  ],
  [
   "SOC",
   "What belongs in an incident report?",
   "Cover timeline, scope, evidence, uncertainty and actions.",
   "Untried",
   "",
   ""
  ],
  [
   "Projects",
   "Why did you build CLI project?",
   "Name its user, scope, constraints and a decision you made.",
   "Untried",
   "",
   ""
  ],
  [
   "Projects",
   "Draw your toolkit from memory.",
   "Trace one input to its report and explain an error path.",
   "Untried",
   "",
   ""
  ],
  [
   "Projects",
   "Describe a difficult bug.",
   "Explain the symptom, root cause, change and retest.",
   "Untried",
   "",
   ""
  ],
  [
   "Projects",
   "What did the 49 tests prove?",
   "Give the historical context, one tested behavior and a gap.",
   "Untried",
   "",
   ""
  ],
  [
   "Projects",
   "How did you use AI in your work?",
   "Separate generated work from your decisions and independent checks.",
   "Untried",
   "",
   ""
  ],
  [
   "Projects",
   "What would stop you releasing the project?",
   "Explain one unresolved risk, its impact and the evidence needed.",
   "Untried",
   "",
   ""
  ]
 ],
 "assessment": [
  [
   10,
   "Network path and DNS",
   "",
   "Explain a request, read a trace and solve a subnet problem.",
   "",
   ""
  ],
  [
   10,
   "Linux administration",
   "",
   "Diagnose a service failure and explain the permission model.",
   "",
   ""
  ],
  [
   15,
   "Python and scripting",
   "",
   "Write a parser from memory and test a malformed line.",
   "",
   ""
  ],
  [
   15,
   "Web application security",
   "",
   "Explain a control and demonstrate how your app verifies it.",
   "",
   ""
  ],
  [
   10,
   "Windows and AD",
   "",
   "Interpret a sample event and explain group access.",
   "",
   ""
  ],
  [
   10,
   "SOC and incident response",
   "",
   "Triage an alert and give an incident handoff.",
   "",
   ""
  ],
  [
   10,
   "Security reporting",
   "",
   "Write a precise, actionable finding with evidence.",
   "",
   ""
  ],
  [
   10,
   "Portfolio projects",
   "",
   "Demo two projects, ownership, limits and verification.",
   "",
   ""
  ],
  [
   5,
   "Technical communication",
   "",
   "Give a short introduction and explain a trade-off.",
   "",
   ""
  ],
  [
   5,
   "Git, cloud and DevSecOps",
   "",
   "Explain a commit, a pipeline failure and a cloud policy.",
   "",
   ""
  ]
 ],
 "budget": [
  [
   "Technical study",
   4,
   "Explain a concept, work through an exercise and repeat it without notes."
  ],
  [
   "Independent Python",
   3,
   "Write a small function and tests yourself before asking for review."
  ],
  [
   "Portfolio projects",
   4,
   "Finish one milestone and keep an example you can show."
  ],
  [
   "Defensive practice",
   3,
   "Review local or synthetic logs. Write down uncertainty and next steps."
  ],
  [
   "Applications",
   2,
   "Shortlist local and remote roles for which you are eligible."
  ],
  [
   "Interview practice",
   1,
   "Record an answer, check it against the criteria and retry."
  ],
  [
   "Research",
   1,
   "Keep a weekly block for your paper and university commitments."
  ]
 ],
 "apps": []
}; const $=id=>document.getElementById(id), esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const paths={search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',expand:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 1 1 16 0',overview:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',calendar:'M3 7q0-2 2-2h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2zM7 3v4m10-4v4M3 10h18M7 14h1m4 0h1m4 0h.1M7 17h1m4 0h1',chart:'M3 19l5-6 4 3 8-10m-6 0h6v6',skills:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',folder:'M3 6q0-2 2-2h5l2 3h7q2 0 2 2v9q0 2-2 2H5q-2 0-2-2zM3 10h18',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',brief:'M3 9q0-2 2-2h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2zM8 7V4h8v3M3 12q9 4 18 0M12 13v3',chat:'M21 11a9 8 0 0 1-13 7.2L3 20l1.4-4.6A9 8 0 1 1 21 11M8 11h.1m4 0h.1m4 0h.1',timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 6V2m-3 0h6M18 8l2-2m-8 8 3-4',time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',settings:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',play:'M6 4v16l13-8z',stop:'M5 5h14v14H5z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',check:'m5 12 4 4L19 6',checklist:'M9 4H5v17h14V4h-4M9 2h6v4H9zM8 13l3 3 5-6',target:'M20 11a8.5 8.5 0 1 1-7-7m3 8a4 4 0 1 1-4-4m0 4 6-6m-1 1V4l3-2v3h3l-3 2z',flame:'M10 21C1 17 6 9 9 8q-1 3 2 4 4-5 1-10c7 4 12 15 2 19q3-4-2-7-4 4-2 7Z',close:'M6 6l12 12M6 18 18 6',down:'M6 9l6 6 6-6',edit:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4',more:'M6 12h.1M12 12h.1m5.9 0h.1',plus:'M5 12h14M12 5v14',history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l4 2',link:'M10 14a4 4 0 0 0 6 0l4-4a4.2 4.2 0 1 0-6-6l-2 2M14 10a4 4 0 0 0-6 0l-4 4a4.2 4.2 0 1 0 6 6l2-2',circle:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M8 12l3 3 5-6'};
function ic(n,s=18){return `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${['pause','stop','play'].includes(n)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`}
const nav=[['Dashboard','overview'],['Daily plan','calendar'],['Skills','skills'],['Projects','folder'],['Toolkit','book'],['Weekly review','chart'],['Session log','history'],['Interview prep','chat'],['Applications','brief'],['Assessment','checklist'],['Settings','settings']];
const brand=`<button type="button" class="brand" data-action="home()" aria-label="Studylog home" title="Dashboard"><span class="logo"><svg viewBox="0 0 32 32"><path d="M2 9 16 2l14 7-14 7z" fill="white"/><path d="m2 16 5-2.5 9 4.5 9-4.5 5 2.5-14 7z" fill="#dad9ff"/><path d="m2 23 5-2.5 9 4.5 9-4.5 5 2.5-14 7z" fill="#a7a4ff"/></svg></span>Studylog</button>`;
const btn=(t,action,cls='',icon='',alt='')=>`<button type="button" class="${cls}" data-action="${action}" ${alt?'aria-label="'+esc(alt)+'" title="'+esc(alt)+'"':''}>${icon?ic(icon):''}${t}</button>`;
const opt=(a,v)=>a.map((t,i)=>`<option value="${esc(t)}" ${t==v?'selected':''}>${esc(t)}</option>`).join('');
const link=(txt,url,cl='')=>/^https?:\/\//i.test(url)?`<a class="${cl}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${ic('book')} ${esc(txt)}</a>`:'';
const pad=n=>String(n).padStart(2,'0'),sum=a=>a.reduce((a,b)=>a+b,0),pct=n=>+(n*100).toFixed(1)+'%',clock=s=>[Math.floor(s/3600),Math.floor(s/60)%60,Math.floor(s%60)].map(pad).join(':'),hrs=s=>s<60&&s>0?Math.floor(s)+'s':Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'m';
const today=(d=Date.now())=>new Date(d-new Date(d).getTimezoneOffset()*60000).toISOString().slice(0,10),shift=(d,i)=>new Date(Date.parse(d)+i*86400000).toISOString().slice(0,10),fmt=(d,o={day:'numeric',month:'short'})=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{...o,timeZone:'UTC'}),daydate=i=>shift(st[k+'start']||today(),i);
const guestKey='studylog-public-guest-v1';
let accountReady=false,account=null, cloud=null, hosted=false, KEY=guestKey, authFailure=false;
function accountPanel(){
 return '<div class="profile"><div class="avatar">'+ic('user')+'</div><div class="grow"><b>'+ (hosted?'My account':'Guest mode')+'</b><small id="status" data-action="go(10)">'+esc(saveText)+'</small></div></div><div class="space"></div>'+btn(hosted?'Account & sync':'Sign in to sync','accountBox()','primary accountBtn')
}
function guestData(){
 try{const value=JSON.parse(localStorage.getItem(guestKey))?.st;return value&&valid(value)&&Object.keys(value).some(k=>!['v','shortstart','longstart','logs','apps','timer'].includes(k)||(['logs','apps'].includes(k)&&value[k].length)||(k==='timer'&&value.timer))?value:null}catch{return null}
}
function accountBox(){
 drawer(false);
 const m=$('modal');
 const button=hosted?btn('Sign out','logout()','primary'):cloud?btn('Sign in with Google','login()','primary'):'';
 const details=hosted?'Progress syncs to your account. Anyone using this browser while signed in can access it. Sign out on shared devices.':cloud?'Use your Google account to save progress and resume on your other devices. Refresh an open tab to load changes from another device.':authFailure?'Google services could not load. Refresh to try again or continue with local progress.':'Google sign-in is not configured on this copy. Continue as a guest. Use Settings to transfer a backup.';
 m.innerHTML='<div class="card"><div class="title"><h2>'+(hosted?'Account & sync':'Save your progress')+'</h2>'+btn('','closeModal()','plain','close','Close')+'</div><p>'+esc(details)+'</p><a class="tiny" href="https://github.com/Soyab-Ahmed-Safi/studylog/blob/main/PRIVACY.md" target="_blank" rel="noopener">Privacy and storage</a><div class="muted">'+(hosted?'Sync status · '+esc(saveText):'Guest progress stays in this browser. Clearing site data can erase it. Account and guest records are separate. You can copy guest progress after signing in.')+'</div>'+(hosted&&guestData()?btn('Copy guest progress into account','copyGuest()')+'<div class="space"></div>':'')+(hosted&&(dirty||conflict)?'<p>Sync pending. Resolve conflicts or export a backup in Settings before signing out.</p>':'')+'<div class="row wrap end">'+btn(hosted?'Back':'Continue as guest','closeModal()')+button+'</div></div>';m.showModal()
}
function copyGuest(){
 let g=guestData();if(!g||dirty||conflict||busy||saveText!=='Synced'){alert('Wait for sync to finish first.');return}
 if(!confirm('Replace both account plans with the guest copy? Export an account backup first if you need it.'))return;
 st=g;closeModal();selected=null;save();go(0)
}
async function login(){try{await cloud.login();location.reload()}catch(e){alert('Google sign-in did not finish. You can continue as a guest.')}}
async function logout(){try{await cloud.logout();location.reload()}catch{alert('Sign-out could not be confirmed. Try again.')}}
function requestStudy(options={}){
 if(!cloud||account!==cloud.id())throw Error('Account changed');
 return cloud.request(options);
}
function useAccount(id){
 account=id||null;hosted=!!account;KEY=hosted?'studylog-account-'+account:guestKey;
 st=initial();rev=0;dirty=conflict=false;selected=null;restore();
 if(!hosted)cache();
 saveText=hosted?'Connecting…':savedOK?'Saved on device':'Export to save';
 started=true;accountReady=!hosted;render();sync()
}
async function boot(){
 try{
 if(typeof firebaseConfig!=='undefined'&&firebaseConfig?.projectId){
 const {connect}=await import('./google.js?v='+Date.now().toString(36));cloud=await connect(firebaseConfig,typeof appCheckSiteKey==="string"?appCheckSiteKey:null);useAccount(cloud.id());cloud.watch(id=>{if(account!==id)location.reload()});return
 }
 }catch(error){console.warn('Account setup failed',error.code||error.name);authFailure=true}
 useAccount(null);if(authFailure)notice('Account unavailable. Using separate guest storage.')
}

const initial=()=>({v:1,shortstart:today(),longstart:today(),logs:[],apps:DATA.apps.map(r=>[...r]),timer:null});
let st=initial(),rev=0,dirty=false,busy=false,saveText='',savedOK=true,k='short',page=0,sub=0,query='',filter='',filter2='',range=14,selected=null,toastId,tickDate=today(),conflict=false,started=false;
function restore(){if(hosted)return;try{let raw=JSON.parse(localStorage.getItem(KEY));if(raw&&valid(raw.st)){st=raw.st;rev=raw.rev;dirty=raw.dirty}k=localStorage.getItem(KEY+'plan')==='long'?'long':'short'}catch{savedOK=false}}
function cache(){if(hosted)return;try{localStorage.setItem(KEY,JSON.stringify({st,rev,dirty}));localStorage.setItem(KEY+'plan',k);savedOK=true}catch{savedOK=false}}
function status(t){saveText=t;if($('cloudStatus'))$('cloudStatus').textContent=t;if($('status'))$('status').textContent=t}
function save(){dirty=hosted;cache();if(hosted){status(conflict?'Sync conflict':'Saving…');sync()}else status(savedOK?'Saved locally':'Export to save')}
let quotaRetryAt=0,quotaDelay=0;
async function sync(){
 if(!hosted||busy||conflict||!navigator.onLine){if(!navigator.onLine&&hosted){status('Offline · unsynced');if(!accountReady)render()}return}
 if(Date.now()<quotaRetryAt){status('Cloud limit · sync paused');return}
 busy=true;let again=false;
 try{
 let sending=dirty,payload=JSON.stringify(st),base=rev;
 if(sending&&new TextEncoder().encode(payload).length>940000){status('Backup needed');notice('Sync paused at 940 KB. Export your backup and reduce saved notes.');return}
 let r=await requestStudy({cache:'no-store',...(sending?{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({rev,st})}:{})});
 if(r.status===401){if(!dirty)location.reload();else{status('Sign in again');notice('Session changed. Export a backup before reloading.')}return}if(!r.ok&&r.status!==409)throw Error();
 let o=await r.json();if(!Number.isSafeInteger(o.rev)||o.rev<0||o.st&&!valid(o.st))throw Error();
 quotaDelay=quotaRetryAt=0;accountReady=true;if(!sending&&!o.rev&&!dirty&&!rev){dirty=true;again=true;render()}else if(sending&&r.ok){rev=o.rev;dirty=payload!==JSON.stringify(st);cache();again=dirty}
 else if(o.rev>base||r.status===409){
 if(dirty&&JSON.stringify(st)!==JSON.stringify(o.st)){conflict=true;status('Sync conflict');notice('Two devices edited this plan. Open Settings to choose a copy.');if(page===10)render();return}
 if(!$('modal').open||dirty||!rev){rev=o.rev;st=o.st||initial();dirty=false;cache();if(started)render()}
 }else if(dirty)again=true;
 status(dirty?'Saving…':'Synced')
 }catch(error){
 if(error?.code==='resource-exhausted'||error?.code==='firestore/resource-exhausted'){
  quotaDelay=Math.min(900000,quotaDelay?quotaDelay*2:60000);
  quotaRetryAt=Date.now()+quotaDelay;
  status('Cloud limit · sync paused');
  if(!accountReady)render();
  notice(dirty?'Cloud limit reached. Keep this tab open and export unsynced changes.':'Cloud limit reached. Sync will retry automatically.');
  return
 }
 status('Sync pending');if(!accountReady)render();if(!rev&&!dirty)notice('Account data unavailable. Check your connection and try again.')}
 finally{busy=false;if(again)setTimeout(sync,50)}
}
async function resolveCopy(useLocal){try{let r=await requestStudy({cache:'no-store'});if(!r.ok)throw Error();let o=await r.json();if(!Number.isSafeInteger(o.rev)||o.rev<0||o.st&&!valid(o.st))throw Error();if(!confirm(useLocal?'Replace synced progress with this device’s copy?':'Discard unsynced edits on this device and use synced progress?'))return;rev=o.rev;conflict=false;if(useLocal)save();else{st=o.st||initial();dirty=false;cache();status('Synced')}selected=null;render()}catch{notice('Connect to the internet and try again.')}}
function notice(s){clearTimeout(toastId);$('toast').hidden=false;$('toast').textContent=s;toastId=setTimeout(()=>$('toast').hidden=true,3700)}
function bindControls(){
 if(document.querySelector){bindBrand();bindPanelSwipe()}
 const actions=new Map(Object.entries({home,switchPlan:i=>changePlan(i?'long':'short'),findStudy,openResult,focusClock,focusRun,focusEnd,moveLesson,begin,pause,finish,openFocus,go,jumpTimer,accountBox,copyGuest,login,logout,closeModal,drawer,sync,toggleDay,editDay,editRow,removeRow,nextDay,resolveCopy,schedule,budget,backup,csv,
   showCalendar:()=>$('calendarCard').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}),
   chooseBackup:()=>$('importFile').click()
 }));
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.body.classList.contains('open'))drawer(false);
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('modal').open){e.preventDefault();findStudy()}
 });
 document.addEventListener('click',e=>{
   const el=e.target.closest('[data-action]');if(!el)return;
   const m=/^([A-Za-z]+)\((true|false|-?\d+)?(?:,(\d+))?\)$/.exec(el.dataset.action);
   if(!m||!actions.has(m[1]))return;
   e.preventDefault();
   const args=m.slice(2).filter(x=>x!==undefined).map(v=>v==='true'?true:v==='false'?false:Number(v));
   actions.get(m[1])(...args);
 });
 document.addEventListener('input',e=>{if(e.target.dataset.search){query=e.target.value;list()}});
 document.addEventListener('change',e=>{
   const el=e.target;
   switch(el.dataset.change){
    case 'plan':changePlan(el.value);break;
    case 'category':filter=el.value;list();break;
    case 'state':filter2=el.value;list();break;
    case 'rating':rate(Number(el.dataset.index),el.value);break;
    case 'range':range=Number(el.value);draw();break;
    case 'backup':importFile(el.files[0]);break;
   }
 });
}
let drawerTrigger = null;
const compactLayout = () => window.matchMedia('(max-width:1050px)').matches;
const motionEnabled = () => !!document.querySelector && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function syncDrawer(){
 const open=document.body.classList.contains('open');
 document.querySelectorAll('[data-action="drawer(true)"]').forEach(button=>{
  button.setAttribute('aria-controls','sidebar');
  button.setAttribute('aria-expanded',String(open));
 });
}
function drawer(open){
 if(!document.querySelector || open===document.body.classList.contains('open'))return;
 if(open&&!compactLayout())return;
 const panel=$('sidebar');
 if(open){
  panel.classList.remove('swiped');
  drawerTrigger=document.activeElement?.closest('[data-action="drawer(true)"]')||document.querySelector('.brandMenu');
  panel.scrollTop=0;
 }
 document.body.classList.toggle('open',open);
 document.querySelector('main').inert=open;
 syncDrawer();
 if(open)panel.querySelector('[data-action="drawer(false)"]')?.focus({preventScroll:true});
 else{
  const target=compactLayout()?(drawerTrigger?.isConnected?drawerTrigger:document.querySelector('.brandMenu')):panel.querySelector('.brand');
  target?.focus({preventScroll:true});
  drawerTrigger=null;
 }
}
function home(){
 if(page!==0){go(0);return}
 drawer(false);
 window.scrollTo({top:0,behavior:motionEnabled()?'smooth':'instant'});
}
function bindBrand(){
 let hold, origin, held=false;
 function cancel(){clearTimeout(hold);origin=null}
 document.addEventListener('pointerdown',e=>{
  cancel();
  held=false;
  if(!e.isPrimary||e.button!==0||!e.target.closest('.headbar .brand'))return;
  origin={x:e.clientX,y:e.clientY};
  hold=setTimeout(()=>{
   held=true;cancel();drawer(true);
  },480);
 });
 document.addEventListener('pointermove',e=>{
  if(origin&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)>10)cancel();
 });
 for(const event of ['pointerup','pointercancel','scroll'])document.addEventListener(event,cancel,{passive:true});
 window.addEventListener('blur',cancel);
 document.addEventListener('contextmenu',e=>{
  if(e.target.closest('.headbar .brand'))e.preventDefault();
 });
 // A long press may release over the backdrop or over the new panel.
 document.addEventListener('click',e=>{
  if(held&&e.detail){e.preventDefault();e.stopImmediatePropagation();held=false}
 },true);
 document.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'&&e.target.closest('.headbar .brand')){e.preventDefault();drawer(true)}
 });
}

// Let the browser handle vertical scrolling. Capture only an intentional left drag.
function bindPanelSwipe(){
 const panel=$('sidebar'),veil=$('veil');
 let drag;
 panel.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.pointerType==='mouse'||!document.body.classList.contains('open'))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,active:false};
 });
 panel.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=drag.x-e.clientX,dy=Math.abs(drag.y-e.clientY);
  if(!drag.active){
   if(dy>9||dx< -9){drag=null;return}
   if(dx<10)return;
   drag.active=true;
   panel.setPointerCapture(e.pointerId);
   panel.classList.add('dragging');
   veil.classList.add('dragging');
  }
  if(motionEnabled()){
   const distance=Math.max(0,Math.min(dx,panel.offsetWidth));
   panel.style.transform='translate3d(-'+distance+'px,0,0)';
   veil.style.opacity=String(1-distance/panel.offsetWidth);
  }
 });
 function release(e){
  // Touch capture moves from the pressed link to the panel during a swipe.
  if(e.type==='lostpointercapture'&&e.target!==panel)return;
  if(!drag||drag.id!==e.pointerId)return;
  const current=drag;
  drag=null;
  if(!current.active)return;
  panel.classList.remove('dragging');
  veil.classList.remove('dragging');
  if(e.type==='pointerup'&&current.x-e.clientX>panel.offsetWidth*.26){
   panel.classList.add('swiped');
   drawer(false);
  }
  panel.style.removeProperty('transform');
  veil.style.removeProperty('opacity');
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])panel.addEventListener(type,release);
}

// Each render replaces the controls. Start each highlight at its previous
// on-screen position so a new tap can interrupt an unfinished animation.
const selectionTargets=['.dock .active','.plans [aria-pressed="true"]','.tabs .selected','#sidebar nav .sel'];
function selectionRects(){
 if(!motionEnabled())return [];
 return selectionTargets.map(selector=>{
  const el=document.querySelector(selector);
  if(!el?.offsetWidth||selector.startsWith('#')&&compactLayout())return;
  return (el.querySelector('.highlight')||el).getBoundingClientRect();
 });
}
function glideSelections(previous){
 previous.forEach((from,index)=>{
  if(!from)return;
  const el=document.querySelector(selectionTargets[index]);
  if(!el?.offsetWidth||!el.animate)return;
  const to=el.getBoundingClientRect(),x=from.left-to.left,y=from.top-to.top;
  if(Math.abs(x)+Math.abs(y)<1||Math.abs(y)>window.innerHeight)return;
  const highlight=document.createElement('span');
  highlight.className='highlight';
  el.appendChild(highlight);
  const slide=highlight.animate([
   {transform:'translate('+x+'px,'+y+'px) scale('+from.width/to.width+','+from.height/to.height+')'},
   {transform:'none'}
  ],{duration:380,easing:'cubic-bezier(.19,.92,.26,1.04)'});
  slide.onfinish=()=>highlight.remove();
 });
}
function go(n,t=0){
 const previous=selectionRects(),direction=Math.sign(n-page)||Math.sign(t-sub);
 const keyboard=document.querySelector&&document.activeElement?.matches(':focus-visible');
 page=n;sub=t;query=filter=filter2='';
 drawer(false);render();window.scrollTo(0,0);
 glideSelections(previous);
 if(keyboard)document.querySelector('.head h1')?.focus({preventScroll:true});
 if(direction&&motionEnabled()){
  // Keep navigation stable and limit animated surfaces on long plans.
  const cards=document.querySelectorAll('#page > .grid,#page > .stats,#page > .pair,#page > .strip,#page > .filters,#list > :nth-child(-n+4)');
  let order=0;
  for(const card of cards){
   if(card.getBoundingClientRect().top>=window.innerHeight)break;
   card.animate([
    {opacity:.35,transform:'translate3d('+direction*12+'px,5px,0)'},
    {opacity:1,transform:'none'}
   ],{duration:300,delay:order++*21,easing:'cubic-bezier(.2,.82,.2,1)',fill:'backwards'});
  }
 }
}
function changePlan(v){if($('toast'))$('toast').hidden=true;k=v;selected=null;cache();go(page)}
const short=()=>k==='short',N=()=>DATA[k].length,week=i=>Math.floor(i/7),focus=i=>DATA[short()?'focus':'weeks'][week(i)][0],rec=(name,i)=>st[name+i]||{},update=(name,i,o)=>{st[name+i]={...rec(name,i),...o};save()},day=i=>({...{title:short()?DATA[k][i][0]:focus(i),study:short()?'':DATA[k][i][0],task:DATA[k][i][1],label:DATA[k][i][2],url:DATA[k][i].at(-1),status:DATA[k][i][3],note:DATA[k][i][5],extra:DATA[k][i][4]*3600},...rec(k,i)}),done=i=>day(i).status==='Done',idx=()=>Math.floor((Date.parse(today())-Date.parse(daydate(0)))/86400000),ids=()=>Array.from({length:N()},(_,i)=>i);
function current(){if(st.timer?.k===k)return st.timer.i;if(selected!=null)return selected;let n=idx();return n>=0&&n<N()&&!done(n)?n:ids().find(i=>!done(i))??N()-1}
const elapsed=()=>st.timer?Math.max(0,Math.floor((st.timer.ms+(st.timer.since?Date.now()-st.timer.since:0))/1000)):0;
const timed=i=>sum(st.logs.filter(l=>l.k===k&&l.i===i).map(l=>l.sec)),seconds=i=>timed(i)+Number(day(i).extra||0);
function begin(i){if(st.timer){jumpTimer();return}let now=Date.now();st.timer={i,k,since:now,ms:0,start:now};if(day(i).status==='Planned')update(k,i,{status:'Active'});else save();selected=i;go(0)}
function pause(){let t=st.timer;if(!t)return;if(t.since){t.ms+=Math.max(0,Date.now()-t.since);t.since=0}else t.since=Date.now();save();render()}
function jumpTimer(){if(!st.timer)return;k=st.timer.k;selected=st.timer.i;cache();go(0)}
function finish(){if(!st.timer)return;let t=st.timer;k=t.k;selected=t.i;let sec=Math.max(1,elapsed());st.logs.unshift({k,i:t.i,start:t.start,end:Date.now(),sec});st.timer=null;save();go(0);editDay(t.i,sec)}
function liveTick(){let s=elapsed();for(let e of document.querySelectorAll('[data-clock]'))e.textContent=clock(s);if(tickDate!==today()&&!$('modal').open){tickDate=today();selected=null;render()}}
function render(){
 if(hosted&&!accountReady){$('sidebar').innerHTML=brand;$('page').innerHTML='<div class="card"><h2>Opening your account</h2><p class="desc">'+esc(saveText)+'</p><div class="space"></div><div class="row">'+btn('Retry','sync()')+btn('Account','accountBox()')+'</div></div>';return}
 const search=btn('Search <kbd>'+(typeof navigator.platform==='string'&&navigator.platform.includes('Mac')?'⌘':'Ctrl ')+'K</kbd>','findStudy()','quick','search');
 const a=(n)=>`<a href="#${n}" data-action="go(${n})" class="${page===n?'sel':''}" ${page===n?'aria-current="page"':''}>${ic(nav[n][1])}${nav[n][0]}</a>`;
 $('sidebar').innerHTML='<div class="brandRow">'+brand+btn('','drawer(false)','mobile plain','close','Close navigation')+'</div>'+search+`<study-appearance></study-appearance><nav><div class="group">Workspace</div>${[0,1,2,3,4,5,6].map(a).join('')}<div class="group">Career</div>${[7,8,9].map(a).join('')}</nav><div class="foot">${st.timer&&page!==0?`<button class="live" data-action="jumpTimer()">${ic('timer')} <span data-clock>${clock(elapsed())}</span></button>`:''}<nav>${a(10)}</nav>${accountPanel()}</div>`;
 $('page').innerHTML=`<div class="mobile headbar"><div><div class="brandGroup">${brand}${btn('','drawer(true)','brandMenu','down','Open navigation')}</div>${hosted?'<small id="cloudStatus">'+esc(saveText)+'</small>':''}</div><div class="row">${!st.timer?btn('','findStudy()','plain','search','Search lessons and pages')+btn(hosted?'Account':'Sign in','accountBox()','plain'):''}${st.timer&&page?btn('<span data-clock>'+clock(elapsed())+'</span>','jumpTimer()','plain','timer'):''}</div></div><div class="head"><div><h1 tabindex="-1">${nav[page][0]}</h1><div class="meta">${ic('calendar',16)}${fmt(today(),{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div></div><div class="row"><div class="plans" role="group" aria-label="Study plan">${['90 days','24 weeks'].map((label,i)=>`<button aria-pressed="${i===Number(!short())}" data-action="switchPlan(${i})">${label}</button>`).join('')}</div></div></div>${conflict&&page!==10?'<button class="strip" data-action="go(10)">Sync conflict · Choose a copy in Settings</button>':''}${page===0?dashboard():page===10?settings():section()}${dock()}`;
 if(document.querySelector)syncDrawer();
 if(page===0)draw();if($('list'))list()
}
function moveLesson(dir){
 if(st.timer?.k===k)return;
 selected=Math.max(0,Math.min(N()-1,current()+dir));
 render();motion('.hero',dir*14)
}
function motion(css,x=0){
 if(!motionEnabled())return;
 document.querySelector(css)?.animate([{opacity:.45,transform:'translate('+x+'px,'+(x?0:9)+'px)'},{opacity:1,transform:'none'}],{duration:310,easing:'cubic-bezier(.2,.8,.2,1)'})
}
function findStudy(){
 if($('modal').open||!started||!accountReady)return;
 drawer(false);
 const m=$('modal');
 m.innerHTML=`<section class="finder"><div class="row">${ic('search',22)}<input autofocus id="find" type="search" aria-label="Search lessons and pages" placeholder="Search lessons and pages">${btn('','closeModal()','plain','close','Close')}</div><div id="matches"></div></section>`;
 const input=$('find');
 input.oninput=()=>{
  let q=input.value.trim().toLowerCase();
  let results=nav.flatMap(([name,icon],j)=>name.toLowerCase().includes(q)?[btn(name,'openResult('+j+')','plain',icon)]:[]);
  for(let j of ids()){
   if(results.length>=15)break;
   const title=day(j).title;
   if(('day '+(j+1)+' '+title+' '+focus(j)).toLowerCase().includes(q))results.push(btn('<small>Day '+(j+1)+'</small>'+esc(title),'openResult('+j+',1)','plain'))
  }
  $('matches').innerHTML=results.join('')||'<p>No matching lessons or pages.</p>'
 };
 m.onkeydown=e=>{
  if(!m.querySelector('#find'))return;
  let items=[input,...m.querySelectorAll('#matches button')],j=items.indexOf(e.target);
  if(e.key==='Enter'&&j===0)items[1]?.click();
  if(j>=0&&['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();items[(j+(e.key==='ArrowUp'?-1:1)+items.length)%items.length].focus()}
 };
 input.oninput();m.showModal();input.focus()
}
function openResult(i,lesson){closeModal();if(lesson)editDay(i);else go(i)}
function focusClock(){
 const m=$('modal'),t=st.timer,i=t?t.i:current();
 const title=t&&t.k!==k?'Day '+(i+1)+' · '+(t.k==='short'?'90-day':'24-week')+' plan':day(i).title;
 m.innerHTML=`<section class="zen"><div class="line">Focus mode ${btn('','closeModal()','plain','close','Exit focus mode')}</div><h2>${esc(title)}</h2><div class="clock" data-clock>${clock(elapsed())}</div><div class="row">${btn(t?t.since?'Pause':'Resume':'Start','focusRun()','primary',t?.since?'pause':'play')}${t?btn('Finish','focusEnd()','finish','stop'):''}</div></section>`;
 if(!m.open)m.showModal()
}
function focusRun(){if(st.timer)pause();else begin(current());focusClock();$('modal').querySelector('.primary').focus()}
function focusEnd(){closeModal();finish()}
function dock(){
 return '<div class="dock" role="navigation" aria-label="Quick access">'+[0,1,2,3,4].map((n)=>btn(['Home','Plan','Skills','Projects','More'][n],n===4?'drawer(true)':'go('+n+')',(n===page||n===4&&page>3)?'active':'',n===4?'more':nav[n][1])).join('')+'</div>'
}
function ring(v,c){return `<svg class="ring" viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="20" fill="none" stroke="${c}20" stroke-width="5.5"/><circle cx="25" cy="25" r="20" fill="none" stroke="${c}" stroke-width="5.5" pathLength="100" stroke-dasharray="${100*v} 100" stroke-linecap="${v?'round':'butt'}" transform="rotate(-90 25 25)"/></svg>`}
function bar(v){return `<div class="bar"><div style="width:${pct(v)}"></div></div>`}
const sk=()=>short()?'skills':'oldskills',pr=()=>short()?'projects':'milestones';
const value=(key,i)=>rec(key,i).status??DATA[key][i][({skills:3,oldskills:4,projects:2,milestones:4,tools:3,habits:3,interviews:3})[key]];
const credit=i=>short()?Math.min(1,Number(value('skills',i)[0])/DATA.skills[i][2]):Number(value('oldskills',i)==='Independent');
function skillsStats(){let a=DATA[sk()].map((_,i)=>credit(i));return [sum(a)/a.length,a.filter(n=>n===1).length,a.length]}
function runs(){let best=0,run=0,end=Math.min(idx(),N()-1);for(let i=0;i<=end;i++){if(done(i))run++;else if(i!==idx())run=0;best=Math.max(best,run)}return [idx()>N()?0:run,best]}
function dashboard(){
 let i=current(),d=day(i),t=st.timer,a=ids(),n=a.filter(done).length,[v,m,b]=skillsStats(),[run,best]=runs(),total=sum(a.map(seconds)),allLogs=st.logs.filter(x=>x.k===k).length;
 let kp=(label,tally,info,ico,action)=>`<button class="card kpi" data-action="${action}"><div><div class="sub">${label}</div><strong>${tally}</strong><small>${info}</small></div>${ico}</button>`;
 let p=DATA[pr()].filter((_,j)=>value(pr(),j)==='Done').length;
 return `<div class="grid"><section class="card hero"><div class="row"><div class="cap">${ic('target',17)} Day ${pad(i+1)} of ${N()}</div><span class="tag">Week ${week(i)+1}<em>·</em>${short()?esc(focus(i)):'Cybersecurity'}</span></div><h2>${esc(d.title)}</h2><p>${esc(d.study||d.task)}</p><div class="row actions">${btn(done(i)?'Completed':'Mark complete','toggleDay('+i+')','light','circle')}${btn('Details','editDay('+i+')','','book')}${t?.k===k?'':`<div class="step">${[-1,1].map(dir=>`<button aria-label="${dir<0?'Previous':'Next'} lesson" data-action="moveLesson(${dir})" ${i+dir<0||i+dir>=N()?'disabled':''}>${ic(dir<0?'left':'right')}</button>`).join('')}</div>`}</div></section>
 <section class="card timer ${t?.since?'running':''}"><div class="line"><h2 class="row">${ic('timer',21)}Study timer</h2><div class="row"><span class="pill ${t?.since?'on':''}">${t?t.since?'Running':'Paused':'Ready'}</span>${btn('','focusClock()','plain quiet','expand','Focus mode')}</div></div><div><div class="clock" data-clock>${clock(elapsed())}</div><div class="center sub">${t&&t.k!==k?'Other plan · Day '+(t.i+1):'Day '+(i+1)+' &nbsp;·&nbsp; '+hrs(seconds(i))+' logged'}</div></div><div class="beats" aria-hidden="true">${Array.from({length:49},(_,j)=>`<i style="height:${Math.round(4+22*Math.pow(Math.sin(Math.PI*j/48),2)*(.55+.45*Math.sin(j*1.7)))}px;animation-delay:-${j*87}ms"></i>`).join('')}</div><div class="buttons">${t?btn(t.since?'Pause':'Resume','pause()','primary',t.since?'pause':'play'):btn('Start','begin('+i+')','primary','play')}${t?btn('Finish','finish()','finish','stop'):'<button disabled>'+ic('stop')+'Finish</button>'}</div></section></div>
 <div class="stats">${kp('Plan progress',pct(n/N()),n+' of '+N()+' days',ring(n/N(),'#6558ed'),'go(1)')}${kp('Skills learned',pct(v),m+' of '+b+' at target',ring(v,'#149d97'),'go(2)')}${kp('Current streak',run+' <span class="unit">'+(run===1?'day':'days')+'</span>','Best · '+best+(best===1?' day':' days'),'<span class="icon flameicon">'+ic('flame')+'</span>',"showCalendar()")}${kp('Study time',hrs(total),allLogs+' timed session'+(allLogs===1?'':'s'),'<span class="icon clockicon">'+ic('time')+'</span>','go(6)')}</div>
 <div class="grid charts"><section class="card"><div class="title"><h2>Study activity</h2><select aria-label="Chart range" data-change="range"><option value="7" ${range===7?'selected':''}>7 days</option><option value="14" ${range===14?'selected':''}>14 days</option><option value="28" ${range===28?'selected':''}>28 days</option><option value="0" ${!range?'selected':''}>Full plan</option></select></div><div class="legend"><i class="series"></i>Logged hours <span id="period"></span></div><div class="chart" id="chart"></div></section>
 <section class="card" id="calendarCard"><div class="title"><h2>Daily streak</h2>${btn('View plan','go(1)','plain')}</div><div class="sub">${fmt(daydate(0))} – ${fmt(daydate(N()-1),{day:'numeric',month:'short',year:'numeric'})}</div>${calendar()}<div class="legend"><i class="checked"></i>Completed<i class="today"></i>Today<i></i>Open</div></section></div>
 <div class="pair"><section class="card"><div class="title"><h2>Up next</h2>${btn('Daily plan','go(1)','plain')}</div>${a.filter(j=>j!==i&&!done(j)).slice(0,3).map(j=>`<div class="line bartop"><div><small>Day ${j+1} · ${fmt(daydate(j))}</small>${esc(day(j).title)}</div>${btn('Open','editDay('+j+')')}</div>`).join('')||'No other unfinished days.'}</section>
 <section class="card"><div class="title"><h2>Career progress</h2>${btn('Applications','go(8)','plain')}</div>${[['Projects',p,DATA[pr()].length],['Interview answers ready',DATA.interviews.filter((_,j)=>value('interviews',j)==='Ready').length,30]].map(([t,u,l])=>`<div class="line bartop">${t}<b>${u} / ${l}</b></div>${bar(u/l)}`).join('')}<div class="sub bartop">${st.apps.filter(x=>x[4]).length} sent &nbsp;·&nbsp; ${st.apps.filter(x=>x[7]).length} interviews &nbsp;·&nbsp; ${st.apps.filter(x=>x[8]).length} offers</div></section></div>`
}
function calendar(){
 let block=start=>`<div class="dots">${Array.from({length:7},(_,j)=>`<span>${fmt(daydate(j),{weekday:'short'})}</span>`+Array.from({length:13},(_,w)=>{let i=start+w*7+j;if(i>=N()||(!short()&&w>=12))return '<span></span>';let title='Day '+(i+1)+' · '+fmt(daydate(i))+' · '+day(i).title+' · '+day(i).status;return btn('','editDay('+i+')','dot '+(done(i)?'checked ':'')+(i===idx()?'today':''),'',title)}).join('')).join('')}</div>`;
 return short()?block(0):'<small>Weeks 1–12</small>'+block(0)+'<small>Weeks 13–24</small>'+block(84)
}
function draw(){
 let c=$('chart');if(!c)return;let count=range||N(),start=Math.max(0,Math.min(N()-count,Math.max(current(),idx(),...ids().filter(i=>seconds(i)))+1-count)),a=ids().slice(start,start+count),h=a.map(i=>seconds(i)/3600),max=Math.max(4,Math.ceil(Math.max(...h)/4)*4),W=c.clientWidth,H=c.clientHeight,w=W-43,b=H-31,x=i=>29+w*i/(count-1),y=i=>b-(b-12)*h[i]/max,pts=a.map((_,i)=>x(i)+','+y(i)).join(' ');
 $('period').textContent='· '+fmt(daydate(start))+' – '+fmt(daydate(start+count-1));
 c.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Logged study hours by plan day"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#7363ee" stop-opacity=".26"/><stop offset="1" stop-color="#7363ee" stop-opacity=".02"/></linearGradient></defs>${[0,1,2,3,4].map(j=>`<g transform="translate(0,${b-(b-12)*j/4})"><path d="M29 0h${w}" stroke="#dfe6eb" stroke-dasharray="4 4"/><text y="4" font-size="12" fill="#728392">${max*j/4}h</text></g>`).join('')}<polygon fill="url(#shade)" points="29,${b} ${pts} ${x(count-1)},${b}"/><polyline fill="none" stroke="#7363ee" stroke-width="2.4" stroke-linejoin="round" points="${pts}"/>${a.map((i,j)=>`${count<=28?`<circle cx="${x(j)}" cy="${y(j)}" r="3.5" stroke="#7363ee" fill="white" stroke-width="2"/>`:''}${j%Math.ceil(count/(W<380?5:7))===0?`<text y="${H-5}" x="${x(j)}" text-anchor="middle" font-size="12" fill="#627282">D${i+1}</text>`:''}`).join('')}</svg><div id="tip" class="tip" hidden></div>`;
 const atPoint=e=>Math.min(count-1,Math.max(0,Math.round((e.clientX-c.getBoundingClientRect().left-29)/w*(count-1))));
 c.onclick=e=>editDay(a[atPoint(e)]);
 c.onpointermove=e=>{let j=atPoint(e);let tip=$('tip');tip.textContent=fmt(daydate(a[j]))+' · '+clock(seconds(a[j]));tip.hidden=false;tip.style.left=Math.max(73,Math.min(W-73,x(j)))+'px';tip.style.top=y(j)-9+'px'};c.onpointerleave=()=>$('tip').hidden=true
}


const daily=['Planned','Active','Review','Done'],levels=['0 Not started','1 Learning','2 Understood','3 Practiced','4 Independent','5 Demonstrated'],states={skills:levels,oldskills:['Unassessed','Learning','Guided','Independent'],projects:['Planned','Active','Blocked','Done'],milestones:['Planned','Active','Blocked','Done'],interviews:['Untried','Retry','Ready'],tools:daily,habits:daily};
const types=()=>['',k,sk(),pr(),['tools','habits','resources','commands'][sub],k+'weekly','logs','interviews','apps','assessment'][page];
function field(name,label,v='',type='text',wide=false,attrs=''){
 let html=Array.isArray(type)?`<select name="${name}">${opt(type,v)}</select>`:type==='area'?`<textarea name="${name}" maxlength="6000">${esc(v)}</textarea>`:`<input name="${name}" type="${type}" value="${esc(v)}" ${attrs} ${type==='number'?'min="0"':'maxlength="500"'}>`;
 return `<label class="${wide?'wide':''}">${label}${html}</label>`
}
function dialog(title,desc,html,cb,submit='Save changes',before=''){
 let m=$('modal');m.innerHTML=`<form><div class="title"><h2>${esc(title)}</h2>${btn('',"closeModal()",'plain quiet','close','Close')}</div>${desc}<div class="fields">${html}</div><div class="row wrap end">${before}<button class="primary" type="submit">${submit}</button></div></form>`;
 m.querySelector('form').onsubmit=e=>{e.preventDefault();let o=Object.fromEntries(new FormData(e.target));if(cb(o)===false)return;m.close();render();notice('Saved')};m.showModal();m.scrollTop=0
}
function closeModal(){$('modal').close()}
function toggleDay(i){let old=done(i);update(k,i,{status:old?'Active':'Done'});if(!st.timer)selected=old?i:null;render();motion('.stats');notice('Day '+(i+1)+(old?' reopened':' complete'));if(!old&&document.querySelector){
 const plan=k;
 $('toast').insertAdjacentHTML('beforeend','<button class="plain" type="button">Undo</button>');
 $('toast').querySelector('button').onclick=()=>{if(plan===k&&done(i))toggleDay(i)}
}}
function openFocus(i){let f=$('modal').querySelector('form');if(!f.reportValidity())return;f.requestSubmit();selected=i;go(0)}
function editDay(i,fresh=0){
 let d=day(i),goals=short()?'45 min study · 75 min practice · 45 min project · 15 min review.':DATA.long[i][6]+' hours planned',summary=`<div class="meta">${fmt(daydate(i))} · Week ${week(i)+1} · ${esc(focus(i))}</div>${fresh?`<div class="live">${ic('circle')} Session saved · ${clock(fresh)}</div>`:''}<div class="muted"><b>${esc(d.title)}</b><p>${esc(d.study)} ${esc(d.task)}</p><div class="space"></div><div class="row wrap">${link(d.label,d.url,'row')}<small>${goals}</small></div></div><small>${clock(timed(i))} timed · ${clock(seconds(i))} total. Add untimed work in minutes. Edit recorded time in Session log.</small>`;
 dialog('Day '+(i+1),summary,field('status','Day status',d.status,daily)+field('extra','Manual minutes',+(d.extra/60).toFixed(2),'number',false,'step="any" max="1440"')+field('note','What I learned / evidence',d.note,'area',true)+`<details class="wide"><summary class="textbutton">Edit lesson and resource</summary><div class="fields">${field('title','Topic',d.title,'text',true,'required')}${short()?'':field('study','Study',d.study,'area',true)}${field('task','Exercise / project task',d.task,'area',true)}${field('label','Resource name',d.label,'text',true)}${field('url','Resource URL',d.url,'url',true)}</div></details>`,
 o=>{o.extra=Math.round(+o.extra*60);update(k,i,o);if(o.status==='Done')selected=null;else if(fresh)selected=i},'Save day',st.timer?'':btn('Save & select for timer','openFocus('+i+')','','timer'))
}
function editRow(i){
 let key=types(),r=DATA[key]?.[i],o=rec(key,i),f=field;
 if(page===1)return editDay(i);
 if(page===5){let id=k+'weekly';return dialog('Week '+(i+1)+' · '+focus(i*7),`<p class="sub">${short()?'Review completed exercises, projects and remaining gaps.':esc(DATA.weeks[i][1])}</p>`,f('mocks','Mock interviews',o.mocks||0,'number')+f('contacts','New contacts',o.contacts||0,'number')+f('reflection','Evidence or reflection',o.reflection,'area',true),a=>update(id,i,a))}
 if(page===6){let l=st.logs[i];return dialog('Edit session',`<p class="sub">${esc(day(l.i).title)} · ${fmt(today(l.start))}</p>`,f('sec','Duration in seconds',l.sec,'number',false,'required max="604800"')+f('idx','Plan day',l.i+1,'number',false,'required max="'+N()+'"')+f('note','Session note',l.note,'area',true),a=>{if(+a.idx<1){alert('Choose day 1 or later.');return false}Object.assign(l,{i:+a.idx-1,sec:+a.sec,note:a.note});save()},'Save session',btn('Delete','removeRow('+i+')','danger'))}
 if(page===8){let a=st.apps[i]||['','','Local','','','Saved','','','','','',''];return dialog(i<0?'Add application':'Edit application','<p class="sub">Only a sent date counts as a submission. Keep dates when the stage changes.</p>',
 ['Employer','Role','Market','Deadline','Sent date','Stage','Follow-up','First interview','Offer date','','Posting URL or contact','Next step / feedback'].map((v,j)=>!v?'':f('a'+j,v,a[j],j===5?['Saved','Applied','Screening','Interview','Offer','Rejected','Withdrawn','Closed']:j===2?['Local','Global remote','Overseas']:[3,4,6,7,8].includes(j)?'date':j===11?'area':'text',j>8,j<=1?'required':'')).join(''),z=>{let ar=a.map((_,j)=>z['a'+j]||'');if(i<0)st.apps.unshift(ar);else st.apps[i]=ar;save()},'Save role',i>=0?btn('Delete','removeRow('+i+')','danger'):'')}
 if(page===9)return dialog(r[1],esc(r[3]),f('earned','Points out of '+r[0],o.earned,'number',false,'max="'+r[0]+'"')+f('date','Retest date',o.date,'date')+f('note','Feedback',o.note,'area',true),z=>update(key,i,z));
 let item=info(key,i);
 dialog(item.name,`<div class="sub">${esc(item.meta)}</div><p class="muted">${esc(item.text||'Explain the skill and give a practical example from your own work.')}</p>`,f('status',page===2?'Level':'Status',value(key,i),states[key])+f('date','Last practiced',o.date??(key==='oldskills'?r[6]:page===7?r[4]:''),'date')+f('note',page===7?'Answer or next improvement':'Evidence, feedback or next step',item.note,'area',true),z=>update(key,i,z))
}
function removeRow(i){if(!confirm('Delete this entry?'))return;st[types()].splice(i,1);save();closeModal();render()}
function info(key,i){
 let r=DATA[key][i],x=rec(key,i),s={name:r[1],meta:r[0],text:'',note:x.note??r[5]};
 if(key==='skills')Object.assign(s,{meta:r[0]+' · '+r[4]+' · Day '+r[5]+' · Target '+r[2]+' · '+pct(credit(i)),note:x.note??r[6]});
 if(key==='oldskills')Object.assign(s,{meta:r[0]+' · Week '+r[2],text:r[3]});
 if(key==='projects')Object.assign(s,{meta:r[3]+' · Day '+r[0]+' · Due '+fmt(daydate(r[0]-1)),text:r[4]});
 if(key==='milestones')Object.assign(s,{name:r[2],meta:r[0]+' · Week '+r[1]+' · Due '+fmt(daydate(r[1]*7-1)),text:r[3]});
 if(key==='tools')Object.assign(s,{meta:r[0]+' · '+r[2],text:r[4]});
 if(key==='habits')Object.assign(s,{name:r[0],meta:r[1]+' · '+r[2],text:r[4]});
 if(key==='interviews')s.text=r[2];
 return s
}
function weekdata(w){
 let a=ids().slice(w*7,w*7+7),n=a.filter(done).length,o=rec(k+'weekly',w),sent=st.apps.filter(x=>x[4]&&x[4]>=daydate(a[0])&&x[4]<=daydate(a.at(-1))).length;
 return {n,l:a.length,h:sum(a.map(seconds)),sent,target:short()?a.length*3:sum(DATA.budget.map((r,i)=>Number(st['b'+i]??r[1]))),...o}
}
function reminder(r){if(['Closed','Rejected','Withdrawn','Offer'].includes(r[5]))return r[5];if(r[6]&&r[6]<=today())return 'Follow up';if(!r[4]&&r[3])return r[3]<today()?'Deadline passed':r[3]<=shift(today(),3)?'Apply soon':'Due '+fmt(r[3]);return r[6]?'Follow up '+fmt(r[6]):r[5]}
const summary=(text,end='',desc='')=>`<div class="card strip"><div class="line"><h2>${text}</h2>${end}</div>${desc?'<div class="desc">'+desc+'</div>':''}</div>`;
function section(){
 let key=types(),intro='',a=DATA[key],filters=[],other=[],all='All areas',second='All statuses';
 if(page===1){let n=ids().filter(done).length;intro=summary(n+' of '+N()+' days completed',btn('Next unfinished','nextDay()','','calendar'),`${bar(n/N())}<div class="space"></div>${short()?'45 min study · 75 min practice · 45 min project · 15 min review.':'Follow the daily study and project tasks. Log your own work and evidence.'} Use your own systems or permitted sample data. Keep private evidence secure.`);filters=Array.from({length:Math.ceil(N()/7)},(_,i)=>'Week '+(i+1));all='All weeks';other=daily}
 if(page===2){let [v,m,b]=skillsStats();intro=summary(pct(v)+' learned',`<b>${m} / ${b} at target</b>`,bar(v)+'<div class="space"></div>'+(short()?'Rate each skill from 0 to 5. Each skill earns up to 100% of its target. P0 is essential, P1 strengthens your application and P2 adds specialization.':'Mark Independent when you can repeat the check without help and explain the result.'));filters=[...new Set(a.map(r=>r[0]))];other=states[key];second='All levels';
 let grouped=filters.map(group=>{let values=a.map((r,i)=>r[0]===group?credit(i):null).filter(n=>n!==null),v=sum(values)/values.length;return `<div><div class="line bartop">${esc(group)} <b>${pct(v)}</b></div>${bar(v)}</div>`}).join('');intro+=`<details class="card smallview"><summary class="textbutton">Progress by area</summary><div class="pair">${grouped}</div></details>`}
 if(page===3){intro=summary(a.filter((r,i)=>value(key,i)==='Done').length+' of '+a.length+' milestones finished',btn('Assessment','go(9)'),'Check each deliverable before marking it done. Keep real reports private and share only approved, sanitized examples.');filters=[...new Set(a.map(r=>r[short()?3:0]))];all=short()?'All priorities':'All projects';other=states[key]}
 if(page===4){intro='<div class="tabs">'+['Tools','Habits','Free resources','Commands'].map((x,j)=>btn(x,'go(4,'+j+')',sub===j?'selected':'')).join('')+'</div>';if(sub<2)other=daily;if(sub===0||sub===2)filters=[...new Set(a.map(r=>r[0]))];if(sub===2)intro+='<div class="sub">Use free sections and skip paid upgrades. Each day also has a resource in Daily plan.</div>'}
 if(page===5){let weeks=Array.from({length:Math.ceil(N()/7)},(_,w)=>weekdata(w));intro=summary(weeks.filter(w=>w.n===w.l).length+' / '+weeks.length+' weeks complete',btn('Set targets','go(10)'),'Hours and submitted applications come from your daily and application logs. Add mock interviews, new contacts and weekly reflections here.')}
 if(page===6)intro=summary(hrs(sum(ids().map(seconds)))+' logged',btn('Manual time','editDay('+current()+')','','plus'),'Sessions count toward their selected plan day. Manual minutes can be edited in Day details. Times use your device time zone.');
 if(page===7){intro=summary(a.filter((r,i)=>value(key,i)==='Ready').length+' of '+a.length+' answers ready','','Answer aloud before revealing the criteria. Include an example and a limitation.');filters=[...new Set(a.map(r=>r[0]))];other=states[key]}
 if(page===8){intro=summary(st.apps.filter(r=>r[4]).length+' sent · '+st.apps.filter(r=>r[7]).length+' interviews · '+st.apps.filter(r=>r[8]).length+' offers',btn('Add role','editRow(-1)','primary','plus'),'Check deadlines and eligibility before applying. Both study plans share these records.');filters=['Local','Global remote','Overseas'];all='All markets';other=['Saved','Applied','Screening','Interview','Offer','Rejected','Withdrawn','Closed'];second='All stages'}
 if(page===9){let points=a.map((_,i)=>rec(key,i).earned).filter(x=>x!=null&&x!==''),n=sum(points.map(Number));intro=summary(points.length===10?n+' / 100':points.length+' / 10 sections assessed','','Day 90 practical self-assessment. Score each demonstration after completing it. '+(points.length===10?['Revisit fundamentals.','Practice independently.','Review gaps in internship preparation.','Strong internship practice.','Entry-level practice target met.','Strong junior-level practice.'][Math.max(0,Math.min(5,Math.floor(n/10)-4))]:'The final score appears after all ten sections.'))}
 return intro+`<div class="filters"><input type="search" placeholder="Search ${nav[page][0].toLowerCase()}…" aria-label="Search" value="${esc(query)}" data-search="1">${filters.length?`<select aria-label="Filter category" data-change="category"><option value="">${all}</option>${opt(filters,filter)}</select>`:''}${other.length?`<select aria-label="Filter status" data-change="state"><option value="">${second}</option>${opt(other,filter2)}</select>`:''}</div><div id="list" class="list"></div>`
}
function nextDay(){let j=ids().find(i=>!done(i));if(j==null)return notice('All days are complete');editDay(j)}
function rate(i,s){let key=types();update(key,i,{status:s,...([2,7].includes(page)?{date:today()}:{})});render()}
function list(){
 let key=types(),a=page===5?Array.from({length:Math.ceil(N()/7)},(_,i)=>weekdata(i)):page===6||page===8?st[key]:DATA[key];
 $('list').innerHTML=a.map((r,i)=>{
 let title,meta='',body='',note='',extra='',prefix='',category='',status='',choices=[],controls=btn('','editRow('+i+')','','edit','Edit entry'),j=i;
 if(page===1){let d=day(i);title=d.title;category='Week '+(week(i)+1);meta=category+' · '+fmt(daydate(i))+' · '+hrs(seconds(i))+' / '+(short()?3:r[6])+'h';body=[d.study,d.task].join(' ');extra=link(d.label,d.url);note=d.note;status=d.status;choices=daily;prefix=`<div class="num ${done(i)?'checked':''}"><small>Day</small>${pad(i+1)}</div>`;controls=(st.timer?'':btn('','begin('+i+')','','play','Start day '+(i+1)))+controls}
 else if(key==='resources'){meta=category=r[0];title=r[1];extra=link('Open resource',r[2]);controls=''}
 else if(key==='commands'){[title,body]=r[0].split(/  +/);controls=''}
 else if(page===5){title=focus(i*7);meta='Week '+(i+1)+' · '+fmt(daydate(i*7))+' – '+fmt(daydate(i*7+r.l-1));body=short()?'':DATA.weeks[i][1];note=r.reflection;extra=`<div class="bartop">${r.n} / ${r.l} days · ${hrs(r.h)} / ${r.target}h</div>${bar(r.n/r.l)}<div class="desc">${r.sent} / ${st.jobs??6} applications · ${Number(r.mocks)||0} / ${st.mocks??1} mocks · ${Number(r.contacts)||0} contacts</div>`}
 else if(page===6){if(r.k!==k)return '';title=day(r.i).title;meta='Day '+(r.i+1)+' · '+fmt(today(r.start))+' · '+[r.start,r.end].map(d=>new Date(d).toLocaleTimeString('en-GB',{})).join(' – ');note=r.note;body=clock(r.sec)+' studied'}
 else if(page===8){title=r[0]+' · '+r[1];category=r[2];status=r[5];meta=r[2]+' · '+status+' · '+reminder(r);body=[3,4,6,7,8].map((j,t)=>r[j]?['Deadline','Sent','Follow-up','Interview','Offer'][t]+' '+r[j]:'').filter(Boolean).join(' · ');extra=link('Posting',r[10]);note=r[11]+(!extra&&r[10]?' · '+r[10]:'')}
 else if(page===9){let o=rec(key,i);title=r[1];meta=(o.earned||'—')+' / '+r[0]+' points'+(o.date?' · Retest '+o.date:'');body=r[3];note=o.note}
 else{let s=info(key,i);title=s.name;meta=s.meta;body=s.text;note=s.note;category=key==='projects'?r[3]:r[0];status=value(key,i);choices=states[key];if(key==='interviews'){extra=`<details class="desc"><summary class="textbutton">Answer criteria</summary>${esc(body)}</details>`;body=''}if(key==='skills')extra='<div class="space"></div>'+bar(credit(i));if(rec(key,i).date)meta+=' · '+rec(key,i).date}
 if((filter&&category!==filter)||(filter2&&status!==filter2)||![title,meta,body,note,status].join(' ').toLowerCase().includes(query.trim().toLowerCase()))return '';
 if(choices.length)controls=`<select aria-label="Level or status for ${esc(title)}" class="${['Done','Ready','Independent'].includes(status)||page===2&&credit(i)===1?'done':''}" data-change="rating" data-index="${i}">${opt(choices,status)}</select>`+controls;
 return `<article class="card item">${prefix}<div class="grow"><div class="meta">${esc(meta)}</div><h3>${esc(title)}</h3>${body?'<p>'+esc(body)+'</p>':''}${extra}${note?'<div class="note">'+esc(note)+'</div>':''}</div>${controls?'<div class="controls">'+controls+'</div>':''}</article>`
 }).join('')+(page===6?ids().filter(i=>day(i).extra>0&&('Day '+(i+1)+' '+day(i).title+' manual').toLowerCase().includes(query.toLowerCase())).map(i=>summary('Day '+(i+1)+' · Manual time',btn('Edit','editDay('+i+')'),esc(day(i).title)+' · '+clock(day(i).extra))).join(''):'')||`<div class="card center sub">${page===6&&!query?'No sessions yet. Start your timer on the dashboard.':'No matches. Try another search or filter.'}</div>`
}


function settings(){
 let f=field;
 return (conflict?summary('Choose your progress copy','',`Export a backup before choosing. This replaces the other copy.<div class="row wrap">${btn('Use synced copy','resolveCopy(false)')}${btn('Use this device','resolveCopy(true)')}</div>`):'')+`<section class="card strip appearance"><div><h2>Appearance</h2><p class="desc">System follows your device’s light or dark mode. Your choice is saved in this browser.</p></div><study-appearance></study-appearance></section>
 <section class="card strip"><div class="title"><h2>Study schedule</h2>${btn('Edit schedule','schedule()','','edit')}</div><p>${short()?'90-day plan':'24-week plan'} · ${daydate(0)} to ${daydate(N()-1)}</p><div class="desc">The calendar uses your local time. Changing the start moves the scheduled dates. Each finished day turns green. A missed day resets the streak at midnight. Future days cannot extend it.</div><div class="desc">Weekly targets · ${st.jobs??6} applications and ${st.mocks??1} mock interviews</div></section>
 <section class="card strip"><h2>Progress and backup</h2><p class="desc">${hosted?'Your private tracker syncs with your signed-in devices. Let changes sync before switching devices.':'Guest mode saves to this browser when storage is available. Export a backup before moving the file, clearing storage or changing browsers.'}</p><div class="space"></div><div class="row wrap">${btn('Export backup','backup()','primary')}${btn('Import backup',"chooseBackup()")}${btn('Export daily CSV','csv()')}</div><input id="importFile" type="file" accept=".json" hidden data-change="backup"></section>
 <section class="card strip"><div class="title"><h2>24-week study budget</h2>${btn('Edit hours','budget()')}</div>${DATA.budget.map((r,i)=>`<div class="line bartop"><b>${esc(r[0])}</b>${st['b'+i]??r[1]}h</div><small>${esc(r[2])}</small>`).join('')}<div class="bartop"><b>Total · ${sum(DATA.budget.map((r,i)=>+(st['b'+i]??r[1])))} hours / week</b></div></section>
 <section class="card"><h2>How to use Studylog</h2><p class="desc">Choose a plan and select a lesson from Daily plan. Start, pause and finish a session on the dashboard. Your timer continues across reloads. Finish logs the time immediately. Choose Done when you finish the exercise. Rate skills separately based on what you can explain or demonstrate.</p><p class="desc">Use only permitted training materials. Store sanitized notes and references. Keep credentials and sensitive reports out of your tracker. Write your core code yourself before requesting AI review.</p></section>`
}
function schedule(){dialog('Study schedule','<small>Each plan has its own start date. Job and mock targets apply to both.</small>',field('shortstart','90-day start',st.shortstart||today(),'date',false,'required min="2000-01-01" max="2099-01-01"')+field('longstart','24-week start',st.longstart||today(),'date',false,'required min="2000-01-01" max="2099-01-01"')+field('jobs','Applications / week',st.jobs??6,'number',false,'required')+field('mocks','Mocks / week',st.mocks??1,'number',false,'required'),o=>{Object.assign(st,o);selected=null;save()})}
function budget(){dialog('Hours per week','',DATA.budget.map((r,i)=>field('b'+i,esc(r[0]),st['b'+i]??r[1],'number',false,'required step=".25" max="168"')).join(''),o=>{Object.assign(st,o);save()})}
function download(str,name,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([str],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function backup(){download(JSON.stringify(st),'Studylog-'+today()+'.json','application/json')}
function csv(){let rows=[['Day','Date','Topic','Exercise','Resource','Status','Total seconds','Takeaway'],...ids().map(i=>{let d=day(i);return [i+1,daydate(i),d.title,[d.study,d.task].join(' '),d.url,d.status,seconds(i),d.note]})];download('\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v).replace(/^[\s]*[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'),'Studylog-'+N()+'-days.csv','text/csv')}
function valid(b){
 if(!b||typeof b!=='object'||b.v!==1||!Array.isArray(b.apps)||!Array.isArray(b.logs))return false;
 let good=l=>l&&['long','short'].includes(l.k)&&Number.isInteger(l.i)&&l.i>=0&&l.i<DATA[l.k].length&&Number.isFinite(l.start)&&l.start>0&&l.start<1e14;
 if(b.timer!==null&&(!good(b.timer)||!Number.isFinite(b.timer.since)||!Number.isFinite(b.timer.ms)||b.timer.ms<0))return false;
 if(!b.logs.every(l=>good(l)&&Number.isSafeInteger(l.sec)&&l.sec>=0&&Number.isFinite(l.end)&&l.end>0&&l.end<1e14))return false;
 if(b.logs.length>12000||b.apps.length>2000)return false;
 if(!b.apps.every(a=>Array.isArray(a)&&a.length===12&&a.every(v=>typeof v==='string')))return false;
 return Object.entries(b).every(([key,v])=>{
 if(['apps','logs','timer','v'].includes(key))return true;
 if(/^(jobs|mocks|b[0-6])$/.test(key))return ['string','number'].includes(typeof v)&&/^\d+(\.\d+)?$/.test(v)&&Number(v)<=100000;
 if(/^(short|long)start$/.test(key))return typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&isFinite(Date.parse(v));
 return /^(short|long|shortweekly|longweekly|interviews|milestones|projects|skills|oldskills|tools|habits|assessment)\d+$/.test(key)&&v&&typeof v==='object'&&!Array.isArray(v)&&Object.values(v).every(x=>typeof x==='string'||typeof x==='number')&&(!('status' in v)||typeof v.status==='string'&&v.status.length>0)&&Object.keys(v).every(p=>['note','status','date','earned','title','study','task','url','label','extra','mocks','contacts','reflection'].includes(p))&&['mocks','contacts','extra'].every(p=>!(p in v)||/^\d+$/.test(v[p]))
 })
}
async function importFile(file){if(!file)return;try{if(file.size>950000){notice('Backup exceeds the 950 KB import limit.');return}let b=JSON.parse(await file.text());if(!valid(b))throw Error();if(confirm('Replace progress for both plans with this backup?')){st=b;selected=null;save();go(0);notice('Backup restored')}}catch{notice('Choose a valid Studylog JSON backup.')}finally{if($('importFile'))$('importFile').value=''}}
$('page').innerHTML='<h1>Studylog</h1><p>Opening your study plan…</p>';bindControls();boot();window.addEventListener('beforeunload',e=>{if(hosted&&dirty){e.preventDefault();e.returnValue=true}});
setInterval(liveTick,500);setInterval(()=>{if(!document.hidden&&hosted&&(dirty||!rev||quotaRetryAt))sync()},20000);
window.addEventListener('resize',()=>{if(!compactLayout()&&document.body.classList.contains('open'))drawer(false);draw()});window.addEventListener('online',sync);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){liveTick();sync()}});
window.addEventListener('storage',e=>{if(!hosted&&e.key===KEY&&!busy&&!$('modal').open){restore();selected=null;render()}});
