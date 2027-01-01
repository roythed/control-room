# Changelog

**English** · [עברית](CHANGELOG.he.md)

Every version, newest first. The Hebrew file also names the exact places in the code.

## Version 41, 1 January 2027

- The app opens in Hebrew on a Hebrew device or browser, and in English on every other. Your own choice is kept
- A download page for every platform: Windows, Mac, Android, iPhone and browser
- Updates come straight from the app's site, with a daily check that can be turned off. Every update is still signed and verified
- A picture and a description appear when you share the link to the app
- The project documents, the license, the version history and the messages of the Android app are now in both languages
- A feedback screen that reaches only the creator of the app, with a type: something broken, wrong content, something unclear and more
- Fixed: in English, a general error message appeared instead of the exact reason
- The terms of use explain the daily check, so the app asks you to accept them again

## Version 40, 31 December 2026

- Fixed: one round could hold several questions that check the same thing, such as "private or public" as multiple choice and then as sorting. Each point is now checked once per round
- The next round starts with topics that were not asked recently
- 28 new questions, mostly in AI security, regulation, ports and web terms
- Fixed typos in SQL Injection and in the hashcat guide

## Version 39, 31 December 2026

- Fixed: command outputs that contradicted the explanation in the operations exercises, such as `ipconfig /renew` showing "failed"
- The wrong-mask exercise first returns the adapter to DHCP with `netsh`, then verifies the address
- More commands have a "Run and see output" button
- Fixed: the open arrow covered text in expandable headings

## Version 38, 31 December 2026

- New chapter: AI in security. How a language model works from a security point of view, prompt injection, excessive agency, careful use at work, and investigating an attack carried out with AI
- 20 new in-depth guides: networking (DNS, DHCP, ARP, TCP/IP, routing, VLAN, NAT, subnets), NOC (SNMP, alerts, availability), SOC (SIEM, log analysis, detection rules, EDR, incident response, Kill Chain, ATT&CK) and AI
- 10 new vulnerabilities, low-hanging fruit included: Path Traversal, File Inclusion, file upload, Open Redirect, Clickjacking, LDAP and NoSQL Injection, information leakage, CORS and rate limiting. 34 in total
- 34 new demos. Every vulnerability now has one
- 15 new lesson parts that back the articles and tools
- 41 new questions, and 58 questions with better wrong answers
- Fixed: the daily review repeated the same questions
- Fixed: "Expand with Claude" had been blocked since version 28
- Fixed: Hebrew subheadings in English vulnerability articles, messages cut off in demos, and OWASP LLM numbers (2025 list)

## Version 37, 31 December 2026

- 109 new questions, mostly on vulnerabilities, tools and short chapters

## Version 36, 31 December 2026

- Fixed: "Another round, different questions" sometimes returned the same questions

## Version 35, 31 December 2026

- 9 full tool guides: Nmap, Wireshark, Burp Suite, SolarWinds, Elastic, Splunk, Metasploit, BloodHound and hashcat
- Fixed: filtering tables did not work on phones

## Version 34, 31 December 2026

- 11 step-by-step vulnerability demos: harmless input, malicious input, impact and fix

## Version 33, 31 December 2026

- 3 AI vulnerabilities, following the OWASP LLM Top 10: Prompt Injection, Insecure LLM Output Handling and Excessive Agency

## Version 32, 31 December 2026

- 20 new full vulnerability articles. Every row of the classification table opens one

## Version 31, 31 December 2026

- Search covers every entry of the knowledge base: guides, vulnerabilities and reference tables

## Version 30, 31 December 2026

- Search results are split into knowledge base, lessons and practice
- The tiles on the knowledge base home page open lists, with A to Z navigation

## Version 29, 31 December 2026

- Claude mode works only when you press "Expand with Claude" in an article. Ordinary search stays fully offline

## Version 28, 31 December 2026

- Optional online Claude mode, off by default, with your own API key. The app never asks for an account password

## Version 27, 30 December 2026

- Open answers are checked by meaning, with synonyms, not only by keywords. The check is offline and is not a language model

## Version 26, 30 December 2026

- Search results grouped by type
- More operators, syntax rules and external links in the SQL guide
- Clearer instructions in "Let me guess" mode in the demos

## Version 25, 30 December 2026

- A new kind of article: the tool guide, with background, a mental model, syntax, examples and everyday use. SQL was the first
- "About" and the terms of use were expanded: creator, how the app was built, privacy, intellectual property and liability

