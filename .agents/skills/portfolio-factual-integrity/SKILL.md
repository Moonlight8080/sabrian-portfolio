---
name: portfolio-factual-integrity
description: >-
  Enforce factual accuracy, source attribution, and anti-fabrication standards
  when adding or editing professional claims, roles, case studies, skills, or
  credentials in Sabrian Eka Putra's portfolio.
---

# Portfolio Factual Integrity Skill

Use this skill before publishing or modifying any biographical, career, academic, project, or skill data in `src/content/`.

## Core Rules

1. **Evidence First**: Every claim published on the website must trace back to a verified entry in `docs/research/VERIFIED-FACTS.md` or direct written confirmation from Sabrian Eka Putra.
2. **Zero Fabrication**:
   - Never invent metrics, percentages, client names, job titles, dates, responsibilities, testimonials, or certificates.
   - Never inflate operational, field, or academic work into senior engineering or management roles.
   - Never fabricate screenshots, company logos, or human portraits.
3. **Privacy Protection**:
   - Exclude personal identifiers unrelated to professional identity (e.g., student ID/NPM numbers, home addresses, private phone numbers, unverified personal emails, or job application lists).
4. **Honest Gaps**:
   - When an expected source (such as LinkedIn behind an authentication wall) cannot be legitimately accessed, record the gap in `docs/research/PROFILE-GAPS.md` rather than guessing or filling in placeholders.
5. **Skill Transparency**:
   - Never use percentage bars or arbitrary 1-10 ratings.
   - Group skills clearly by verified evidence level (`Experienced in practice`, `Applied academically`, `Developing focus`).

## Update Checklist

- [ ] New or edited claim added to `docs/research/VERIFIED-FACTS.md` with exact source URL and verification date.
- [ ] Structured content updated in `src/content/profile.ts` (never scattered across UI components).
- [ ] Unverified claims removed or explicitly marked as pending owner confirmation in `docs/research/PROFILE-GAPS.md`.
- [ ] Schema.org JSON-LD (`Person`) matches published facts exactly.
