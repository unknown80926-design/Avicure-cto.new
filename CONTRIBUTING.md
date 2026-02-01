# Contributing to Doctor Appointment Booking System

Thank you for your interest in contributing to the Doctor Appointment Booking System! We welcome contributions from the community.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Messages](#commit-messages)
- [Pull Request Process](#pull-request-process)
- [Testing Guidelines](#testing-guidelines)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors, regardless of experience level, gender, gender identity and expression, sexual orientation, disability, personal appearance, body size, race, ethnicity, age, religion, or nationality.

### Our Standards

Examples of behavior that contributes to a positive environment:

- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

Examples of unacceptable behavior:

- Trolling, insulting/derogatory comments, and personal or political attacks
- Public or private harassment
- Publishing others' private information without explicit permission
- Other conduct which could reasonably be considered inappropriate in a professional setting

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/doctor-appointment-booking.git
   cd doctor-appointment-booking
   ```
3. **Add the upstream repository**:
   ```bash
   git remote add upstream https://github.com/original-owner/doctor-appointment-booking.git
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Create a new branch** for your feature or bugfix:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

1. **Keep your fork updated**:
   ```bash
   git fetch upstream
   git checkout main
   git merge upstream/main
   ```

2. **Make your changes** in your feature branch

3. **Test your changes**:
   ```bash
   npm test
   npm run lint
   ```

4. **Commit your changes** (see [Commit Messages](#commit-messages))

5. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request** from your fork to the main repository

## Coding Standards

### TypeScript/JavaScript

- Use **TypeScript** for all new code
- Follow the existing code style (enforced by ESLint and Prettier)
- Use **meaningful variable and function names**
- Write **self-documenting code** - comments should explain "why", not "what"
- Keep functions small and focused on a single responsibility
- Use **async/await** instead of callbacks or raw promises

### File Organization

- Place React components in their own files
- Use index files to export public APIs
- Keep related files together (component, styles, tests)
- Use absolute imports for shared code

### Naming Conventions

- **Files**: Use kebab-case for file names (`user-profile.tsx`)
- **Components**: Use PascalCase (`UserProfile`)
- **Functions**: Use camelCase (`getUserProfile`)
- **Constants**: Use UPPER_SNAKE_CASE (`MAX_RETRY_ATTEMPTS`)
- **Interfaces/Types**: Use PascalCase with descriptive names (`UserProfileData`)

## Commit Messages

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that don't affect the code meaning (whitespace, formatting)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Code change that improves performance
- **test**: Adding missing tests or correcting existing tests
- **chore**: Changes to the build process or auxiliary tools

### Examples

```
feat(backend): add user authentication endpoint

Implement JWT-based authentication for user login
- Add login route
- Add JWT token generation
- Add authentication middleware

Closes #123
```

```
fix(frontend): resolve appointment form validation issue

Fixed bug where form would submit with invalid date

Fixes #456
```

## Pull Request Process

1. **Update documentation** if you're changing functionality
2. **Add tests** for new features or bug fixes
3. **Ensure all tests pass** and there are no linting errors
4. **Update the README.md** if you're adding new dependencies or changing setup
5. **Reference related issues** in your PR description
6. **Request review** from maintainers
7. **Address review feedback** promptly
8. **Squash commits** if requested before merging

### PR Title Format

Use the same format as commit messages:
```
feat(backend): add user authentication endpoint
```

### PR Description Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
Describe the tests you ran and how to reproduce them

## Checklist
- [ ] My code follows the project's style guidelines
- [ ] I have performed a self-review of my code
- [ ] I have commented my code where necessary
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix/feature works
- [ ] New and existing unit tests pass locally
- [ ] Any dependent changes have been merged

## Related Issues
Closes #issue_number
```

## Testing Guidelines

### Unit Tests

- Write unit tests for all new functions and components
- Aim for at least 80% code coverage
- Use descriptive test names that explain what is being tested
- Follow the Arrange-Act-Assert pattern

### Integration Tests

- Test critical user flows end-to-end
- Test API endpoints with various inputs
- Test error handling and edge cases

### Test Structure

```typescript
describe('ComponentName', () => {
  describe('functionName', () => {
    it('should do something specific when condition is met', () => {
      // Arrange
      const input = 'test';
      
      // Act
      const result = functionName(input);
      
      // Assert
      expect(result).toBe('expected');
    });
  });
});
```

## Questions?

If you have questions about contributing, please open an issue with the `question` label or reach out to the maintainers.

Thank you for contributing! 🎉
