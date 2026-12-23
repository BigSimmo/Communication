---
name: codex-review
description: "Proposed for retirement: depends on a third-party skill that is not bundled. Professional code review with auto CHANGELOG generation, integrated with Codex AI. Use when you want professional code review before commits, you need automatic CHANGELOG generation, or reviewing large-scale refactoring."
risk: unknown
source: community
date_added: "2026-02-27"
---

**Proposed for retirement: the real procedure lives in a third-party skill that is not bundled here. Use `code-review-and-quality` instead.**

# codex-review

## Overview
Professional code review with auto CHANGELOG generation, integrated with Codex AI

## When to Use
- When you want professional code review before commits
- When you need automatic CHANGELOG generation
- When reviewing large-scale refactoring

## Installation
Do not install it from here. An unpinned global `npx` install runs third-party code and needs Josh's approval.

## Step-by-Step Guide
1. Check the skill and Codex CLI are already installed; if not, stop and report it
2. Use `/codex-review` or natural language triggers

## Examples
See [GitHub Repository](https://github.com/BenedictKing/codex-review) for examples.

## Best Practices
- Keep CHANGELOG.md in your project root
- Use conventional commit messages

## Troubleshooting
See the GitHub repository for troubleshooting guides.

## Related Skills
- context7-auto-research, tavily-web, exa-search, firecrawl-scraper

## Limitations
- Use this skill only when the task clearly matches the scope described above.
- Do not treat the output as a substitute for environment-specific validation, testing, or expert review.
- Stop and ask for clarification if required inputs, permissions, safety boundaries, or success criteria are missing.
