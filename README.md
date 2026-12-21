# Hi, I'm Samarth Toge

**Computer Engineering @ VIT Pune** · Backend & Systems-Focused Full-Stack Developer

I build production-minded software across **Java (Spring Boot)**, **TypeScript/React/Next.js**, **Python (FastAPI)**, and **Rust** — with a focus on authentication security, low-latency real-time pipelines, offline-first synchronization, and applied ML systems.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-samarthtoge-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/samarthtoge/)
[![LeetCode](https://img.shields.io/badge/LeetCode-SamarthToge-FFA116?style=flat-square&logo=leetcode&logoColor=black)](https://leetcode.com/u/SamarthToge/)
[![X](https://img.shields.io/badge/X-@SamarthToge-111111?style=flat-square&logo=x&logoColor=white)](https://x.com/SamarthToge)
[![Email](https://img.shields.io/badge/Email-samarthtoge@gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:samarthtoge@gmail.com)

---

## Engineering Focus

- **Backend & Security Architecture:** Layered Spring Boot APIs, Spring Security filter chains, JWT access/refresh rotation with JTI tracking and `HttpOnly` cookies, and multi-role RBAC.
- **Real-Time & Industrial Telemetry:** High-frequency binary WebSocket streaming in Rust (`tokio` + `tokio-s7`), zero-copy browser `DataView` decoding, and Canvas rendering (`uPlot`).
- **Applied AI & Cross-Platform Products:** FastAPI ML inference services (XGBoost + SHAP analysis), Gemini-powered mobile workflows in Flutter, and offline-first desktop POS/sync architectures.

---

## Featured Projects

| Project | Stack | Engineering Highlights |
| :--- | :--- | :--- |
| **[PLC-Vision](https://github.com/SamarthToge/PLC-Vision)** | `Rust` · `Next.js` · `TypeScript` · `uPlot` · `Siemens S7` | 100 Hz (10 ms) telemetry pipeline streaming 32-byte little-endian binary WebSocket frames with HS256 JWT handshake auth, dual simulator / `tokio-s7` PLC modes, and zero-re-render Canvas charts. |
| **[PayCore](https://github.com/SamarthToge/PayCore)** | `Java 21` · `Spring Boot` · `Spring Security` · `MySQL` · `React` | Fintech personal finance & wallet architecture featuring a standalone Spring Boot Auth Service (JTI refresh-token rotation + `HttpOnly` cookies + unit tests) and complete PRD, ERD, and REST specs. |
| **[AgropilotAI](https://github.com/SamarthToge/AgropilotAI)** | `Flutter` · `FastAPI` · `XGBoost` · `Firebase` · `Gemini` | Smart-farming platform combining a FastAPI XGBoost crop-yield prediction API, ESP32 sensor ingestion, Firestore sync, Gemini agronomy chat, and 7-language localization (`EN/HI/TE/MR/KN/ML/TA`). |
| **[EduCore](https://github.com/SamarthToge/EduCore)** | `Java 17` · `Spring Boot` · `Spring Security` · `Thymeleaf` · `MySQL` | Multi-module School Management System enforcing 6-role RBAC (`ADMIN`, `PRINCIPAL`, `TEACHER`, `STUDENT`, `LIBRARIAN`, `ACCOUNTANT`), JPA auditing, and custom Bean Validation annotations. |
| **[CollabBoard](https://github.com/SamarthToge/CollabBoard)** | `Java 21` · `Spring Boot` · `WebSocket` · `MySQL` · `React` | Collaborative task-board backend & auth foundation structured around layered Spring Boot services, WebSocket dependencies, and upfront API/ERD planning specs. |
| **[Fund_Flow_System](https://github.com/SamarthToge/Fund_Flow_System)** | `React` · `Tailwind CSS` · `Express.js` · `MySQL` | Multi-entity fund allocation, milestone tracking, and fraud-risk monitoring dashboard backed by a 9-table relational audit schema. |

> **Also Building:** **[ShopOS](https://shopos-sigma-blush.vercel.app)** *(Private source · [Policy Manifest](https://github.com/SamarthToge/shopos-policy))* — Offline-first Retail Desktop POS & AI Demand Forecasting suite (Tauri 2, React, integer-paise math, SQLite WAL outbox sync, FastAPI + PostgreSQL).

---

## Core Tech Stack

- **Languages:** Java (17 / 21), TypeScript / JavaScript, Python, Rust, Dart, SQL
- **Backend & Data:** Spring Boot, Spring Security, Spring Data JPA / Hibernate, FastAPI, Express.js, MySQL, PostgreSQL, SQLite, Firebase
- **Frontend & Apps:** React, Next.js, Tailwind CSS, Thymeleaf, Tauri 2, Flutter
- **Protocols & Tooling:** REST APIs, JWT (Refresh Rotation & `HttpOnly` Cookies), WebSockets (Binary & STOMP), Docker, Git, GitHub Actions
