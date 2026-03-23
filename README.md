# OpenManager

OpenManager is a local-first project workspace manager built for OpenClaw.

It treats:

- a project as the workspace boundary
- an agent as the execution boundary
- a session as the conversation boundary

The goal is simple: help OpenClaw users keep multiple projects, memories, tasks, uploads, and agent bindings cleanly separated without turning everything into one long chat thread.

## What You Get

- Multi-project local workspace management
- Project-level shared memory plus session-level memory layers
- Task tracking and file uploads per project
- One-click binding to dedicated OpenClaw agents
- Optional local Codex execution for project workspaces
- Cron and Skills panels for OpenClaw power users

## Quick Start

### Requirements

- Node.js 20+
- OpenClaw installed and already working in your shell

### Run locally

```bash
git clone https://github.com/Adkid-Zephyr/OpenManager.git
cd OpenManager
npm install
npm start
```

This starts a local-only server on `127.0.0.1:3456` by default.

Then open:

```text
http://127.0.0.1:3456/
```

The manual is available at:

```text
http://127.0.0.1:3456/manual.html
```

## Screenshots

Add 3 to 5 screenshots here before publishing:

- dashboard overview
- project settings and agent binding
- session conversation view
- memory panel
- cron or skills panel

Suggested location:

```text
docs/screenshots/
```

## Environment Variables

- `PORT`
  Default: `3456`

- `HOST`
  Default: `127.0.0.1`

- `OPENMANAGER_WORKSPACE_DIR`
  Optional override for where project runtime data lives

- `OPENCLAW_WORKSPACE_DIR`
  Legacy-compatible override if you already manage your workspace that way

- `OPENCLAW_HOME`
  Optional override for the OpenClaw home directory

If no workspace override is provided, OpenManager falls back to:

```text
~/.openclaw/workspace
```

## Project Data Layout

Runtime data is stored outside the repo in your OpenClaw workspace:

```text
projects/<project>/
├── .project.json
├── memory/
│   ├── shared.md
│   ├── session-<id>.meta.json
│   ├── session-<id>.jsonl
│   ├── session-<id>.hot.json
│   ├── session-<id>.facts.json
│   ├── session-<id>.summary.md
│   └── session-<id>.md
├── tasks/
│   └── tasks.json
└── uploads/
```

The initial `shared.md` template is intentionally guided so new users can fill in:

- one-sentence goal
- success criteria
- current scope
- key context
- working agreements
- next steps

Recommended naming patterns:

- Project names: `官网改版`, `数据看板`, `内容选题库`, `客户交付 Alpha`
- Session names: `需求梳理`, `接口联调`, `发布收尾`, `问题排查`

## OpenClaw Integration

OpenManager depends on the OpenClaw CLI for several features:

- list and create agents
- chat through gateway agents
- list models
- manage Skills
- manage Cron jobs

OpenManager is local-first, but some actions have global side effects:

- Skills toggles write to your OpenClaw user config
- Cron jobs are created in your OpenClaw runtime

That behavior is intentional, but it should be understood before use.

## Privacy And Safety

- This repo is designed to stay free of personal runtime data
- Project conversations, uploads, and memory files live in the workspace, not in the repo
- The default server host is `127.0.0.1` to avoid exposing the UI on your LAN by accident
- Browser API access is restricted to the local OpenManager origin by default, which reduces the risk of arbitrary websites calling your local API while the app is running
- Keep the default `HOST=127.0.0.1` unless you intentionally trust the network and understand the exposure

## Scripts

- `npm start`
  Start the app

- `npm run dev`
  Start the backend directly

- `npm run sync:compat`
  Sync `frontend/*` to compatibility entry files in the repo root

- `npm test`
  Run a smoke test that boots the server and checks the health endpoint

## Repository Structure

```text
openmanager/
├── app.html
├── api.js
├── manual.html
├── frontend/
│   ├── index.html
│   ├── api.js
│   └── manual.html
├── backend/
│   ├── context.js
│   ├── server.js
│   ├── lib/
│   └── routes/
├── scripts/
├── cli.js
├── USER_GUIDE.md
├── SEPARATION_NOTES.md
└── SKILL.md
```

## Current Limitations

- No multi-user auth layer; this is a local tool
- Cron and Skills depend on a functioning OpenClaw CLI environment
- Some convenience actions still assume a desktop environment

## Docs

- [USER_GUIDE.md](./USER_GUIDE.md)
- [SEPARATION_NOTES.md](./SEPARATION_NOTES.md)
- [SKILL.md](./SKILL.md)
- [Release Notes v0.1.0](./docs/release-v0.1.0.md)
