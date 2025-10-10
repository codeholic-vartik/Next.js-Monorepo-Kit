# Automated Workflow Documentation

This document describes the automated commit and changelog workflow implemented in this monorepo.

## Overview

The project uses a modern automated workflow with:

- **Changesets** - Version management and changelog generation
- **Commitizen** - Interactive commit prompts
- **Commitlint** - Commit message validation
- **Husky** - Git hooks automation
- **Lint-staged** - Pre-commit code quality checks

## Architecture

### Changesets

Changesets manages versioning and changelog generation for the monorepo:

- **Configuration**: `.changeset/config.json`
- **Changelog Generator**: `@changesets/changelog-github`
- **Storage**: Individual changeset files in `.changeset/` directory
- **Auto-commit**: Enabled (`"commit": true`)

**Key Features:**
- Per-package versioning
- Automated CHANGELOG.md generation
- GitHub integration for pull request links
- Semantic versioning support

### Conventional Commits

The project enforces [Conventional Commits](https://www.conventionalcommits.org/) specification:

**Format:**
```
<type>(<scope>): <subject>
```

**Supported Types:**
- `feat` - New features (minor version bump)
- `fix` - Bug fixes (patch version bump)  
- `docs` - Documentation changes
- `style` - Code style/formatting
- `refactor` - Code refactoring
- `perf` - Performance improvements
- `test` - Test changes
- `build` - Build system changes
- `ci` - CI/CD changes
- `chore` - Maintenance tasks
- `revert` - Revert previous changes

**Breaking Changes:**
Add `!` after type or `BREAKING CHANGE:` in footer for major version bumps.

### Git Hooks

Three automated hooks ensure code quality:

#### 1. Pre-commit Hook (`.husky/pre-commit`)
**Triggers:** Before every commit  
**Actions:**
- Runs `lint-staged` on staged files
- Executes linting and formatting
- Auto-fixes issues when possible

**Configuration:** `.lintstagedrc.json`

#### 2. Commit-msg Hook (`.husky/commit-msg`)
**Triggers:** During commit message creation  
**Actions:**
- Validates commit message format
- Ensures conventional commits standard
- Rejects non-compliant messages

**Configuration:** `commitlint.config.js`

#### 3. Pre-push Hook (`.husky/pre-push`)
**Triggers:** Before pushing to remote  
**Actions:**
- Runs full test suite
- Ensures all tests pass
- Prevents broken code from being pushed

## Workflow

### Daily Development

1. **Make Changes**
   ```bash
   # Make your code changes
   ```

2. **Stage Changes**
   ```bash
   git add .
   ```

3. **Commit (Interactive)**
   ```bash
   pnpm commit
   ```
   
   This will:
   - Run pre-commit hooks (lint-staged)
   - Launch interactive commit prompt
   - Validate commit message
   - Create the commit

4. **Add Changeset** (for package changes)
   ```bash
   pnpm changeset:add
   ```
   
   Select:
   - Affected packages
   - Version bump type (major/minor/patch)
   - Change description

5. **Push Changes**
   ```bash
   git push
   ```
   
   This will:
   - Run pre-push hooks (tests)
   - Push to remote

### Release Process

1. **Check Status**
   ```bash
   pnpm changeset:status
   ```
   
   Review which packages need versioning.

2. **Version Packages**
   ```bash
   pnpm changeset:version
   ```
   
   This will:
   - Update package.json versions
   - Generate CHANGELOG.md entries
   - Remove consumed changeset files

3. **Review Changes**
   - Check updated versions
   - Review generated changelogs
   - Ensure accuracy

4. **Commit Version Bump**
   ```bash
   git add .
   pnpm commit  # Type: "chore(release): version packages"
   ```

5. **Publish**
   ```bash
   pnpm changeset:publish
   ```
   
   Or use the complete release script:
   ```bash
   pnpm release
   ```

6. **Push with Tags**
   ```bash
   git push --follow-tags
   ```

## Configuration Files

### `.changeset/config.json`
```json
{
  "changelog": ["@changesets/changelog-github", { "repo": "your-org/your-repo" }],
  "commit": true,
  "access": "public",
  "baseBranch": "main"
}
```

### `commitlint.config.js`
```javascript
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', [
      'feat', 'fix', 'docs', 'style', 'refactor',
      'perf', 'test', 'build', 'ci', 'chore', 'revert'
    ]]
  }
};
```

### `.lintstagedrc.json`
```json
{
  "*.{js,jsx,ts,tsx}": ["pnpm run fix"],
  "*.{json,md,css}": ["pnpm run fix"]
}
```

## NPM Scripts

| Script | Description |
|--------|-------------|
| `pnpm commit` | Interactive commit with Commitizen |
| `pnpm changeset:add` | Create a new changeset |
| `pnpm changeset:version` | Update package versions |
| `pnpm changeset:publish` | Publish packages |
| `pnpm changeset:status` | Check changeset status |
| `pnpm release` | Complete release process |

## Benefits

### For Developers

- **Consistent Commits**: Standardized commit messages across team
- **Interactive Guidance**: Commit prompts guide proper formatting
- **Automatic Fixes**: Pre-commit hooks fix code style automatically
- **Prevented Errors**: Hooks catch issues before they reach remote

### For Project Management

- **Automated Changelogs**: No manual changelog maintenance
- **Clear History**: Structured commit history
- **Semantic Versioning**: Automatic version management
- **Easy Releases**: Streamlined release process

### For Users

- **Professional Changelogs**: Clear, organized change documentation
- **Proper Versioning**: Predictable version numbers
- **GitHub Integration**: Links to PRs and commits
- **Release Notes**: Comprehensive release information

## Troubleshooting

### Hook Not Running

```bash
# Reinstall hooks
rm -rf .husky
pnpm prepare

# Make hooks executable
chmod +x .husky/*
```

### Commit Rejected

```bash
# Use interactive commit
pnpm commit

# Or check your message format
# Bad:  "fixed bug"
# Good: "fix: resolve login timeout"
```

### Changeset Issues

```bash
# Check status
pnpm changeset:status

# Remove problematic changeset
rm .changeset/problematic-file.md

# Create new one
pnpm changeset:add
```

### Skip Hooks (Emergency Only)

```bash
# Skip all hooks
git commit --no-verify -m "fix: emergency hotfix"

# Not recommended - use only in emergencies
```

## Best Practices

### Commits

1. ✅ Use `pnpm commit` for interactive prompts
2. ✅ Write clear, descriptive messages
3. ✅ Use present tense: "add feature" not "added feature"
4. ✅ Reference issues: "fix: resolve login bug (#123)"
5. ❌ Don't skip hooks without good reason

### Changesets

1. ✅ Create changeset for every notable change
2. ✅ Be specific in changeset descriptions
3. ✅ Use correct version bump type
4. ✅ Commit changesets with their code changes
5. ❌ Don't manually edit CHANGELOG.md

### Releases

1. ✅ Review generated changelogs before publishing
2. ✅ Test thoroughly before versioning
3. ✅ Use `--follow-tags` when pushing releases
4. ✅ Document breaking changes clearly
5. ❌ Don't publish without running tests

## Migration from Auto

The project previously used `@auto-it/first-time-contributor` but has been migrated to Changesets for better monorepo support and simpler workflow.

**Why Changesets?**
- Better monorepo support
- More explicit change tracking
- Simpler configuration
- Better developer experience
- Industry standard

## Additional Resources

- [Changesets Documentation](https://github.com/changesets/changesets)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Commitizen](http://commitizen.github.io/cz-cli/)
- [Commitlint](https://commitlint.js.org/)
- [Husky](https://typicode.github.io/husky/)
- [Semantic Versioning](https://semver.org/)

## Support

For questions or issues with the automated workflow:

1. Check this documentation
2. Review [CONTRIBUTING.md](../CONTRIBUTING.md)
3. Check [Commit Convention Guide](../.github/COMMIT_CONVENTION.md)
4. Open an issue with detailed information

---

Last Updated: October 2025

