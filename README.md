# Next.js Monorepo Kit

A modern, production-ready monorepo template with automated workflows, conventional commits, and changelog generation.

## 🚀 Features

- **Monorepo Architecture**: Organized workspace using pnpm and Turbo
- **Automated Commits**: Interactive commit prompts with Commitizen
- **Changelog Generation**: Automatic changelog with Changesets
- **Conventional Commits**: Enforced with Commitlint
- **Git Hooks**: Pre-commit linting and pre-push testing with Husky
- **Type-Safe**: Full TypeScript support
- **Modern Stack**: Next.js, React, and more

## 📦 What's Inside?

### Apps

- `app`: Main application
- `web`: Web application with internationalization
- `docs`: Documentation site

### Packages

- `api`: API client with React Query hooks
- `design-system`: Shared UI components
- `email`: Email templates
- `feature-flags`: Feature flag management
- `internationalization`: i18n support
- `next-config`: Shared Next.js configuration
- `notifications`: Notification system
- `payments`: Payment integration
- `security`: Security utilities
- `seo`: SEO optimization tools
- `typescript-config`: Shared TypeScript configurations

## 🛠️ Getting Started

### Prerequisites

- Node.js >= 18
- pnpm >= 10.18.1

### Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Install dependencies
pnpm install

# Start development servers
pnpm dev
```

### Development

```bash
# Run all apps in development mode
pnpm dev

# Build all apps and packages
pnpm build

# Run tests
pnpm test

# Check code quality
pnpm check

# Fix formatting and linting issues
pnpm fix
```

## 📝 Commit Convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/) for consistent commit messages and automated changelog generation.

### Making Commits

**Option 1: Interactive (Recommended)**

```bash
pnpm commit
```

This launches an interactive prompt that guides you through creating a properly formatted commit.

**Option 2: Manual**

```bash
git commit -m "feat: add new feature"
git commit -m "fix: resolve bug"
git commit -m "docs: update documentation"
```

### Commit Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Test changes
- `build`: Build system changes
- `ci`: CI/CD changes
- `chore`: Maintenance tasks

📖 See [Commit Convention Guide](.github/COMMIT_CONVENTION.md) for detailed examples.

## 📊 Changelog & Versioning

This project uses [Changesets](https://github.com/changesets/changesets) for version management and changelog generation.

### Creating a Changeset

After making changes, create a changeset:

```bash
pnpm changeset:add
```

Follow the prompts to:
1. Select affected packages
2. Choose version bump type (major/minor/patch)
3. Describe the changes

### Version Management

```bash
# Check which packages need versioning
pnpm changeset:status

# Update versions based on changesets
pnpm changeset:version

# Publish packages
pnpm changeset:publish

# Complete release (build, version, publish)
pnpm release
```

## 🔒 Git Hooks

Automated checks run at different stages:

### Pre-commit
- Lints and formats staged files
- Fixes issues automatically when possible

### Commit-msg
- Validates commit message format
- Ensures conventional commits standard

### Pre-push
- Runs all tests
- Ensures code quality before pushing

## 📚 Documentation

- [Contributing Guide](CONTRIBUTING.md) - Detailed contribution guidelines
- [Changelog](CHANGELOG.md) - Project changelog
- [Commit Convention](.github/COMMIT_CONVENTION.md) - Quick commit reference

## 🏗️ Project Structure

```
mono/
├── apps/              # Applications
│   ├── app/          # Main app
│   ├── web/          # Web app
│   └── docs/         # Documentation
├── packages/         # Shared packages
│   ├── api/
│   ├── design-system/
│   └── ...
├── .changeset/       # Changeset configuration
├── .husky/          # Git hooks
└── turbo.json       # Turbo configuration
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on:

- Development workflow
- Commit conventions
- Creating changesets
- Release process

## 📄 License

[Your License Here]

## 🆘 Getting Help

If you encounter issues or have questions:

1. Check the [Contributing Guide](CONTRIBUTING.md)
2. Review [Commit Convention](.github/COMMIT_CONVENTION.md)
3. Search existing issues
4. Create a new issue with detailed information

---

Made with ❤️ by the team
