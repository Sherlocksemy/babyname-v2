# Quick Baby Name App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a quick usable local single-page baby-name app using existing local data.

**Architecture:** A small static web app reads a compact generated JSON dataset. A local build script extracts the data from existing CSV/TXT sources. No backend, database, external download, or account system is introduced.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js data-prep script, local static server.

---

## Files
- Create `quick-app/index.html`
- Create `quick-app/styles.css`
- Create `quick-app/app.js`
- Create `quick-app/data/names.json`
- Create `quick-app/tools/build-data.mjs`
- Modify `progress.md`

## Tasks
- [ ] Create data-prep script that reads local name statistics and corpus files.
- [ ] Generate compact JSON dataset.
- [ ] Build single-page UI and interactions.
- [ ] Add result generation logic.
- [ ] Run local server and verify app loads.
