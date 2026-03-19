# Playwright Demo Project

A demonstration project for automated web testing using Playwright.

## Prerequisites

- Node.js v18+ (currently using v25.8.1)
- npm v11+ (currently using 11.11.0)

## Project Structure

```
playwright-demo/
├── tests/
│   ├── 01-basic.spec.js       # Basic test: homepage title and heading verification
│   ├── 02-locators.spec.js    # Locator strategy examples
│   ├── 03-debug-spec.js       # Debugging techniques
│   └── 04-ai-chat-spec.js     # AI chat testing
├── playwright.config.js        # Playwright configuration
├── package.json               # Project dependencies
└── README.md                  # This file
```

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run a specific test file
```bash
npx playwright test tests/01-basic.spec.js
```

### Run tests in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

### Run tests with UI mode (interactive)
```bash
npx playwright test --ui
```

### View test results report
After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Configuration

The project is configured in `playwright.config.js` with:
- **Test Directory:** `./tests`
- **Timeout:** 30 seconds per test
- **Mode:** Headless (runs without opening a browser window)
- **Screenshots:** Captured only on failed tests
- **Tracing:** Enabled on first retry for debugging
- **Reporter:** HTML report for detailed test results

## Test Files

- **01-basic.spec.js** - Tests basic page title and heading visibility
- **02-locators.spec.js** - Demonstrates various locator strategies
- **03-debug-spec.js** - Shows debugging techniques in Playwright
- **04-ai-chat-spec.js** - Tests AI chat functionality

## AI Chat Application

This project includes a built-in Express.js chat application for testing AI interactions.

### Starting the Chat App

```bash
npm start
```

The app will start on `http://localhost:3000`

### Chat App Features

- **Backend:** Express.js server with `/api/chat` endpoint
- **Frontend:** Beautiful, responsive chat UI
- **Mock AI Responses:** Provides intelligent responses about Playwright and web testing
- **Playwright Integration:** Fully tested with Playwright automation

### App File Structure

```
├── app.js                 # Express server
└── public/
    └── index.html        # Chat interface
```

### Testing the Chat App

**Option 1: Manual Testing**
1. Start the app: `npm start`
2. Open http://localhost:3000 in your browser
3. Type a message and click Send
4. Test responses (mentions of "Playwright" trigger special responses)

**Option 2: Automated Testing**
1. In one terminal, start the app: `npm start`
2. In another terminal, run the test:
   ```bash
   npx playwright test tests/04-ai-chat-spec.js
   ```

**Option 3: Run All Tests Together**
```bash
npm start &                              # Start app in background
sleep 2                                  # Wait for server to start
npx playwright test                      # Run all tests
```

### Useful npm Scripts

```bash
npm start              # Start the chat app on localhost:3000
npm test               # Run all Playwright tests
npm run test:ui        # Run tests with interactive UI
npm run test:headed    # Run tests with visible browser
```

## Useful Commands

| Command | Description |
|---------|-------------|
| `npx playwright test` | Run all tests |
| `npx playwright test --headed` | Run tests with visible browser |
| `npx playwright test --debug` | Run in debug mode with inspector |
| `npx playwright test --ui` | Interactive UI mode |
| `npx playwright show-report` | View HTML test report |
| `npx playwright install` | Install/update browsers |

## Troubleshooting

- **"playwright: command not found"** - Run `npx playwright install`
- **Tests timing out** - Increase timeout in `playwright.config.js`
- **Browser not found** - Run `npx playwright install --with-deps`

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices Guide](https://playwright.dev/docs/best-practices)
