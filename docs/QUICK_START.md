# 🚀 Quick Start Guide

## Welcome!

Your project now has a complete automated commit and changelog workflow. Here's everything you need to know to get started.

## 🎯 For Daily Development

### Making a Commit (Recommended Way)

```bash
# 1. Stage your changes
git add .

# 2. Use interactive commit
pnpm commit

# Follow the prompts:
# - Select type (feat, fix, docs, etc.)
# - Enter scope (optional)
# - Write description
# - Add detailed body (optional)
# - Mark breaking changes (if any)
```

### Making a Commit (Manual Way)

```bash
git commit -m "feat: add new feature"
git commit -m "fix: resolve bug"
git commit -m "docs: update README"
```

## 📦 For Package Changes

After changing a package that should be published:

```bash
pnpm changeset:add

# Follow prompts:
# - Select affected packages
# - Choose: major, minor, or patch
# - Describe the change
```

## 🎨 Commit Types Cheat Sheet

| Type | When to Use | Example |
|------|-------------|---------|
| `feat` | New feature | `feat: add user dashboard` |
| `fix` | Bug fix | `fix: resolve login error` |
| `docs` | Documentation | `docs: add API guide` |
| `style` | Formatting | `style: format code` |
| `refactor` | Code refactor | `refactor: simplify auth` |
| `perf` | Performance | `perf: optimize queries` |
| `test` | Tests | `test: add unit tests` |
| `chore` | Maintenance | `chore: update deps` |

## ✅ What Happens Automatically

### When You Commit:
1. ✓ Code is formatted
2. ✓ Lint checks run
3. ✓ Commit message is validated
4. ✓ Commit is created

### When You Push:
1. ✓ All tests run
2. ✓ Code is pushed

## 🚫 Common Mistakes

❌ **Don't:**
```bash
git commit -m "fixed stuff"
git commit -m "WIP"
git commit -m "updates"
```

✅ **Do:**
```bash
pnpm commit  # Use interactive tool!
# Or:
git commit -m "fix: resolve authentication bug"
git commit -m "feat: add user profile page"
git commit -m "docs: update installation guide"
```

## 🆘 Quick Troubleshooting

### Commit Rejected?
```bash
# Use the interactive tool instead:
pnpm commit
```

### Hook Not Running?
```bash
# Reinstall hooks:
pnpm prepare
chmod +x .husky/*
```

### Need to Skip Hook? (Emergency Only)
```bash
git commit --no-verify -m "fix: emergency hotfix"
```

## 📚 Learn More

- [CONTRIBUTING.md](CONTRIBUTING.md) - Full contributor guide
- [COMMIT_CONVENTION.md](.github/COMMIT_CONVENTION.md) - Commit examples
- [AUTOMATED_WORKFLOW.md](docs/AUTOMATED_WORKFLOW.md) - Technical details
- [SETUP_SUMMARY.md](.github/SETUP_SUMMARY.md) - What was installed

## 💡 Pro Tips

1. **Always use `pnpm commit`** when unsure
2. **Create changesets** for all package changes
3. **Write clear messages** - your future self will thank you
4. **Reference issues** - Include `#123` in commit messages
5. **Test before pushing** - Hooks will catch issues, but local testing is faster

## 🎬 Example Workflow

```bash
# 1. Make your changes
vim src/components/Button.tsx

# 2. Stage changes
git add .

# 3. Commit interactively
pnpm commit
# Select: feat
# Scope: ui
# Message: add loading state to Button

# 4. Add changeset (if package changed)
pnpm changeset:add
# Select: design-system
# Type: minor
# Description: Add loading prop to Button component

# 5. Push
git push
```

## 🎉 That's It!

You're ready to start contributing. The automated workflow will guide you through the process.

**Questions?** Check the full documentation or open an issue.

---

Happy coding! 🚀

