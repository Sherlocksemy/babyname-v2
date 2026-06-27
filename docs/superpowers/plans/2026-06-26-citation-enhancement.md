# Citation Enhancement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add source-backed poetry and idiom citations to the quick baby-name app.

**Architecture:** Extend the existing Node data build script to include compact citation records, add a pure JS citation matcher that can be tested with Node, and update the static UI to render source-backed citations.

**Tech Stack:** Node.js, vanilla JavaScript, HTML/CSS.

---

## Tasks
- [ ] Add citation matcher test first and verify it fails before implementation.
- [ ] Implement shared citation matching module.
- [ ] Extend data builder to include poetry and idiom citations with source paths.
- [ ] Update UI controls and result cards to show citations.
- [ ] Rebuild data and verify local app HTTP responses.
