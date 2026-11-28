# SukaKasir Web

SukaKasir is a web-based cashier application designed to help small businesses manage sales transactions, products, inventory, and transaction records through a centralized interface.

> **Work in Progress:** This project is under active development. The Scan page currently uses dummy data. The Home and History Transaction pages are planned and will be developed next. The frontend has not yet been integrated with the backend API.

## Related Repository

The backend for this project is being developed separately:

- [SukaKasir Backend](https://github.com/Fariz1703/SukaKasir_backend)

The frontend is intended to consume the backend API as integration work progresses.

## Current Status

- [x] Scan page UI with dummy data
- [ ] Home page
- [ ] History Transaction page
- [ ] Backend API integration

The checklist reflects the current development status and may change as the project progresses.

## Tech Stack

- React
- TypeScript
- Vite
- Recharts

## Getting Started

### Prerequisites

- Node.js and npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Fariz1703/SukaKasir_WEB.git
   cd SukaKasir_WEB
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite in your terminal.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the application |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build locally |

## Project Structure

The source code is organized under `src/`. The application entry point and page components are being developed as the project evolves.

## Notes

This repository currently focuses on frontend development. API-backed behavior, data persistence, and end-to-end cashier workflows are not available until backend integration is implemented.
