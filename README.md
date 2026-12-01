# Workers Cashflow Organizer

A desktop-oriented financial management application designed to simplify daily shift operations, transaction tracking and cash reconciliation in hospitality environments.

## Overview

This project was developed to address the challenges of manually managing cash transactions, operational expenses, worker payments and shift-based financial records.

The application provides a centralized interface for managing daily financial activities and monitoring cash flow.

## Features

- User authentication with administrator and receptionist roles
- Financial dashboard
- Daily shift management
- Income and expense tracking
- Worker payment registration
- Automatic financial calculations
- Expected closing cash calculation
- Transaction history management
- Shift archiving
- Transaction timestamps and user traceability

## Technology Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| JavaScript | Application logic |
| React Context API | Centralized state management |
| React Router | Application navigation |
| Vite | Development and build tooling |
| CSS | User interface styling |
| Tauri | Desktop application framework |
| Rust | Native desktop infrastructure |

## Application Architecture

The application follows a modular architecture separating presentation components, application state and service logic.

React Context API provides centralized management of user sessions, shifts, transactions and financial calculations.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

`git clone https://github.com/Tegaizu/workers-cashflow-organizer.git`

Navigate to the frontend directory:

`cd workers-cashflow-organizer/frontend`

Install dependencies:

`npm ci`

Start the development server:

`npm run dev`

Open the local address displayed in the terminal.

## Screenshots

Screenshots of the application will be available in the documentation directory.

## Current Limitations

This application is a functional prototype intended for demonstration and educational purposes.

- Application data is currently managed in memory.
- Authentication is client-side and intended for demonstration only.
- Persistent database integration is planned.
- Production-grade security and automated testing require further development.

## Future Improvements

- SQLite database integration
- Persistent transaction and shift history
- Backend authentication and authorization
- REST API development
- Financial report export
- Automated unit and integration testing
- Improved input validation and error handling
- Cloud synchronization

## Key Learning Outcomes

- Building modular React applications
- Centralized application state management
- Translating real-world operational requirements into software functionality
- Implementing financial business logic
- Desktop application development with Tauri
- Identifying architectural limitations and opportunities for improvement

## Author

Izu Oghenetega

Mechatronics Engineering MSc Candidate