
# React Chat Web

A modular React and TypeScript frontend prototype for a messaging application.

## Overview

The project provides a lightweight user interface for browsing
conversations and displaying conversation details.

It uses URL-based navigation and local demonstration data,
with a feature-oriented project structure.

## Current Implementation

- Conversation list and detail views.
- URL-based conversation selection.
- Responsive application layout.
- React Router integration.
- Routing tests.
- TypeScript type checking and linting.

The current interface uses local demonstration data.
It is not connected to a live messaging backend.

## Technology Stack

- React
- TypeScript
- Vite
- React Router
- ESLint
- Prettier

## Getting Started

Requirements: Node.js 24 and npm.

```bash
npm ci
npm run dev
```

## Quality Checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Project Structure

```text
src/
├── app/
│   ├── router/
│   ├── App.tsx
│   └── styles.css
├── modules/
│   └── chat/
│       └── presentation/
└── main.tsx
```

## Integration Status

The frontend is currently a standalone UI prototype.
Backend contracts are documented separately and are
not yet established as executable integration contracts.
