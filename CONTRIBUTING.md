# Contributing Guidelines

Thank you for considering contributing to Business Platform SaaS!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/business-platform-saas.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `npm install`
5. Set up environment: Copy `.env.example` to `.env` and configure
6. Run migrations: `npm run migrate`
7. Start development server: `npm run dev`

## Development Guidelines

### Code Style

- Use ES6+ JavaScript features
- Follow existing code style and patterns
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Commit Messages

Use clear, descriptive commit messages:

```
feat: Add user profile picture upload
fix: Resolve subscription cancellation bug
docs: Update API documentation
refactor: Simplify authentication middleware
test: Add tests for payment processing
```

### Testing

- Write tests for new features
- Ensure all tests pass: `npm test`
- Maintain or improve test coverage
- Test edge cases and error handling

### Pull Request Process

1. Update documentation if needed
2. Ensure all tests pass
3. Update CHANGELOG.md if applicable
4. Submit pull request with clear description
5. Respond to review feedback

## Project Structure

```
├── server/           # Backend code
│   ├── config/      # Configuration files
│   ├── controllers/ # Route controllers (if added)
│   ├── middleware/  # Express middleware
│   ├── models/      # Database models
│   ├── routes/      # API routes
│   ├── services/    # Business logic services
│   └── utils/       # Utility functions
├── client/          # Frontend code
│   ├── css/        # Stylesheets
│   ├── js/         # JavaScript modules
│   └── assets/     # Images, fonts, etc.
└── tests/          # Test files
```

## API Development

- Follow RESTful conventions
- Use consistent error responses
- Document new endpoints
- Include request/response examples
- Handle errors gracefully

## Security

- Never commit secrets or credentials
- Validate all user input
- Use parameterized queries
- Follow OWASP security guidelines
- Report security issues privately

## Questions?

Open an issue for questions or clarification.

Thank you for contributing! 🎉

