# AGENTS.md — Custom Rugs & Kilims E-Commerce Platform Guidelines

This document defines the architecture, standards, and rules for the **Custom Rugs** (`custom-rugs`) project. All AI agents and contributors must strictly adhere to these instructions.

---

## 1. Project Overview & Concept
`custom-rugs` is a modern e-commerce web application specializing in personalized, custom-printed rugs, kilims, and floor mats. Users can choose designs, upload custom graphics/photos, customize dimensions, textures, fringes, and materials, and complete their purchases seamlessly.

---

## 2. Mandatory Rules & Standards
1. **Code Language: 100% English**: Variable names, function names, classes, interfaces, types, database schemas, code comments, docstrings, and commit messages MUST ALWAYS BE IN ENGLISH. User interface text may be in Turkish or multilingual.
2. **Created by 11hopem & Legal Compliance (Madde 9)**:
   - All source code files must include the standard `Created by 11Hopem` copyright header.
   - Package metadata must define author: `11Hopem <umutocgdr@gmail.com>`.
3. **Automated Testing (Madde 8)**:
   - Zero untested code. Automated unit/integration tests must be maintained in `tests/` and pass 100% before commits.
4. **Vercel & Git CI/CD (Madde 10)**:
   - Clean domain name: e.g. `custom-rugs-craft.vercel.app` or `artisan-rugs.vercel.app`.
   - Connected to GitHub for automated deployment on push.
5. **Pre-Release Security & Legal Audit (Madde 11)**:
   - Pre-deployment security and legal checklist (KVKK, privacy, terms, secrets check) must pass before live deployment.
6. **AI Context Handoff**:
   - Keep `WORKLOG.md` updated with technical decisions and changes.

---

## Git Branch Model — `master` = production, `dev` = UAT  (MANDATORY)

Set by Umut on 2026-10-15. **This overrides any earlier branch or tagging
instruction in this file**, including "auto-bump and tag on every push".

| Branch | Meaning | Rule |
|---|---|---|
| `master` | **Production** — what is live / shipped right now | Never commit directly. Only released code is merged in. |
| `dev` | **UAT** — where development happens; always ahead of or equal to `master` | All work lands here. |

The branch name `main` is not used.

**The agent manages branch switching, commits, merges and tags itself — it does
not ask Umut which branch to work on.**

1. A code change is requested → if on `master`, **switch to `dev` immediately**.
   The change and the commit go to `dev`.
2. Builds and packages are produced from `dev`.
3. The moment it goes live — App Store approval, Vercel production, delivery to
   the client — merge `dev` into `master`.
4. Tag on `master`: `v<version>` (e.g. `v1.0`, `v1.1`). **A tag is only ever
   created for a version that actually shipped.** Never tag on every push.
5. Development continues on `dev`. After the merge, `dev` and `master` are equal.

If a merge conflict appears, stop and tell Umut — do not resolve it alone.

Full rule: `/Users/umut/ai-context/kurallar/git-dal-modeli-master-dev.md`