## Version 24, 30 December 2026

- About 43 useful external sources and tools, sorted into eight categories and linked from the lessons
- Fixed: contrast of the links label

## Version 23, 30 December 2026

- Updates are signed with ECDSA P-256, and an unsigned file is refused
- Terms of use on first launch
- Warnings before leaving for an external site, installing an update or loading a progress file
- The progress file is verified, and an unknown file is refused

## Version 22, 30 December 2026

- Wording and a duplicate heading fixed in the SQL Injection article

## Version 21, 30 December 2026

- The first full vulnerability article, SQL Injection: types, tools, tests, detection, example, fix and an interactive demo
- Names in the vulnerability table link to articles, and a lesson ends with links to the matching articles

## Version 20, 30 December 2026

- "About" section in the settings
- Fixed: knowledge base tables on phones are shown as cards

## Version 19, 30 December 2026

- A knowledge path in every article: topic, tool, field case, decision tree and procedure
- Article sections became separate labeled blocks

## Version 18, 30 December 2026

- The knowledge base home page was rebuilt as a dashboard, and lists are grouped by type with a color for each

## Version 17, 30 December 2026

- The PT knowledge base grew: a collection of 21 vulnerabilities, system cards for BloodHound, Metasploit and Hashcat, and field cases from the defender's side
- Term definitions no longer give away the answer in a quiz

## Version 16, 30 December 2026

- The PT track was rebuilt with seven topics, and infrastructure testing was separated from web testing
- New: infrastructure and network testing, tools and password attacks, the Cyber Kill Chain, a map of vulnerability types, decision trees and 51 terms
- The focus is defensive: what it is, how it looks in a log and how to fix it, without working payloads

## Version 15, 30 December 2026

- 362 new wordings for term questions, and 165 multiple-choice questions rewritten so that the question does not reveal the answer
- Graph questions: every change in the log concerns the same component, so only the time decides
- Fixed: the Next button was partly hidden behind the shift bar

## Version 14, 30 December 2026

- Outside the app the name is Control Room. Inside, the name follows the language

## Version 13, 30 December 2026

- New: the knowledge base, with folders, templates, favorites, notes, labels and your own articles
- New: search by meaning, instructions for every screen, and an explanation of every command
- Going back, including with Android's Back button, no longer resets an exercise
- All 35 chapters were rebuilt in a fixed teaching structure
- Updated to NIST SP 800-61 revision 3 and amendment 13 to Israel's Privacy Protection Law
- Security: a malformed address leads to the home screen, and a new security test was added

## Version 12, 30 December 2026

- Search across all the material, with a jump to the exact line. It understands Hebrew, English, word forms and spelling mistakes
- The whole app is available in English

## Version 11, 28 December 2026

- Finished chapters are marked, and you can see how much you have read
- Step-by-step drawn processes and 40 new moving illustrations
- Troubleshooting in every chapter, and a simulated terminal: cmd, PowerShell, zsh, Linux and Cisco
- A command dictionary, a guide to 17 common systems and cards for 75 concepts

## Version 10, 27 December 2026

- Every calculation is explained step by step, and the numbers can be changed
- Fixed: large numbers were shown backwards

## Version 9, 27 December 2026

- A settings screen, light or dark appearance and a daily goal
- Clearer charts and fixes for narrow screens

## Version 8, 27 December 2026

- Ranks from Trainee to CISO, a trophy cabinet, sounds and an employee badge

## Version 7, 27 December 2026

- Motion, live illustrations and charts, points, levels, trophies and rewards
- A personal profile. Motion can be turned off

## Version 6, 27 December 2026

- All 35 chapters were expanded so that every question is explained in its chapter
- Terms in every chapter, a breakdown of commands, and a final quiz that decides whether a chapter is complete

## Version 5, 27 December 2026

- A real shift: briefing, work, a surprise event and a handover
- Maya and the team, and ten labs in simulated systems
- An extra key for the local profile, auto-lock and a fingerprint for every update
- A dedicated app next to the browser version

## Version 4, 27 December 2026

- A personal dashboard, a short tour and a help screen
- Investigations, conversations with users, and sorting, matching and spotting games
- 22 new illustrations and a full PDF guide

## Versions 1 to 3, 27 December 2026

- The first app: 35 chapters, a question bank, exams at several levels and spaced repetition
- Encrypted local storage, or a server with two-step verification
- SOC and PT separated, and updates from a file
