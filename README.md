# Angular Signup Form

A responsive signup form built with Angular 22 and Angular Material.

## Live demo

This branch contains the frontend-only version for GitHub Pages.

API responses are simulated in the browser. No submitted data
is transmitted or stored.

The `main` branch contains the complete application, including
the Node.js mock API and HTTP integration tests.

To run this demo locally:

npm ci
npm run start:ui

## Getting started

Requires Node.js 24 and npm. Developed and tested using Node.js v24.21.0.

If using NVM, run `nvm use` from the project root.

```bash
npm ci
npm start
```

Open http://localhost:4200.

Both the Angular application and the Node.js mock API are started using `concurrently`. The mock API runs on port 3000.

Use `Ctrl+C` to stop both servers.

## Implementation

- Standalone Angular components and a feature-based folder structure.
- Reactive Forms with required field, whitespace and email validation.
- Angular Material and SCSS for responsive styling.
- Accessible form labels, validation messages and keyboard navigation.
- Signals for submission state and RxJS for HTTP requests.
- A separate service for API integration.

The form fields are defined in `signup.config.ts` and created dynamically using `FormRecord`. Additional text-based questions can be added through the configuration, with updates to the request model and payload mapping as needed.

The form handles loading, success and error states and prevents repeated submissions while a request is in progress. If a request fails, the entered values are retained so the user can retry.

## Mock API

The Node.js server handles `POST /api/signup` and returns HTTP 200.

The Angular development proxy forwards API requests to the local server.

The mock API does not validate or store submitted data. Please use fictional details when testing.

## Tests

```bash
npm test -- --watch=false
```

There are nine automated tests covering component creation, form validation, successful and failed submissions, and HTTP request and response handling.

Manual testing included mobile layouts, keyboard navigation, form submission, error handling and reset.

## Build

```bash
npm run build
```

Build output is generated in the `dist/` directory.

I initially used MSW for API mocking but switched to a lightweight Node.js server after identifying a bundle size warning. This reduced the initial production bundle from 638.90 kB to 361.50 kB (approximately 43%), bringing it within the configured 500 kB warning budget.

The mock API and proxy configuration are intended for local development.
