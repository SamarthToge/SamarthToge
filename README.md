<div align="center">

<!-- Clean Slate-Blue Header Banner -->
<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:161b22,100:0f2942&height=175&section=header&text=Samarth%20Toge&fontSize=54&fontColor=58a6ff&fontAlignY=38&desc=Java%20Backend%20%26%20Full-Stack%20Engineer%20%7C%20Backend%20From%20First%20Principles&descAlignY=60&descColor=c9d1d9&animation=fadeIn"/>

<!-- Typing Tagline -->
<a href="https://github.com/SamarthToge">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=19&pause=1200&color=58A6FF&center=true&vCenter=true&width=680&lines=Backend+From+First+Principles+%28Core+Java+%C2%B7+Spring+Boot%29;Full-Stack+Web%3A+React+%C2%B7+Tailwind+%C2%B7+MySQL+%C2%B7+PostgreSQL+%C2%B7+MongoDB;DSA+%C2%B7+System+Design+%C2%B7+Deployment+%C2%B7+Agentic+AI" alt="Typing Tagline"/>
</a>

<br/><br/>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-samarthtoge-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/samarthtoge/)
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
      <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white"/>
      <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black"/>
      <img src="https://img.shields.io/badge/React.js-20232A?style=flat-square&logo=react&logoColor=61DAFB"/>
      <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white"/>
      <img src="https://img.shields.io/badge/Thymeleaf-005F0F?style=flat-square&logo=thymeleaf&logoColor=white"/><br/>
      <img src="https://img.shields.io/badge/PostgreSQL-316192?style=flat-square&logo=postgresql&logoColor=white"/>
      <img src="https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white"/>
      <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white"/>
      <img src="https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white"/>
      <img src="https://img.shields.io/badge/Elasticsearch-005571?style=flat-square&logo=elasticsearch&logoColor=white"/>
      <img src="https://img.shields.io/badge/H2_Database-1021FF?style=flat-square&logoColor=white"/><br/>
      <img src="https://img.shields.io/badge/BCrypt-1F6FEB?style=flat-square&logoColor=white"/>
      <img src="https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white"/>
      <img src="https://img.shields.io/badge/CSRF_Protection-FF6B6B?style=flat-square&logoColor=white"/>
      <img src="https://img.shields.io/badge/AWS_EC2%2FRDS-FF9900?style=flat-square&logo=amazonaws&logoColor=white"/>
      <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white"/>
      <img src="https://img.shields.io/badge/Maven-C71A36?style=flat-square&logo=apachemaven&logoColor=white"/>
      <img src="https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white"/>
      <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white"/>
      <img src="https://img.shields.io/badge/Actuator-6DB33F?style=flat-square&logo=spring&logoColor=white"/>
      <img src="https://img.shields.io/badge/SLF4J%2FLogback-555555?style=flat-square&logoColor=white"/>
    </td>
  </tr>
</table>

---

## GitHub Snapshot

<div align="center">
  <img height="170em" src="https://github-readme-stats.vercel.app/api?username=SamarthToge&show_icons=true&include_all_commits=true&hide_border=true&bg_color=0d1117&title_color=58a6ff&icon_color=58a6ff&text_color=c9d1d9&border_color=30363d" alt="SamarthToge GitHub Stats"/>
  <img height="170em" src="https://github-readme-stats.vercel.app/api/top-langs/?username=SamarthToge&layout=compact&langs_count=6&hide_border=true&bg_color=0d1117&title_color=58a6ff&text_color=c9d1d9&border_color=30363d" alt="Top Languages"/>
</div>

<div align="center">
  <img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:161b22,100:0f2942&height=90&section=footer"/>
</div>
