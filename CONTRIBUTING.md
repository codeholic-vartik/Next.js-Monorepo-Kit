# Contributing Guide

Thank you for your interest in contributing to this project! This guide will help you understand our development workflow and commit conventions.

## Table of Contents

- [Development Workflow](#development-workflow)
- [Commit Convention](#commit-convention)
- [Creating Changesets](#creating-changesets)
- [Release Process](#release-process)
- [Git Hooks](#git-hooks)

## Development Workflow

### Prerequisites

- Node.js >= 18
- pnpm >= 10.18.1

### Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. The `prepare` script will automatically set up Husky git hooks

### Development

Run the development server:

```bash
pnpm dev
```

Run tests:

```bash
pnpm test
```

Run linting and formatting:

```bash
pnpm check  # Check for issues
pnpm fix    # Auto-fix issues
```

## Commit Convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/) to standardize commit messages and automate changelog generation.

### Commit Types

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that don't affect code meaning (white-space, formatting, etc)
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvements
- `test`: Adding missing tests or correcting existing tests
- `build`: Changes that affect the build system or external dependencies
- `ci`: Changes to CI configuration files and scripts
- `chore`: Other changes that don't modify src or test files
- `revert`: Reverts a previous commit

### Making Commits

#### Option 1: Interactive Commit (Recommended)

Use Commitizen for an interactive commit prompt:

```bash
pnpm commit
```

This will guide you through creating a properly formatted commit message.

#### Option 2: Manual Commit

If you prefer to write commits manually:

```bash
git commit -m "feat: add new feature"
```

**Note:** Your commit message will be validated by Commitlint. If it doesn't follow the conventional format, the commit will be rejected.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

Example:

```
feat(api): add user authentication endpoint

Implement JWT-based authentication with refresh tokens.
Includes middleware for protected routes.

Closes #123
```

## Creating Changesets

Changesets are used to manage versioning and generate changelogs for published packages.

### When to Create a Changeset

Create a changeset for any change that should be included in the changelog:

- New features
- Bug fixes
- Breaking changes
- Deprecations

### How to Create a Changeset

1. After making your changes, run:
   ```bash
   pnpm changeset:add
   ```

2. Follow the interactive prompts:
   - Select which packages are affected
   - Choose the type of change (major/minor/patch)
   - Write a summary of the change

3. This will create a new file in `.changeset/` directory

4. Commit the changeset file with your changes:
   ```bash
   git add .changeset/
   pnpm commit
   ```

### Changeset Guidelines

- **Major (Breaking Change)**: API changes that break backward compatibility
- **Minor (Feature)**: New features that are backward compatible
- **Patch (Fix)**: Bug fixes and minor improvements

## Release Process

### For Maintainers

1. **Version Packages:**
   ```bash
   pnpm changeset:version
   ```
   This will:
   - Update package versions based on changesets
   - Update CHANGELOG.md files
   - Remove consumed changeset files

2. **Review Changes:**
   - Check updated version numbers
   - Review generated changelogs

3. **Commit Version Changes:**
   ```bash
   git add .
   pnpm commit  # Use type: "chore(release): version packages"
   ```

4. **Publish Packages:**
   ```bash
   pnpm changeset:publish
   ```

5. **Push Changes and Tags:**
   ```bash
   git push --follow-tags
   ```

### Automated Release (Alternative)

Run the complete release process:

```bash
pnpm release
```

This will build, version, and publish packages in one command.

## Git Hooks

This project uses Husky to run automated checks:

### Pre-commit Hook

Runs before every commit:
- Lints and formats staged files with `lint-staged`
- Automatically fixes issues when possible

### Commit-msg Hook

Validates commit messages:
- Ensures commits follow conventional commit format
- Rejects commits that don't meet the standard

### Pre-push Hook

Runs before pushing to remote:
- Runs all tests
- Ensures code quality before sharing

### Skipping Hooks (Not Recommended)

In rare cases, you can skip hooks:

```bash
git commit --no-verify -m "emergency fix"
```

**Warning:** Only use this for emergencies. Skipping hooks can lead to inconsistent code quality.

## Troubleshooting

### Hook Permissions

If hooks aren't running, ensure they're executable:

```bash
chmod +x .husky/*
```

### Commitlint Errors

If your commit is rejected:

1. Read the error message carefully
2. Use `pnpm commit` for guided commit creation
3. Ensure your message follows the format: `type(scope): subject`

### Changeset Issues

If you encounter changeset errors:

```bash
# Check changeset status
pnpm changeset:status

# Remove and recreate if needed
rm .changeset/<problematic-file>.md
pnpm changeset:add
```

## Getting Help

If you need help or have questions:

1. Check existing documentation
2. Search for similar issues
3. Open a new issue with detailed information

Thank you for contributing! 🎉

