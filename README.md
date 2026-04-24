# WhatsApp Webhook API Layer

A robust, production-ready HTTP webhook gateway for the whatsapp-web.js library, built with Node.js, TypeScript, and Express.

## Project Overview

This API acts as a bridge between WhatsApp Web and your external systems. It listens to all events emitted by the WhatsApp client (messages, status changes, group updates, etc.) and forwards them as HTTP POST requests to configured endpoints.

## Core Features

- **Automated Webhook Dispatch**: Automatically transforms any whatsapp-web.js event into a structured JSON webhook.
- **Granular Configuration**: Set a global webhook URL or specific URLs for each event type.
- **Resilience & Reliability**: Built-in retry mechanism with exponential backoff using axios-retry.
- **Production-Ready Security**:
  - helmet for secure HTTP headers.
  - Configurable CORS.
  - Endpoint rate limiting.
  - Bearer Token authentication for outgoing webhooks.
- **Structured Logging**: Professional logging with Winston (console and file transports).
- **Administrative Endpoints**: RESTful API to monitor health, check session status, retrieve QR codes, and restart the client.

## Tech Stack

- **Runtime**: Node.js (LTS recommended)
- **Language**: TypeScript (Strict typing)
- **Framework**: Express.js
- **WhatsApp Library**: [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js)
- **HTTP Client**: Axios
- **Logger**: Winston

## Folder Structure

src/
├── config/      # Environment variables and global settings
├── services/    # Business logic (WhatsApp client & Webhook dispatcher)
├── webhooks/    # Event subscription and mapping logic
├── routes/      # Express API routes
├── types/       # Shared TypeScript interfaces
├── utils/       # Utility functions and logger setup
└── server.ts    # Application entry point

## Installation & Setup

1. **Clone the repository**:
   git clone <repository-url>
   cd whatsapp-webhook-api

2. **Install dependencies**:
   npm install

3. **Configure environment variables**:
   cp .env.example .env

4. **Build and Start**:
   npm run build
   npm start
