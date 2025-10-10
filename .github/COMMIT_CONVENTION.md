# Commit Convention Quick Reference

## 🚀 Quick Start

### Making a Commit

```bash
# Interactive commit (recommended)
pnpm commit

# Manual commit
git commit -m "feat: your feature description"
```

## 📋 Commit Types

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat: add user login` |
| `fix` | Bug fix | `fix: resolve login timeout` |
| `docs` | Documentation | `docs: update API guide` |
| `style` | Code style/formatting | `style: format auth module` |
| `refactor` | Code refactoring | `refactor: simplify validation` |
| `perf` | Performance improvement | `perf: optimize queries` |
| `test` | Tests | `test: add login tests` |
| `build` | Build system | `build: update webpack config` |
| `ci` | CI/CD changes | `ci: add GitHub Actions` |
| `chore` | Maintenance | `chore: update dependencies` |
| `revert` | Revert commit | `revert: revert feature X` |

## 📝 Message Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Examples

**Simple:**
```
feat: add user authentication
```

**With scope:**
```
fix(api): handle null response
```

**With body:**
```
feat(auth): implement JWT tokens

Added JWT-based authentication with refresh tokens.
Improved security with httpOnly cookies.
```

**Breaking change:**
```
feat(api)!: change authentication endpoint

BREAKING CHANGE: Auth endpoint moved from /login to /auth/login
```

## 🔧 Tools

- **Commitizen**: `pnpm commit` - Interactive commit helper
- **Commitlint**: Automatic validation on commit
- **Changesets**: `pnpm changeset:add` - Version management

## ✅ Best Practices

1. **Use present tense**: "add feature" not "added feature"
2. **Keep it concise**: Subject line under 72 characters
3. **Be specific**: Describe what changed, not how
4. **Reference issues**: Include issue numbers in footer
5. **Use interactive tool**: Run `pnpm commit` when unsure

## 🚫 Common Mistakes

❌ `git commit -m "fixed bug"`
✅ `git commit -m "fix: resolve login timeout issue"`

❌ `git commit -m "Updated files"`
✅ `git commit -m "docs: update API documentation"`

❌ `git commit -m "WIP"`
✅ `git commit -m "feat: add user profile (WIP)"`

## 📚 Learn More

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Contributing Guide](../CONTRIBUTING.md)

