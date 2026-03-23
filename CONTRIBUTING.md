# Contributing

Thanks for contributing to OpenManager.

## Ground Rules

- `main` is protected and should stay release-ready.
- Use a branch for every change.
- Keep each pull request focused on one topic.
- Prefer `Squash and merge` to keep history readable.

## Branch Strategy

Recommended branch prefixes:

- `codex/...` for Codex-driven changes
- `feat/...` for features
- `fix/...` for bug fixes
- `docs/...` for documentation
- `chore/...` for maintenance

Examples:

- `codex/provider-agnostic-model-resolution`
- `fix/new-agent-bootstrap`
- `docs/contributing-guide`

## Local Workflow

1. Update local `main`.
2. Create a new branch from `main`.
3. Make one focused change set.
4. Run verification before opening a PR.
5. Push the branch and open a pull request.

Typical commands:

```bash
git checkout main
git pull origin main
git checkout -b fix/your-change
```

## Working With Codex

If you use Codex to help with development, give it an explicit git workflow:

1. Tell Codex to work on a new branch, not `main`.
2. Ask it to inspect `git status` before editing.
3. Keep one task per branch.
4. Ask it to run tests before wrapping up.
5. Ask it to summarize the changes and open a PR when done.

Good prompts:

- "Create a branch from latest main and fix this issue there."
- "Do not edit main directly."
- "Run smoke tests before opening the PR."
- "If there is a conflict with main, merge or rebase main first and resolve it."

## Pull Request Expectations

Every PR should include:

- a short summary
- the reason for the change
- the verification steps that were actually run
- known risks or compatibility notes

Before opening a PR:

- run `npm test`
- verify any user-facing flow you changed
- avoid bundling unrelated cleanup

## Reviewing Pull Requests

When reviewing a PR, prioritize:

1. behavioral regressions
2. project or workspace routing mistakes
3. default-value mistakes
4. model/provider compatibility issues
5. missing tests or missing verification

For OpenManager specifically, be extra careful around:

- project creation and binding
- runtime defaults
- agent / workspace / model selection
- first-turn execution of brand-new agents
- local file access and tool execution

## Handling External PRs

Suggested maintainer flow:

1. Read the PR goal and confirm it is scoped to one topic.
2. Review the changed files.
3. Test the behavior locally if the PR touches runtime, routing, models, agents, or file operations.
4. Ask for changes if the PR introduces regressions or mixes unrelated work.
5. Merge with `Squash and merge` once checks pass and the change is understood.

## Language

English and Chinese are both fine for issues and pull requests. Clear reproduction steps matter more than perfect wording.
