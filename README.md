<div align="center">

<!-- Clean Slate-Blue Header Banner -->
<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:161b22,100:0f2942&height=175&section=header&text=Samarth%20Toge&fontSize=54&fontColor=58a6ff&fontAlignY=38&desc=Java%20Backend%20%26%20Full-Stack%20Engineer%20%7C%20Backend%20From%20First%20Principles&descAlignY=60&descColor=c9d1d9&animation=fadeIn"/>

<!-- Typing Tagline -->
<a href="https://github.com/SamarthToge">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=19&pause=1200&color=58A6FF&center=true&vCenter=true&width=680&lines=Backend+From+First+Principles+%28Core+Java+%C2%B7+Spring+Boot%29;Full-Stack+Web%3A+React+%C2%B7+Tailwind+%C2%B7+MySQL+%C2%B7+PostgreSQL+%C2%B7+MongoDB;DSA+%C2%B7+System+Design+%C2%B7+Deployment+%C2%B7+Agentic+AI" alt="Typing Tagline"/>
</a>

<br/><br/>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-samarthtoge-0A66C2?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0xOSAzYTIgMiAwIDAgMSAyIDJ2MTRhMiAyIDAgMCAxLTIgMkg1YTIgMiAwIDAgMS0yLTJWNWEyIDIgMCAwIDEgMi0yaDE0bS0uNSAxNS41di01LjNhMy4yNiAzLjI2IDAgMCAwLTMuMjYtMy4yNmMtLjg1IDAtMS44NC41Mi0yLjI4IDEuM3YtMS4xMWgtMi43OXY4LjM3aDIuNzl2LTQuOTNjMC0uNzcuNjItMS40IDEuMzktMS40YTEuNCAxLjQgMCAwIDEgMS40IDEuNHY0LjkzaDIuNzVNNi44OCA4LjU2YTEuNjggMS42OCAwIDAgMCAxLjY4LTEuNjhjMC0uOTMtLjc1LTEuNjktMS42OC0xLjY5YTEuNjkgMS42OSAwIDAgMC0xLjY5IDEuNjljMCAuOTMuNzYgMS42OCAxLjY5IDEuNjhtMS4zOSA5Ljk0di04LjM3SDUuNXY4LjM3aDIuNzd6Ii8%2BPC9zdmc%2B)](https://www.linkedin.com/in/samarthtoge/)
[![LeetCode](https://img.shields.io/badge/LeetCode-SamarthToge-FFA116?style=flat-square&logo=leetcode&logoColor=black)](https://leetcode.com/u/SamarthToge/)
[![X](https://img.shields.io/badge/X-@SamarthToge-111111?style=flat-square&logo=x&logoColor=white)](https://x.com/SamarthToge)
[![Email](https://img.shields.io/badge/Email-samarthtoge@gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:samarthtoge@gmail.com)

</div>

---

## How I Architect Systems

```mermaid
flowchart LR
    UI["Frontend Layer<br/>HTML · CSS · JS · React · Tailwind"] --> API["API & Security Gateway<br/>Spring MVC · Spring Security · JWT · Validation · OpenAPI"]
    API --> Core["Backend & Concurrency<br/>Core Java · Servlets/JSP · JDBC · Spring Boot · AOP"]
    Core --> Data["Data & Async Infra<br/>PostgreSQL · MySQL · MongoDB · Redis · Queues · Search"]
    Data --> Ops["Production Readiness<br/>MDC Logs · Actuator · Graceful Shutdown · Docker · CI/CD"]
```

---

## Core Engineering Focus

- **Backend From First Principles:** HTTP internals, request routing, serialization, middleware & request context, REST & **OpenAPI** contracts, AuthN/AuthZ, validation, fault tolerance, **graceful shutdown**, **webhooks**, **caching (Redis)**, background task queues, **full-text search (Elasticsearch)**, object storage, real-time backends, I/O vs CPU-bound concurrency, structured observability, **12-factor config**, TDD/mocking, and DevOps.
- **Java & Spring Ecosystem:** Core Java, JSP, Servlets, JDBC, and the full **Spring & Spring Boot** ecosystem (`Core`, `MVC`, `Web`, `Security`, `AOP`, `Validation`, `WebSocket`, `JDBC`, `Data JPA`, `Hibernate`, `Actuator`, `HATEOAS`).
- **DSA & System Design:** Problem solving across Arrays, Strings, Linked Lists, Stacks & Queues, Trees, Graphs, Dynamic Programming, and Backtracking ([LeetCode](https://leetcode.com/u/SamarthToge/)), paired with HLD & LLD architecture.
- **Frontend, Databases & Agentic AI:** Responsive UIs with React & Tailwind CSS; relational and NoSQL modeling with MySQL, PostgreSQL, and MongoDB; containerized deployments and **Agentic AI** tool workflows.

---

## Featured Projects

| Project | Stack | Engineering & System Design Highlights |
| :--- | :--- | :--- |
| **[PayCore](https://github.com/SamarthToge/PayCore)** | `Java` · `Spring Boot` · `Spring Security` · `MySQL` · `React` | Fintech personal finance & closed-loop wallet architecture. Includes a decoupled Auth Server with short-lived JWTs, `HttpOnly` cookies, and JTI refresh-token rotation alongside PRD, ERD, and REST specs (`docs/`). |
| **[EduCore](https://github.com/SamarthToge/EduCore)** | `Java` · `Spring Boot` · `Spring Security` · `Spring JDBC` · `JPA` · `MySQL` | Role-based School Management System enforcing 6-role RBAC (`ADMIN` to `STUDENT`), combining Spring Data JPA auditing with Spring JDBC `RowMapper` queries and custom Bean Validation annotations. |
| **[CollabBoard](https://github.com/SamarthToge/CollabBoard)** | `Java` · `Spring Boot` · `Spring Security` · `WebSocket` · `React` · `MySQL` | Layered Spring Boot task-board backend & auth foundation (`Controller -> Service -> Repository`) with WebSocket support and upfront ERD/API blueprint (`Planning/Plane.md`). |
| **[Fund_Flow_System](https://github.com/SamarthToge/Fund_Flow_System)** | `React` · `Tailwind CSS` · `JavaScript` · `MySQL` | Multi-entity fund allocation, milestone tracking, and fraud-risk monitoring dashboard backed by a 9-table MySQL schema, stored procedures (`TransferFunds`, `AuthenticateUser`), and relational audit views. |
| **[ShopOS](https://shopos-sigma-blush.vercel.app)** | `React` · `Tailwind CSS` · `PostgreSQL` · `System Design` · `AI` | *(Deployed SaaS · Private source)* Offline-first retail POS & analytics suite engineered with integer-paise financial math, transactional outbox cloud sync, idempotency keys, and AI demand forecasting. |

---

## Tech Stack

<div align="center">
  <img src="https://skillicons.dev/icons?i=java,spring,react,tailwind,html,css,js,mysql,postgres,mongodb,redis,docker,aws,maven,git,githubactions&perline=8" alt="Core Tech Icons"/>
</div>

<br/>

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Backend &amp; Spring Ecosystem</strong><br/><br/>
      <img src="https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=openjdk&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_Boot_3-6DB33F?style=flat-square&logo=spring-boot&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_Core-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_MVC-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_Web-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_Security-6DB33F?style=flat-square&logo=spring-security&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_AOP-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_Validation-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_WebSocket-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_JDBC-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_Data-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Spring_Data_JPA-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Hibernate_ORM-59666C?style=flat-square&logo=hibernate&logoColor=white"/>
      <img src="https://img.shields.io/badge/REST_APIs-005C97?style=flat-square&logo=openjdk&logoColor=white"/>
      <img src="https://img.shields.io/badge/OpenAPI-6BA539?style=flat-square&logo=openapiinitiative&logoColor=white"/>
      <img src="https://img.shields.io/badge/HATEOAS-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/Servlets-59666C?style=flat-square&logo=openjdk&logoColor=white"/>
      <img src="https://img.shields.io/badge/JSP-59666C?style=flat-square&logo=openjdk&logoColor=white"/>
      <img src="https://img.shields.io/badge/JDBC-59666C?style=flat-square&logo=openjdk&logoColor=white"/>
    </td>
    <td width="50%" valign="top">
      <strong>Frontend, Databases &amp; DevOps</strong><br/><br/>
      <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white"/>
      <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white"/>
      <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black"/>
      <img src="https://img.shields.io/badge/React.js-20232A?style=flat-square&logo=react&logoColor=61DAFB"/>
      <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white"/>
      <img src="https://img.shields.io/badge/Thymeleaf-005F0F?style=flat-square&logo=thymeleaf&logoColor=white"/><br/>
      <img src="https://img.shields.io/badge/PostgreSQL-316192?style=flat-square&logo=postgresql&logoColor=white"/>
      <img src="https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white"/>
      <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white"/>
      <img src="https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white"/>
      <img src="https://img.shields.io/badge/Elasticsearch-005571?style=flat-square&logo=elasticsearch&logoColor=white"/>
      <img src="https://img.shields.io/badge/H2_Database-1021FF?style=flat-square&logo=openjdk&logoColor=white"/><br/>
      <img src="https://img.shields.io/badge/BCrypt-1F6FEB?style=flat-square&logo=letsencrypt&logoColor=white"/>
      <img src="https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white"/>
      <img src="https://img.shields.io/badge/CSRF_Protection-FF6B6B?style=flat-square&logo=owasp&logoColor=white"/>
      <img src="https://img.shields.io/badge/AWS_EC2%2FRDS-FF9900?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik02Ljc2IDEwLjY3YzAgLjMxLjAzLjU2LjEuNzUuMDcuMTkuMTYuNC4yOS42Mi4wNC4wNy4wNy4xNC4wNy4yIDAgLjA5LS4wNS4xNy0uMTYuMjZsLS41My4zNmEuNC40IDAgMCAxLS4yMi4wN2MtLjA4IDAtLjE3LS4wNC0uMjUtLjEyYTIuNiAyLjYgMCAwIDEtLjMtLjM5IDYgNiAwIDAgMS0uMjUtLjQ4Yy0uNjQuNzYtMS40NCAxLjE0LTIuNDEgMS4xNC0uNjkgMC0xLjI0LS4yLTEuNjQtLjU5LS40MS0uMzktLjYxLS45MS0uNjEtMS41NiAwLS43LjI1LTEuMjYuNzQtMS42OS40OS0uNDMgMS4xNS0uNjQgMS45OC0uNjQuMjcgMCAuNTYuMDIuODYuMDYuMy4wNS42MS4xMS45NC4xOHYtLjYyYzAtLjY0LS4xMy0xLjEtLjQtMS4zNi0uMjctLjI3LS43Mi0uNC0xLjM3LS40LS4zIDAtLjYuMDQtLjkxLjExLS4zMS4wOC0uNjEuMTctLjkuMjktLjE0LjA2LS4yNC4wOS0uMzEuMTEtLjA2LjAyLS4xMS4wMi0uMTQuMDItLjEyIDAtLjE5LS4wOS0uMTktLjI3di0uNDJjMC0uMTQuMDItLjI0LjA2LS4zLjA1LS4wNi4xMy0uMTIuMjYtLjE5LjMtLjE1LjY1LS4yOCAxLjA3LS4zOHMuODYtLjE1IDEuMzQtLjE1YzEuMDIgMCAxLjc3LjIzIDIuMjQuNy40Ny40Ni43MSAxLjE3LjcxIDIuMTF2Mi43OXptLTMuMjcgMS4yNGMuMjcgMCAuNTYtLjA1Ljg1LS4xNS4yOS0uMS41NS0uMjguNzgtLjUyLjE0LS4xNi4yMy0uMzUuMjgtLjU2cy4wOC0uNDcuMDgtLjc3di0uMzdjLS4yNC0uMDYtLjQ5LS4xMS0uNzYtLjE0YTcgNyAwIDAgMC0uNzgtLjA1Yy0uNTUgMC0uOTYuMTEtMS4yMi4zMy0uMjcuMjItLjQuNTQtLjQuOTUgMCAuMzkuMS42OS4zMS45LjIuMjEuNDguMzguODYuMzh6bTYuNDIuOThjLS4xNCAwLS4yNC0uMDItLjMtLjA4LS4wNy0uMDUtLjEzLS4xNi0uMTgtLjMybC0xLjk3LTYuNDhjLS4wNS0uMTctLjA4LS4yOC0uMDgtLjM0IDAtLjE0LjA3LS4yMS4yMS0uMjFoLjgzYy4xNSAwIC4yNi4wMi4zMi4wOC4wNy4wNS4xMi4xNi4xNy4zMmwxLjQxIDUuNTYgMS4zMS01LjU2Yy4wNC0uMTcuMDktLjI3LjE2LS4zMi4wNy0uMDUuMTgtLjA4LjMzLS4wOGguNjhjLjE1IDAgLjI2LjAzLjMyLjA4LjA3LjA1LjEyLjE2LjE2LjMybDEuMzMgNS42MyAxLjQ1LTUuNjNjLjA1LS4xNy4xMS0uMjcuMTctLjMyLjA3LS4wNS4xNy0uMDguMzEtLjA4aC43OWMuMTQgMCAuMjEuMDcuMjEuMjEgMCAuMDQtLjAxLjA5LS4wMi4xNGEuOC44IDAgMCAxLS4wNi4yMWwtMi4wMiA2LjQ4Yy0uMDUuMTctLjExLjI3LS4xOC4zMmEuNTIuNTIgMCAwIDEtLjMuMDhoLS43M3ptMTAuMjIuMmMtLjQ1IDAtLjktLjA1LTEuMzQtLjE2LS40NC0uMS0uNzgtLjIyLTEuMDEtLjM1LS4xNC0uMDktLjI0LS4xNy0uMjctLjI2YS43Mi43MiAwIDAgMS0uMDUtLjI2di0uNDRjMC0uMTguMDctLjI3LjItLjI3LjA1IDAgLjExLjAxLjE2LjAzcy4xMy4wNS4yMi4wOWMuMy4xNC42My4yNC45OC4zMnMuNy4xMSAxLjA1LjExYy41NiAwIC45OS0uMSAxLjI5LS4yOS4zLS4yLjQ1LS40OC40NS0uODUgMC0uMjUtLjA4LS40Ni0uMjQtLjYzLS4xNi0uMTctLjQ2LS4zMi0uOTEtLjQ3bC0xLjMtLjQxYy0uNjYtLjIxLTEuMTUtLjUyLTEuNDUtLjkyLS4zMS0uNC0uNDYtLjg1LS40Ni0xLjM0IDAtLjM5LjA4LS43My4yNS0xLjAyLjE3LS4yOS4zOS0uNTQuNjctLjc0LjI4LS4yLjYtLjM1Ljk3LS40NS4zNi0uMS43NS0uMTUgMS4xNS0uMTUuMiAwIC40MS4wMS42Mi4wNC4yMS4wMi40MS4wNi41OS4xcy4zNi4wOS41Mi4xNC4yOC4xMS4zOC4xN2MuMTMuMDcuMjIuMTYuMjguMjQuMDYuMDkuMDkuMi4wOS4zM3YuNDFjMCAuMTgtLjA3LjI4LS4yLjI4LS4wNyAwLS4xOS0uMDQtLjM1LS4xMWEzLjYgMy42IDAgMCAwLTEuNTYtLjMzYy0uNSAwLS45LjA4LTEuMTguMjUtLjI3LjE3LS40MS40My0uNDEuNzggMCAuMjUuMDkuNDYuMjcuNjQuMTguMTcuNTEuMzQuOTkuNDlsMS4yOC40Yy42NS4yIDEuMTIuNDkgMS40MS44Ni4yOS4zNy40My44MS40MyAxLjMxIDAgLjQtLjA4Ljc2LS4yNCAxLjA3YTIuNCAyLjQgMCAwIDEtLjY5LjgxYy0uMy4yMi0uNjUuMzktMS4wNi41LS40Mi4xMi0uODYuMTctMS4zNS4xN3ptMi44MyAyLjU1Yy0yLjg1IDIuMS02Ljk4IDMuMjItMTAuNTQgMy4yMi00Ljk5IDAtOS40OC0xLjg0LTEyLjg4LTQuOTEtLjI3LS4yNC0uMDMtLjU3LjI5LS4zOCAzLjY3IDIuMTQgOC4yMSAzLjQyIDEyLjkgMy40MiAzLjE2IDAgNi42NC0uNjUgOS44NC0yLjAxLjQ4LS4yMS44OS4zMS4zOS42NnptMS4xOS0xLjM1Yy0uMzYtLjQ2LTIuNC0uMjItMy4zMi0uMTEtLjI4LjAzLS4zMi0uMjEtLjA3LS4zOSAxLjYyLTEuMTQgNC4yOS0uODEgNC42LS40My4zMS4zOC0uMDggMy4wNi0xLjYxIDQuMzMtLjI0LjItLjQ2LjA5LS4zNi0uMTcuMzQtLjg2IDEuMTItMi43Ny43Ni0zLjIzeiIvPjwvc3ZnPg%3D%3D"/>
      <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white"/>
      <img src="https://img.shields.io/badge/Maven-C71A36?style=flat-square&logo=apachemaven&logoColor=white"/>
      <img src="https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white"/>
      <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white"/>
      <img src="https://img.shields.io/badge/Actuator-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/SLF4J%2FLogback-555555?style=flat-square&logo=openjdk&logoColor=white"/>
    </td>
  </tr>
</table>

---

## GitHub Snapshot

<div align="center">
  <img src="./assets/github-stats.svg" alt="SamarthToge GitHub Activity and Public Languages"/>
  <br/><br/>
  <img src="https://streak-stats.demolab.com?user=SamarthToge&theme=github-dark-blue&hide_border=true&background=0d1117&ring=58a6ff&fire=58a6ff&currStreakLabel=58a6ff" alt="GitHub Streak"/>
</div>

<div align="center">
  <img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:161b22,100:0f2942&height=90&section=footer"/>
</div>
