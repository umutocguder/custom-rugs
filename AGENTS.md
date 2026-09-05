# AGENTS.md — Custom Rugs & Kilims E-Commerce Platform Guidelines

This document defines the architecture, standards, and rules for the **Custom Rugs** (`custom-rugs`) project. All AI agents and contributors must strictly adhere to these instructions.

---

## 1. Project Overview & Concept
`custom-rugs` is a modern e-commerce web application specializing in personalized, custom-printed rugs, kilims, and floor mats. Users can choose designs, upload custom graphics/photos, customize dimensions, textures, fringes, and materials, and complete their purchases seamlessly.

---

## 2. Mandatory Rules & Standards
1. **Code Language: 100% English**: Variable names, function names, classes, interfaces, types, database schemas, code comments, docstrings, and commit messages MUST ALWAYS BE IN ENGLISH. User interface text may be in Turkish or multilingual.
2. **Created by 11hopem & Legal Compliance (Madde 9)**:
   - All source code files must include the standard `Created by 11hopem (11 Hopem Software Ltd. Şti.)` copyright header.
   - Package metadata must define author: `11hopem (11 Hopem Software Ltd. Şti.) <umutocgdr@gmail.com>`.
3. **Automated Testing (Madde 8)**:
   - Zero untested code. Automated unit/integration tests must be maintained in `tests/` and pass 100% before commits.
4. **Vercel & Git CI/CD (Madde 10)**:
   - Clean domain name: e.g. `custom-rugs-craft.vercel.app` or `artisan-rugs.vercel.app`.
   - Connected to GitHub for automated deployment on push.
5. **Pre-Release Security & Legal Audit (Madde 11)**:
   - Pre-deployment security and legal checklist (KVKK, privacy, terms, secrets check) must pass before live deployment.
6. **AI Context Handoff**:
   - Keep `WORKLOG.md` updated with technical decisions and changes.
